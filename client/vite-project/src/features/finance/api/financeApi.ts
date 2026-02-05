import { api } from '../../../app/api';
import { type Expense } from '../../../types/expense';

export interface FinanceStats {
    pendingPayments: number;
    reimbursedThisMonth: number;
}

export const financeApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getPendingReimbursements: builder.query<Expense[], void>({
            query: () => '/finance/pending',
            providesTags: ['Finance', 'Expense'],
        }),
        reimburseExpense: builder.mutation<void, string>({
            query: (expenseId) => ({
                url: `/finance/${expenseId}/reimburse`,
                method: 'POST',
            }),
            invalidatesTags: ['Finance', 'Expense'],
        }),
        getFinanceDashboardStats: builder.query<FinanceStats, void>({
            query: () => '/dashboard/finance',
            providesTags: ['Finance'],
            transformResponse: (response: { data: { expensesPendingPayment: number; monthlyReimbursedTotal: number } }) => ({
                pendingPayments: response.data.expensesPendingPayment,
                reimbursedThisMonth: response.data.monthlyReimbursedTotal,
            }),
        }),
        exportCsvReport: builder.mutation<{ url: string }, void>({
            query: () => ({
                url: '/reports/export',
                method: 'GET',
                responseHandler: (response) => response.blob(),
            }),
            transformResponse: (response: Blob) => {
                const url = window.URL.createObjectURL(response);
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `reimbursements-${new Date().toISOString().split('T')[0]}.csv`);
                document.body.appendChild(link);
                link.click();
                link.remove();
                return { url };
            },
        }),
    }),
});

export const {
    useGetPendingReimbursementsQuery,
    useReimburseExpenseMutation,
    useGetFinanceDashboardStatsQuery,
    useExportCsvReportMutation,
} = financeApi;
