import { useState, useCallback } from 'react';
import { useGetManagerStatsQuery, useGetPendingApprovalsQuery, useApproveRejectExpenseMutation } from '../api/managerApi';
import { type Expense } from '../../../types/expense';

export const useManagerDashboard = () => {
    const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);

    const {
        data: stats,
        isLoading: isStatsLoading,
        error: statsError
    } = useGetManagerStatsQuery();

    const {
        data: pendingExpenses,
        isLoading: isPendingLoading,
        error: pendingError
    } = useGetPendingApprovalsQuery();

    const [approveReject] = useApproveRejectExpenseMutation();

    const openDetailsDrawer = useCallback((expense: Expense) => setSelectedExpense(expense), []);
    const closeDetailsDrawer = useCallback(() => setSelectedExpense(null), []);

    const handleApprovalAction = async (expenseId: string, action: 'APPROVED' | 'REJECTED', comment?: string) => {
        try {
            await approveReject({ expenseId, action, comment }).unwrap();
            if (selectedExpense?._id === expenseId) {
                closeDetailsDrawer();
            }
        } catch (error) {
            console.error('Failed to process approval:', error);
            throw error;
        }
    };

    return {
        stats,
        pendingExpenses,
        isLoading: isStatsLoading || isPendingLoading,
        error: statsError || pendingError,
        selectedExpense,
        openDetailsDrawer,
        closeDetailsDrawer,
        handleApprovalAction,
    };
};
