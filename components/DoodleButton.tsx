"use client";

import React from "react";
import { PenTool } from "lucide-react";

interface DoodleButtonProps {
    onClick?: () => void;
    children: React.ReactNode;
}

const DoodleButton: React.FC<DoodleButtonProps> = ({ onClick, children }) => {
    return (
        <button
            onClick={onClick}
            className="
        w-full bg-primary text-white h-16 rounded-full 
        font-hand font-bold text-2xl flex items-center justify-center gap-3 
        shadow-comic border-2 border-ink 
        transform transition-all duration-300 
        hover:shadow-comic-hover hover:translate-x-[2px] hover:translate-y-[2px] 
        active:scale-[0.98] group relative overflow-hidden
        cursor-pointer
      "
        >
            <span className="relative z-10">{children}</span>
            <PenTool className="w-7 h-7 relative z-10 transition-transform group-hover:rotate-12" />
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full"></div>
        </button>
    );
};

export default DoodleButton;
