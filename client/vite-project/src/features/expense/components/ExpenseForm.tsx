import { memo } from 'react';
import { useExpenseForm } from '../hooks/useExpenseForm';
import { ExpenseCategory } from '../../../types/expense';

interface ExpenseFormProps {
    onSuccess?: () => void;
}

export const ExpenseForm = memo(({ onSuccess }: ExpenseFormProps) => {
    const { form, onSubmit, isLoading, error } = useExpenseForm(onSuccess);
    const { register, formState: { errors } } = form;

    return (
        <form onSubmit={onSubmit} className="space-y-6 max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="space-y-1">
                <h2 className="text-xl font-semibold text-gray-900">Submit New Expense</h2>
                <p className="text-sm text-gray-500">Provide details and attach your receipt for reimbursement.</p>
            </div>

            {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                    {'data' in error ? (error.data as any).message : 'An error occurred during submission.'}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <input
                        {...register('title')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                        placeholder="e.g. Flight to London"
                    />
                    {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
                </div>

                <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <select
                        {...register('category')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                    >
                        {Object.values(ExpenseCategory).map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    {errors.category && <p className="text-xs text-red-500">{errors.category.message}</p>}
                </div>

                <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">Amount ($)</label>
                    <input
                        type="number"
                        step="0.01"
                        {...register('amount')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                    />
                    {errors.amount && <p className="text-xs text-red-500">{errors.amount.message}</p>}
                </div>

                <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700">Receipt Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        {...register('receipt')}
                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-all"
                    />
                </div>
            </div>

            <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                    {...register('description')}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                    placeholder="Describe the business purpose..."
                />
                {errors.description && <p className="text-xs text-red-500">{errors.description.message}</p>}
            </div>

            <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
            >
                {isLoading ? 'Submitting...' : 'Submit Claim'}
            </button>
        </form>
    );
});

ExpenseForm.displayName = 'ExpenseForm';
