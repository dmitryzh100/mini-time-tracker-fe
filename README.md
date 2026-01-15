# Mini Time Tracker - Frontend

A React/Next.js application for tracking work hours across projects with a Google Calendar-style interface.

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS v4
- **Forms:** react-hook-form with Zod validation
- **State Management:** React hooks (useState, useEffect, useCallback)
- **Date Handling:** date-fns

## Features

### Authentication
- **Login:** Email/password authentication
- **Registration:** User sign-up with email verification
- **Email Verification:** Token-based email confirmation
- **Password Reset:** Forgot password flow

### Time Tracking
- **Calendar View:** Google Calendar-style monthly grid
- **Time Entry Form:** Create entries with date, project, hours, and description
- **Report Dialog:** Add multiple activities in a single report
- **Entry History:** View all entries grouped by date with daily totals
- **Project Filter:** Filter calendar entries by project

### Leave Management
- **Sick Leave:** Submit sick leave with required document attachments
- **Day Off:** Request time off

### UI/UX
- **Responsive Design:** Mobile-friendly interface
- **Form Validation:** Client-side validation with Zod schemas
- **Toast Notifications:** User feedback with Sonner
- **Accessible:** ARIA attributes and semantic HTML

## Prerequisites

- Node.js 18+
- npm or yarn
- Backend API running (see [mini-time-tracker-be](../mini-time-tracker-be))

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment:**

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` if needed:
   - `NEXT_PUBLIC_API_URL` - Backend API URL (default: `http://localhost:3000`)
   - `PORT` - Frontend port (optional, default: `5000`)

3. **Start development server:**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5000`.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── app/                              # Next.js App Router
│   ├── globals.css                   # Global styles with Tailwind
│   ├── layout.tsx                    # Root layout
│   ├── providers.tsx                 # App providers (Toaster, etc.)
│   ├── page.tsx                      # Home route (Calendar)
│   ├── login/                        # Login route
│   ├── register/                     # Registration route
│   └── verify-email/                 # Email verification route
│
├── common/                           # Shared code
│   ├── config/                       # Environment configuration
│   ├── constants/                    # App constants
│   │   ├── api.constants.ts          # API endpoints
│   │   ├── calendar.constants.ts     # Calendar settings
│   │   ├── messages.constants.ts     # Validation messages
│   │   ├── regex.constants.ts        # Regex patterns
│   │   ├── routes.constants.ts       # Route paths
│   │   └── storage.constants.ts      # Storage keys
│   ├── hooks/                        # Shared hooks
│   │   └── useRequireAuth.hook.ts    # Auth guard hook
│   ├── interfaces/                   # Shared interfaces
│   ├── schemas/                      # Zod validation schemas
│   │   ├── auth.schema.ts            # Auth form schemas
│   │   ├── leave.schema.ts           # Leave form schemas
│   │   ├── report.schema.ts          # Report form schemas
│   │   └── time-entry.schema.ts      # Time entry schemas
│   ├── types/                        # TypeScript types
│   │   ├── api.types.ts              # API response types
│   │   ├── auth.types.ts             # Auth types
│   │   ├── calendar.types.ts         # Calendar types
│   │   ├── entity.types.ts           # Entity types
│   │   └── leave.types.ts            # Leave types
│   ├── utils/                        # Utility functions
│   │   ├── calendar.utils.ts         # Calendar helpers
│   │   ├── date.utils.ts             # Date formatting
│   │   └── format.utils.ts           # General formatting
│   └── validation/                   # Validation rules (mirrors backend)
│       ├── activity/                 # Activity field validation
│       ├── leave/                    # Leave field validation
│       ├── time-entry/               # Time entry validation
│       └── user/                     # User field validation
│
├── components/                       # Reusable UI components
│   ├── dialogs/                      # Dialog components
│   │   └── AppDialog/                # Generic dialog with resolver pattern
│   │       ├── LeaveDialogContent.tsx
│   │       └── ReportDialogContent.tsx
│   ├── forms/                        # Form components
│   │   └── Form/                     # Generic form with resolver pattern
│   │       ├── ActivityForm.tsx
│   │       ├── LoginFormContent.tsx
│   │       ├── RegisterFormContent.tsx
│   │       ├── ReportFormContent.tsx
│   │       └── TimeEntryFormContent.tsx
│   ├── layout/                       # Layout components
│   └── ui/                           # shadcn/ui components
│       ├── alert.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── calendar.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── popover.tsx
│       ├── select.tsx
│       ├── sonner.tsx
│       ├── textarea.tsx
│       └── typography.tsx
│
├── views/                            # Page views (feature-based)
│   ├── Calendar/                     # Calendar view
│   │   ├── CalendarPage.tsx
│   │   ├── components/
│   │   │   ├── CalendarGrid/
│   │   │   ├── CalendarHeader/
│   │   │   ├── DayDetailsPopover/
│   │   │   └── ProjectFilter/
│   │   └── hooks/
│   │       ├── useCalendarData.hook.ts
│   │       ├── useLeaves.hook.ts
│   │       └── useMonthNavigation.hook.ts
│   ├── Home/                         # Home view (legacy)
│   │   ├── HomePage.tsx
│   │   ├── components/
│   │   │   └── EntryHistory/
│   │   └── hooks/
│   ├── Login/                        # Login view
│   │   └── LoginPage.tsx
│   ├── Register/                     # Registration view
│   │   └── RegisterPage.tsx
│   └── VerifyEmail/                  # Email verification view
│       └── VerifyEmailPage.tsx
│
├── services/                         # API services
│   ├── auth.service.ts               # Authentication API
│   ├── base.api.ts                   # Base API class
│   ├── leaves.service.ts             # Leaves API
│   ├── projects.service.ts           # Projects API
│   └── time-entries.service.ts       # Time entries API
│
└── lib/                              # Library utilities
    └── utils.ts                      # cn() utility for classnames
```

## Architecture Patterns

### Resolver Pattern
Forms and dialogs use a resolver pattern for rendering different content based on type:

```tsx
// Form usage
<Form formType="login" onSuccess={handleSuccess} />
<Form formType="report" projects={projects} onSubmit={handleSubmit} />

// Dialog usage
<AppDialog dialogType="report" projects={projects} onSubmit={handleSubmit} />
<AppDialog dialogType="leave" leaveType={LeaveType.SICK_LEAVE} onSubmit={handleSubmit} />
```

### Validation System
Mirrors the backend validation structure with field enums, validation rules, and field names:

```tsx
import { Validation, FieldNames, UserField } from "@common/validation";
import { Messages } from "@common/constants";

const rules = Validation.user(UserField.Email);
const fieldName = FieldNames.user(UserField.Email);
const errorMessage = Messages.required(fieldName);
```

## Path Aliases

| Alias | Path |
|-------|------|
| `@/*` | `./src/*` |
| `@common/*` | `./src/common/*` |
| `@components/*` | `./src/components/*` |
| `@views/*` | `./src/views/*` |
| `@services/*` | `./src/services/*` |

## API Integration

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/verify-email` - Email verification
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password

### Projects
- `GET /projects` - List all projects

### Time Entries
- `GET /time-entries` - Get entries grouped by date
- `POST /time-entries` - Create a new entry
- `PATCH /time-entries/:id` - Update an entry
- `DELETE /time-entries/:id` - Delete an entry

### Leaves
- `GET /leaves` - List all leaves
- `POST /leaves` - Create a leave request
- `PATCH /leaves/:id` - Update a leave
- `DELETE /leaves/:id` - Delete a leave
- `POST /leaves/:id/attachments` - Add attachments
- `DELETE /leaves/:id/attachments/:attachmentId` - Remove attachment
