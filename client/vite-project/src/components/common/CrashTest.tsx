import { useState } from "react";

export const CrashTest = () => {
    const [shouldCrash, setShouldCrash] = useState(false);

    if (shouldCrash) {
        throw new Error("Simulated Crash for Testing Error Boundary");
    }

    return (
        <button
            onClick={() => setShouldCrash(true)}
            className="px-3 py-1 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200"
        >
            Throw Error
        </button>
    );
};
