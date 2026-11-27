import React from 'react';
import { Loader2 } from 'lucide-react';

const PageLoadingSpinner = () => {
    return (
        <div className="min-h-screen bg-slate-50/60 flex flex-col items-center justify-center p-6 text-center">
            <div className="relative flex items-center justify-center mb-4">
                <div className="h-12 w-12 rounded-2xl bg-purple-100 animate-ping opacity-30 absolute"></div>
                <div className="h-12 w-12 rounded-2xl bg-[#6A38C2] text-white flex items-center justify-center font-black text-xl shadow-md shadow-purple-500/20 relative">
                    I
                </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#6A38C2]" />
                <span>Loading INDEX...</span>
            </div>
        </div>
    );
};

export default PageLoadingSpinner;
