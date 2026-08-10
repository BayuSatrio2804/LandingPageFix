# Page topology

Reference: https://jeskojets.com/
Desktop viewport: 1440 by 900
Measured desktop document height: 10,896px

## Global layers

- `.transition-wrapper`: full document wrapper, 10,896px.
- Header: fixed above page scenes. Desktop shows anchor links and contact links. Mobile shows logo and menu trigger.
- `.btn-cta`: fixed booking control near viewport bottom.
- Booking and mobile-menu overlays: fixed viewport layers above all content.
- HTML has `lenis`; source loads GSAP, ScrollTrigger, CustomEase, SplitText, Lenis, Barba, Lottie, and Globe.gl.

## Ordered sections

1. Header and hero
   - DOM: `#hero.section.clip > .hero_scroll-area > .hero-w`
   - Top: 0px
   - Height: 2,700px, equal to 300vh at desktop reference
   - Sticky stage: 900px
   - Model: scroll-driven
   - Layers: cabin back, exterior sky, window frame, two knob images, foreground-over image, text, scroll cue, booking CTA

2. About and sky transition
   - Flow section top: 2,700px
   - Measured content height: 1,145px
   - About anchor: `#about`
   - Model: scroll reveal inside the combined 4,500px intro area
   - Content: company statement, brand lockup, four feature blocks
   - Background: tall sky image plus repeated cloud layer and gradient overlays

3. Fleet journey
   - DOM: `#flight.section.clip > .jet_scroll-area`
   - Top: 3,600px
   - Height: 3,600px, equal to 400vh
   - Model: scroll-driven sticky sequence
   - Content: Fly the Legacy, Fly in Luxury, Gulfstream 650ER copy, jet reveal

4. Aircraft specifications
   - Embedded in the final fleet stage
   - Desktop grid: statistics left, blueprint center, description right
   - Mobile order: jet, identity, blueprint, description, statistics
   - Model: scroll reveal, otherwise static

5. Benefits
   - DOM: `#benefits.section`
   - Top: 7,200px
   - Height: 900px, equal to 100vh
   - Model: desktop state choreography tied to scroll/section progress; mobile renders all four cards sequentially
   - States: Pets, 24/7 availability, Onboard services, Efficient

6. Flight data strip
   - DOM: `#data.section`
   - Top: 8,100px
   - Height: 96px
   - Model: static except live Dubai time
   - Content: 174 countries, Dubai base, local time

7. Global journey
   - DOM: `#global.section.clip > .globe_scroll-area`
   - Top: 8,196px
   - Height: 2,700px, equal to 300vh
   - Model: scroll-driven sticky scene with interactive WebGL globe on desktop
   - Mobile: static globe image
   - Content: Fly anywhere, 32 cities, 5K+ fact card

8. Footer
   - `.globe-bot-w` is positioned within final global stage
   - Desktop measured top: 10,416px
   - Model: static with link hover transitions
   - Content: closing statement, inquiries, privacy, credit, copyright

9. Booking overlay
   - `.pop-up_cta`
   - Fixed 100vw by 100dvh, z-index 999
   - Model: click-driven
   - Desktop modal anchors to bottom with 60px side margins
   - Fields: name, email, phone, arriving, consent checkbox

10. Mobile menu overlay
    - `.pop-up_menu`
    - Fixed 100vw by 100dvh, z-index 98
    - Model: click-driven
    - Links: About, Our Fleet, Advantages, Global, email, phone

