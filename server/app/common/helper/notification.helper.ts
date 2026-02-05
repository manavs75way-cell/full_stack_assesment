import { ApproverRole } from "../types/workflow.types";

export enum NotificationType {
    EXPENSE_SUBMITTED = "EXPENSE_SUBMITTED",
    MANAGER_APPROVED = "MANAGER_APPROVED",
    FINANCE_APPROVED = "FINANCE_APPROVED",
    EXPENSE_REJECTED = "EXPENSE_REJECTED",
    EXPENSE_REIMBURSED = "EXPENSE_REIMBURSED"
}

interface NotificationPayload {
    type: NotificationType;
    expenseId: string;
    description: string;
    employeeId: string;
    triggeredBy: string;
    newStatus: string;
    comment?: string;
}

export const notificationService = {
    triggerNotification: async (payload: NotificationPayload) => {
        console.log(`[NOTIFICATION] Event: ${payload.type} | Expense: ${payload.expenseId}`);
        console.log(`Payload:`, JSON.stringify(payload, null, 2));
    },
    triggerApprovalNotification: async (payload: any) => {
        console.log(`[NOTIFICATION STUB (LEGACY)]`, payload);
    }
};
