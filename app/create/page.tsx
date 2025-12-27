"use client";

import React, { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import LifeGraph from '@/components/LifeGraph';
import EventItem from '@/components/EventItem';
import DoodleButton from '@/components/DoodleButton';
import { LifeEvent } from '@/types';

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

const INITIAL_EVENTS: LifeEvent[] = [
    { id: '1', date: '2025-01-01', title: '첫 출근!', score: 5 },
    { id: '2', date: '2025-03-15', title: '봄 소풍 🌸', score: 8 },
    { id: '3', date: '2025-06-20', title: '시험 기간 📚', score: -4 },
    { id: '4', date: '2025-08-05', title: '여름 휴가 🏖️', score: 10 },
    { id: '5', date: '2025-12-25', title: '크리스마스 🎄', score: 7 },
];

const MAX_EVENTS = 10;

export default function CreatePage() {
    const router = useRouter();
    const [events, setEvents] = useState<LifeEvent[]>(INITIAL_EVENTS);

    // Add Event
    const handleAddEvent = () => {
        if (events.length >= MAX_EVENTS) return;

        const lastDate = events.length > 0 ? events[events.length - 1].date : '2025-01-01';

        const newEvent: LifeEvent = {
            id: generateId(),
            date: lastDate,
            title: '',
            score: 0
        };

        setEvents([...events, newEvent]);
    };

    // Update Event (and sort by date if date was updated)
    const handleUpdateEvent = useCallback((id: string, updates: Partial<LifeEvent>) => {
        setEvents(prev => {
            const updated = prev.map(ev => ev.id === id ? { ...ev, ...updates } : ev);

            // If date was updated, sort by date (oldest first)
            if (updates.date) {
                return updated.sort((a, b) =>
                    new Date(a.date).getTime() - new Date(b.date).getTime()
                );
            }
            return updated;
        });
    }, []);

    // Delete Event
    const handleDeleteEvent = useCallback((id: string) => {
        setEvents(prev => prev.filter(ev => ev.id !== id));
    }, []);

    const handleSave = () => {
        // Save events to sessionStorage for result page
        sessionStorage.setItem('lifeGraphEvents', JSON.stringify(events));
        router.push('/result');
    };

    return (
        <div className="min-h-screen flex flex-col relative w-full max-w-[430px] mx-auto overflow-hidden">
            {/* Background Floats */}
            <div className="absolute top-10 left-[-20px] w-32 h-32 bg-secondary/20 rounded-full blur-2xl animate-float pointer-events-none"></div>
            <div className="absolute bottom-20 right-[-20px] w-40 h-40 bg-primary/20 rounded-full blur-2xl animate-float pointer-events-none" style={{ animationDelay: '-3s' }}></div>

            {/* Header */}
            <header className="w-full pt-6 pb-2 px-6 flex justify-between items-center z-20 shrink-0">
                <div className="flex items-center gap-2">
                    <button
                        className="w-8 h-8 bg-white border-2 border-ink rounded-full flex items-center justify-center shadow-comic-hover cursor-pointer active:translate-y-0.5 active:shadow-none transition-all text-ink"
                        onClick={() => router.back()}
                    >
                        ←
                    </button>
                    <h1 className="text-2xl font-hand font-bold tracking-tight text-ink">2025년 그래프 만들기 ✏️</h1>
                </div>
            </header>

            {/* Graph Area - Paper Effect */}
            <div className="w-full relative flex items-center justify-center p-6">
                <div className="absolute inset-0 bg-white shadow-comic mx-4 border-2 border-ink doodle-border"></div>
                <LifeGraph events={events} />
            </div>

            {/* Scrollable List Area */}
            <div className="w-full flex-grow overflow-y-auto px-4 pb-28 z-10">

                {/* Counter Badge */}
                <div className="w-full flex justify-end mb-2 px-1">
                    <span className="font-hand font-bold text-ink-light text-sm bg-white/50 px-2 py-0.5 rounded-lg border border-ink-light/20">
                        {events.length}/{MAX_EVENTS}개
                    </span>
                </div>

                {/* List */}
                {events.map((event) => (
                    <EventItem
                        key={event.id}
                        event={event}
                        onUpdate={handleUpdateEvent}
                        onDelete={handleDeleteEvent}
                    />
                ))}

                {/* Add Button */}
                {events.length < MAX_EVENTS && (
                    <button
                        onClick={handleAddEvent}
                        className="w-full py-3 border-2 border-dashed border-ink-light/40 rounded-xl flex items-center justify-center gap-2 text-ink-light font-hand font-bold text-lg hover:bg-white/50 hover:border-primary hover:text-primary transition-all group mt-2 mb-4"
                    >
                        <span className="text-xl group-hover:scale-110 transition-transform">+</span>
                        새로운 이벤트 추가
                    </button>
                )}
            </div>

            {/* Sticky Bottom Save Button */}
            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background via-background to-transparent z-20 pointer-events-none flex justify-center pb-8 pt-12">
                <div className="pointer-events-auto w-full max-w-sm">
                    <DoodleButton onClick={handleSave}>
                        저장하기
                    </DoodleButton>
                </div>
            </div>
        </div>
    );
}
