$ErrorActionPreference = 'Stop'

$repositoryRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
Set-Location $repositoryRoot

$nodeVersionText = (& node --version).Trim().TrimStart('v')
$nodeVersion = [version]$nodeVersionText
$supportsProxyEnvironment = ($nodeVersion.Major -eq 24 -and $nodeVersion -ge [version]'24.5') -or
  ($nodeVersion.Major -eq 22 -and $nodeVersion -ge [version]'22.21')
if (-not $supportsProxyEnvironment) {
  throw 'The Windows PAC launcher requires Node 24.5+ or 22.21+.'
}

$systemProxy = [System.Net.WebRequest]::GetSystemWebProxy()
$externalTargets = @(
  'https://api.github.com/',
  'https://api.figma.com/v1/',
  'https://analyticsdata.googleapis.com/',
  'https://oauth2.googleapis.com/token'
)
$proxyRoutes = foreach ($target in $externalTargets) {
  $uri = [Uri]$target
  $route = $systemProxy.GetProxy($uri)
  if ($systemProxy.IsBypassed($uri) -or $route -eq $uri) {
    throw "Windows PAC did not provide a proxy route for $($uri.Host)."
  }
  $route
}

$distinctRoutes = @($proxyRoutes | ForEach-Object { $_.AbsoluteUri.TrimEnd('/') } | Select-Object -Unique)
if ($distinctRoutes.Count -ne 1) {
  throw 'The Windows PAC selects different proxies for the dashboard APIs; one Node proxy cannot represent this policy.'
}
$proxyUri = [Uri]$proxyRoutes[0]
if ($proxyUri.Scheme -notin @('http', 'https')) {
  throw "Unsupported Windows proxy scheme: $($proxyUri.Scheme)."
}

$proxySocket = [System.Net.Sockets.TcpClient]::new()
try {
  $connect = $proxySocket.ConnectAsync($proxyUri.Host, $proxyUri.Port)
  if (-not $connect.Wait(3000) -or -not $proxySocket.Connected) {
    throw "The configured proxy at $($proxyUri.Host):$($proxyUri.Port) is not reachable."
  }
} finally {
  $proxySocket.Dispose()
}

$directHosts = [System.Collections.Generic.List[string]]::new()
$directHosts.Add('localhost')
$directHosts.Add('127.0.0.1')
$dotenvPath = Join-Path $repositoryRoot '.env'
if (Test-Path $dotenvPath) {
  foreach ($line in Get-Content $dotenvPath) {
    if ($line -match '^\s*(JSM_BASE_URL|JFROG_BASE_URL)\s*=\s*["'']?([^"''\s]+)') {
      try {
        $uri = [Uri]$Matches[2]
        if ($systemProxy.IsBypassed($uri) -and -not $directHosts.Contains($uri.Host)) {
          $directHosts.Add($uri.Host)
        }
      } catch {
        throw "Could not resolve the PAC route for $($Matches[1])."
      }
    }
  }
}

$proxyAddress = '{0}://{1}:{2}' -f $proxyUri.Scheme, $proxyUri.Host, $proxyUri.Port
$env:NODE_USE_ENV_PROXY = '1'
$env:NODE_USE_SYSTEM_CA = '1'
$env:HTTP_PROXY = $proxyAddress
$env:HTTPS_PROXY = $proxyAddress
$env:NO_PROXY = $directHosts -join ','

Write-Output "Starting Quartz Dashboard with the Windows PAC route at $($proxyUri.Host):$($proxyUri.Port)."
Write-Output "Direct-routing exclusions: $($env:NO_PROXY)"
& yarn.cmd dev
exit $LASTEXITCODE
