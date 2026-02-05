import { api } from '../../../app/api';
import { type Expense, type ApprovalHistory } from '../../../types/expense';

export const managerApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getManagerStats: builder.query<{
            pendingCount: number;
            approvedCount: number;
            rejectedCount: number;
        }, void>({
            query: () => '/dashboard/manager',
            providesTags: ['Approval'],
            transformResponse: (response: { data: any }) => response.data,
        }),
        getPendingApprovals: builder.query<Expense[], void>({
            query: () => '/approvals/manager/pending',
            providesTags: ['Approval', 'Expense'],
            transformResponse: (response: { data: Expense[] }) => response.data,
        }),
        approveRejectExpense: builder.mutation<{ success: boolean; data: Expense }, { expenseId: string; action: 'APPROVED' | 'REJECTED'; comment?: string }>({
            query: ({ expenseId, ...body }) => ({
                url: `/approvals/${expenseId}/action`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Approval', 'Expense'],
        }),
        getApprovalHistory: builder.query<ApprovalHistory[], string>({
            query: (expenseId) => `/approvals/${expenseId}/history`,
            transformResponse: (response: { data: ApprovalHistory[] }) => response.data,
        }),
    }),
});

export const {
    useGetManagerStatsQuery,
    useGetPendingApprovalsQuery,
    useApproveRejectExpenseMutation,
    useGetApprovalHistoryQuery,
} = managerApi;
