# Metric dictionary

Implemented definitions, version 1.0.0, use only unique, nonempty response IDs. All rows sharing a duplicate ID are excluded. Results below the configured minimum number of valid responses are suppressed.

| ID | Business question and definition | Formula / numerator / denominator | Unit and grain | Sources, filters and missing values | Limits |
| --- | --- | --- | --- | --- | --- |
| nps | How likely are respondents to recommend Quartz? | 100 × (promoters − detractors) / valid responses; promoters 9–10, passives 7–8, detractors 0–6 | NPS points; aggregate survey responses | Explicit recommendation question on integer 0–10 scale; missing, invalid and duplicate-ID rows excluded | Sample is not necessarily representative; not a 5-point satisfaction score |
| satisfaction | How do respondents rate the explicitly mapped question? | Sum of valid scores / valid score count | Mean on configured scale; aggregate survey responses | Explicit numeric scale and question column; missing, out-of-range and duplicate-ID rows excluded | Ordinal mean is descriptive; never combine incompatible scales |

Both metrics report valid denominators, invalid and missing counts when not suppressed. If no valid observations exist, the metric is suppressed under the minimum size rule. An observed zero is a value, not missing data. Mapping the column, question type and scale is a business responsibility.

Not implemented: observed product adoption, eligible population and adoption rate; package/version coverage; Figma usage; declared adoption; quality and consistency; observed or declared efficiency; support volumes and delays; incident or visual-regression measures. Do not convert a perception into time saved or downloads into product counts. Do not calculate ROI without an agreed baseline and method. No global health score is defined.
