import React from 'react';
import { calculateStrength } from '../utils';

interface Props {
    password: string;
}

export const StrengthMeter: React.FC<Props> = ({ password }) => {
    const { score, label, color } = calculateStrength(password);
    
    // Convert score (0-6) to percent for width, but ensure at least some visibility
    const width = password.length === 0 ? 0 : Math.max(5, (score / 6) * 100);

    return (
        <div className="w-full">
            <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-semibold text-slate-500 uppercase">Security Level</span>
                <span className={`text-xs font-bold ${color.replace('bg-', 'text-')}`}>{label}</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div 
                    className={`h-full ${color} transition-all duration-500 ease-out`}
                    style={{ width: `${width}%` }}
                ></div>
            </div>
            
            <div className="grid grid-cols-4 gap-1 mt-3">
                {[1, 2, 3, 4].map((step) => (
                    <div key={step} className={`h-1 rounded-full ${step * 1.5 <= score ? 'bg-slate-600' : 'bg-slate-800'}`}></div>
                ))}
            </div>
        </div>
    );
};