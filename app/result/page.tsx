"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LifeGraph from "@/components/LifeGraph";
import DoodleButton from "@/components/DoodleButton";
import { LifeEvent } from "@/types";

export default function ResultPage() {
    const router = useRouter();
    const [events, setEvents] = useState<LifeEvent[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load events from sessionStorage
    useEffect(() => {
        const storedEvents = sessionStorage.getItem('lifeGraphEvents');
        if (storedEvents) {
            setEvents(JSON.parse(storedEvents));
        }
        setIsLoaded(true);
    }, []);

    const handleShare = async () => {
        // Web Share API
        if (navigator.share) {
            try {
                await navigator.share({
                    title: '나의 2025 그래프',
                    text: '2025년 나의 인생 그래프를 공유합니다!',
                    url: window.location.href
                });
            } catch (err) {
                console.log('Share cancelled');
            }
        } else {
            // Fallback: copy URL
            navigator.clipboard.writeText(window.location.href);
            alert('링크가 복사되었습니다!');
        }
    };

    const handleRemake = () => {
        router.push('/create');
    };

    if (!isLoaded) {
        return null;
    }

    if (events.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center relative w-full max-w-[430px] mx-auto">
                <p className="text-ink font-hand text-lg">이벤트가 없습니다</p>
                <button
                    onClick={() => router.push('/create')}
                    className="mt-4 text-primary underline font-hand"
                >
                    그래프 만들기
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col relative w-full max-w-[430px] mx-auto overflow-hidden">
            {/* Background Floats */}
            <div className="absolute top-10 left-[-20px] w-32 h-32 bg-secondary/20 rounded-full blur-2xl animate-float pointer-events-none"></div>
            <div className="absolute bottom-20 right-[-20px] w-40 h-40 bg-primary/20 rounded-full blur-2xl animate-float pointer-events-none" style={{ animationDelay: '-3s' }}></div>

            {/* Header - Centered Title with Highlight */}
            <header className="w-full pt-6 pb-2 px-6 flex flex-col items-center z-20 shrink-0">
                <h1 className="text-2xl font-hand font-bold tracking-tight text-ink relative inline-block">
                    나의 2025 그래프
                    {/* Highlighter Effect */}
                    <span className="absolute bottom-1 left-0 right-0 h-3 bg-secondary/60 -z-10"></span>
                </h1>
            </header>

            {/* Decorative Emojis */}
            <div className="flex justify-between px-8 py-2">
                <span className="text-2xl animate-float" style={{ animationDelay: '0s' }}>✨</span>
                <span className="text-2xl animate-float" style={{ animationDelay: '-1s' }}>💐</span>
                <span className="text-2xl animate-float" style={{ animationDelay: '-2s' }}>❄️</span>
            </div>

            {/* Graph Area with Paper & Tape Effect - Same size as home page */}
            <div className="w-full relative flex items-center justify-center min-h-[400px] max-h-[500px]">
                {/* Paper Background */}
                <div className="absolute inset-0 mx-1 bg-white shadow-comic border-2 border-ink doodle-border transform rotate-1"></div>

                {/* Tape Effect - Top */}
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-secondary/40 -rotate-1 backdrop-blur-sm z-20"></div>

                {/* Graph */}
                <LifeGraph
                    events={events}
                    showLabels={true}
                    animated={true}
                />
            </div>

            {/* Celebration Message */}
            <div className="flex flex-col items-center gap-2 py-6 px-6 z-10">
                <div className="flex items-center gap-2">
                    <span className="text-2xl">⭐️</span>
                    <h2 className="text-xl font-hand font-bold text-ink">멋진 2025년이 완성되었어요!</h2>
                </div>
                <p className="text-ink-light font-hand text-sm">친구들에게 내 그래프를 자랑해보세요</p>
            </div>

            {/* Spacer */}
            <div className="grow"></div>

            {/* Share & Remake Button Area */}
            <div className="w-full p-6 pt-4 z-20 flex flex-col items-center gap-3 pb-8">
                <DoodleButton onClick={handleShare}>
                    그래프 이미지 공유
                </DoodleButton>

                {/* Remake Button */}   
                <button
                    onClick={handleRemake}
                    className="w-full max-w-sm py-3 bg-white border-2 border-ink rounded-full font-hand font-bold text-lg text-ink shadow-comic hover:shadow-comic-hover active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center gap-2"
                >
                    다시 만들기
                </button>

                <p className="text-ink-light font-hand text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                    당신의 일상을 기록해보세요
                    <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                </p>
            </div>
        </div>
    );
}
