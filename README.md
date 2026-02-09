# Login & Signup

A React application with Login and Signup pages featuring form validation, dark/light theme, and a responsive UI.

## Tech Stack

- React 19 + TypeScript
- React Router v6 (page routing)
- React Hook Form + Zod (form handling and validation)
- CSS Modules + CSS Custom Properties (styling and theming)
- Vite (build tool)

## Prerequisites


- Node.js 18+
- npm 9+

## Getting Started

```bash
# Clone the repository
git clone https://github.com/PulkitDuaa/LoginSingup.git
cd login-signup

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app opens at **http://localhost:5173**.

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start development server with HMR    |

## Project Structure

```
src/
├── components/        Reusable UI components
│   ├── AuthLayout/    Shared page layout (card, header, theme toggle)
│   ├── Button/        Submit button with loading spinner
│   ├── FormField/     Input field with label, icon, error, password toggle
│   ├── PasswordStrength/  Real-time password strength indicator
│   └── ThemeToggle/   Dark/light mode switch
├── context/           React Context providers
│   └── ThemeContext    Theme state (persisted to localStorage)
├── pages/             Route-level page components
│   ├── Login/         Login form
│   └── Signup/        Signup form
├── schemas/           Zod validation schemas
│   └── auth.ts        Login + Signup schemas with inferred types
├── App.tsx            Route definitions
├── main.tsx           Entry point and provider tree
└── index.css          CSS variables, reset, dark mode tokens
```

## Features

- Email and password validation on Login
- Name, email, phone, password, confirm password, and terms validation on Signup
- Real-time password strength indicator (weak / fair / good / strong)
- Show/hide password toggle
- Dark and light theme with localStorage persistence
- Responsive layout (mobile to desktop)
- Toast notifications on form submission
- Loading state with spinner on submit button
