# Central Valley Helping Hands Website Build Brief

You are building a polished landing page for **Central Valley Helping Hands** in an empty Next.js App Router project with shadcn/ui already installed.

Do not start coding immediately.

First inspect the provided logo and visual reference images. Then create a short visual analysis. After that, build the website.

---

## Required First Step: Review Images Before Coding

Before writing code, inspect all provided images and create a short visual analysis.

You must summarize:

1. What colors appear most often
2. What typography style the references use
3. What layout patterns repeat
4. What section ideas are shown
5. What should be avoided
6. How the Central Valley Helping Hands logo should influence the site design

Do not start building components until this visual analysis is complete.

The final website should look inspired by the references, not copied.

---

## Brand

Name: **Central Valley Helping Hands**

Tagline: **Supporting Our Community**

Core message:

Central Valley Helping Hands is dedicated to selfless service and supporting the community. The group believes in humanity above all: no religion, no race, no differences. Everyone is welcome with one shared purpose: to help those in need and make a positive local impact.

Use this quote somewhere on the site:

> “Helping hands are better than praying lips.”

Main ideas to communicate:

- Humanity first
- Neighbors helping neighbors
- Service without barriers
- Kindness
- Compassion
- Unity
- Local Central Valley impact
- Everyone is welcome
- Helping families and individuals in need

---

## Logo Direction

Use the provided Central Valley Helping Hands logo as the visual anchor.

The logo includes:

- Hands
- Sunrise
- Farmland / valley
- River / water
- Green, blue, orange, and yellow tones
- Community-centered feeling

The website should pull from this palette and feel warm, local, trustworthy, and human.

---

## Design Direction

Visual style:

- Premium community nonprofit website
- Clean off-white background
- Earthy green sections
- Deep blue and orange accents from the logo
- Big editorial typography
- Rounded cards
- Strong whitespace
- Warm community imagery
- Stats sections
- Contact form with friendly layout
- Gallery-style community moments
- Strong join/donate CTA sections

The site should feel like a local community movement, not a generic charity template and not a SaaS landing page.

Reference inspiration:

- Neighborly-style community layout
- OnEarth-style environmental/nonprofit layout
- Large typography
- Off-white backgrounds
- Rounded cards
- Green/earth sections
- Bold community-focused CTAs
- Image-led sections
- Clean nav

---

## Color Palette

Use these colors:

````css
--cv-blue: #0B4F9C;
--cv-orange: #F97316;
--cv-green: #4F6F1F;
--cv-light-green: #B6F542;
--cv-off-white: #FAFAF1;
--cv-black: #050505;
--cv-muted: #6B7280;
Create this file in your project root:

```txt
CODEX_BRIEF.md
````

Paste this whole thing inside it.

````md
# Central Valley Helping Hands Website Build Brief

You are building a polished landing page for **Central Valley Helping Hands** in an empty Next.js App Router project with shadcn/ui already installed.

Do not start coding immediately.

First inspect the provided logo and visual reference images. Then create a short visual analysis. After that, build the website.

---

## Required First Step: Review Images Before Coding

Before writing code, inspect all provided images and create a short visual analysis.

You must summarize:

1. What colors appear most often
2. What typography style the references use
3. What layout patterns repeat
4. What section ideas are shown
5. What should be avoided
6. How the Central Valley Helping Hands logo should influence the site design

Do not start building components until this visual analysis is complete.

The final website should look inspired by the references, not copied.

---

## Brand

Name: **Central Valley Helping Hands**

Tagline: **Supporting Our Community**

Core message:

Central Valley Helping Hands is dedicated to selfless service and supporting the community. The group believes in humanity above all: no religion, no race, no differences. Everyone is welcome with one shared purpose: to help those in need and make a positive local impact.

Use this quote somewhere on the site:

> “Helping hands are better than praying lips.”

Main ideas to communicate:

- Humanity first
- Neighbors helping neighbors
- Service without barriers
- Kindness
- Compassion
- Unity
- Local Central Valley impact
- Everyone is welcome
- Helping families and individuals in need

---

## Logo Direction

Use the provided Central Valley Helping Hands logo as the visual anchor.

The logo includes:

- Hands
- Sunrise
- Farmland / valley
- River / water
- Green, blue, orange, and yellow tones
- Community-centered feeling

The website should pull from this palette and feel warm, local, trustworthy, and human.

---

## Design Direction

Visual style:

- Premium community nonprofit website
- Clean off-white background
- Earthy green sections
- Deep blue and orange accents from the logo
- Big editorial typography
- Rounded cards
- Strong whitespace
- Warm community imagery
- Stats sections
- Contact form with friendly layout
- Gallery-style community moments
- Strong join/donate CTA sections

The site should feel like a local community movement, not a generic charity template and not a SaaS landing page.

Reference inspiration:

- Neighborly-style community layout
- OnEarth-style environmental/nonprofit layout
- Large typography
- Off-white backgrounds
- Rounded cards
- Green/earth sections
- Bold community-focused CTAs
- Image-led sections
- Clean nav

---

## Color Palette

Use these colors:

```css
--cv-blue: #0b4f9c;
--cv-orange: #f97316;
--cv-green: #4f6f1f;
--cv-light-green: #b6f542;
--cv-off-white: #fafaf1;
--cv-black: #050505;
--cv-muted: #6b7280;
```
````

Usage:

- Off-white as main page background
- Green for deep section backgrounds
- Blue for brand accents and links
- Orange as a warm secondary accent
- Black for strong editorial typography
- Light green sparingly for small badges or highlights

---

## Fonts

Use:

- **Basic** as the main heading/brand font
- **Inter** as the secondary/body/UI font

Use Next.js font system:

```ts
import { Basic, Inter } from "next/font/google";
```

Set up CSS variables:

```ts
const basic = Basic({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-basic",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
```

In Tailwind v4 theme, map:

```css
--font-sans: var(--font-basic);
--font-heading: var(--font-basic);
--font-inter: var(--font-inter);
```

Use:

- `font-heading` for large headings and brand moments
- `font-inter` for nav links, buttons, body text, forms, labels, and UI

---

## Tech Stack

Use:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- lucide-react icons
- Framer Motion for subtle animation
- Next.js Image component where possible

Install missing packages if needed:

```bash
npm install framer-motion lucide-react
```

---

## Project Structure

Create this structure:

```txt
components/
  landing/
    nav.tsx
    hero.tsx
    mission-section.tsx
    impact-section.tsx
    how-it-works-section.tsx
    gallery-section.tsx
    join-cta-section.tsx
    contact-section.tsx
    footer.tsx
    section-badge.tsx
    stat-card.tsx
    feature-card.tsx
    site-logo.tsx
    local-seo-json-ld.tsx

app/
  layout.tsx
  page.tsx
  globals.css
```

Use existing shadcn components when helpful:

- Button
- Card
- Input
- Textarea
- Label

---

## Required Sections

### 1. Navbar

Build a responsive navbar.

Desktop:

- Logo/brand on left
- Links:
  - About
  - Mission
  - Impact
  - Join
  - Contact

- CTA button on right:
  - “Join Our Community”

Mobile:

- Logo/brand on left
- Hamburger button on right
- Full-screen or slide-down menu
- Smooth open/close animation
- Links stacked vertically
- CTA included

Nav should feel clean, rounded, and premium.

---

### 2. Hero

Large bold hero inspired by the references.

Badge above headline:

```txt
Humanity Above All
```

Hero headline:

```txt
Connecting People.
Building Community.
Serving Humanity.
```

Subcopy:

```txt
Central Valley Helping Hands is a Manteca-based movement of neighbors helping neighbors through kindness, compassion, and unity.
```

CTA buttons:

- Primary: “Join Our Community”
- Secondary: “Learn More”

Design requirements:

- Use off-white background
- Use huge editorial typography
- Use strong line-height and letter-spacing
- Add 2–3 floating image cards or abstract rounded shapes if images are available
- If no real images are available, use tasteful placeholders from `/public/images`
- Include subtle background contour lines or soft organic shapes
- Make it feel local and community-centered

Only one `<h1>` on the page. The hero headline should be the H1.

---

### 3. Mission Section

Headline:

```txt
Helping Hands, Stronger Communities
```

Body copy:

```txt
We believe service should have no barriers. No religion, no race, no differences — just people showing up for people.
```

Cards:

1. Kindness
   Description:
   “Small acts of care can bring real relief to people who need support.”

2. Compassion
   Description:
   “We lead with empathy and serve every person with dignity.”

3. Unity
   Description:
   “We bring neighbors together across backgrounds to support one shared community.”

Use lucide-react icons.

---

### 4. Local Impact Section

Use a deep green or deep blue background with subtle contour-line pattern.

Headline:

```txt
Local Service. Real Impact.
```

Body:

```txt
Based in Manteca and serving neighbors across the Central Valley, Central Valley Helping Hands brings people together to support families, individuals, and local communities throughout San Joaquin County and nearby cities like Lathrop, Stockton, Tracy, Ripon, and Modesto.
```

Stats:

- 850+ Community Members
- 120+ Acts of Service
- 50+ Local Families Supported
- 100% Humanity First

Use rounded stat cards or one full-width rounded stat band.

---

### 5. How It Works Section

Headline:

```txt
How Helping Hands Works
```

Steps:

1. Join the community
   “Become part of a local group built on humanity, kindness, and service.”

2. Find ways to help
   “Discover opportunities to give time, skills, supplies, or support.”

3. Show up and serve
   “Work with neighbors to help families and individuals in need.”

4. Bring smiles to others
   “Create real human impact through simple, selfless action.”

Use clean horizontal cards on desktop and stacked cards on mobile.

---

### 6. Community Gallery Section

Headline:

```txt
Moments From Our Community
```

Subcopy:

```txt
Every act of service tells a story. Together, we can bring hope, support, and smiles to the Central Valley.
```

Use image grid inspired by the references.

Use these image paths if images are available:

```txt
/public/images/community-1.jpg
/public/images/community-2.jpg
/public/images/community-3.jpg
/public/images/community-4.jpg
```

If images are missing, create graceful placeholder cards using gradients and simple labels, not broken images.

Image alt text examples:

- “Central Valley volunteers supporting a local community event”
- “Neighbors helping neighbors in Manteca California”
- “Community members serving families across San Joaquin County”
- “Volunteers bringing support to Central Valley families”

---

### 7. Join CTA Section

Headline:

```txt
Ready to Serve Your Community?
```

Body:

```txt
Whether you can give time, skills, resources, or support, your presence makes a difference.
```

Button:

```txt
Join Central Valley Helping Hands
```

Also include the quote:

```txt
“Helping hands are better than praying lips.”
```

Design:

- Large rounded green or blue card
- Strong CTA
- Warm and direct

---

### 8. Contact Section

Create a clean contact section inspired by the references.

Left side:

- Contact form inside rounded card

Fields:

- Full Name
- Email
- Message

Button:

```txt
Send a Message
```

Right side:

- Image or community card
- Contact text:

```txt
Have a question, idea, or someone who needs help? Reach out and we’ll connect with you.
```

Make this section feel warm and credible.

---

### 9. Footer

Include:

- Central Valley Helping Hands
- Supporting Our Community
- Quote: “Helping hands are better than praying lips.”
- Links:
  - About
  - Mission
  - Impact
  - Join
  - Contact

- Social placeholders
- Copyright

---

## SEO Requirements

Make the website locally SEO-friendly for:

- Central Valley Helping Hands
- Manteca community service
- Manteca volunteer group
- Manteca nonprofit community support
- Central Valley volunteer opportunities
- San Joaquin County community help
- Helping families in Manteca
- Neighbors helping neighbors in Manteca
- Community service in Lathrop, Stockton, Tracy, Ripon, Modesto, and surrounding Central Valley areas

Do not keyword-stuff. Use these terms naturally.

---

## Metadata

In `app/layout.tsx`, include strong metadata.

Title:

```txt
Central Valley Helping Hands | Community Service in Manteca, CA
```

Description:

```txt
Central Valley Helping Hands is a Manteca-based community service group bringing neighbors together through kindness, compassion, and unity. Join us to support families and individuals across Manteca, Lathrop, Stockton, Tracy, Ripon, Modesto, and the Central Valley.
```

Keywords:

```txt
Central Valley Helping Hands, Manteca community service, Manteca volunteer group, Central Valley volunteers, San Joaquin County community support, helping families in Manteca, Lathrop volunteers, Stockton community service, Tracy CA nonprofit, Ripon community support, Modesto volunteers, neighbors helping neighbors
```

Open Graph:

- title
- description
- siteName: Central Valley Helping Hands
- locale: en_US
- type: website

Twitter:

- card: summary_large_image
- title
- description

Add `metadataBase` if appropriate.

---

## Local SEO Copy

Naturally include this exact idea somewhere on the page:

```txt
Based in Manteca and serving neighbors across the Central Valley, Central Valley Helping Hands brings people together to support families, individuals, and local communities throughout San Joaquin County and nearby cities like Lathrop, Stockton, Tracy, Ripon, and Modesto.
```

---

## Semantic HTML Requirements

Use proper semantic HTML:

- One `<h1>` only
- Use `<h2>` for each major section
- Use `<h3>` for cards/subsections
- Use `<section>` tags with clear `id`s
- Use descriptive anchor text
- Use descriptive button text
- Use accessible image alt text
- Use `<footer>` for footer
- Use `<nav>` for navigation
- Use internal anchor links:
  - `#about`
  - `#mission`
  - `#impact`
  - `#join`
  - `#contact`

---

## Image SEO

Use Next.js `<Image />` where possible.

All images must include descriptive alt text.

Examples:

```txt
Central Valley Helping Hands logo with hands, farmland, river, and sunrise
Volunteers supporting a local Central Valley community event
Neighbors helping neighbors in Manteca California
Community members serving families across San Joaquin County
```

Do not leave empty alt text unless the image is purely decorative.

---

## Schema.org Structured Data

Create a component:

```txt
components/landing/local-seo-json-ld.tsx
```

Add JSON-LD structured data for a local nonprofit/community organization.

Use:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Central Valley Helping Hands",
  "slogan": "Supporting Our Community",
  "description": "Central Valley Helping Hands is a community service group based in Manteca, California, focused on neighbors helping neighbors through kindness, compassion, and unity.",
  "areaServed": [
    "Manteca",
    "Central Valley",
    "San Joaquin County",
    "Lathrop",
    "Stockton",
    "Tracy",
    "Ripon",
    "Modesto"
  ]
}
```

Render this JSON-LD on the homepage.

---

## Animation Direction

Use subtle animations only:

- Navbar fades/slides in
- Hero text fades up
- Cards fade up on scroll
- Buttons have small hover lift
- Mobile menu slides/fades in

Do not overdo animations.

---

## Responsiveness

Must look good on:

- Mobile
- Tablet
- Desktop
- Large desktop

Responsive behavior:

- Cards stack on mobile
- Navbar collapses on mobile
- Hero typography scales properly
- CTA buttons stack on small screens
- Gallery grid becomes one column on mobile
- Contact section stacks on mobile

---

## Build Order

Follow this order:

1. Inspect the provided screenshots and logo.
2. Write the visual analysis.
3. Set up fonts, metadata, and SEO.
4. Build the component structure.
5. Build the navbar.
6. Build the hero.
7. Build the remaining sections.
8. Add responsive styling.
9. Add animations.
10. Add structured data.
11. Final pass for accessibility and SEO.
12. Check for broken image paths and graceful fallbacks.

---

## Do Not Do

- Do not start coding before reviewing the visual references.
- Do not make the site look like a SaaS landing page.
- Do not use random neon gradients.
- Do not ignore the logo colors.
- Do not use more than one H1.
- Do not keyword-stuff SEO text.
- Do not use generic filler copy where brand copy is provided.
- Do not create broken image paths without fallback styling.
- Do not overuse stock photo cards.
- Do not make the page feel corporate or cold.
- Do not remove the humanity-first message.
- Do not remove the quote: “Helping hands are better than praying lips.”

---

## Final Output Expected

After building, provide:

1. A short summary of the visual analysis
2. A list of files created/edited
3. Any packages installed
4. Any image paths that need real files
5. Any remaining TODOs

````

Then your first Codex command should be:

```txt
Read CODEX_BRIEF.md fully. Inspect the logo and visual reference images first, write the required visual analysis, then build the landing page exactly following the brief. Do not start coding until the visual analysis is complete.
````
