import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ExpenseCategory } from '../../../types/expense';
import { useCreateExpenseMutation } from '../api/expenseApi';

const expenseSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters'),
    description: z.string().min(10, 'Description must be at least 10 characters'),
    category: z.nativeEnum(ExpenseCategory).refine((val) => Object.values(ExpenseCategory).includes(val), {
        message: 'Please select a valid category',
    }),
    amount: z.coerce.number().positive('Amount must be positive'),
    mileageDistance: z.coerce.number().positive().optional(),
    perDiemDays: z.coerce.number().positive().optional(),
    receipt: z.any().optional(),
});

type ExpenseFormValues = z.infer<typeof expenseSchema>;

export const useExpenseForm = (onSuccess?: () => void) => {
    const [createExpense, { isLoading, error }] = useCreateExpenseMutation();

    const form = useForm<ExpenseFormValues>({
        resolver: zodResolver(expenseSchema) as unknown as Resolver<ExpenseFormValues>,
        defaultValues: {
            title: '',
            description: '',
            category: ExpenseCategory.MISC,
            amount: 0,
        },
    });

    const onSubmit = async (values: ExpenseFormValues) => {
        try {
            const formData = new FormData();
            formData.append('title', values.title);
            formData.append('description', values.description);
            formData.append('category', values.category);
            formData.append('amount', String(values.amount));

            if (values.mileageDistance) {
                formData.append('mileageDistance', String(values.mileageDistance));
            }
            if (values.perDiemDays) {
                formData.append('perDiemDays', String(values.perDiemDays));
            }

            if (values.receipt && values.receipt[0]) {
                formData.append('receipt', values.receipt[0]);
            }

            await createExpense(formData).unwrap();
            form.reset();
            onSuccess?.();
        } catch (err) {
            console.error('Failed to create expense:', err);
        }
    };

    return {
        form,
        onSubmit: form.handleSubmit(onSubmit),
        isLoading,
        error,
    };
};
