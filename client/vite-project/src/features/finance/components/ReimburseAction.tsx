import { memo } from 'react';
import { toast } from 'react-hot-toast';

interface ReimburseActionProps {
    onReimburse: () => void;
    isLoading: boolean;
    disabled?: boolean;
}

export const ReimburseAction = memo(({ onReimburse, isLoading, disabled }: ReimburseActionProps) => {
    return (
        <button
            onClick={(e) => {
                e.stopPropagation();

                toast((t) => (
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-gray-700">Confirm Reimbursement?</span>
                        <div className="flex gap-2">
                            <button
                                onClick={() => {
                                    toast.dismiss(t.id);
                                    onReimburse();
                                }}
                                className="px-3 py-1 bg-indigo-600 text-white text-xs rounded-md hover:bg-indigo-700"
                            >
                                Yes
                            </button>
                            <button
                                onClick={() => toast.dismiss(t.id)}
                                className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-md hover:bg-gray-300"
                            >
                                No
                            </button>
                        </div>
                    </div>
                ), {
                    duration: 4000,
                    position: 'top-center',
                    style: {
                        background: '#fff',
                        color: '#333',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    },
                });
            }}
            disabled={isLoading || disabled}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
        >
            {isLoading ? 'Processing...' : 'Reimburse'}
        </button>
    );
});

ReimburseAction.displayName = 'ReimburseAction';
