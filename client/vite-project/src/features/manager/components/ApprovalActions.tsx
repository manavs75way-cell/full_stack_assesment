import React, { useState } from 'react';
import { useApproveRejectExpenseMutation } from '../api/managerApi';

interface ApprovalActionsProps {
    expenseId: string;
    onActionComplete?: () => void;
}

export const ApprovalActions = ({ expenseId, onActionComplete }: ApprovalActionsProps) => {
    const [approveRejectLimit, { isLoading }] = useApproveRejectExpenseMutation();
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectReason, setRejectReason] = useState('');

    const handleApprove = async (e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            await approveRejectLimit({ expenseId, action: 'APPROVED' }).unwrap();
            onActionComplete?.();
        } catch (error) {
            console.error('Approval failed', error);
        }
    };

    const handleRejectSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await approveRejectLimit({ expenseId, action: 'REJECTED', comment: rejectReason }).unwrap();
            setIsRejectModalOpen(false);
            setRejectReason('');
            onActionComplete?.();
        } catch (error) {
            console.error('Rejection failed', error);
        }
    };

    if (isRejectModalOpen) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={(e) => e.stopPropagation()}>
                <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6 animate-in fade-in zoom-in duration-200">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Reject Expense</h3>
                    <form onSubmit={handleRejectSubmit}>
                        <textarea
                            className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none resize-none"
                            rows={3}
                            placeholder="Reason for rejection (required)..."
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            required
                        />
                        <div className="flex justify-end gap-3 mt-4">
                            <button
                                type="button"
                                onClick={() => setIsRejectModalOpen(false)}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading || !rejectReason.trim()}
                                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
                            >
                                {isLoading ? 'Rejecting...' : 'Confirm Reject'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="flex gap-2">
            <button
                onClick={handleApprove}
                disabled={isLoading}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-all focus:ring-2 focus:ring-green-400 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isLoading ? '...' : 'Approve'}
            </button>
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    setIsRejectModalOpen(true);
                }}
                disabled={isLoading}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm transition-all focus:ring-2 focus:ring-red-400 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Reject
            </button>
        </div>
    );
};
