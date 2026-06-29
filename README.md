# one-Application

Enterprise application portal built with React, TypeScript, Redux Toolkit, RTK Query, MUI, and Redux Persist.

## Tech Stack

- React 19 + TypeScript
- Redux Toolkit + RTK Query
- React Router v7
- Material UI (MUI)
- React Hook Form + Zod

> **Note:** This app runs entirely on static in-memory data. No backend or API calls required.

## Getting Started

```bash
npm install
npm run dev
```

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Super Admin | superadmin@oneapp.com | Super@123 |
| Admin | admin@oneapp.com | Admin@123 |
| User | user@oneapp.com | User@123 |

## Forgot Password Demo OTP

Use `123456` when resetting password.

## Project Structure

```
src/
├── app/           # App shell and providers
├── routes/        # Routing and guards
├── layouts/       # Auth and main layouts
├── pages/         # Feature pages
├── components/    # Reusable UI components
├── services/      # API and mock services
├── store/         # Redux store and slices
├── hooks/         # Custom hooks
├── types/         # TypeScript types
├── utils/         # Helpers
├── constants/     # Routes, roles, permissions
└── theme/         # MUI theme
```

## Environment

No environment variables required for local development. Copy `.env.example` to `.env` if you want to customize the app name.
