import { memo } from 'react';

interface FinanceStatsCardsProps {
    pendingPayments: number;
    reimbursedThisMonth: number;
}

export const FinanceStatsCards = memo(({ pendingPayments, reimbursedThisMonth }: FinanceStatsCardsProps) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="text-sm font-medium text-gray-500 mb-1">Pending Payments</div>
                <div className="text-3xl font-bold text-gray-900">{pendingPayments}</div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="text-sm font-medium text-gray-500 mb-1">Reimbursed This Month</div>
                <div className="text-3xl font-bold text-gray-900">${reimbursedThisMonth.toLocaleString()}</div>
            </div>
        </div>
    );
});

FinanceStatsCards.displayName = 'FinanceStatsCards';
