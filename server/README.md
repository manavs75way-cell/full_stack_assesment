# Expense Reimbursement Workflow System - Server

A robust, modular Node.js backend built with TypeScript and Express 5 for managing employee expense reimbursements with a multi-level approval workflow.

## 🚀 Tech Stack

- **Runtime**: Node.js (v18+)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Framework**: [Express 5](https://expressjs.com/en/5x/api.html)
- **Database**: [MongoDB](https://www.mongodb.com/) (via [Mongoose](https://mongoosejs.com/))
- **Validation**: [Zod](https://zod.dev/)
- **Authentication**: JWT (JSON Web Tokens)
- **Middleware**: Multer (for file uploads), Cors, Bcrypt (for password hashing)

## 📁 Project Structure

```text
server/
├── app/
│   ├── approval/          # Expense approval logic & history
│   ├── common/           # Shared utilities, middlewares, constants
│   │   ├── constants/    # Global constants (e.g., Roles)
│   │   ├── dto/          # Data Transfer Objects & Zod schemas
│   │   ├── helper/       # Utility helpers (JWT, Password, etc.)
│   │   ├── middleware/   # Custom middlewares (Auth, Validation, Roles)
│   │   └── services/     # Shared services (DB connection)
│   ├── config/           # Environment configuration
│   ├── dashboard/        # Stats & summary dashboard data
│   ├── expense/          # Core expense management (CRUD & Uploads)
│   ├── finance/          # Finance-specific reimbursement actions
│   ├── report/           # Monthly aggregations & CSV exports
│   ├── user/             # User management & Authentication
│   └── route.ts          # Main API router
├── uploads/              # Local storage for receipt images
├── index.ts              # Application entry point
├── package.json          # Dependencies & scripts
└── tsconfig.json         # TypeScript configuration
```

## ⚙️ Setup & Installation

1.  **Environment Variables**: Create a `.env` file based on `.env.sample`.
    ```env
    PORT=5000
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret
    JWT_REFRESH_SECRET=your_refresh_secret
    ```
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
4.  **Run Production Build**:
    ```bash
    npm run build
    npm run prod
    ```

## 🔐 Authentication & Roles

The system uses JWT-based authentication. Roles are enforced via the `checkRole` middleware.

- **EMPLOYEE**: Can create, view, and manage their own expenses.
- **MANAGER**: Can approve or reject expenses submitted by their assigned employees.
- **FINANCE**: Can perform final approval/reimbursement and access global financial reports.

---

## 🛠 API Documentation

### 1. User Module (`/api/users`)

| Method | Endpoint | Description | Auth | Required Role | Parameters |
| :--- | :--- | :--- | :--- | :--- | :--- |
| POST | `/register` | Register a new user | No | - | `name`, `email`, `password`, `role?`, `managerId?` |
| POST | `/login` | Authenticate & get tokens | No | - | `email`, `password` |
| POST | `/refresh-token` | Renew access token | No | - | `refreshToken` |
| POST | `/logout` | Invalidate refresh token | Yes | - | `refreshToken` |
| GET | `/me` | Get current user profile | Yes | - | - |

### 2. Expense Module (`/api/expenses`)

| Method | Endpoint | Description | Auth | Required Role | Parameters |
| :--- | :--- | :--- | :--- | :--- | :--- |
| POST | `/` | Create expense with receipt | Yes | `EMPLOYEE` | `title`, `description`, `category`, `amount`, `mileageDistance?`, `perDiemDays?`, `receipt` (file) |
| GET | `/my` | List current user's expenses | Yes | `EMPLOYEE` | - |
| GET | `/:id` | Get specific expense details | Yes | `EMPLOYEE` | `id` (Param) |

### 3. Approval Module (`/api/approvals`)

| Method | Endpoint | Description | Auth | Required Role | Parameters |
| :--- | :--- | :--- | :--- | :--- | :--- |
| POST | `/:expenseId/action` | Approve or Reject expense | Yes | `MANAGER`, `FINANCE` | `expenseId` (Param), `action` (APPROVED/REJECTED), `comment` |
| GET | `/:expenseId/history` | Get audit trail for expense | Yes | - | `expenseId` (Param) |
| GET | `/my-history` | View user's approval history | Yes | - | - |

### 4. Finance Module (`/api/finance`)

| Method | Endpoint | Description | Auth | Required Role | Parameters |
| :--- | :--- | :--- | :--- | :--- | :--- |
| POST | `/:expenseId/reimburse` | Process reimbursement | Yes | `FINANCE` | `expenseId` (Param) |

### 5. Dashboard Module (`/api/dashboard`)

| Method | Endpoint | Description | Auth | Required Role | Parameters |
| :--- | :--- | :--- | :--- | :--- | :--- |
| GET | `/employee` | Get stats for employee dashboard | Yes | `EMPLOYEE` | - |
| GET | `/finance` | Get finance overview stats | Yes | `FINANCE` | - |

### 6. Report Module (`/api/reports`)

| Method | Endpoint | Description | Auth | Required Role | Parameters |
| :--- | :--- | :--- | :--- | :--- | :--- |
| GET | `/monthly` | Aggregated monthly report | Yes | `FINANCE`, `MANAGER` | - |
| GET | `/export` | Export filtered report to CSV | Yes | `FINANCE` | `month?`, `year?` (Query) |

---

## 🛡 Validations (Zod)

All requests are strictly validated using Zod schemas located in `app/common/dto` and module-specific `.dto.ts` files. 

- **Expense Categories**: `TRAVEL`, `FOOD`, `ACCOMMODATION`, `MISC`
- **Expense Statuses**: `DRAFT`, `PENDING_MANAGER`, `PENDING_FINANCE`, `APPROVED`, `REJECTED`, `REIMBURSED`

## 📁 Uploads

Receipts are uploaded using `multer` and stored in the `server/uploads/` directory. The file path is saved in the database under `receiptUrl`.
