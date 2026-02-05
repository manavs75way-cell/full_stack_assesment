import { useState, useCallback } from 'react';
import { useGetEmployeeDashboardStatsQuery, useGetMyExpensesQuery } from '../api/employeeApi';
import { type Expense } from '../../../types/expense';

export const useEmployeeDashboard = () => {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);

    const {
        data: stats,
        isLoading: isStatsLoading,
        error: statsError
    } = useGetEmployeeDashboardStatsQuery();

    const {
        data: expenses,
        isLoading: isExpensesLoading,
        error: expensesError
    } = useGetMyExpensesQuery();

    const openCreateModal = useCallback(() => setIsCreateModalOpen(true), []);
    const closeCreateModal = useCallback(() => setIsCreateModalOpen(false), []);

    const openDetailsDrawer = useCallback((expense: Expense) => setSelectedExpense(expense), []);
    const closeDetailsDrawer = useCallback(() => setSelectedExpense(null), []);

    return {
        stats,
        expenses,
        isLoading: isStatsLoading || isExpensesLoading,
        error: statsError || expensesError,
        isCreateModalOpen,
        openCreateModal,
        closeCreateModal,
        selectedExpense,
        openDetailsDrawer,
        closeDetailsDrawer,
    };
};
