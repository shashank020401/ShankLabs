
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


## Expanded Design Token System

The centralized design token system is maintained in:

    frontend/src/styles/tokens.css

Supporting files:

    frontend/src/styles/shadcn.css
    frontend/src/app/globals.css
    frontend/src/constants/motion.ts

### Token Categories

- Official brand colors
- Theme-specific surfaces
- Semantic text colors
- Decorative and functional borders
- Semantic status colors
- Responsive spacing
- Border radius
- Elevation and shadows
- Brand glow effects
- Gradients
- Backdrop blur
- Animation durations
- Animation easing
- Interaction motion
- Z-index layers
- Layout dimensions

### Color Rules

Use primary brand colors for branded backgrounds.

Use theme-aware accent-text tokens for standalone
accent text, links, and meaningful accent icons.

Use semantic status colors for success, warning,
error, and informational feedback.

Never communicate status through color alone.

Use functional control borders where visual
identification depends on the border.

### Motion Rules

CSS durations use milliseconds.

Motion configuration durations use seconds.

Keep CSS and TypeScript motion tokens synchronized.

Respect reduced-motion preferences in both CSS
and JavaScript animations.

### Elevation Rules

Prefer surface contrast and subtle borders in dark mode.

Use soft neutral shadows in light mode.

Reserve brand glow effects for intentional premium
interactions.

### Stacking Rules

Use centralized z-index tokens instead of arbitrary
large values.

Account for stacking contexts and portal behavior.

### Token Maintenance

All future components must reuse existing tokens
where appropriate.

Introduce new tokens only when justified.

Verify changes in both visual themes.

Audit contrast and interaction states before
finalizing components.


## Typography and Layout System

### Official Typography

- Arima Madurai: headings and display typography.
- Mulish: body text and interface typography.
- Fonts are locally bundled using Fontsource.

### Typography Tokens

Maintained in:

    frontend/src/styles/typography.css

Use fluid typography based on CSS clamp().

Typography sizes use rem units and viewport-relative
values to support responsive layouts and text scaling.

### Typography Components

    frontend/src/components/typography/

Components:

- Heading
- Text

Semantic HTML heading levels must remain independent
of visual typography sizes.

Use SectionHeading for consistent section introductions.

### Layout Tokens

Maintained in:

    frontend/src/styles/layout.css

The layout system extends the centralized design tokens
defined in tokens.css.

### Layout Components

    frontend/src/components/layout/

Components:

- Container
- Section
- Stack
- Grid

Use reusable layout components instead of repeatedly
defining page widths, gutters, and section spacing.

### Container Widths

- Small: 640px
- Medium: 768px
- Large: 1024px
- Extra Large: 1280px
- 2XL: 1440px

The Container component includes gutters within its
maximum width.

### Spacing

Use the existing 4px-based spacing scale.

Use semantic spacing tokens for component gaps,
card padding, page gutters, and section spacing.

### Reading Width

- Narrow: 45ch
- Standard: 65ch
- Wide: 75ch

Choose reading widths according to content requirements.

### Responsive Design

Test layouts at mobile, tablet, laptop, and desktop
viewport widths.

Verify text wrapping, browser zoom, heading hierarchy,
contrast, and the absence of unnecessary overflow.

### Animation Integration

Typography and layout primitives remain independent
of animation behavior.

Reusable animation components will enhance these
primitives without compromising their semantics,
accessibility, or server-rendering compatibility.


## Motion and Animation System

### Motion Philosophy

Animations must be intentional, responsive, accessible,
and performance-conscious.

Motion should communicate hierarchy, provide feedback,
and improve the overall user experience.

### Animation Technologies

- Motion: primary animation library.
- CSS: simple transitions and visual feedback.
- GSAP: advanced timelines when justified.

### Centralized Configuration

    frontend/src/config/motion.ts

The JavaScript motion configuration must remain
synchronized with the centralized CSS motion tokens.

### Official Durations

- Fast: 150ms
- Normal: 250ms
- Slow: 400ms
- Enter: 600ms

### Official Easing

    cubic-bezier(0.16, 1, 0.3, 1)

### Reusable Animation Primitives

    frontend/src/components/animations/

- FadeIn
- ScrollReveal
- StaggerContainer
- StaggerItem
- ScaleIn
- AnimatedText
- MotionPressable

StaggerItem must be used within StaggerContainer.

MotionPressable renders a native button and must not
contain another interactive button.

### Accessibility

All reusable animation primitives must respect
prefers-reduced-motion.

Content must remain readable and accessible when
animations are disabled.

Animated text must preserve its semantic meaning
and accessible text representation.

### Performance

Prefer transform and opacity animations.

Avoid unnecessary layout animations, excessive
stagger delays, continuous decorative animations,
and permanent will-change declarations.

Test animations on mobile devices and under
CPU throttling.

### Scroll Animations

Scroll reveals should animate once by default.

Avoid hiding essential interactive content until
an animation finishes.

### Component Showcase

Animation primitives are demonstrated and tested
within the internal /ui-test route.

The showcase is a development resource and must
not be exposed unintentionally in production.


## Button and Badge System

### Base Components

    frontend/src/components/ui/button.tsx
    frontend/src/components/ui/badge.tsx

The base components preserve the shadcn/ui API
while implementing the ShankLabs visual identity.

### Shared Components

    frontend/src/components/shared/action-button.tsx
    frontend/src/components/shared/icon-button.tsx
    frontend/src/components/shared/status-badge.tsx
    frontend/src/components/shared/difficulty-badge.tsx

### Button Variants

- Default
- Secondary
- Outline
- Ghost
- Destructive
- Link

### Button Sizes

- Small: minimum height 44px
- Default: minimum height 44px
- Large: minimum height 52px
- Extra large: minimum height 60px
- Standard icon button: 44px square

### Interaction Standards

- Fast transitions use centralized motion tokens.
- Primary buttons use Electric Lime with black text.
- Hover lift is subtle and pointer-aware.
- Press feedback uses the centralized press scale.
- Motion effects respect prefers-reduced-motion.
- Disabled controls must not activate.

### Loading States

ActionButton provides loading indicators,
custom loading text and duplicate-click prevention.

Loading states must not imply successful completion.

Parent features are responsible for operation results,
error handling and accessible status announcements.

### Icon Buttons

Icon-only controls must have accessible names.

Tooltips are supplementary and do not replace
accessible labels.

### Badge Variants

- Default
- Secondary
- Outline
- Destructive
- Brand
- Success
- Warning
- Error
- Info
- Neutral

Badges are non-interactive by default.

Semantic badges must communicate meaning through
text, not color alone.

### Status Badges

StatusBadge centralizes common application statuses
and their semantic colors and icons.

### Difficulty Badges

DifficultyBadge supports beginner, intermediate
and advanced learning levels.

### Accessibility

All interactive controls must support keyboard
navigation and visible focus indicators.

Use native buttons for actions and native links
for navigation.

Avoid nested interactive elements.

### Component Showcase

Buttons and badges are demonstrated within /ui-test.

Demonstration actions do not perform real downloads,
deletions or other application operations.


## Form Component System

### Technologies

- React Hook Form: form state management.
- Zod: schema-based validation.
- Hook Form Resolvers: validation integration.
- Radix UI: accessible interactive primitives.

### Centralized Form Styling

    frontend/src/lib/form-styles.ts

Form controls use centralized design tokens
for colors, borders, typography and transitions.

### Base Controls

- Input
- Textarea
- Label
- Checkbox
- RadioGroup
- Switch
- Select

### Shared Form Components

    frontend/src/components/forms/

- FormField
- InputWithIcon
- PasswordInput
- SearchInput
- CharacterCounter
- CheckboxField
- SwitchField

### Accessibility

Every form control must have an accessible name.

Labels, descriptions and validation errors must
be associated with their respective controls.

Use aria-invalid to communicate invalid states.

Validation must not rely on color alone.

Prefer comfortable 44px interaction targets.

All controls must support keyboard interaction
and visible focus indicators.

### Validation

Use Zod schemas for frontend validation.

Use React Hook Form for managing values,
validation errors and submission state.

Use Controller for controlled Radix components.

Frontend validation does not replace server-side
validation, authorization or security checks.

### Password Controls

Support password managers and paste operations.

Password visibility must be explicitly controlled
by the user.

Never log or unnecessarily persist credentials.

### Submission Feedback

Prevent duplicate submissions.

Provide clear loading, success and error feedback.

Never imply successful completion before an
operation actually succeeds.

### Motion

Form transitions use centralized motion tokens.

Respect prefers-reduced-motion.

### Component Showcase

Form components are demonstrated within /ui-test.

Demonstration forms must not create accounts,
store credentials or transmit submitted values.


## Surface and Card System

### Architecture

    frontend/src/components/surfaces/

The surface system provides reusable foundations
for content cards, interactive experiences,
statistics and empty states.

### Surface Variants

- Default
- Elevated
- Outline
- Subtle
- Glass
- Brand
- Accent
- Ghost

### Shared Components

- Surface
- InteractiveCard
- SpotlightCard
- TiltCard
- FeatureCard
- StatCard
- EmptyState

### Design Specifications

- Standard radius: 16px.
- Large radius: 24px.
- Standard padding: 24px.
- Compact padding: 16px.
- Spacious padding: 32px.
- Standard hover lift: 4px.
- Default maximum tilt: 5 degrees.
- Spotlight radius: 260px.

All colors, shadows, spacing and transition
values use centralized design tokens.

### Interaction Guidelines

Use CSS for simple hover effects.

Use Motion values for continuous tilt effects.

Avoid React state updates on pointer movement.

Spotlight and tilt effects are decorative and
must not be required to understand content.

Respect reduced-motion preferences.

Do not apply expensive decorative effects
indiscriminately to large card collections.

### Accessibility

Visual card containers are not buttons.

Use semantic links and buttons for actions.

Avoid nested interactive controls.

Preserve keyboard focus indicators.

Use appropriate semantic heading levels.

Decorative icons and overlays must not
interfere with assistive technologies.

### Statistics

Separate trend direction from sentiment.

Use explicit labels and meaningful values.

Do not rely solely on color to communicate trends.

### Component Showcase

All surface variants and shared card components
are demonstrated within /ui-test.

Showcase statistics and project information
are fictional demonstration data.


## Overlay and Interaction System

### Architecture

    frontend/src/components/ui/
    frontend/src/components/overlays/

Low-level overlay foundations use shadcn/ui
and accessible Radix primitives.

Higher-level ShankLabs components provide
reusable interaction workflows.

### Foundation Components

- Dialog
- AlertDialog
- Sheet
- DropdownMenu
- Popover
- Tooltip
- Command

### Composed Components

- ConfirmDialog
- ResponsiveDialog
- CommandPalette

### Design Specifications

- Dialog radius: 24px.
- Menu radius: 12px.
- Tooltip radius: 8px.
- Standard dialog padding: 24px.
- Opening duration: 250ms.
- Closing duration: 150ms.
- Responsive dialog breakpoint: 768px.
- Tooltip delay: 400ms.

Use centralized theme, spacing, motion,
shadow and z-index tokens.

### Accessibility

- Preserve modal focus trapping.
- Restore focus after dismissal.
- Provide accessible titles and descriptions.
- Support keyboard navigation.
- Respect reduced-motion preferences.
- Preserve visible focus indicators.
- Avoid unnecessary nested overlays.
- Never place essential information
  exclusively inside tooltips.

### Confirmation Workflows

Important actions require explicit confirmation.

Asynchronous confirmation dialogs must
prevent duplicate submissions, provide
pending feedback, display failures and
close only after successful completion.

### Responsive Overlays

Use centered dialogs on desktop and bottom
sheets on mobile where appropriate.

Keep important form state outside responsive
presentation components.

### Command Palette

Support searchable actions and keyboard
navigation.

Use Ctrl + K on Windows and Command + K
on macOS.

Avoid overriding shortcuts in editable fields.

Only one global command palette should
register the application-wide shortcut.

### Component Showcase

All overlay foundations and composed
components are demonstrated within /ui-test.

Demonstration actions do not modify real data.


## Loading and Feedback System

### Architecture

    frontend/src/components/feedback/
    frontend/src/components/ui/
    frontend/src/lib/notifications.ts
    frontend/src/styles/feedback.css

### Loading Components

- Skeleton
- Spinner
- BrandLoader
- LoadingState
- LoadingOverlay
- CardSkeleton
- CardGridSkeleton

### Feedback Components

- ProgressBar
- InlineAlert
- Toast notifications
- ErrorState

### Design Standards

- Use centralized semantic color tokens.
- Support dark, light and system themes.
- Use consistent spacing and typography.
- Preserve responsive layouts.
- Respect reduced-motion preferences.
- Use skeletons that match final content dimensions.

### Loading Behavior

Use skeletons for predictable content layouts.
Use spinners for compact indeterminate operations.
Use progress bars only for measurable progress.
Avoid unnecessary full-screen loading experiences.

### Notifications

Use Sonner as the global toast system.

- Default duration: 5000ms.
- Maximum visible notifications: 3.
- Default position: bottom-right.
- Support success, error, warning and information.
- Support asynchronous promise notifications.

Use persistent inline feedback for important
messages that require further action.

### Accessibility

- Communicate loading states using accessible labels.
- Hide decorative loading indicators from screen readers.
- Prevent duplicate announcements.
- Preserve keyboard focus.
- Never communicate status through color alone.
- Disable nonessential animations for reduced motion.

### Error Handling

Provide understandable error messages.
Offer retry actions where appropriate.
Never expose sensitive implementation details.
Do not report successful operations before completion.

### Component Showcase

All loading and feedback components are
demonstrated within /ui-test.

Showcase operations use simulated data.