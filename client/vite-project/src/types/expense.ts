export const ExpenseStatus = {
    DRAFT: 'DRAFT',
    PENDING_MANAGER: 'PENDING_MANAGER',
    PENDING_FINANCE: 'PENDING_FINANCE',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    REIMBURSED: 'REIMBURSED',
} as const;

export type ExpenseStatus = (typeof ExpenseStatus)[keyof typeof ExpenseStatus];

export const ExpenseCategory = {
    TRAVEL: 'TRAVEL',
    FOOD: 'FOOD',
    ACCOMMODATION: 'ACCOMMODATION',
    MISC: 'MISC',
} as const;

export type ExpenseCategory = (typeof ExpenseCategory)[keyof typeof ExpenseCategory];

export const ApprovalAction = {
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
} as const;

export type ApprovalAction = (typeof ApprovalAction)[keyof typeof ApprovalAction];

export interface Expense {
    _id: string;
    employeeId: string;
    title: string;
    description: string;
    category: ExpenseCategory;
    amount: number;
    mileageDistance?: number;
    mileageAmount?: number;
    perDiemDays?: number;
    perDiemAmount?: number;
    calculatedAmount: number;
    receiptUrl?: string;
    status: ExpenseStatus;
    policyFlags: string[];
    submittedAt: string;
    approvedAt?: string;
    paidAt?: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateExpenseRequest {
    title: string;
    description: string;
    category: ExpenseCategory;
    amount: number;
    mileageDistance?: number;
    perDiemDays?: number;
    receipt?: File;
}

export interface ApprovalRequest {
    expenseId: string;
    action: ApprovalAction;
    comment?: string;
}

export interface ApprovalHistory {
    _id: string;
    expenseId: string;
    approverId: string;
    approverRole: string;
    action: ApprovalAction;
    comment?: string;
    createdAt: string;
}
