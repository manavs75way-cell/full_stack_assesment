
import { useManagerDashboard } from '../../manager/hooks/useManagerDashboard';
import { ManagerStatsCards } from '../../manager/components/ManagerStatsCards';
import { PendingExpenseTable } from '../../manager/components/PendingExpenseTable';
import { ExpenseDetailsDrawer } from '../../manager/components/ExpenseDetailsDrawer';
import { PageLoader } from '../../../components/common/PageLoader';

const ManagerDashboard = () => {
    const {
        stats,
        pendingExpenses,
        isLoading,
        error,
        selectedExpense,
        openDetailsDrawer,
        closeDetailsDrawer,
    } = useManagerDashboard();

    if (isLoading && !stats && !pendingExpenses) {
        return <PageLoader />;
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="bg-red-50 p-4 rounded-lg text-red-700 border border-red-200 shadow-sm max-w-md text-center">
                    <p className="font-semibold">Failed to load dashboard data.</p>
                    <p className="text-sm mt-1">Please try refreshing the page.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50/50 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                {}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Manager Dashboard</h1>
                    <p className="text-sm text-gray-500 mt-1">Review and approve employee expenses.</p>
                </div>

                {}
                <ManagerStatsCards
                    pendingCount={stats?.pendingCount || 0}
                    approvedCount={stats?.approvedCount || 0}
                    rejectedCount={stats?.rejectedCount || 0}
                />

                {}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-gray-900">Pending Approvals</h2>
                        {pendingExpenses && pendingExpenses.length > 0 && (
                            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                {pendingExpenses.length} pending
                            </span>
                        )}
                    </div>

                    <PendingExpenseTable
                        expenses={pendingExpenses || []}
                        isLoading={isLoading}
                        onViewDetails={openDetailsDrawer}
                    />
                </div>
            </div>

            {}
            <ExpenseDetailsDrawer
                expense={selectedExpense}
                onClose={closeDetailsDrawer}
            />
        </div>
    );
};

export default ManagerDashboard;
