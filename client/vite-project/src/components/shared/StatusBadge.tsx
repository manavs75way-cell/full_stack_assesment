import { memo } from 'react';
import { clsx } from 'clsx';
import { ExpenseStatus } from '../../types/expense';

interface StatusBadgeProps {
    status: ExpenseStatus;
    className?: string;
}

const statusConfig: Record<ExpenseStatus, { label: string; bgs: string; text: string }> = {
    [ExpenseStatus.DRAFT]: { label: 'Draft', bgs: 'bg-gray-100', text: 'text-gray-700' },
    [ExpenseStatus.PENDING_MANAGER]: { label: 'Pending Manager', bgs: 'bg-yellow-100', text: 'text-yellow-700' },
    [ExpenseStatus.PENDING_FINANCE]: { label: 'Pending Finance', bgs: 'bg-blue-100', text: 'text-blue-700' },
    [ExpenseStatus.APPROVED]: { label: 'Approved', bgs: 'bg-green-100', text: 'text-green-700' },
    [ExpenseStatus.REJECTED]: { label: 'Rejected', bgs: 'bg-red-100', text: 'text-red-700' },
    [ExpenseStatus.REIMBURSED]: { label: 'Reimbursed', bgs: 'bg-indigo-100', text: 'text-indigo-700' },
};

export const StatusBadge = memo(({ status, className }: StatusBadgeProps) => {
    const config = statusConfig[status];

    return (
        <span
            className={clsx(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-transparent transition-colors',
                config.bgs,
                config.text,
                className
            )}
        >
            {config.label}
        </span>
    );
});

StatusBadge.displayName = 'StatusBadge';
