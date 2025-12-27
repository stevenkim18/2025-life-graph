"use client";

import { useRouter } from "next/navigation";
import LifeGraph from "@/components/LifeGraph";
import DoodleButton from "@/components/DoodleButton";

export default function Home() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-8 px-6 overflow-hidden relative w-full max-w-[430px] mx-auto">
      {/* Background Decorative Elements */}
      <div className="absolute top-10 -left-10 w-32 h-32 bg-secondary/20 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute bottom-20 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute top-1/4 right-5 text-accent text-6xl font-hand opacity-40 pointer-events-none">
        ✲
      </div>
      <div className="absolute bottom-1/3 left-5 text-secondary text-5xl font-hand opacity-50 pointer-events-none">
        ✦
      </div>

      {/* Header Section */}
      <div className="w-full flex flex-col items-center z-10">
        <header className="text-center mt-4 mb-6 w-full relative">
          {/* Badge */}
          <div className="inline-block px-5 py-2 bg-white shadow-comic mb-6 border-2 border-ink doodle-border-sm transform -rotate-2">
            <span className="text-ink font-hand font-bold text-xl tracking-wide">
              ✨ 인생 그래프
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-[3.5rem] font-hand font-bold text-ink mb-2 leading-[0.9] tracking-tighter drop-shadow-sm">
            나의
            <br />
            <span className="text-primary relative inline-block mx-2">
              2025 그래프
              {/* Hand-drawn underline SVG */}
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-secondary -z-10"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 5 Q 50 10 100 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  opacity="0.6"
                />
              </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <div className="mt-4 text-ink-light font-hand text-xl rotate-1">
            <p>꼬물꼬물 그려보는</p>
            <p>나만의 소중한 이야기</p>
          </div>
        </header>

        {/* Graph Container (Paper Effect) */}
        <div className="w-full relative mt-2 mb-2 flex items-center justify-center min-h-[400px] max-h-[500px]">
          {/* Paper Background with Doodle Border */}
          <div className="absolute inset-0 bg-white shadow-comic mx-1 border-2 border-ink doodle-border transform rotate-1"></div>

          {/* Tape */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-secondary/40 -rotate-1 backdrop-blur-sm z-20"></div>

          {/* The Graph Itself */}
          <LifeGraph />
        </div>
      </div>

      {/* Footer / Action Section */}
      <div className="w-full mt-8 z-20 mb-2 px-2">
        <DoodleButton onClick={() => router.push("/create")}>
          내 그래프 그리기
        </DoodleButton>

        <div className="mt-6 text-center">
          <p className="text-sm text-ink-light font-hand tracking-widest relative inline-block">
            <span className="absolute -left-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-secondary"></span>
            당신의 일상을 기록해보세요
            <span className="absolute -right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-secondary"></span>
          </p>
        </div>
      </div>
    </div>
  );
}
