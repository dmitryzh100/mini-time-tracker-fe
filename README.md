# Mini Time Tracker - Frontend

A React/Next.js application for tracking work hours across projects with a Google Calendar-style interface.

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript 5.9 (strict mode)
- **Runtime:** React 19
- **UI Components:** shadcn/ui (Radix UI primitives)
- **Styling:** Tailwind CSS v4
- **Forms:** react-hook-form with Zod 4 validation
- **State Management:** React Context API + Custom Hooks
- **Date Handling:** date-fns, react-day-picker
- **Notifications:** Sonner
- **Theming:** next-themes (dark mode support)

## Features

### Authentication
- User login with email/password
- User registration with email verification
- Token-based email confirmation
- Forgot password / reset password flow
- JWT authentication with refresh tokens
- Protected routes via `useRequireAuth` hook

### Time Tracking
- **Calendar View:** Google Calendar-style monthly grid
- **Time Entry Form:** Create entries with date, project, hours, and description
- **Report Dialog:** Add multiple activities in a single report
- **Edit Entries:** Modify existing time entries
- **Delete Entries:** Remove time entries with confirmation
- **Entry History:** View all entries grouped by date with daily totals
- **Project Filter:** Filter calendar entries by project
- **Month Navigation:** Navigate between months with prev/next buttons
- **Working Days Counter:** Track days worked vs total working days

### Leave Management
- **Sick Leave:** Submit sick leave with optional document attachments
- **Day Off:** Request time off with date range support
- **Leave Details:** View leave information by clicking on leave days
- **Cancel Leave:** Cancel existing leave requests with confirmation
- **File Attachments:** Upload supporting documents for leaves

### UI/UX
- Responsive design (mobile-friendly)
- Client-side form validation with Zod schemas
- Toast notifications for user feedback
- Loading states and error handling
- Accessible components (ARIA attributes, semantic HTML)
- Dark mode support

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
| `npm run dev` | Start development server on port 5000 |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── app/                              # Next.js App Router
│   ├── globals.css                   # Global styles with Tailwind
│   ├── layout.tsx                    # Root layout with providers
│   ├── providers.tsx                 # App providers (Auth, Theme, Toaster)
│   ├── page.tsx                      # Home route (Calendar view)
│   ├── login/                        # Login route
│   ├── register/                     # Registration route
│   └── verify-email/                 # Email verification route
│
├── common/                           # Shared code
│   ├── config/                       # Environment configuration
│   ├── constants/                    # App constants
│   │   ├── api.constants.ts          # API endpoints
│   │   ├── calendar.constants.ts     # Calendar settings (weekdays, months)
│   │   ├── messages.constants.ts     # Validation messages
│   │   ├── regex.constants.ts        # Regex patterns
│   │   ├── routes.constants.ts       # Route paths
│   │   └── storage.constants.ts      # LocalStorage keys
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
│   │   ├── auth.types.ts             # Auth types (User, tokens)
│   │   ├── calendar.types.ts         # Calendar types (CalendarDay, CalendarMonth)
│   │   ├── entity.types.ts           # Entity types (Project, TimeEntry)
│   │   └── leave.types.ts            # Leave types (Leave, LeaveAttachment)
│   ├── utils/                        # Utility functions
│   │   ├── calendar.utils.ts         # Calendar grid building helpers
│   │   ├── date.utils.ts             # Date formatting utilities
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
│   │       ├── AppDialog.tsx         # Main dialog component
│   │       ├── EditEntryDialogContent.tsx
│   │       ├── LeaveDetailsDialogContent.tsx
│   │       ├── LeaveDialogContent.tsx
│   │       ├── ReportDialogContent.tsx
│   │       ├── interfaces.ts         # Dialog prop types
│   │       └── types.ts              # DialogType union
│   ├── forms/                        # Form components
│   │   └── Form/                     # Generic form with resolver pattern
│   │       ├── Form.tsx              # Main form component
│   │       ├── ActivityForm.tsx      # Single activity form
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
│   ├── Calendar/                     # Main calendar view
│   │   ├── CalendarPage.tsx          # Page orchestrator
│   │   ├── components/
│   │   │   ├── CalendarGrid/         # Monthly grid with cells
│   │   │   ├── CalendarHeader/       # Month nav, counters, actions
│   │   │   ├── DayDetailsPopover/    # Entry list for selected day
│   │   │   └── ProjectFilter/        # Project dropdown filter
│   │   └── hooks/
│   │       ├── useCalendarData.hook.ts    # Time entries management
│   │       ├── useLeaves.hook.ts          # Leaves management
│   │       └── useMonthNavigation.hook.ts # Month state
│   ├── Home/                         # Home view (legacy simple view)
│   │   ├── HomePage.tsx
│   │   ├── components/
│   │   │   └── EntryHistory/         # Grouped entry list
│   │   └── hooks/
│   │       ├── useProjects.hook.ts   # Projects fetching
│   │       └── useTimeEntries.hook.ts
│   ├── Login/                        # Login view
│   │   └── LoginPage.tsx
│   ├── Register/                     # Registration view
│   │   └── RegisterPage.tsx
│   └── VerifyEmail/                  # Email verification view
│       └── VerifyEmailPage.tsx
│
├── services/                         # API services
│   ├── base.api.ts                   # Base API class with auth headers
│   ├── auth.service.ts               # Authentication API
│   ├── leaves.service.ts             # Leaves API with attachments
│   ├── projects.service.ts           # Projects API
│   └── time-entries.service.ts       # Time entries API
│
├── providers/                        # React context providers
│   └── AuthProvider.tsx              # Authentication context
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
<AppDialog dialogType="editEntry" entry={entry} projects={projects} onSubmit={handleUpdate} />
<AppDialog dialogType="leaveDetails" leave={leave} onCancel={handleCancel} />
```

### Custom Hooks
Feature-specific hooks abstract data fetching and state management:

| Hook | Purpose |
|------|---------|
| `useAuth()` | Access authentication context (user, signIn, signOut) |
| `useRequireAuth()` | Protect routes, redirect if not authenticated |
| `useProjects()` | Fetch and cache projects list |
| `useTimeEntries()` | CRUD operations for time entries |
| `useCalendarData()` | Calendar-specific entry management with month building |
| `useLeaves()` | CRUD operations for leaves |
| `useMonthNavigation()` | Month/year state with navigation functions |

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
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/sign-up` | User registration |
| POST | `/auth/sign-in` | User login |
| POST | `/auth/sign-out` | User logout |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/verify-email` | Verify email with token |
| POST | `/auth/resend-verification` | Resend verification email |
| POST | `/auth/forgot-password` | Request password reset |
| POST | `/auth/reset-password` | Reset password with token |

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/projects` | List all projects |
| GET | `/projects/:id` | Get project by ID |

### Time Entries
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/time-entries` | Get user's entries (grouped) |
| GET | `/time-entries/all` | Get all entries |
| POST | `/time-entries` | Create new entry |
| POST | `/time-entries/batch` | Create multiple entries |
| PATCH | `/time-entries/:id` | Update entry |
| DELETE | `/time-entries/:id` | Delete entry |

### Leaves
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/leaves` | List user's leaves |
| GET | `/leaves/:id` | Get leave by ID |
| POST | `/leaves` | Create leave request |
| PATCH | `/leaves/:id` | Update leave |
| DELETE | `/leaves/:id` | Cancel/delete leave |
| POST | `/leaves/:id/attachments` | Add file attachments |
| GET | `/leaves/:id/attachments/:attachmentId` | Download attachment |
| DELETE | `/leaves/:id/attachments/:attachmentId` | Remove attachment |

## Authentication Flow

1. User registers or logs in
2. Backend returns access token, refresh token, and user info
3. Tokens stored in localStorage
4. `AuthProvider` context provides user state globally
5. `useRequireAuth` hook protects authenticated routes
6. `BaseApi` automatically includes JWT in Authorization header
7. Token refresh happens automatically when needed
8. Sign out clears all stored data and redirects to login
