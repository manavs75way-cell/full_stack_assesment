import { memo } from 'react';
import { type Expense } from '../../../types/expense';
import { PendingReimbursementRow } from './PendingReimbursementRow';

interface PendingReimbursementTableProps {
    expenses: Expense[];
    onView: (expense: Expense) => void;
    onReimburse: (id: string) => void;
    loadingId: string | null;
    isReimburseLoading: boolean;
}

export const PendingReimbursementTable = memo(
    ({ expenses, onView, onReimburse, isReimburseLoading }: PendingReimbursementTableProps) => {
        if (expenses.length === 0) {
            return (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center text-gray-500">
                    No pending reimbursements found.
                </div>
            );
        }

        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Employee
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Title
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Category
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Amount
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Approved Date
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Status
                                </th>
                                <th
                                    scope="col"
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                >
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {expenses.map((expense) => (
                                <PendingReimbursementRow
                                    key={expense._id}
                                    expense={expense}
                                    onView={onView}
                                    onReimburse={onReimburse}
                                    isReimbursementLoading={isReimburseLoading}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }
);

PendingReimbursementTable.displayName = 'PendingReimbursementTable';
