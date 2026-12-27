
# ShankLabs — Technology Stack

## Development Environment

- Windows
- Visual Studio Code
- PowerShell
- Node.js
- npm
- Git
- GitHub

## Frontend

| Technology | Purpose | Status |
|---|---|---|
| Next.js | Application framework | Installed |
| React | UI rendering | Installed |
| TypeScript | Type safety | Installed |
| Tailwind CSS | Styling | Installed |
| Fontsource | Local typography | Installed |
| Next Themes | Theme management | Installed |
| Lucide React | Iconography | Installed |
| Motion | Animations | Installed |
| shadcn/ui | UI primitives | Planned |
| GSAP | Advanced animations | Planned |
| Zustand | Client state | Planned |
| TanStack Query | Server state | Planned |
| React Hook Form | Form management | Planned |
| Zod | Schema validation | Planned |
| Recharts | Data visualization | Planned |

## Optional Frontend Technologies

- Lenis: Enhanced scrolling experiences
- Three.js: Advanced 3D visual experiences

Introduce optional technologies only when justified.

## Backend

| Technology | Purpose | Status |
|---|---|---|
| Node.js | Runtime | Planned backend |
| Express.js | API framework | Planned |
| TypeScript | Type safety | Planned |
| PostgreSQL | Database | Planned |
| Prisma ORM | Database access | Planned |
| S3-compatible storage | Asset storage | Planned |

## Typography

- Arima Madurai
- Mulish

Fonts are bundled using Fontsource.

## Animation Strategy

1. CSS for simple transitions.
2. Motion for primary UI animations.
3. GSAP for advanced animation sequences.
4. Optional visual libraries only when necessary.

## State Management Strategy

- Local React state for component-specific state.
- Zustand for justified shared client state.
- TanStack Query for remote server state.
- Next Themes for appearance preferences.

## Dependency Management

- Use npm.
- Commit package-lock.json.
- Use npm ci for reproducible installations.
- Avoid unnecessary dependencies.
- Review dependency security and maintenance.
- Verify compatibility before upgrades.

Installed versions are recorded in package.json and
package-lock.json.

## Version Control

- Git
- GitHub
- Single repository
- Phase-wise commits
- Descriptive commit messages

## Pending Technology Decisions

- Authentication implementation
- Email service
- Object storage provider
- Hosting providers
- Automated testing frameworks
- Monitoring and error reporting
- Continuous integration configuration
