import { useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import {
    useGetPendingReimbursementsQuery,
    useReimburseExpenseMutation,
    useGetFinanceDashboardStatsQuery,
    useExportCsvReportMutation,
} from '../api/financeApi';
import { type Expense } from '../../../types/expense';

export const useFinanceDashboard = () => {
    const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const {
        data: stats,
        isLoading: isStatsLoading,
        error: statsError,
    } = useGetFinanceDashboardStatsQuery();

    const {
        data: pendingReimbursements,
        isLoading: isPendingLoading,
        isFetching: isPendingFetching,
        error: pendingError,
    } = useGetPendingReimbursementsQuery();

    const [reimburseExpense, { isLoading: isReimburseLoading }] =
        useReimburseExpenseMutation();

    const [exportCsv, { isLoading: isExportLoading }] = useExportCsvReportMutation();

        const handleReimburse = useCallback(
        async (expenseId: string) => {
            try {
                await reimburseExpense(expenseId).unwrap();
                if (selectedExpense?._id === expenseId) {
                    setIsDrawerOpen(false);
                    setSelectedExpense(null);
                }
                toast.success('Expense reimbursed successfully');
            } catch (error: any) {
                console.error('Failed to reimburse:', error);
                toast.error(error?.data?.message || 'Failed to reimburse expense');
            }
        },
        [reimburseExpense, selectedExpense]
    );

    const handleViewExpense = useCallback((expense: Expense) => {
        setSelectedExpense(expense);
        setIsDrawerOpen(true);
    }, []);

    const handleCloseDrawer = useCallback(() => {
        setIsDrawerOpen(false);
        setSelectedExpense(null);
    }, []);

    const handleExportCsv = useCallback(async () => {
        try {
            await exportCsv().unwrap();
            toast.success('Report exported successfully');
        } catch (error) {
            console.error('Failed to export CSV:', error);
            toast.error('Failed to export report');
        }
    }, [exportCsv]);

    return {
        stats,
        pendingReimbursements: pendingReimbursements || [],
        selectedExpense,
        isDrawerOpen,
        isLoading: isStatsLoading || isPendingLoading,
        isFetching: isPendingFetching,
        isReimburseLoading,
        isExportLoading,
        error: statsError || pendingError,

        handleReimburse,
        handleViewExpense,
        handleCloseDrawer,
        handleExportCsv,
    };
};
