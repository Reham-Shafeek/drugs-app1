import React from 'react';

const Alert = ({ type = 'error', message }) => {
    if (!message) return null;

    const styles = {
        error: 'bg-red-500/15 border-red-500/50 text-red-400',
        success: 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400',
        info: 'bg-sky-500/15 border-sky-500/50 text-sky-400',
    };

    return (
        <div className={`border px-4 py-3 rounded-lg mb-4 ${styles[type] || styles.error}`} role="alert">
            {message}
        </div>
    );
};

export default Alert;
