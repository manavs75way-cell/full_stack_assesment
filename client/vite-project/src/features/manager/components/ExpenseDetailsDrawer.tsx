import { memo } from 'react';
import { type Expense } from '../../../types/expense';
import { StatusBadge } from '../../../components/shared/StatusBadge';
import { ApprovalActions } from './ApprovalActions';
import { useGetApprovalHistoryQuery } from '../api/managerApi';

interface ExpenseDetailsDrawerProps {
    expense: Expense | null;
    onClose: () => void;
}

const HistoryList = ({ expenseId }: { expenseId: string }) => {
    const { data: history, isLoading } = useGetApprovalHistoryQuery(expenseId);

    if (isLoading) return <div className="text-sm text-gray-500 py-2">Loading history...</div>;
    if (!history || history.length === 0) return <div className="text-sm text-gray-400 py-2 italic">No approval history yet.</div>;

    return (
        <div className="space-y-4 mt-4">
            {history.map((record) => (
                <div key={record._id} className="flex gap-3 text-sm">
                    <div className="flex-shrink-0 mt-0.5">
                        <div className={`w-2 h-2 rounded-full ${record.action === 'APPROVED' ? 'bg-green-500' :
                                record.action === 'REJECTED' ? 'bg-red-500' : 'bg-gray-300'
                            }`} />
                    </div>
                    <div>
                        <p className="font-medium text-gray-900">
                            {record.action} by <span className="text-gray-600">{(record as any).approverId?.name || 'Unknown'}</span>
                        </p>
                        <p className="text-xs text-gray-500">{new Date(record.createdAt).toLocaleString()}</p>
                        {record.comment && (
                            <p className="mt-1 text-gray-600 bg-gray-50 p-2 rounded text-xs italic">
                                "{record.comment}"
                            </p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export const ExpenseDetailsDrawer = memo(({ expense, onClose }: ExpenseDetailsDrawerProps) => {
    if (!expense) return null;

    const employeeName = typeof expense.employeeId === 'object' && expense.employeeId !== null
        ? (expense.employeeId as any).name
        : 'Unknown Employee';

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose}></div>

            <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
                <div className="h-full w-full bg-white shadow-2xl animate-in slide-in-from-right-full duration-300 flex flex-col">

                    {}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Expense Details</h2>
                            <p className="text-sm text-gray-500">Submitted by {employeeName}</p>
                        </div>
                        <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {}
                    <div className="flex-1 overflow-y-auto p-6 space-y-8">

                        {}
                        {expense.status === 'PENDING_MANAGER' && (
                            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                                <h4 className="text-sm font-semibold text-blue-900 mb-3 uppercase tracking-wide">Manager Actions</h4>
                                <div className="flex gap-3">
                                    <ApprovalActions expenseId={expense._id} onActionComplete={onClose} />
                                </div>
                            </div>
                        )}

                        {}
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</label>
                                <p className="text-gray-900 font-medium text-lg">{expense.title}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</label>
                                    <p className="text-2xl font-bold text-gray-900">${expense.calculatedAmount.toLocaleString()}</p>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</label>
                                    <div className="mt-1">
                                        <StatusBadge status={expense.status} />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</label>
                                <p className="text-gray-700 bg-gray-50 inline-block px-3 py-1 rounded-full text-sm mt-1">{expense.category}</p>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</label>
                                <p className="text-gray-600 bg-gray-50 p-3 rounded-lg mt-1 text-sm leading-relaxed">
                                    {expense.description}
                                </p>
                            </div>
                        </div>

                        {}
                        {expense.receiptUrl && (
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Receipt</label>
                                <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50 group relative">
                                    <img
                                        src={expense.receiptUrl}
                                        alt="Receipt"
                                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300 cursor-zoom-in"
                                        onClick={() => window.open(expense.receiptUrl, '_blank')}
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                        <span className="text-white text-sm font-medium">Click to view full size</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {}
                        <div className="border-t border-gray-100 pt-6">
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Approval History</h3>
                            <HistoryList expenseId={expense._id} />
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
});

ExpenseDetailsDrawer.displayName = 'ExpenseDetailsDrawer';
