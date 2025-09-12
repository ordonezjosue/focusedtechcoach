# NextStep Tech Coaching - Design Guidelines

## Design Approach: Reference-Based (Inspired by Modern EdTech/Coaching Platforms)

**Selected References**: Linear's clean interface, Notion's content hierarchy, and Stripe's professional trust signals
**Rationale**: Tech coaching requires credibility and clarity - users need to quickly assess expertise and value proposition

## Core Design Elements

### A. Color Palette
**Primary Brand Colors:**
- Deep Navy: 220 85% 15% (main brand, headers, CTAs)
- Tech Blue: 210 100% 50% (accent, links, interactive elements)

**Supporting Colors:**
- Warm Gray: 210 5% 95% (light backgrounds)
- Soft White: 0 0% 98% (primary backgrounds)
- Success Green: 142 70% 45% (testimonials, achievements)
- Charcoal: 220 15% 25% (body text)

**Dark Mode:**
- Background: 220 25% 8%
- Surface: 220 15% 12%
- Text Primary: 0 0% 95%
- Text Secondary: 0 0% 70%

### B. Typography
**Primary**: Inter (Google Fonts) - clean, professional, excellent readability
**Accent**: JetBrains Mono (code snippets, technical details)

**Hierarchy:**
- H1: 48px/56px, font-weight 700
- H2: 36px/44px, font-weight 600
- H3: 24px/32px, font-weight 600
- Body: 16px/24px, font-weight 400
- Small: 14px/20px, font-weight 400

### C. Layout System
**Spacing Primitives**: Tailwind units of 4, 8, 16, 24 (p-4, m-8, gap-16, py-24)
**Container**: Max-width 1200px, responsive padding
**Grid**: 12-column system with 24px gutters

### D. Component Library

**Navigation:**
- Clean horizontal header with subtle shadow
- Logo left, navigation center, CTA button right
- Mobile: hamburger menu with slide-out drawer

**Hero Section:**
- Large typography with gradient text treatment
- Prominent CTA buttons (solid primary + outline secondary)
- Background: Subtle gradient overlay on tech-themed imagery
- Trust indicators: Years of experience, student count

**Content Sections:**
- Card-based layouts with subtle borders and shadows
- Alternating left/right content blocks
- Testimonial cards with profile photos and company logos
- Service cards with icons and clear descriptions

**Forms:**
- Clean, minimal styling with focus states
- Floating labels or clear placeholder text
- Consistent button styling matching brand colors

**CTAs:**
- Primary: Solid buttons with the deep navy background
- Secondary: Outline buttons with transparent background and blurred backdrop when over images
- Consistent sizing and spacing

### E. Content Strategy

**Landing Page Structure (4 sections maximum):**
1. **Hero**: Value proposition, credibility markers, primary CTA
2. **Services/Approach**: 3-4 key coaching areas with brief descriptions
3. **Social Proof**: Client testimonials and success metrics
4. **Contact/CTA**: Final conversion opportunity with contact form

**Key Messaging Focus:**
- Technical expertise and real-world experience
- Personalized coaching approach
- Proven track record with quantifiable results
- Clear next steps for potential clients

## Images
- **Hero Image**: Yes - large background image showing modern tech workspace or coaching session (professional photography style)
- **Service Icons**: Simple, consistent icon set for different coaching areas
- **Testimonial Photos**: Professional headshots of clients
- **About Section**: Professional photo of the coach in tech environment

## Gradients
**Appropriate Usage:**
- Hero background overlay: Navy to transparent
- Button hover states: Subtle lightening effect
- Section dividers: Very subtle gray gradients

**Suggested Colors:**
- Primary gradient: 220 85% 15% to 220 85% 25%
- Hero overlay: 220 85% 15% to transparent

This design approach balances professional credibility with modern web aesthetics, ensuring the coaching service appears trustworthy while remaining approachable for tech professionals seeking career guidance.