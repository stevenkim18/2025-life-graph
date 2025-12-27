"use client";

import React, { useEffect, useState } from "react";

// Point data with positions and optional labels
const POINTS = [
    { x: 0, y: 100, color: "#FFAB91", label: "시작! 🌱", labelPosition: "right" },
    { x: 60, y: 40, color: "#FFAB91", label: "취업 성공", labelPosition: "top" },
    { x: 110, y: 160, color: "#AED581", label: "슬럼프", labelPosition: "bottom" },
    { x: 160, y: 90, color: "#FFAB91", label: "연애 시작", labelPosition: "right" },
    { x: 210, y: 40, color: "#FFCC80", label: "승진", labelPosition: "top" },
    { x: 260, y: 70, color: "#FFAB91", label: "안정기", labelPosition: "right" },
];

// Animation timing (ms)
const POINT_DELAY = 400;      // Delay between each point appearing
const LINE_DELAY = 200;       // Delay before line starts drawing after point
const LINE_DURATION = 300;    // Duration for each line segment to draw
const LABEL_DELAY = 150;      // Delay before label appears after line

const LifeGraph: React.FC = () => {
    // Which points are visible (index)
    const [visiblePoints, setVisiblePoints] = useState<number[]>([]);
    // Which line segments are being drawn (from point index)
    const [drawingLines, setDrawingLines] = useState<number[]>([]);
    // Which line segments are complete
    const [completedLines, setCompletedLines] = useState<number[]>([]);
    // Which labels are visible
    const [visibleLabels, setVisibleLabels] = useState<number[]>([]);

    useEffect(() => {
        let timeouts: NodeJS.Timeout[] = [];

        POINTS.forEach((point, index) => {
            // Calculate cumulative delay for each point
            const pointAppearTime = index * POINT_DELAY;
            const lineStartTime = pointAppearTime + LINE_DELAY;
            const lineEndTime = lineStartTime + LINE_DURATION;
            const labelAppearTime = lineEndTime + LABEL_DELAY;

            // Show point
            timeouts.push(
                setTimeout(() => {
                    setVisiblePoints(prev => [...prev, index]);
                }, pointAppearTime)
            );

            // Start drawing line to next point (if not last point)
            if (index < POINTS.length - 1) {
                timeouts.push(
                    setTimeout(() => {
                        setDrawingLines(prev => [...prev, index]);
                    }, lineStartTime)
                );

                // Complete line drawing
                timeouts.push(
                    setTimeout(() => {
                        setCompletedLines(prev => [...prev, index]);
                    }, lineEndTime)
                );
            }

            // Show label (if exists)
            if (point.label) {
                timeouts.push(
                    setTimeout(() => {
                        setVisibleLabels(prev => [...prev, index]);
                    }, labelAppearTime)
                );
            }
        });

        return () => timeouts.forEach(t => clearTimeout(t));
    }, []);

    // Generate curved path between two points
    const getPathBetweenPoints = (p1: typeof POINTS[0], p2: typeof POINTS[0]) => {
        const midX = (p1.x + p2.x) / 2;
        return `M${p1.x},${p1.y} C${midX},${p1.y} ${midX},${p2.y} ${p2.x},${p2.y}`;
    };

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

                    {/* Line Segments - drawn progressively */}
                    {POINTS.slice(0, -1).map((point, index) => {
                        const nextPoint = POINTS[index + 1];
                        const pathD = getPathBetweenPoints(point, nextPoint);
                        const isDrawing = drawingLines.includes(index);
                        const isComplete = completedLines.includes(index);

                        // Calculate approximate path length for this segment
                        const segmentLength = Math.sqrt(
                            Math.pow(nextPoint.x - point.x, 2) +
                            Math.pow(nextPoint.y - point.y, 2)
                        ) * 1.5; // Multiply for curve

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
                                    strokeDasharray: segmentLength,
                                    strokeDashoffset: isComplete ? 0 : (isDrawing ? 0 : segmentLength),
                                    transition: isDrawing || isComplete ? `stroke-dashoffset ${LINE_DURATION}ms ease-out` : 'none',
                                    opacity: isDrawing || isComplete ? 1 : 0
                                }}
                            />
                        );
                    })}

                    {/* Points - appear first */}
                    {POINTS.map((point, index) => (
                        <g
                            key={`point-${index}`}
                            style={{
                                opacity: visiblePoints.includes(index) ? 1 : 0,
                                transform: visiblePoints.includes(index) ? 'scale(1)' : 'scale(0)',
                                transformOrigin: `${point.x}px ${point.y}px`,
                                transition: 'opacity 0.3s ease-out, transform 0.3s ease-out'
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

                    {/* Labels - appear after lines */}
                    {POINTS.map((point, index) => {
                        if (!point.label) return null;

                        const position = point.labelPosition;

                        // Calculate offsets based on position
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
                                    opacity: visibleLabels.includes(index) ? 1 : 0,
                                    transform: `translate(${point.x + xOffset}px, ${point.y + yOffset}px) translate(${visibleLabels.includes(index) ? '0, 0' : `${animationOffset.x}, ${animationOffset.y}`})`,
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
