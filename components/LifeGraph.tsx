"use client";

import React, { useEffect, useState, useMemo } from "react";
import { LifeEvent } from "@/types";

// Default point data for onboarding demo (with positions and labels)
const DEFAULT_POINTS = [
    { x: 0, y: 100, color: "#FFAB91", label: "시작! 🌱", labelPosition: "right" },
    { x: 60, y: 40, color: "#FFAB91", label: "취업 성공", labelPosition: "top" },
    { x: 110, y: 160, color: "#AED581", label: "슬럼프", labelPosition: "bottom" },
    { x: 160, y: 90, color: "#FFAB91", label: "연애 시작", labelPosition: "right" },
    { x: 210, y: 40, color: "#FFCC80", label: "승진", labelPosition: "top" },
    { x: 260, y: 70, color: "#FFAB91", label: "안정기", labelPosition: "right" },
];

// Animation timing (ms) - only used in demo mode
const POINT_DELAY = 400;
const LINE_DELAY = 200;
const LINE_DURATION = 300;
const LABEL_DELAY = 150;

interface LifeGraphProps {
    events?: LifeEvent[];  // If provided, use these instead of default points
    showLabels?: boolean;  // Show event labels (default: true for demo, false for edit mode)
    animated?: boolean;    // Enable animation (default: true for demo, false for edit mode)
}

const LifeGraph: React.FC<LifeGraphProps> = ({ events, showLabels, animated }) => {
    const isEditMode = !!events;

    // Determine defaults based on mode
    const shouldShowLabels = showLabels ?? !isEditMode;
    const shouldAnimate = animated ?? !isEditMode;

    // Animation states - only used in demo mode
    const [visiblePoints, setVisiblePoints] = useState<number[]>([]);
    const [drawingLines, setDrawingLines] = useState<number[]>([]);
    const [completedLines, setCompletedLines] = useState<number[]>([]);
    const [visibleLabels, setVisibleLabels] = useState<number[]>([]);

    // Convert events to points for edit mode
    const editModePoints = useMemo(() => {
        if (!events || events.length === 0) return [];

        const sortedEvents = [...events].sort((a, b) =>
            new Date(a.date).getTime() - new Date(b.date).getTime()
        );

        const WIDTH = 270; // Graph width (0 to 260)
        const HEIGHT = 200;
        const PADDING_Y = 20;

        return sortedEvents.map((event, index) => {
            // X: Evenly distributed
            const x = sortedEvents.length === 1
                ? WIDTH / 2
                : (index / (sortedEvents.length - 1)) * WIDTH;

            // Y: Map -10..10 to bottom..top
            const normalizedScore = (event.score + 10) / 20;
            const availableHeight = HEIGHT - (PADDING_Y * 2);
            const y = HEIGHT - PADDING_Y - (normalizedScore * availableHeight);

            // Color based on score
            let color = "#FFAB91";
            if (event.score <= -4) color = "#AED581";
            else if (event.score >= 7) color = "#FFCC80";

            return { x, y, color, label: event.title, labelPosition: "top" as const };
        });
    }, [events]);

    // Use default points for demo, or computed points for edit mode
    const POINTS = isEditMode ? editModePoints : DEFAULT_POINTS;

    // Animation effect - runs when shouldAnimate is true
    useEffect(() => {
        if (!shouldAnimate) return; // Skip animation

        const timeouts: NodeJS.Timeout[] = [];

        DEFAULT_POINTS.forEach((point, index) => {
            const pointAppearTime = index * POINT_DELAY;
            const lineStartTime = pointAppearTime + LINE_DELAY;
            const lineEndTime = lineStartTime + LINE_DURATION;
            const labelAppearTime = lineEndTime + LABEL_DELAY;

            timeouts.push(
                setTimeout(() => {
                    setVisiblePoints(prev => [...prev, index]);
                }, pointAppearTime)
            );

            if (index < DEFAULT_POINTS.length - 1) {
                timeouts.push(
                    setTimeout(() => {
                        setDrawingLines(prev => [...prev, index]);
                    }, lineStartTime)
                );

                timeouts.push(
                    setTimeout(() => {
                        setCompletedLines(prev => [...prev, index]);
                    }, lineEndTime)
                );
            }

            if (point.label) {
                timeouts.push(
                    setTimeout(() => {
                        setVisibleLabels(prev => [...prev, index]);
                    }, labelAppearTime)
                );
            }
        });

        return () => timeouts.forEach(t => clearTimeout(t));
    }, [shouldAnimate, POINTS]);

    // Generate curved path between two points
    const getPathBetweenPoints = (p1: typeof POINTS[0], p2: typeof POINTS[0]) => {
        const midX = (p1.x + p2.x) / 2;
        return `M${p1.x},${p1.y} C${midX},${p1.y} ${midX},${p2.y} ${p2.x},${p2.y}`;
    };

    // Visibility logic based on animation state
    const isPointVisible = (index: number) => !shouldAnimate || visiblePoints.includes(index);
    const isLineVisible = (index: number) => !shouldAnimate || drawingLines.includes(index) || completedLines.includes(index);
    const isLineComplete = (index: number) => !shouldAnimate || completedLines.includes(index);
    const isLabelVisible = (index: number) => !shouldAnimate || visibleLabels.includes(index);

    if (POINTS.length === 0) {
        return (
            <div className="relative w-full aspect-4/3 max-h-[320px] p-4 z-10 flex items-center justify-center">
                <span className="text-ink-light font-hand text-lg">이벤트를 추가해주세요</span>
            </div>
        );
    }

    return (
        <div className="relative w-full aspect-4/3 max-h-[320px] p-4 z-10">
            {/* Axis Labels */}
            <div className="absolute left-2 top-2 bottom-10 w-8 flex flex-col justify-between text-sm font-hand font-bold text-ink-light/70 text-right pr-2 select-none">
                <span>+10</span>
                <span>0</span>
                <span>-10</span>
            </div>

            {/* Grid Lines */}
            <div className="absolute left-12 right-6 top-1/2 h-px border-t-2 border-dashed border-ink-light/30 z-0"></div>
            <div className="absolute left-12 top-2 bottom-10 w-px border-l-2 border-dashed border-ink-light/30 z-0"></div>

            {/* Month Labels */}
            <div className="absolute left-12 right-6 bottom-2 h-6 flex justify-between text-sm font-hand font-bold text-ink-light/70 pt-2 select-none">
                <span>1월</span>
                <span>3월</span>
                <span>5월</span>
                <span>7월</span>
                <span>9월</span>
                <span>12월</span>
            </div>

            {/* SVG Content */}
            <div className="absolute left-12 right-6 top-2 bottom-10 z-10">
                <svg
                    className="w-full h-full overflow-visible"
                    viewBox="0 0 300 200"
                    preserveAspectRatio="none"
                >
                    <defs>
                        {/* Roughness Filter for hand-drawn look */}
                        <filter id="roughness" x="-20%" y="-20%" width="140%" height="140%">
                            <feTurbulence
                                type="fractalNoise"
                                baseFrequency="0.02"
                                numOctaves={2}
                                result="noise"
                            />
                            <feDisplacementMap
                                in="SourceGraphic"
                                in2="noise"
                                scale={4}
                            />
                        </filter>
                        <linearGradient id="areaGradientSoft" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style={{ stopColor: '#FFAB91', stopOpacity: 0.5 }} />
                            <stop offset="100%" style={{ stopColor: '#FFAB91', stopOpacity: 0 }} />
                        </linearGradient>
                    </defs>

                    {/* Line Segments */}
                    {POINTS.slice(0, -1).map((point, index) => {
                        const nextPoint = POINTS[index + 1];
                        const pathD = getPathBetweenPoints(point, nextPoint);

                        const segmentLength = Math.sqrt(
                            Math.pow(nextPoint.x - point.x, 2) +
                            Math.pow(nextPoint.y - point.y, 2)
                        ) * 1.5;

                        return (
                            <path
                                key={`line-${index}`}
                                d={pathD}
                                fill="none"
                                stroke="#FFAB91"
                                strokeWidth="5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                style={{
                                    filter: 'url(#roughness)',
                                    strokeDasharray: isEditMode ? 'none' : segmentLength,
                                    strokeDashoffset: isLineComplete(index) ? 0 : segmentLength,
                                    transition: !isEditMode && isLineVisible(index) ? `stroke-dashoffset ${LINE_DURATION}ms ease-out` : 'none',
                                    opacity: isLineVisible(index) ? 1 : 0
                                }}
                            />
                        );
                    })}

                    {/* Points */}
                    {POINTS.map((point, index) => (
                        <g
                            key={`point-${index}`}
                            style={{
                                opacity: isPointVisible(index) ? 1 : 0,
                                transform: isPointVisible(index) ? 'scale(1)' : 'scale(0)',
                                transformOrigin: `${point.x}px ${point.y}px`,
                                transition: isEditMode ? 'all 0.2s ease' : 'opacity 0.3s ease-out, transform 0.3s ease-out'
                            }}
                        >
                            <circle
                                cx={point.x}
                                cy={point.y}
                                r="6"
                                fill="#FFF"
                                stroke={point.color}
                                strokeWidth="3"
                            />
                        </g>
                    ))}

                    {/* Labels - show when shouldShowLabels is true */}
                    {shouldShowLabels && POINTS.map((point, index) => {
                        if (!point.label) return null;

                        const position = point.labelPosition;

                        let xOffset = 0;
                        let yOffset = 0;
                        let textAnchor: "start" | "middle" | "end" = "middle";
                        let animationOffset = { x: '0', y: '0' };

                        switch (position) {
                            case "top":
                                yOffset = -25;
                                animationOffset = { x: '0', y: '10px' };
                                break;
                            case "bottom":
                                yOffset = 25;
                                animationOffset = { x: '0', y: '-10px' };
                                break;
                            case "left":
                                xOffset = -15;
                                textAnchor = "end";
                                animationOffset = { x: '10px', y: '0' };
                                break;
                            case "right":
                                xOffset = 15;
                                textAnchor = "start";
                                animationOffset = { x: '-10px', y: '0' };
                                break;
                        }

                        return (
                            <g
                                key={`label-${index}`}
                                transform={`translate(${point.x + xOffset}, ${point.y + yOffset})`}
                                style={{
                                    opacity: isLabelVisible(index) ? 1 : 0,
                                    transform: `translate(${point.x + xOffset}px, ${point.y + yOffset}px) translate(${isLabelVisible(index) ? '0, 0' : `${animationOffset.x}, ${animationOffset.y}`})`,
                                    transition: 'opacity 0.4s ease-out, transform 0.4s ease-out'
                                }}
                            >
                                <text
                                    className="text-[13px] fill-ink font-hand font-bold"
                                    textAnchor={textAnchor}
                                    x="0"
                                    y="0"
                                    dominantBaseline={position === "left" || position === "right" ? "middle" : "auto"}
                                >
                                    {point.label}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
};

export default LifeGraph;
