import React, { useEffect } from 'react';

const types = {
    success: 'bg-emerald-600 border-emerald-500 text-white',
    error: 'bg-red-600 border-red-500 text-white',
    info: 'bg-sky-600 border-sky-500 text-white',
};

const Toast = ({ message, type = 'info', onDismiss, duration = 4000 }) => {
    useEffect(() => {
        const t = duration > 0 ? setTimeout(onDismiss, duration) : null;
        return () => (t ? clearTimeout(t) : undefined);
    }, [onDismiss, duration]);

    return (
        <div
            role="alert"
            className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg ${types[type] || types.info} transition-all duration-300`}
        >
            {type === 'success' && (
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            )}
            {type === 'error' && (
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            )}
            <span className="font-medium">{message}</span>
            <button
                type="button"
                onClick={onDismiss}
                className="ml-2 p-1 rounded hover:bg-white/20 transition-colors"
                aria-label="Dismiss"
            >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>
        </div>
    );
};

export default Toast;
