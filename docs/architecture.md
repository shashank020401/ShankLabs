
# ShankLabs — System Architecture

## Architecture Overview

ShankLabs uses a modular full-stack architecture with
separate frontend and backend applications maintained
within a single Git repository.

## Frontend

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Feature-based organization
- Reusable UI components
- Centralized design tokens
- Shared application providers

Use Server Components by default.

Use Client Components when browser APIs, state,
interactivity, or animation require them.

## Frontend Structure

    src/
    ├── app/
    ├── components/
    │   ├── ui/
    │   ├── layout/
    │   ├── shared/
    │   └── animations/
    ├── features/
    ├── hooks/
    ├── lib/
    ├── services/
    ├── providers/
    ├── store/
    ├── types/
    ├── constants/
    ├── config/
    └── styles/

## Planned Route Groups

- (public): Public-facing pages
- (auth): Authentication pages
- (user): User dashboard
- (admin): Administration dashboard

Route groups are organizational boundaries, not
security boundaries.

## Backend

Planned technologies:

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM

The backend will own business logic, authorization,
database access, and protected resource delivery.

## Planned Backend Modules

- Authentication
- Users
- Projects
- Courses
- Resources
- Certificates
- Downloads
- Analytics
- Administration

## User Roles

Initial planned roles:

- Guest
- Registered User
- Administrator

Guests are unauthenticated visitors, not necessarily
stored database roles.

Authorization must be enforced by the backend.

## Database

PostgreSQL will store structured application data.

Planned entities:

- User
- Project
- ProjectAsset
- Resource
- Course
- Lesson
- Enrollment
- CourseProgress
- Certificate
- DownloadLog

Final schemas will be designed during backend development.

## Object Storage

Use S3-compatible object storage for:

- Project source archives
- Protected resources
- Course materials
- Certificate files
- Large downloadable assets

The storage provider will be selected later.

## Protected Downloads

Planned flow:

1. User requests a resource.
2. Backend verifies authentication.
3. Backend checks resource permissions.
4. Backend issues authorized download access.
5. Download activity is recorded.

Protected files must not be placed in the frontend
public directory.

## Security Principles

- Server-side authentication and authorization
- Secure password hashing
- Input validation
- Least-privilege access
- Secure session or token handling
- Rate limiting
- Secure file validation
- Restricted CORS configuration
- Environment-based secrets
- HTTPS in production
- CSRF protection where applicable
- Audit logging for sensitive operations

## Deployment

Frontend, backend, database, and storage deployment
providers will be selected in a later phase.

## Architecture Status

The frontend foundation is currently implemented.

Backend, database, authentication, storage, and
deployment architecture remain planned.
