# OceanSphere Shipping & Logistics - Design Guidelines

## Design Approach

**Selected Approach: Hybrid (Reference-Based + Professional B2B System)**

This B2B logistics platform combines inspiration from professional service websites (Maersk's trust-building approach, Flexport's modern logistics UI, Hapag-Lloyd's information architecture) with systematic design principles for enterprise credibility. The design prioritizes trust, expertise demonstration, and conversion-focused layouts for freight forwarding professionals.

**Core Design Principles:**
- Authority & Expertise: Design communicates 26+ years of industry leadership
- Conversion-Focused: Clear paths to contact and enquiry actions
- Information Clarity: Complex shipping data presented accessibly
- Global Professionalism: International B2B aesthetic with local credibility

---

## Typography System

**Primary Font: Futura**
- Headings (H1): Bold, 48-56px desktop / 32-40px mobile
- Headings (H2): Bold, 36-42px desktop / 28-32px mobile
- Headings (H3): Medium, 24-28px desktop / 20-24px mobile
- Body Large: Book, 18-20px (hero subtext, key messages)
- Body Regular: Book, 16px (primary content)
- Body Small: Book, 14px (supporting text, captions)

**Secondary Font: Facundo**
- Used for distinctive accent text: stats/numbers, call-out quotes, section labels
- Decorative headings in About/Story sections for personality
- Large display numbers: 64-72px for statistics (100+ years experience)

**Line Heights:**
- Headings: 1.2-1.3
- Body text: 1.6-1.7 for readability

---

## Layout System

**Spacing Primitives (Tailwind units):**
- Core spacing set: 4, 6, 8, 12, 16, 20, 24, 32
- Component padding: p-6, p-8 (cards/containers)
- Section spacing: py-16, py-20, py-24 (vertical rhythm)
- Element gaps: gap-4, gap-6, gap-8 (grids/flexbox)
- Container margins: mx-auto with max-w-7xl

**Grid System:**
- Main container: max-w-7xl for content sections
- Reading content: max-w-4xl for text-heavy pages (About, Blogs)
- Full-width sections: w-full for heroes, CTAs, footers

**Responsive Breakpoints:**
- Mobile-first approach
- Single column mobile, 2-column tablet (md:), 3-4 column desktop (lg:)

---

## Component Library

### Navigation
**Desktop Header:**
- Sticky navigation with transparent-to-solid scroll transition
- Logo left, primary nav center, CTA buttons right (Contact + Get Quote)
- Links: NVOCC Services | Projects & ODC | About Us | Case Studies | Resources | Careers
- Social icons (LinkedIn, Instagram, Facebook) in header or footer
- Phone and email prominently displayed in top bar

**Mobile Navigation:**
- Hamburger menu with full-screen overlay
- Large, touch-friendly links
- Contact information at bottom of mobile menu

### Hero Sections
**Landing Page Hero:**
- Full-width image showing container ships, port operations, or logistics in action
- Overlaid heading with blurred-background buttons
- H1: "Customized Shipping Solutions for Projects & ODCs"
- Subheading emphasizing 26+ years expertise and global reach
- Dual CTA: Primary "Request Quote" + Secondary "View Services"
- Trust indicators below fold: "100+ Years Combined Experience" | "Global Shipping Network" | "24/7 Support"

**Images for Hero Sections:**
- Landing: Wide-angle container port with stacked containers and cranes (professional, high-quality)
- Services pages: Specific imagery (container loading, vessel operations, ODC transport)
- About Us: Team/office imagery or Feroz in professional setting

### Service Cards
**Grid Layout (3-column desktop, 2-column tablet, 1-column mobile):**
- Icon top-left (shipping icons from Heroicons or Font Awesome)
- Service title (H3, Futura Bold)
- 2-3 sentence description
- "Learn More" link with arrow
- Subtle hover elevation effect

**Six Core Services:**
1. NVOCC & Freight Forwarding
2. Multimodal Logistics & Cargo Handling
3. Container Leasing & Management
4. Vessel Husbanding & Stevedoring
5. End-to-End Supply Chain Solutions
6. Strategic Partnerships & Global Expansion

### About Us / Story Section
**Layout:**
- Split-screen desktop layout (text left, image right)
- Narrative timeline highlighting key milestones
- Feroz's biography in distinguished card/panel with professional photo
- "100+ Years Combined Experience" featured prominently with Facundo font
- Company values/principles in icon grid below story

### Case Studies Gallery
**Masonry-style Grid:**
- Mix of images and videos from live projects
- Hover overlay with project details (client, cargo type, route)
- Lightbox/modal for full-size viewing
- Filter by cargo type: Projects | ODC | Break Bulk | Container | RORO
- "Coming Soon" placeholder for future case studies

### Contact Form (Standard)
**Fields:**
- Name, Email, Mobile/Phone, Company Name, Designation, Message
- Single column layout, clear labels above inputs
- Prominent "Send Message" button
- Contact information sidebar: Phone numbers, emails, office hours
- Google Maps integration showing office location

### Enquiry Form (Shipping-Specific)
**Two-Column Layout (desktop):**
Left Column:
- Name, Email, Mobile/Phone, Company Name, Designation

Right Column:
- POL (Port of Loading), POD (Port of Destination)
- Size/Type of Equipment (dropdown)
- IG/OOG (In Gauge / Out of Gauge - radio buttons)
- Dimensions (conditional, shows if OOG selected)
- Cargo Weight
- File attachment for specs/drawings

**CTA:** "Request Detailed Quote"

### FAQ Section
**Accordion-style:**
- Questions organized by category: Shipping Basics | NVOCC Services | Projects & ODC | Documentation | Pricing
- 8-12 common questions
- Expandable answers with smooth animation
- "Still have questions? Contact us" CTA at bottom

### Blog/Resources
**Card-based Grid (3-column):**
- Featured image top
- Category tag, publish date
- Title (H3), excerpt (2-3 lines)
- "Read More" link
- Sidebar with categories, recent posts, newsletter signup

### Footer
**Four-Column Layout (desktop):**
1. Company Info: Logo, tagline, brief description
2. Quick Links: Services, About, Case Studies, Careers, Contact
3. Services: Direct links to all six service categories
4. Contact: Phone (main + landline), Emails, Address, Social media icons

**Bottom Bar:**
- Copyright, Privacy Policy, Terms of Service links
- "Proudly serving global shipping since [founding year]"

### Statistics/Trust Section
**4-Column Grid:**
- 26+ Years Experience
- 100+ Years Combined Expertise
- [X] Global Partnerships
- [X] Projects Completed
(Use Facundo for large numbers, Futura for labels)

### CTA Sections
**Throughout site:**
- Full-width sections with magenta/coral gradient backgrounds
- White text, contrasting CTA buttons
- "Ready to ship with confidence? Get your custom quote today"
- Dual CTAs: "Request Quote" + "Speak with Expert"

---

## Interaction Patterns

**Buttons:**
- Primary: Solid fill with blur backdrop when over images
- Secondary: Outline style
- States: Default, hover (subtle elevation), active (slight scale-down)
- No custom hover animations for blurred-background buttons

**Links:**
- Underline on hover for text links
- Color shift for navigation links
- Arrow icons for "Learn More" / "Read More" links

**Cards:**
- Subtle shadow on hover (elevation increase)
- Smooth transitions (200-300ms)
- Border or subtle outline in resting state

**Forms:**
- Focus states with border color change
- Inline validation (green check / red error)
- Disabled state for submit until valid
- Success message with animation post-submission

**Scroll Behaviors:**
- Sticky navigation with background fill on scroll
- Fade-in animations for sections (minimal, tasteful)
- Smooth scroll for anchor links

---

## Page-Specific Layouts

### Landing Page Structure:
1. Hero with background image and blurred-button CTAs
2. Trust indicators bar (stats)
3. Services overview (6-card grid)
4. About preview (text + image split)
5. Case studies teaser (3 featured projects)
6. CTA section
7. Footer

### Services Page:
- Hero with service-specific imagery
- Overview paragraph
- Detailed service cards (one per service type)
- Process timeline/steps
- Related case studies
- CTA to enquiry form

### About Us Page:
- Company story with timeline
- Feroz's biography (featured prominently)
- Team values/principles
- Advisor experience highlight
- Career opportunities teaser
- CTA section

### Case Studies Page:
- Filter/category navigation
- Masonry grid of project images/videos
- Modal/lightbox for details
- Pagination or load more

### Resources/Blog:
- Hero with search functionality
- Featured article (large card)
- Article grid (3-column)
- Sidebar with categories/tags
- Newsletter signup

### Contact/Enquiry Pages:
- Split layout (form + info/map)
- Clear field labels and validation
- File upload for enquiry form (drag-drop interface)
- Success state with next steps

---

## Images

**Hero Image:** Large, professional photograph of container port operations - aerial or wide-angle view showing shipping containers, cranes, and vessels. Should convey scale, professionalism, and global operations. High-quality, well-lit, showcasing modern logistics infrastructure.

**About Section Image:** Professional photograph of Feroz or office environment showing team collaboration, modern workspace with shipping documentation/screens visible.

**Service Page Images:** Specific to each service - container loading, ODC transport, vessel at port, warehouse operations, customs documentation process.

**Case Study Images:** Real project photographs showing actual cargo, loading operations, specialized equipment for ODC projects.

**All images:** Professional quality, well-composed, authentic (not overly stock-photo styled), conveying expertise and scale.

---

**Critical Implementation Notes:**
- Multi-column layouts for services (3-col), case studies (masonry), blog (3-col), footer (4-col)
- Single column for forms, about narrative, detailed service descriptions
- Generous vertical spacing (py-20 to py-24) between sections
- Hero sections at 80vh, content sections natural height based on content
- Consistent card design language across services, blogs, and case studies
- Accessibility: WCAG AA compliant, keyboard navigation, ARIA labels on forms