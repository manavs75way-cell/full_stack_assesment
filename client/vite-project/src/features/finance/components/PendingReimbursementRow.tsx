import { memo } from 'react';
import { type Expense } from '../../../types/expense';
import { StatusBadge } from '../../../components/shared/StatusBadge';
import { ReimburseAction } from './ReimburseAction';

interface PendingReimbursementRowProps {
    expense: Expense;
    onView: (expense: Expense) => void;
    onReimburse: (id: string) => void;
    isReimbursementLoading: boolean;
}

export const PendingReimbursementRow = memo(
    ({ expense, onView, onReimburse, isReimbursementLoading }: PendingReimbursementRowProps) => {
        return (
            <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {}
                    Employee #{expense.employeeId.slice(-4)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{expense.title}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                    {expense.category.toLowerCase()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${expense.calculatedAmount.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {expense.approvedAt ? new Date(expense.approvedAt).toLocaleDateString() : '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={expense.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
                    <button
                        onClick={() => onView(expense)}
                        className="text-indigo-600 hover:text-indigo-900 hover:underline"
                    >
                        View
                    </button>
                    <ReimburseAction
                        onReimburse={() => onReimburse(expense._id)}
                        isLoading={isReimbursementLoading}
                    />
                </td>
            </tr>
        );
    }
);

PendingReimbursementRow.displayName = 'PendingReimbursementRow';
