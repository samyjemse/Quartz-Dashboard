# @quartzds/websites
Version 1.0.0-beta.86

## Components

| Component | Description | Properties | Methods | Events | Slots |
| - | - | - | - | - | - |
| qds-segmented | | label, stretched | | | |
| qds-segmented-item | | disabled, icon-library, icon-name, icon-only, selected, size, text | | | |
| qds-web-accordion | | layer, level, single, tag | | qdsAccordionChange | |
| qds-web-accordion-item | | badge, badge-description, divider, is-expanded, text | | qdsAccordionItemCollapse | |
| qds-web-anchor | <qds-web-anchor> is an interactive element within the <qds-web-anchorbar> component that represents an individual heading or link corresponding to a specific content section on the page. | disabled, indicator-position, reference-id, selected, size, text | | qdsBlur, qdsFocus | |
| qds-web-anchorbar | `<qds-web-anchorbar>` is a secondary (on page) navigational component that represents an ordered list of clickable headings/links corresponding to the content sections on the page. It allows users to navigate directly to any of the sections on the same page. | orientation, size | | | |
| qds-web-block-article | | appearance, image-alt, image-sizes, image-src, image-type, importance, kicker, main-content-position, main-title, subtitle, title-tag, video-src | | | secondary, tags |
| qds-web-block-carousel | | block-type, indicator, interval, label | | | |
| qds-web-block-heading | | description, importance, kicker, layer, layout, main-title, padding-bottom, padding-inline, padding-top, subtitle, title-tag | | | cta |
| qds-web-block-hero | | description, description-list, href, image-alt, image-sizes, image-src, importance, kicker, main-title, size, subtitle, target, title-tag, video-autoplay, video-src | | | tags |
| qds-web-block-promo | | appearance, content-layout, content-position, description, description-list, image-alt, image-position, image-sizes, image-src, importance, kicker, main-title, size, subtitle, title-tag, video-autoplay, video-src | | | tags |
| qds-web-block-wrapper | | importance, layout, padding-bottom, padding-top | | | |
| qds-web-card | | appearance, aspect-ratio, checkbox-label, favorite-label, href, image-alt, image-display, image-sizes, image-src, importance, is-favorite, layout, selectable, selected, show-favorite, target, video-src | | qdsCheck, qdsFav | asset, footer, logo, tags |
| qds-web-carousel | | auto-scroll-speed, full-width, importance, indicator, indicator-position, interval, item-min-width, label | | qdsCarouselChange | |
| qds-web-carousel-item | | | | | |
| qds-web-footer | | alt-logo, copyright-year, href-copyright, href-logo, src-logo | | | cta, links, media, methods, subscription |
| qds-web-footer-cta | | cta-label, description, href, text | | | |
| qds-web-footer-media-item | | description, href, icon-lang, icon-library, icon-name | | | |
| qds-web-footer-method | | text | | | |
| qds-web-footer-method-item | | icon-alt, icon-lang, icon-library, icon-name | | | |
| qds-web-footer-subscription | | cta-label, disable-subscribe, input-label, input-placeholder, select-default-option, select-label, select-options, status, subtitle-feedback, text, title-feedback | | qdsSubmit | action |
| qds-web-header | | alt-brandlogo, alt-selogo, close-search-event, href-brandlogo, href-selogo, label-cancel, label-skip, src-brandlogo, src-selogo-mobile, src-selogo-web, type | closeSearch, openSearch | qdsNavItemClose | actions, cta, eyebrow, nav, overlay, search |
| qds-web-header-eyebrow | | always-visible | | | end, start |
| qds-web-header-old | | alt-brandlogo, href-brandlogo, href-impactlogo, href-selogo, label-cancel, label-skip, prevent-collapse, src-brandlogo, src-impactlogo, src-selogo-mobile, src-selogo-web | | qdsNavItemClose | actions, cta, eyebrow, nav, overlay, search |
| qds-web-logo | | href, image-alt, image-lang, image-src, target | | | |
| qds-web-media | | autoplay, button-size, image-alt, image-sizes, image-src, label-name, loading, loop, media-height, media-width, muted, open-modal, src-subtitles, subtitles-kind, subtitles-language, type, video-src | pause, play | | |
| qds-web-megamenu | | label, links | | qdsNavItemClose | side-links, side-nav |
| qds-web-megamenu-content | | description, href-title, item-id, selector-href, selector-target, selector-text, target, text | | qdsClick, qdsMegamenuItemClose, qdsNavItemClose, qdsNavItemOpen | banner, start |
| qds-web-megamenu-content-banner | | button-text, description, href, src, target, text | | qdsNavItemClose, qdsNavItemOpen | |
| qds-web-megamenu-item | | badge, badge-description, icon-library, icon-name, label, photo | | qdsMegamenuItemClose | |
| qds-web-megamenu-list | | item-min-width | | | |
| qds-web-megamenu-list-group | | | | | title |
| qds-web-megamenu-list-item | | href, icon-library, icon-name, photo, subtext, tag, target, text, title-link | | qdsNavItemClose, qdsNavItemOpen | |
| qds-web-nav | | | | | |
| qds-web-nav-item | | badge, badge-description, download, href, hreflang, icon-library, icon-name, label, referrerpolicy, rel, tag-label, target | | qdsBlur, qdsClick, qdsFocus, qdsHover, qdsNavItemClose, qdsNavItemFocus, qdsNavItemOpen | |
| qds-web-pagination | | base-href, compressed, current-page, items-per-page, items-per-page-options, labels, show-range, total-items | | qdsPaginationChange | |
| qds-web-pagination-load-more | | chunks, compressed, current-page, items-per-page, labels, progress-bar, results-counter, total-items | | qdsPaginationChange | |
| qds-web-title-link | Do not use separately! Is a part of navigational components only! `<qds-web-title-link>` Ghost link is a hyperlink that is intentionally styled to be transparent or nearly invisible until it is interacted with, to reduce visual clutter while still providing access to additional content or actions. | disabled, href, icon-library, icon-name, size, tag, target, text | | qdsBlur, qdsFocus, qdsNavItemClose, qdsNavItemOpen | |
| qds-web-toolbar | | appearance | | | end, start |