import { useRouteError, isRouteErrorResponse } from "react-router-dom";

export const RouteError = () => {
    const error = useRouteError();
    console.error(error);

    let errorMessage = "An unexpected error has occurred.";

    if (isRouteErrorResponse(error)) {
        errorMessage = error.statusText || error.data?.message || "Unknown error";
    } else if (error instanceof Error) {
        errorMessage = error.message;
    } else if (typeof error === 'string') {
        errorMessage = error;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
            <div className="bg-white p-8 rounded-lg shadow border border-red-100 max-w-lg text-center">
                <h2 className="text-3xl font-bold text-red-500 mb-4">Oops!</h2>
                <p className="text-gray-700 mb-6">Sorry, an unexpected error has occurred.</p>
                <p className="text-sm text-gray-500 italic mb-6">
                    {errorMessage}
                </p>
                <button
                    onClick={() => window.location.href = '/'}
                    className="bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700 transition"
                >
                    Go to Home
                </button>
            </div>
        </div>
    );
};
