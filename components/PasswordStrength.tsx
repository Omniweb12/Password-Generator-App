
import React from 'react';
import { calculateStrength } from '../utils';
import { Language } from '../types';
import { translations } from '../translations';

interface Props {
    password: string;
    lang: Language;
}

export const StrengthMeter: React.FC<Props> = ({ password, lang }) => {
    const { score, color } = calculateStrength(password);
    const t = translations[lang].strength;
    
    // Determine translated label based on score logic from utils
    let label = t.empty;
    if (score > 0) {
        if (score < 3) label = t.weak;
        else if (score < 5) label = t.medium;
        else if (score < 6) label = t.strong;
        else label = t.veryStrong;
    }
    
    // Convert score (0-6) to percent for width, but ensure at least some visibility
    const width = password.length === 0 ? 0 : Math.max(5, (score / 6) * 100);

    return (
        <div className="w-full">
            <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-semibold text-slate-500 uppercase">{t.securityLevel}</span>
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
