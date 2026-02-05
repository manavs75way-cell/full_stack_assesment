# Expense Reimbursement System - Frontend

A modern, role-based expense reimbursement management system built with React 19, TypeScript, and Vite.

## 🚀 Tech Stack

- **React 19** - Modern UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool
- **React Router v7** - Client-side routing
- **RTK Query** - Data fetching and caching
- **Redux Toolkit** - State management
- **Tailwind CSS v4** - Utility-first styling
- **React Hook Form** - Form validation
- **Zod** - Schema validation
- **React Hot Toast** - Toast notifications
- **Lucide React** - Icon library

## ✨ Features

### Role-Based Access Control
- **Employee Portal**: Submit expenses, track status, view reimbursements
- **Manager Portal**: Approve/reject team expenses, view pending approvals
- **Finance Portal**: Process reimbursements, generate reports

### Core Functionality
- 🔐 JWT-based authentication with refresh tokens
- 📝 Expense creation with receipt upload
- 📊 Real-time dashboard statistics
- 🔄 Status tracking (Pending → Approved → Reimbursed)
- 🎯 Role-specific routing and permissions
- 💳 Policy limit enforcement
- 📱 Responsive design
- 🎨 Modern UI with smooth transitions

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm/yarn
- Backend server running (see server README)

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Environment Variables

Create a `.env` file in the root directory (optional):

```env
VITE_API_BASE_URL=http://localhost:5000
```

**Note:** The app uses Vite's proxy configuration, so this is typically not needed for local development.

## 🗂️ Project Structure

```
src/
├── app/                    # Redux store and API setup
│   ├── api.ts             # RTK Query base API
│   ├── store.ts           # Redux store configuration
│   └── providers.tsx      # App providers wrapper
│
├── features/              # Feature-based modules
│   ├── auth/             # Authentication
│   ├── dashboard/        # Dashboard pages
│   ├── employee/         # Employee features
│   ├── manager/          # Manager features
│   ├── finance/          # Finance features
│   ├── expense/          # Expense management
│   └── approval/         # Approval workflows
│
├── layouts/              # Page layouts
│   ├── root.layout.tsx   # Public pages layout
│   ├── employee.layout.tsx
│   ├── manager.layout.tsx
│   └── finance.layout.tsx
│
├── components/           # Shared components
│   ├── common/          # Common UI components
│   └── shared/          # Shared business components
│
├── routes/              # Routing configuration
│   └── router.tsx       # React Router v7 setup
│
├── types/               # TypeScript types
└── pages/              # Page components
```

## 🎯 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on http://localhost:5173 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## 🔑 User Roles

### Employee
- Create and submit expenses
- Upload receipts
- Track expense status
- View reimbursement history

### Manager
- View pending approvals from team members
- Approve or reject expenses with comments
- View approval history
- Copy Manager ID for sharing

### Finance
- Process approved expenses
- Mark expenses as reimbursed
- View pending payments
- Generate financial reports

## 🛣️ Routes

### Public Routes
- `/login` - User login
- `/register` - User registration

### Protected Routes
- `/employee/dashboard` - Employee dashboard
- `/manager/dashboard` - Manager dashboard
- `/manager/approvals` - Pending approvals
- `/finance/dashboard` - Finance dashboard
- `/finance/reimbursements` - Reimbursement processing
- `/finance/reports` - Financial reports

## 🎨 UI Components

### Key Components
- **StatusBadge** - Color-coded status indicators
- **LogoutButton** - Global logout with confirmation
- **RequireAuth** - Authentication guard
- **RequireRole** - Role-based access guard
- **ErrorBoundary** - Global error handling
- **PageLoader** - Loading states
- **EmptyState** - Empty data states

## 🔒 Authentication Flow

1. User logs in with email/password
2. Server returns `accessToken` (15min) and `refreshToken` (7 days)
3. Tokens stored in `localStorage`
4. `accessToken` sent with every API request
5. Auto-refresh on token expiry
6. Logout clears tokens and redirects to login

## 📱 Responsive Design

- **Desktop**: Full sidebar navigation with user profile
- **Tablet**: Collapsible sidebar
- **Mobile**: Hamburger menu (hidden on small screens)

## 🎯 Development Guidelines

### Code Style
- Use functional components with hooks
- TypeScript strict mode enabled
- Follow feature-based folder structure
- Use RTK Query for all API calls
- Implement proper error handling

### State Management
- **Global State**: Redux Toolkit
- **Server State**: RTK Query with caching
- **Local State**: React hooks
- **Form State**: React Hook Form

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**
```bash
kill -9 $(lsof -t -i:5173)
npm run dev
```

**Build errors:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**API connection issues:**
- Ensure backend server is running on port 5000
- Check Vite proxy configuration in `vite.config.ts`

## 📄 License

This project is part of an assessment and is for educational purposes.

## 🤝 Support

For issues or questions, please refer to the project documentation or contact the development team.
