import { useEffect, useState } from "react";

const steps = [
  {
    step: "01",
    title: "원하는 작업 한 번만 명령",
    description:
      '"토스로 엄마한테 5만원 송금해줘", "네이버스토어에서 바나나 한 송이 주문해줘" 등 필요한 작업을 한 번만 명령하세요. 앱을 일일이 찾거나 복잡한 메뉴를 헤맬 필요가 없습니다.',
  },
  {
    step: "02",
    title: "실시간 AI 화면 인식 & 분석",
    description:
      "dori21이 해당 앱을 즉시 실행하고, AI 비전 모델을 통해 현재 화면의 버튼, 입력창, 메뉴 위치를 정확히 판별합니다. 앱 UI가 업데이트되어도 스스로 이해합니다.",
  },
  {
    step: "03",
    title: "끝까지 스스로 자동 실행",
    description:
      "사람이 직접 손가락으로 누르는 것처럼 앱의 단계별 버튼을 눌러 작업을 완료합니다. 결제나 비밀번호 입력 같은 민감한 순간에는 안전하게 본인 승인을 거칩니다.",
  },
];

const targetAudiences = [
  {
    title: "시각장애인 및 저시력자",
    desc: "작은 글씨나 복잡한 화면 구성을 볼 필요 없이 한 번의 명령만으로 스마트폰의 모든 기능을 스스로 실행할 수 있습니다.",
  },
  {
    title: "스마트폰 조작이 서툰 어르신",
    desc: "공공기관 증명서 발급, 모바일 뱅킹, 택시 호출 등 자녀에게 매번 부탁하기 미안했던 일을 스스로 해결합니다.",
  },
  {
    title: "바쁜 일상을 위한 대리 비서",
    desc: "번거로운 반복 터치와 앱 이동 과정을 AI에게 맡기고 더 중요한 일에 집중할 수 있습니다.",
  },
];

export function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % targetAudiences.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-[#F4F3EF] border-t border-stone-200/70">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <p className="text-xs font-semibold tracking-widest uppercase text-neutral-600 mb-3">
            How it works
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-neutral-900 break-keep">
            어떻게 스마트폰을 대신 조작하나요?
          </h2>
        </div>

        {/* 3 Steps - Frameless Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 mb-24">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="border-t border-stone-300/80 pt-6 flex flex-col"
            >
              <span className="text-xs font-bold tracking-widest text-neutral-600 mb-4">
                STEP {item.step}
              </span>

              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 mb-3 break-keep tracking-tight">
                {item.title}
              </h3>

              <p className="text-sm text-neutral-600 leading-[1.75] break-keep">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Who is it for? - Borderless Rolling Text Ticker / Carousel */}
        <div
          className="max-w-2xl mx-auto text-center pt-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-neutral-600 mb-3">
            이런 분들께 도움이 됩니다
          </p>

          {/* Rolling Text Viewport */}
          <div
            className="relative h-36 sm:h-32 overflow-hidden flex items-center justify-center"
            aria-live="polite"
            aria-atomic="true"
          >
            {targetAudiences.map((target, idx) => {
              const offset = idx - activeIndex;
              const isActive = idx === activeIndex;
              const isPrev =
                idx === (activeIndex - 1 + targetAudiences.length) % targetAudiences.length;

              let transformClass = "translate-y-10 opacity-0 pointer-events-none";
              if (isActive) {
                transformClass = "translate-y-0 opacity-100";
              } else if (isPrev || offset < 0) {
                transformClass = "-translate-y-10 opacity-0 pointer-events-none";
              }

              return (
                <div
                  key={target.title}
                  aria-hidden={!isActive}
                  className={`absolute inset-x-0 flex flex-col items-center justify-center px-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${transformClass}`}
                >
                  <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-3 break-keep tracking-tight">
                    “{target.title}”
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed break-keep max-w-lg">
                    {target.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Minimal Progress Dots with Accessible Touch Targets */}
          <div className="flex items-center justify-center gap-1 mt-2" role="tablist" aria-label="추천 대상 선택">
            {targetAudiences.map((target, idx) => (
              <button
                key={target.title}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                onClick={() => setActiveIndex(idx)}
                aria-label={`${target.title} 보기`}
                className="group p-2.5 flex items-center justify-center cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-neutral-900"
                      : "w-2 bg-neutral-400 group-hover:bg-neutral-600"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
