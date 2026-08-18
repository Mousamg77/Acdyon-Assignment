# DECISIONS.md

## 1. Technology Choices
- **Framework**: React with Vite. React is the industry standard for UI components, while Vite provides an instantly fast local dev server and optimized production builds. 
- **Styling**: Tailwind CSS. Tailwind enables rapid iteration and ensures absolute control over responsive breakpoints (390px mobile to 1440px desktop) without writing scattered custom CSS. The design system uses highly curated `brand` colors and the modern "Inter" typeface.
- **Animations**: Framer Motion. As requested, one *tasteful* micro-interaction was added: The Dashboard preview gracefully fades and slides up on page load, earning its keep by focusing the user's attention onto the core value proposition (the product UI mock).
- **Icons**: Lucide React. Simple, clean, and consistent vector icons.

## 2. Design & Architecture Patterns
- **Component-Driven Organization**: The components are clearly decoupled in `src/components/` (`Navbar`, `Hero`, `DashboardPreview`, `Features`, `ProductShowcase`, `CTA`, `Footer`). This keeps `App.jsx` extremely clean and allows easy explanation in an interview setup.
- **Honest Mockups over Fake Testimonials**: Instead of using fabricated user numbers, I built `DashboardPreview.jsx` to showcase a "realistic" UI mock of what DevFlow looks like. Similarly, `ProductShowcase.jsx` uses simulated interactivity via React state without inventing fake metrics.
- **Light Theme Exclusivity**: The instructions warned against a "half-baked" dark mode. Rather than providing a subpar toggle, I dedicated all attention natively to a highly polished, aesthetic Light Theme with a 1440px max-width boundary. (Note: Only CTA section is inverted to dark for visual break and emphasis).

## 3. Handling Specific Constraints
- **Responsive Behavior**: Tested at 390px mobile (where `Navbar` switches to a hamburger menu using state, and multi-column grids gracefully degrade to single columns). Tested at 1440px to ensure the app doesn't stretch infinitely (relying on `max-w-7xl mx-auto`).
- **Smooth Interaction (Easter Egg)**: I added a click tracker to the `Navbar` logo. Clicking it 5 times reveals a hidden Framer Motion toast message, satisfying the bonus requirement securely.
- **No Horizontal Scroll**: `overflow-x-hidden` is enforced on the `body` tag in `index.css` to comprehensively prevent horizontal jitter on mobile devices.
