# Design Guidelines: Luxury Salon & Spa Website

## Design Approach

**Reference-Based Approach**: Drawing inspiration from premium wellness brands like Glossier, Aesop, and high-end spa websites that emphasize tranquility, elegance, and sophisticated simplicity. The design should evoke feelings of relaxation, luxury, and trust through soft aesthetics, generous spacing, and refined typography.

## Typography System

**Font Families**:
- Primary (Headings): 'Playfair Display' or 'Cormorant Garamond' (serif, elegant, premium feel)
- Secondary (Body): 'Inter' or 'DM Sans' (clean, modern, highly legible)

**Hierarchy**:
- Hero Headlines: text-5xl to text-7xl, font-light to font-normal
- Section Titles: text-3xl to text-4xl, font-light with subtle letter-spacing
- Subheadings: text-xl to text-2xl, font-medium
- Body Text: text-base to text-lg, font-normal, leading-relaxed
- Small Text/Captions: text-sm, slightly reduced opacity

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, and 24 for consistent rhythm (e.g., p-8, mb-12, gap-6).

**Section Padding**: py-16 to py-24 on desktop, py-12 to py-16 on mobile.

**Container Widths**: max-w-7xl for most sections, max-w-4xl for centered content blocks, max-w-prose for text-heavy content.

## Page-Specific Design Specifications

### Home Page
**Hero Section**: Full-viewport height (min-h-screen) with high-quality spa interior or treatment background image. Overlay with soft gradient for text readability. Centered layout with elegant headline, supporting tagline, and prominent "Book Appointment" CTA with backdrop blur (backdrop-blur-sm bg-white/30).

**Featured Services**: Grid layout (grid-cols-1 md:grid-cols-3 lg:grid-cols-5) with service cards featuring subtle shadow, rounded corners (rounded-2xl), hover lift effect. Each card: icon/image, service name, brief 1-line description.

**Why Choose Us**: 3-column grid (md:grid-cols-3) with icon + title + description pattern. Icons should be large and minimal.

**Testimonials**: 2-column grid (md:grid-cols-2) or horizontal scroll carousel on mobile. Include client name, service received, rating stars, and quoted testimonial in elegant card format.

### About Page
**Story Section**: Two-column layout (md:grid-cols-2) - left side with compelling narrative text, right side with salon interior or welcoming image.

**Team Section**: Masonry-style or even grid (grid-cols-2 md:grid-cols-3) showcasing 3-6 team members. Each card: professional headshot (rounded-full or rounded-2xl), name, role, brief bio. Subtle hover scale effect.

**Mission/Vision**: Full-width sections with centered text blocks, generous padding, separated by subtle dividers or whitespace.

### Services Page
**Service Listings**: Alternating left-right image-text layout or consistent grid (md:grid-cols-2 lg:grid-cols-3). Each service card: high-quality service image, service name, pricing prominently displayed, 2-3 line description, "Book Now" button with backdrop blur when over images.

### Gallery Page
**Before/After**: Comparison slider or side-by-side layout (grid-cols-1 md:grid-cols-2) for transformations. Label clearly with subtle badges.

**Interior Gallery**: Masonry grid (columns-2 md:columns-3) or standard grid with varied aspect ratios. Images should be lightbox-enabled with smooth transitions.

### Booking Page
**Form Layout**: Single centered column (max-w-2xl) with generous field spacing (space-y-6). Form fields grouped logically with subtle section dividers. Submit button prominent and full-width on mobile.

**Form Fields**: Large touch targets, rounded-lg inputs, soft shadows, clear labels above fields. Date/time picker should be calendar-style and intuitive.

### Contact Page
**Layout**: Two-column split (md:grid-cols-2) - left side with contact info, business hours, and CTAs; right side with embedded map taking full height.

**WhatsApp/Phone CTAs**: Large, prominent buttons with icons.

## Component Library

**Navbar**: Sticky, backdrop-blur with semi-transparent background. Logo left, menu items center/right, "Book Now" CTA button. Mobile: hamburger menu with full-screen overlay.

**Footer**: Multi-column layout (grid-cols-1 md:grid-cols-4) with logo/tagline, quick links, services list, and contact info. Social icons with hover effects.

**Buttons**: Primary CTAs with soft shadows and rounded-full or rounded-lg. When overlaying images: backdrop-blur-md with semi-transparent backgrounds. No complex hover states on blurred buttons.

**Cards**: Consistent rounded-2xl corners, subtle shadows (shadow-sm to shadow-md), generous padding (p-6 to p-8).

**WhatsApp Floating Button**: Fixed bottom-right (bottom-6 right-6), circular with icon, subtle pulse animation, high z-index.

## Images

**Hero Image**: Full-width, high-quality spa treatment room or serene salon interior. Professional, calming, premium aesthetic.

**Service Images**: Close-up shots of specific services (facial treatment, hair styling, massage, etc.). Professional photography with soft, natural lighting.

**Team Photos**: Professional headshots with neutral or salon-interior backgrounds. Consistent styling across all team members.

**Gallery Images**: Mix of before/after client transformations and beautiful salon interior shots showcasing ambiance, treatment rooms, and facilities.

**About Page Image**: Welcoming salon entrance or owner/team in action, conveying warmth and professionalism.

## Animations

**Minimal & Purposeful**: Fade-in on scroll for section reveals (opacity-0 to opacity-100). Gentle hover lift (hover:scale-105 transition-transform) on cards. Smooth page transitions between routes. Avoid excessive motion.

## Accessibility & Polish

- Maintain WCAG AA contrast ratios despite soft aesthetics
- All interactive elements have clear focus states
- Form inputs have proper labels and error states
- Smooth scroll behavior (scroll-smooth class on html)
- Loading states for booking form submission
- Success/error messages clearly styled and positioned