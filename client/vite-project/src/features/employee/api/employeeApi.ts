import { api } from '../../../app/api';
import { type Expense } from '../../../types/expense';

export const employeeApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getEmployeeDashboardStats: builder.query<{
            pendingCount: number;
            approvedCount: number;
            rejectedCount: number;
            reimbursedAmount: number;
        }, void>({
            query: () => '/dashboard/employee',
            providesTags: ['Expense'],
            transformResponse: (response: {
                data: {
                    pendingCount: number;
                    approvedCount: number;
                    rejectedCount: number;
                    reimbursedAmount: number;
                }
            }) => response.data,
        }),
        getMyExpenses: builder.query<Expense[], void>({
            query: () => '/expenses/my',
            providesTags: ['Expense'],
            transformResponse: (response: { data: Expense[] }) => response.data,
        }),
        createExpense: builder.mutation<Expense, FormData>({
            query: (formData) => ({
                url: '/expenses',
                method: 'POST',
                body: formData,
            }),
            transformResponse: (response: { data: Expense }) => response.data,
            invalidatesTags: ['Expense'],
        }),
    }),
});

export const {
    useGetEmployeeDashboardStatsQuery,
    useGetMyExpensesQuery,
    useCreateExpenseMutation,
} = employeeApi;
