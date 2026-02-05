import { useForm, type SubmitHandler, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

interface UseAuthFormProps<T extends z.ZodType<any, any>> {
    schema: T;
    defaultValues?: any;
    mutation: any;
    onSuccess?: (data: any) => void;
}

export const useAuthForm = <T extends z.ZodType<any, any>>({
    schema,
    defaultValues,
    mutation,
    onSuccess
}: UseAuthFormProps<T>) => {
    const [mutate, { isLoading, error, isSuccess }] = mutation;

    const form = useForm<z.infer<T>>({
        resolver: zodResolver(schema) as unknown as Resolver<z.infer<T>>,
        defaultValues,
    });

    const onSubmit: SubmitHandler<z.infer<T>> = async (data) => {
        try {
            const result = await mutate(data).unwrap();
            if (onSuccess) {
                onSuccess(result);
            }
        } catch (err) {
            console.error('Submission failed', err);
        }
    };

    return {
        form,
        onSubmit: form.handleSubmit(onSubmit as any),
        isLoading,
        error: error as FetchBaseQueryError | undefined,
        isSuccess
    };
};
