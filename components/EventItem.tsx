"use client";

import React from 'react';
import { LifeEvent } from '@/types';

interface EventItemProps {
    event: LifeEvent;
    onUpdate: (id: string, updates: Partial<LifeEvent>) => void;
    onDelete: (id: string) => void;
}

const EventItem: React.FC<EventItemProps> = ({ event, onUpdate, onDelete }) => {

    // Format YYYY-MM-DD to MM/DD for display
    const formatDateDisplay = (dateStr: string) => {
        if (!dateStr) return "??/??";
        const parts = dateStr.split('-');
        if (parts.length !== 3) return dateStr;
        return `${parts[1]}/${parts[2]}`;
    };

    const handleScoreChange = (delta: number) => {
        const newScore = Math.min(10, Math.max(-10, event.score + delta));
        onUpdate(event.id, { score: newScore });
    };

    const getScoreColorClass = (score: number) => {
        if (score > 0) return 'text-primary';
        if (score < 0) return 'text-ink-light';
        return 'text-ink';
    };

    return (
        <div className="flex items-center gap-2 mb-3 w-full animate-fade-in">
            {/* Date Picker Container */}
            <div className="relative w-14 h-12 shrink-0 bg-secondary/30 border-2 border-ink rounded-xl shadow-comic hover:shadow-comic-hover transition-all flex flex-col items-center justify-center group overflow-hidden cursor-pointer active:translate-y-[2px] active:shadow-none">
                <span className="text-ink-light text-sm">📅</span>
                <span className="text-[11px] font-hand font-bold text-ink">
                    {formatDateDisplay(event.date)}
                </span>
                <input
                    aria-label="Date"
                    className="absolute inset-0 opacity-0 z-10 w-full h-full cursor-pointer"
                    type="date"
                    value={event.date}
                    onChange={(e) => onUpdate(event.id, { date: e.target.value })}
                />
            </div>

            {/* Title Input */}
            <div className="flex-1 h-12 bg-white border-2 border-ink rounded-xl shadow-comic hover:shadow-comic-hover transition-all flex items-center px-3 focus-within:ring-2 focus-within:ring-primary/50">
                <input
                    className="w-full bg-transparent border-none p-0 text-sm font-bold font-hand placeholder-ink-light/40 text-ink focus:ring-0 focus:outline-none"
                    placeholder="이벤트 입력"
                    type="text"
                    value={event.title}
                    onChange={(e) => onUpdate(event.id, { title: e.target.value })}
                />
            </div>

            {/* Score Controls */}
            <div className="h-12 w-[88px] shrink-0 bg-white border-2 border-ink rounded-xl shadow-comic hover:shadow-comic-hover transition-all flex items-center justify-between px-1 select-none">
                <button
                    onClick={() => handleScoreChange(-1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-secondary/20 text-ink-light active:scale-90 transition-transform text-xl font-bold"
                    type="button"
                >
                    −
                </button>

                <span className={`font-hand font-bold text-lg leading-none pt-0.5 w-8 text-center ${getScoreColorClass(event.score)}`}>
                    {event.score}
                </span>

                <button
                    onClick={() => handleScoreChange(1)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-secondary/20 text-ink-light active:scale-90 transition-transform text-xl font-bold"
                    type="button"
                >
                    +
                </button>
            </div>

            {/* Delete Button */}
            <button
                onClick={() => onDelete(event.id)}
                className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full text-ink-light/50 hover:text-red-500 hover:bg-red-50 transition-colors active:scale-90 text-2xl"
                type="button"
            >
                ×
            </button>
        </div>
    );
};

export default EventItem;
