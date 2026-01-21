import React from 'react';

// --- Toggle Switch ---
interface ToggleProps {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
}

export const Toggle: React.FC<ToggleProps> = ({ label, checked, onChange }) => (
    <label className="flex items-center justify-between p-3 rounded-lg bg-dark-950 border border-slate-800 cursor-pointer hover:border-slate-700 transition-all">
        <span className="text-sm font-medium text-slate-300 select-none">{label}</span>
        <div className="relative">
            <input 
                type="checkbox" 
                className="sr-only" 
                checked={checked} 
                onChange={(e) => onChange(e.target.checked)} 
            />
            <div className={`block w-10 h-6 rounded-full transition-colors duration-300 ${checked ? 'bg-brand-600' : 'bg-slate-700'}`}></div>
            <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-300 ${checked ? 'translate-x-4' : 'translate-x-0'}`}></div>
        </div>
    </label>
);

// --- Slider ---
interface SliderProps {
    label: string;
    value: number;
    min: number;
    max: number;
    onChange: (val: number) => void;
}

export const Slider: React.FC<SliderProps> = ({ label, value, min, max, onChange }) => (
    <div className="bg-dark-950 p-4 rounded-lg border border-slate-800">
        <div className="flex justify-between mb-4">
            <span className="text-sm font-medium text-slate-300">{label}</span>
            <span className="text-sm font-bold text-brand-400 font-mono">{value}</span>
        </div>
        <input 
            type="range" 
            min={min} 
            max={max} 
            value={value} 
            onChange={(e) => onChange(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500 hover:accent-brand-400"
        />
        <div className="flex justify-between mt-2 text-xs text-slate-500 font-mono">
            <span>{min}</span>
            <span>{max}</span>
        </div>
    </div>
);

// --- Button ---
interface ButtonProps {
    onClick: () => void;
    children: React.ReactNode;
    fullWidth?: boolean;
    variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ onClick, children, fullWidth, variant = 'primary' }) => {
    const baseStyles = "py-4 px-6 rounded-xl font-bold text-sm uppercase tracking-wider transition-all transform active:scale-95 shadow-lg";
    const primary = "bg-gradient-to-r from-brand-600 to-brand-500 text-white hover:shadow-brand-500/25 hover:from-brand-500 hover:to-brand-400";
    const secondary = "bg-gradient-to-r from-purple-700 to-purple-600 text-white hover:shadow-purple-500/25 hover:from-purple-600 hover:to-purple-500";
    
    return (
        <button 
            onClick={onClick}
            className={`${baseStyles} ${variant === 'primary' ? primary : secondary} ${fullWidth ? 'w-full' : ''}`}
        >
            {children}
        </button>
    );
};