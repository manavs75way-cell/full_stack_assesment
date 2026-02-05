import { memo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ExpenseCategory } from '../../../types/expense';
import { useCreateExpenseMutation } from '../api/employeeApi';

const createExpenseSchema = z.object({
    title: z.string().min(3, 'Title is required (min 3 chars)'),
    description: z.string().min(10, 'Description is required (min 10 chars)'),
    category: z.nativeEnum(ExpenseCategory),
    amount: z.number().min(0.01, 'Amount must be greater than 0'),
    mileageDistance: z.number().optional(),
    perDiemDays: z.number().optional(),
    receipt: z.any().optional(),
});

type CreateExpenseFormValues = z.infer<typeof createExpenseSchema>;

interface CreateExpenseModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CreateExpenseModal = memo(({ isOpen, onClose }: CreateExpenseModalProps) => {
    const [createExpense, { isLoading, error }] = useCreateExpenseMutation();

    const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateExpenseFormValues>({
        resolver: zodResolver(createExpenseSchema),
        defaultValues: {
            category: ExpenseCategory.MISC,
            amount: undefined,
        }
    });

    const onSubmit = async (data: CreateExpenseFormValues) => {
        try {
            const formData = new FormData();
            formData.append('title', data.title);
            formData.append('description', data.description);
            formData.append('category', data.category);
            formData.append('amount', data.amount.toString());

            if (data.mileageDistance) formData.append('mileageDistance', data.mileageDistance.toString());
            if (data.perDiemDays) formData.append('perDiemDays', data.perDiemDays.toString());

            if (data.receipt && data.receipt[0]) {
                formData.append('receipt', data.receipt[0]);
            }

            await createExpense(formData).unwrap();

            reset();
            onClose();
        } catch (err) {
            console.error('Failed to create expense:', err);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>
            <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 animate-in fade-in zoom-in-95 duration-200">
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900">New Expense Claim</h3>
                    <p className="text-sm text-gray-500 mt-1">Fill in the details for your reimbursement.</p>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                        Submission failed. Please try again.
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input
                            {...register('title')}
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                            placeholder="e.g. Client Dinner"
                        />
                        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title.message?.toString()}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <select
                                {...register('category')}
                                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            >
                                {Object.values(ExpenseCategory).map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Base Amount ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                {...register('amount', { valueAsNumber: true })}
                                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                placeholder="0.00"
                            />
                            {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount.message?.toString()}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            {...register('description')}
                            rows={3}
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                            placeholder="Provide details about the expense..."
                        />
                        {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description.message?.toString()}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Receipt Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            {...register('receipt')}
                            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-all"
                        />
                        {errors.receipt && <p className="text-xs text-red-500 mt-1">{errors.receipt.message?.toString()}</p>}
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm shadow-blue-500/30"
                        >
                            {isLoading ? 'Submitting...' : 'Submit Claim'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
});

CreateExpenseModal.displayName = 'CreateExpenseModal';
