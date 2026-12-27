
# ShankLabs — Design Guidelines

## Design Philosophy

ShankLabs must deliver a premium, modern, responsive,
accessible, and memorable digital experience.

Visual quality and animation quality are mandatory
requirements throughout every development phase.

## Core UI/UX Principles

- Clear visual hierarchy
- Consistent typography
- Intentional whitespace
- Strong readability
- Predictable navigation
- Responsive layouts
- Meaningful visual feedback
- Progressive enhancement
- Accessible interactions
- Minimal unnecessary complexity

## Design System

Use centralized design tokens for:

- Colors
- Typography
- Spacing
- Border radius
- Shadows
- Animation durations
- Animation easing
- Component states

Primary token location:

    frontend/src/styles/tokens.css

## Responsive Design

Use a mobile-first approach.

Initial Tailwind breakpoints:

| Breakpoint | Minimum Width |
|---|---|
| sm | 640px |
| md | 768px |
| lg | 1024px |
| xl | 1280px |
| 2xl | 1536px |

Layouts must also work between these breakpoints.

Avoid horizontal overflow and fixed-width layouts that
break on smaller screens.

## Theme System

Supported preferences:

- Dark
- Light
- System

Default preference: Dark.

Theme preferences are persisted locally.

Every component must support both visual themes.

## Component States

Where applicable, design and test:

- Default
- Hover
- Active
- Focus-visible
- Disabled
- Loading
- Success
- Error
- Empty

## Animation Philosophy

Animations must improve usability, provide feedback,
communicate hierarchy, or enhance the visual experience.

Avoid unnecessary motion that delays interaction.

## Animation Technologies

### CSS

Use for simple transitions and visual states.

### Motion

Primary animation library for:

- Microinteractions
- Component transitions
- Entrance animations
- Layout animations
- Scroll-triggered effects
- Interactive feedback

### GSAP

Use selectively for advanced timelines and complex
scroll-driven experiences.

### Optional Technologies

Lenis and Three.js may be introduced only when a
specific experience justifies their performance cost.

## Motion Tokens

| Token | Duration | Usage |
|---|---|---|
| Fast | 150ms | Microinteractions |
| Normal | 250ms | Interactive controls |
| Slow | 400ms | Larger transitions |
| Enter | 600ms | Content entrances |

Primary easing:

    cubic-bezier(0.16, 1, 0.3, 1)

## Planned Animation Components

- FadeIn
- ScrollReveal
- StaggerContainer
- MagneticButton
- SpotlightCard
- AnimatedText
- TiltCard
- PageTransition
- AnimatedCounter
- Parallax
- GradientOrb

Implement these only when required.

## Animation Performance

- Prefer transform and opacity animations.
- Avoid unnecessary layout recalculation.
- Avoid excessive continuous animations.
- Lazy-load heavy visual experiences.
- Avoid blocking essential interactions.
- Test on mobile and lower-powered devices.

## Accessibility

Target WCAG 2.2 Level AA.

- Use semantic HTML.
- Provide accessible names.
- Support keyboard navigation.
- Maintain visible focus indicators.
- Ensure sufficient color contrast.
- Respect prefers-reduced-motion.
- Provide alternatives to essential visual effects.
- Prefer touch targets of at least 44 by 44 CSS pixels.
- Avoid keyboard traps.

## Feedback and Loading

Use appropriate:

- Skeleton loaders
- Loading indicators
- Empty states
- Error messages
- Success feedback
- Form validation
- Progress indicators

## Performance Targets

Target good Core Web Vitals at the 75th percentile:

- LCP: 2.5 seconds or less
- INP: 200 milliseconds or less
- CLS: 0.1 or less

These are targets, not measured project results.

## Phase Completion Requirements

Before completing any UI development phase:

- Verify visual consistency.
- Verify dark and light themes.
- Verify responsive behavior.
- Verify keyboard accessibility.
- Verify reduced-motion support.
- Verify animations and microinteractions.
- Check browser console errors.
- Run ESLint and TypeScript checks.
- Run a production build.
- Update relevant documentation.
- Commit completed work to Git.
