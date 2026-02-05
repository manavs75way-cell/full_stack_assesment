import { memo } from 'react';
import { type Expense } from '../../../types/expense';
import { StatusBadge } from '../../../components/shared/StatusBadge';

interface ExpenseDetailsDrawerProps {
    expense: Expense | null;
    onClose: () => void;
}

export const ExpenseDetailsDrawer = memo(({ expense, onClose }: ExpenseDetailsDrawerProps) => {
    if (!expense) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose}></div>

            <div className="absolute inset-y-0 right-0 max-w-md w-full flex">
                <div className="h-full w-full bg-white shadow-2xl animate-in slide-in-from-right-full duration-300 flex flex-col">

                    {}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                        <h2 className="text-lg font-bold text-gray-900">Expense Details</h2>
                        <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">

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
                                <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                                    <img
                                        src={expense.receiptUrl}
                                        alt="Receipt"
                                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300 cursor-zoom-in"
                                        onClick={() => window.open(expense.receiptUrl, '_blank')}
                                    />
                                </div>
                            </div>
                        )}

                        {}
                        <div className="border-t border-gray-100 pt-6 space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Submitted</span>
                                <span className="text-gray-900 font-medium">{new Date(expense.submittedAt).toLocaleDateString()}</span>
                            </div>
                            {expense.approvedAt && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Approved</span>
                                    <span className="text-gray-900 font-medium">{new Date(expense.approvedAt).toLocaleDateString()}</span>
                                </div>
                            )}
                        </div>

                    </div>

                    {}
                    {}
                </div>
            </div>
        </div>
    );
});

ExpenseDetailsDrawer.displayName = 'ExpenseDetailsDrawer';
