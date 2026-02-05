import { memo, useState } from 'react';
import { useApproveRejectExpenseMutation } from '../../expense/api/expenseApi';
import { ApprovalAction } from '../../../types/expense';

interface ApprovalActionsProps {
    expenseId: string;
    onComplete?: () => void;
}

export const ApprovalActions = memo(({ expenseId, onComplete }: ApprovalActionsProps) => {
    const [approveReject, { isLoading }] = useApproveRejectExpenseMutation();
    const [isRejecting, setIsRejecting] = useState(false);
    const [comment, setComment] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleAction = async (action: ApprovalAction) => {
        if (action === ApprovalAction.REJECTED && !comment.trim()) {
            setError('A comment is required for rejection.');
            return;
        }

        try {
            setError(null);
            await approveReject({
                expenseId,
                action,
                comment: comment || undefined,
            }).unwrap();

            setIsRejecting(false);
            setComment('');
            onComplete?.();
        } catch (err: any) {
            setError(err?.data?.message || 'Failed to process action.');
        }
    };

    if (isRejecting) {
        return (
            <div className="p-4 bg-red-50 rounded-xl border border-red-100 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                <h4 className="text-sm font-semibold text-red-900">Reason for Rejection</h4>
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Provide a detailed reason..."
                    className="w-full p-2 text-sm border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none bg-white min-h-[80px]"
                />
                {error && <p className="text-xs text-red-600 italic">{error}</p>}
                <div className="flex gap-2 justify-end">
                    <button
                        onClick={() => setIsRejecting(false)}
                        className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
                        disabled={isLoading}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => handleAction(ApprovalAction.REJECTED)}
                        disabled={isLoading}
                        className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg shadow-sm disabled:bg-gray-400 transition-all"
                    >
                        {isLoading ? 'Processing...' : 'Confirm Reject'}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col space-y-2">
            <div className="flex gap-3">
                <button
                    onClick={() => handleAction(ApprovalAction.APPROVED)}
                    disabled={isLoading}
                    className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg shadow-sm disabled:bg-gray-400 transition-all"
                >
                    {isLoading ? 'Processing...' : 'Approve'}
                </button>
                <button
                    onClick={() => setIsRejecting(true)}
                    disabled={isLoading}
                    className="flex-1 px-4 py-2 bg-white hover:bg-red-50 text-red-600 border border-red-200 text-sm font-semibold rounded-lg shadow-sm disabled:opacity-50 transition-all"
                >
                    Reject
                </button>
            </div>
            {error && <p className="text-xs text-red-600 text-center">{error}</p>}
        </div>
    );
});

ApprovalActions.displayName = 'ApprovalActions';
