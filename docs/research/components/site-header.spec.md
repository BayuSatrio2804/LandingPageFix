# SiteHeader specification

## Overview
- Target file: `src/components/layout/SiteHeader.tsx`
- Screenshot: `docs/design-references/header-hero.png`
- Interaction model: fixed, hover-driven desktop, click-driven mobile

## DOM structure
Fixed header with desktop navigation and contact lists. Mobile contains wordmark and menu button plus fullscreen menu.

## Computed styles
- Header: fixed, top 0, width 100%, transparent, foreground white on hero, z-index 100.
- Desktop gutter: 6.667vw. Navigation font 14.4px/14.4px, GT America Extended, 500.
- Nav item padding: 3.99px 7.99px.
- Hover background: rgba(255,255,255,.15); transform from none to translateY(-23.98px).
- Mobile trigger at 390px: left 327px, top 19px, 38px by 34px.

## States and behaviors
- Anchor click uses Lenis and updates hash.
- Mobile menu fixed 100vw by 100dvh, z-index 98.
- Mobile menu content padding-inline 25.16px; large rows right aligned.
- Escape, menu button, and navigation click close menu.

## Text
About; Our Fleet; Advantages; Global; info@jeskojets.com; +971 54 432 5050.

## Responsive
Desktop navigation visible above 767px. Mobile menu visible at 767px and below.

