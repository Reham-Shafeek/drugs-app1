import React from 'react';

const Spinner = () => {
    return (
        <div className="flex justify-center items-center min-h-[200px]">
            <div className="animate-spin rounded-full h-12 w-12 border-2 border-[#2a2a40] border-t-sky-500"></div>
        </div>
    );
};

export default Spinner;
