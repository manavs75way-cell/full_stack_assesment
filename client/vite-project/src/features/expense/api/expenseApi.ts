

import { api } from '../../../app/api';
import type {
    Expense,
    ApprovalRequest,
    ApprovalHistory
} from '../../../types/expense';

export const expenseApi = api.injectEndpoints({
    endpoints: (builder) => ({

        getMyExpenses: builder.query<{ success: boolean; data: Expense[] }, void>({
            query: () => '/expenses/my',
            providesTags: (result) =>
                result
                    ? [
                        ...result.data.map(({ _id }) => ({ type: 'Expense' as const, id: _id })),
                        { type: 'Expense', id: 'LIST' },
                    ]
                    : [{ type: 'Expense', id: 'LIST' }],
        }),

        createExpense: builder.mutation<{ success: boolean; message: string; data: Expense }, FormData>({
            query: (body) => ({
                url: '/expenses',
                method: 'POST',
                body,
            }),
            invalidatesTags: [{ type: 'Expense', id: 'LIST' }],
        }),

        approveRejectExpense: builder.mutation<{ success: boolean; message: string; data: any }, ApprovalRequest>({
            query: ({ expenseId, ...body }) => ({
                url: `/approvals/${expenseId}/action`,
                method: 'POST',
                body,
            }),
            invalidatesTags: (_result, _error, { expenseId }) => [
                { type: 'Expense', id: expenseId },
                { type: 'Expense', id: 'LIST' },
                { type: 'Approval', id: 'HISTORY' }
            ],
        }),

        getMyApprovalHistory: builder.query<{ success: boolean; data: ApprovalHistory[] }, void>({
            query: () => '/approvals/my-history',
            providesTags: [{ type: 'Approval', id: 'HISTORY' }],
        }),
    }),
    overrideExisting: false,
});

export const {
    useGetMyExpensesQuery,
    useCreateExpenseMutation,
    useApproveRejectExpenseMutation,
    useGetMyApprovalHistoryQuery,
} = expenseApi;
