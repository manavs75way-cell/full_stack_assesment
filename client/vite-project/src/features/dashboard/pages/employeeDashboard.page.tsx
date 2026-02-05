
import { useEmployeeDashboard } from '../../employee/hooks/useEmployeeDashboard';
import { EmployeeStatsCards } from '../../employee/components/EmployeeStatsCards';
import { ExpenseTable } from '../../employee/components/ExpenseTable';
import { CreateExpenseModal } from '../../employee/components/CreateExpenseModal';
import { ExpenseDetailsDrawer } from '../../employee/components/ExpenseDetailsDrawer';
import { PageLoader } from '../../../components/common/PageLoader';

const EmployeeDashboard = () => {
    const {
        stats,
        expenses,
        isLoading,
        error,
        isCreateModalOpen,
        openCreateModal,
        closeCreateModal,
        selectedExpense,
        openDetailsDrawer,
        closeDetailsDrawer,
    } = useEmployeeDashboard();

    if (isLoading && !stats && !expenses) {
        return <PageLoader />;
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="bg-red-50 p-4 rounded-lg text-red-700">
                    <p>Failed to load dashboard data. Please try refreshing.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50/50 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                {}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Employee Dashboard</h1>
                        <p className="text-sm text-gray-500 mt-1">Manage your expenses and view reimbursement status.</p>
                    </div>
                    <button
                        onClick={openCreateModal}
                        className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
                    >
                        <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        New Expense
                    </button>
                </div>

                {}
                <EmployeeStatsCards
                    pendingCount={stats?.pendingCount || 0}
                    approvedCount={stats?.approvedCount || 0}
                    rejectedCount={stats?.rejectedCount || 0}
                    reimbursedAmount={stats?.reimbursedAmount || 0}
                />

                {}
                <div className="space-y-4">
                    <h2 className="text-lg font-semibold text-gray-900">Recent Expenses</h2>
                    <ExpenseTable
                        expenses={expenses || []}
                        isLoading={isLoading}
                        onViewDetails={openDetailsDrawer}
                    />
                </div>
            </div>

            {}
            <CreateExpenseModal
                isOpen={isCreateModalOpen}
                onClose={closeCreateModal}
            />

            <ExpenseDetailsDrawer
                expense={selectedExpense}
                onClose={closeDetailsDrawer}
            />
        </div>
    );
};

export default EmployeeDashboard;
