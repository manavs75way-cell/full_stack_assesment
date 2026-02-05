import { memo } from 'react';
import { useFinanceDashboard } from '../hooks/useFinanceDashboard';
import { FinanceStatsCards } from '../components/FinanceStatsCards';
import { PendingReimbursementTable } from '../components/PendingReimbursementTable';
import { ExpenseFinanceDrawer } from '../components/ExpenseFinanceDrawer';
import { PageLoader } from '../../../components/common/PageLoader';

const FinanceDashboard = () => {
    const {
        stats,
        pendingReimbursements,
        selectedExpense,
        isDrawerOpen,
        isLoading,
        isReimburseLoading,
        isExportLoading,
        error,
        handleReimburse,
        handleViewExpense,
        handleCloseDrawer,
        handleExportCsv,
    } = useFinanceDashboard();

    if (isLoading) {
        return <PageLoader />;
    }

    if (error) {
        return (
            <div className="p-8 text-center text-red-600 bg-red-50 rounded-lg mx-6 mt-6">
                <p>Error loading dashboard. Please try again later.</p>
            </div>
        );
    }

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-full">
            {}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Finance Dashboard</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Manage pending reimbursements and view financial stats.
                    </p>
                </div>
                <button
                    onClick={handleExportCsv}
                    disabled={isExportLoading}
                    className="bg-gray-800 hover:bg-gray-900 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors self-start md:self-auto"
                >
                    {isExportLoading ? (
                        <span>Exporting...</span>
                    ) : (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                />
                            </svg>
                            Export CSV
                        </>
                    )}
                </button>
            </div>

            {}
            {stats && (
                <FinanceStatsCards
                    pendingPayments={stats.pendingPayments}
                    reimbursedThisMonth={stats.reimbursedThisMonth}
                />
            )}

            {}
            <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Reimbursements</h2>
                <PendingReimbursementTable
                    expenses={pendingReimbursements}
                    onView={handleViewExpense}
                    onReimburse={handleReimburse}
                    loadingId={null}
                    isReimburseLoading={isReimburseLoading}
                />
            </div>

            {}
            <ExpenseFinanceDrawer
                expense={selectedExpense}
                isOpen={isDrawerOpen}
                onClose={handleCloseDrawer}
                onReimburse={handleReimburse}
                isReimburseLoading={isReimburseLoading}
            />
        </div>
    );
};

export default memo(FinanceDashboard);
