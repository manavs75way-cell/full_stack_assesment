import { memo } from 'react';

interface StatsProps {
    pendingCount: number;
    approvedCount: number;
    rejectedCount: number;
}

export const ManagerStatsCards = memo(({
    pendingCount = 0,
    approvedCount = 0,
    rejectedCount = 0
}: StatsProps) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-500 font-medium text-sm">Pending Approvals</span>
                    <div className="p-2 bg-purple-50 rounded-lg">
                        <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                </div>
                <span className="text-3xl font-bold text-gray-900">{pendingCount}</span>
            </div>

            {}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-500 font-medium text-sm">Approved by Me</span>
                    <div className="p-2 bg-green-50 rounded-lg">
                        <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
                <span className="text-3xl font-bold text-gray-900">{approvedCount}</span>
            </div>

            {}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-500 font-medium text-sm">Rejected by Me</span>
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

ManagerStatsCards.displayName = 'ManagerStatsCards';
