import { memo } from 'react';
import { type Expense } from '../../../types/expense';
import { StatusBadge } from '../../../components/shared/StatusBadge';

interface ExpenseRowProps {
    expense: Expense;
    onViewDetails: (expense: Expense) => void;
}

export const ExpenseRow = memo(({ expense, onViewDetails }: ExpenseRowProps) => {
    return (
        <tr className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => onViewDetails(expense)}>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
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
            <td className="px-6 py-4 whitespace-nowrap">
                <StatusBadge status={expense.status} />
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(expense.submittedAt).toLocaleDateString()}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onViewDetails(expense);
                    }}
                    className="text-blue-600 hover:text-blue-900 font-semibold"
                >
                    View
                </button>
            </td>
        </tr>
    );
});

ExpenseRow.displayName = 'ExpenseRow';
