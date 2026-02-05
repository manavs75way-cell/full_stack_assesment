import { memo } from 'react';

interface StatsProps {
    pendingCount: number;
    approvedCount: number;
    rejectedCount: number;
    reimbursedAmount: number;
}

export const EmployeeStatsCards = memo(({
    pendingCount = 0,
    approvedCount = 0,
    rejectedCount = 0,
    reimbursedAmount = 0
}: StatsProps) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-500 font-medium text-sm">Pending</span>
                    <div className="p-2 bg-orange-50 rounded-lg">
                        <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
                <span className="text-3xl font-bold text-gray-900">{pendingCount}</span>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-500 font-medium text-sm">Approved</span>
                    <div className="p-2 bg-green-50 rounded-lg">
                        <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
                <span className="text-3xl font-bold text-gray-900">{approvedCount}</span>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-500 font-medium text-sm">Reimbursed</span>
                    <div className="p-2 bg-blue-50 rounded-lg">
                        <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
                <span className="text-3xl font-bold text-gray-900">${reimbursedAmount.toLocaleString()}</span>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-500 font-medium text-sm">Rejected</span>
                    <div className="p-2 bg-red-50 rounded-lg">
                        <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
                <span className="text-3xl font-bold text-gray-900">{rejectedCount}</span>
            </div>
        </div>
    );
});

EmployeeStatsCards.displayName = 'EmployeeStatsCards';
