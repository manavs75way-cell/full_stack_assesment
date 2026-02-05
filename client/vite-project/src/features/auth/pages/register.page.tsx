import { memo } from "react";

const RegisterPage = () => {
    return (
        <div className="p-10 flex flex-col items-center">
            <h1 className="text-3xl font-bold mb-4">Register</h1>
            <p className="text-gray-600">Registration form will go here.</p>
        </div>
    );
};

export default memo(RegisterPage);
