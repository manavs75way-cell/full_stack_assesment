import { memo } from 'react';
import { type Expense } from '../../../types/expense';
import { StatusBadge } from '../../../components/shared/StatusBadge';
import { ApprovalActions } from './ApprovalActions';

interface PendingExpenseRowProps {
    expense: Expense;
    onViewDetails: (expense: Expense) => void;
}

export const PendingExpenseRow = memo(({ expense, onViewDetails }: PendingExpenseRowProps) => {
    const employeeName = typeof expense.employeeId === 'object' && expense.employeeId !== null
        ? (expense.employeeId as any).name
        : 'Unknown Employee';

    return (
        <tr className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => onViewDetails(expense)}>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {employeeName}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {expense.title}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {expense.category}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
                ${expense.calculatedAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(expense.submittedAt).toLocaleDateString()}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge status={expense.status} />
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex justify-end items-center gap-3">
                    <ApprovalActions expenseId={expense._id} />
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onViewDetails(expense);
                        }}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                    >
                        View
                    </button>
                </div>
            </td>
        </tr>
    );
});

PendingExpenseRow.displayName = 'PendingExpenseRow';
