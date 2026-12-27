
# ShankLabs — Coding Standards

## General Principles

- Write readable and maintainable code.
- Prefer simplicity over unnecessary abstraction.
- Follow consistent naming conventions.
- Build reusable components when justified.
- Avoid premature optimization.
- Remove unused code and dependencies.

## TypeScript

- Maintain strict type checking.
- Avoid any unless explicitly justified.
- Define clear component and API types.
- Validate external data at runtime.
- Avoid unsafe type assertions.

## Naming Conventions

| Item | Convention |
|---|---|
| Files | kebab-case |
| Directories | kebab-case |
| React components | PascalCase |
| Functions | camelCase |
| Variables | camelCase |
| Constants | UPPER_SNAKE_CASE |
| Types and interfaces | PascalCase |
| Custom hooks | useCamelCase |

Framework-required filenames are exceptions.

## React and Next.js

- Prefer Server Components by default.
- Use Client Components only when necessary.
- Keep components focused.
- Avoid unnecessary state and effects.
- Use stable keys when rendering collections.
- Follow React hook rules.
- Use semantic HTML.

## Styling

- Use Tailwind CSS.
- Use centralized semantic design tokens.
- Avoid repeated hardcoded brand colors.
- Support dark and light themes.
- Maintain consistent component states.
- Prefer responsive utility classes.

## Animations

- Use Motion as the primary animation library.
- Use CSS for simple transitions.
- Use GSAP selectively.
- Follow centralized duration and easing tokens.
- Respect reduced-motion preferences.
- Avoid animations that block essential actions.

## Imports

Preferred order:

1. Framework imports
2. Third-party libraries
3. Internal absolute imports
4. Relative imports
5. Stylesheet imports

Use the @/ alias for appropriate internal imports.

## Security

- Never commit secrets.
- Never trust client-side authorization.
- Validate external input.
- Avoid exposing sensitive server data.
- Do not store protected assets in public directories.
- Review authentication and authorization boundaries.

## Error Handling

- Handle expected failures explicitly.
- Provide useful user-facing feedback.
- Avoid exposing sensitive internal error details.
- Log errors appropriately.

## Git Commit Conventions

Use descriptive conventional commit messages.

Examples:

    feat: add animated theme toggle
    fix: resolve font loading issue
    docs: update brand guidelines
    style: refine button appearance
    refactor: simplify theme provider
    test: add component tests
    chore: initialize project foundation

## Quality Checks

Before committing completed changes:

    npx eslint .
    npx tsc --noEmit
    npm run build

Run these commands from the frontend directory.

## Documentation

Update documentation whenever changes affect:

- Architecture
- Branding
- Dependencies
- Security
- Development workflows
- Public interfaces
- Project requirements

## Phase Completion

Do not mark a phase complete until implementation,
verification, documentation, and version control
requirements have been satisfied.
