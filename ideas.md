# SITY Creative Agency — Design Direction

## Three Initial Approaches

### Theme Name: Coral Editorial
Very light editorial layouts with oversized typography, photographic storytelling, and sharp vermilion accents inspired by Mozambique's coastline and creative energy.

**Probability:** 0.07

### Theme Name: Signal Orange
A bold, high-contrast art-direction system pairing an ink-black canvas with orange signal blocks and kinetic motion cues for an unmistakably cinematic presence.

**Probability:** 0.03

### Theme Name: White Studio
A restrained, gallery-like white studio with generous whitespace, warm orange details, and a quiet confidence built around craft, clarity, and premium production.

**Probability:** 0.09

## Chosen Approach: Coral Editorial

### Design Movement
Contemporary editorial minimalism with references to Swiss typography, modernist art direction, and the expressive pacing of film title cards.

### Core Principles
1. **Editorial hierarchy:** typography should do most of the navigation and storytelling work.
2. **Warm precision:** white space and strict alignment create calm; vermilion orange injects energy without becoming decorative noise.
3. **Image as evidence:** photography and motion stills appear as authored work, never generic filler.
4. **Mozambican point of view:** language, places, light, people, and cultural references should make the studio feel local and globally capable.

### Color Philosophy
The base is a warm almost-white, chosen to feel like a studio wall rather than a digital canvas. SITY orange is used as an ownable signal color: it carries the recognizable heat of the supplied logo, evokes Maputo light and sunset, and creates clear action moments. Charcoal replaces pure black for a more editorial, less harsh reading experience.

### Layout Paradigm
Use an asymmetric magazine structure: a narrow vertical rail for section markers, offset content columns, editorial image crops, and full-bleed orange interludes. Avoid overly centered hero stacks; let the page read like a sequence of frames.

### Signature Elements
- A slim orange vertical line that acts like a film timeline and section marker.
- Numbered project labels and small production metadata in uppercase mono text.
- Circular crop details and soft grain textures that nod to the supplied logo without copying it literally.

### Interaction Philosophy
Interactions should feel like editing: quick, intentional, and revealing. Hover states expose a second frame, filtering changes the cut, and booking steps make the next action obvious without clutter.

### Animation
Use 180–260ms ease-out transitions for buttons, nav, cards, and filters. Hero text enters with a slight vertical offset and staggered timing; project images lift and subtly scale on hover; the booking drawer enters from the side like a production slate. Respect prefers-reduced-motion and avoid continuous decorative animation.

### Typography System
Display: **Space Grotesk** in 500–700 for headlines, chosen for geometric confidence and compact rhythm. Body: **DM Sans** in 400–500 for readable, contemporary copy. Metadata: **IBM Plex Mono** in 500, uppercase, with generous tracking. Headlines are tight and editorial; body copy is capped at comfortable line lengths.

### Brand Essence
SITY is the Maputo-born creative studio making films, campaigns, and visual identities for brands that want to move culture forward.

**Personality:** observant, expressive, exacting.

### Brand Voice
Headlines are concise and directional. CTAs feel like invitations into the work, not generic conversion prompts. Microcopy is warm, specific, and quietly confident.

Example headline: **Stories with a pulse.**

Example CTA: **Bring us the brief.**

### Wordmark & Logo
Use the supplied Sity logo as the primary mark in the navigation and footer. Pair it with a compact circular favicon treatment derived from the logo's white orb and orange field. Do not redraw the wordmark in a default font.

### Signature Brand Color
**SITY Vermilion — #F04423**, used in orange blocks, active states, buttons, and project metadata.

## Implementation Notes

This is a static frontend experience. Appointment booking will be implemented as a dynamic client-side flow with validation, date/time selection, service selection, and a confirmation state; it will not persist to a backend until a future full-stack upgrade.
