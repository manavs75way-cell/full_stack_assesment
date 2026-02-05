import { memo } from 'react';
import { type Expense } from '../../../types/expense';
import { StatusBadge } from '../../../components/shared/StatusBadge';

interface ExpenseFinanceDrawerProps {
    expense: Expense | null;
    isOpen: boolean;
    onClose: () => void;
    onReimburse: (id: string) => void;
    isReimburseLoading: boolean;
}

export const ExpenseFinanceDrawer = memo(
    ({ expense, isOpen, onClose, onReimburse, isReimburseLoading }: ExpenseFinanceDrawerProps) => {
        if (!isOpen || !expense) return null;

        return (
            <div className="fixed inset-0 z-50 flex justify-end">
                {}
                <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />

                {}
                <div className="relative w-full max-w-[420px] bg-white shadow-xl h-full overflow-y-auto animate-in slide-in-from-right duration-300">
                    <div className="p-6 space-y-6">
                        {}
                        <div className="flex justify-between items-start">
                            <h2 className="text-xl font-bold text-gray-900">Expense Details</h2>
                            <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
                                ✕
                            </button>
                        </div>

                        {}
                        <div>
                            <div className="text-sm text-gray-500 mb-1">Title</div>
                            <div className="text-lg font-medium text-gray-900">{expense.title}</div>
                        </div>

                        <div>
                            <div className="text-sm text-gray-500 mb-1">Amount</div>
                            <div className="text-2xl font-bold text-indigo-600">
                                ${expense.calculatedAmount.toLocaleString()}
                            </div>
                        </div>

                        {}
                        <div>
                            <div className="text-sm text-gray-500 mb-1">Status</div>
                            <StatusBadge status={expense.status} />
                        </div>

                        {}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <div className="text-sm text-gray-500 mb-1">Category</div>
                                <div className="font-medium capitalize">{expense.category.toLowerCase()}</div>
                            </div>
                            <div>
                                <div className="text-sm text-gray-500 mb-1">Date</div>
                                <div className="font-medium">
                                    {new Date(expense.submittedAt).toLocaleDateString()}
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="text-sm text-gray-500 mb-1">Description</div>
                            <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{expense.description}</p>
                        </div>

                        {}
                        {expense.receiptUrl && (
                            <div>
                                <div className="text-sm text-gray-500 mb-1">Receipt</div>
                                <div className="border border-gray-200 rounded-lg overflow-hidden">
                                    <img
                                        src={expense.receiptUrl}
                                        alt="Receipt"
                                        className="w-full h-auto object-cover"
                                    />
                                    <div className="p-2 bg-gray-50 text-center">
                                        <a
                                            href={expense.receiptUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-indigo-600 text-sm hover:underline"
                                        >
                                            View Full Receipt
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}

                        {}
                        <div className="pt-6 border-t border-gray-100">
                            {expense.status !== 'REIMBURSED' && (
                                <button
                                    onClick={() => onReimburse(expense._id)}
                                    disabled={isReimburseLoading}
                                    className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white py-2.5 rounded-lg font-medium transition-colors"
                                >
                                    {isReimburseLoading ? 'Processing...' : 'Mark as Reimbursed'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }
);

ExpenseFinanceDrawer.displayName = 'ExpenseFinanceDrawer';
