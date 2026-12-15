import { ArrowDown } from "lucide-react";

const examples = [
  {
    tag: "금융",
    command: "토스로 엄마한테 5만원 송금해줘",
    result:
      "토스 앱을 열어 송금 화면까지 준비합니다. 비밀번호를 입력하는 순간에는 멈추고, 직접 누르실 때까지 조용히 기다립니다.",
  },
  {
    tag: "공공",
    command: "주민등록 등본 발급해줘",
    result:
      "정부24에서 발급 신청 화면까지 대신 진행합니다. 본인인증이 필요한 단계에서는 먼저 알려드리고 기다립니다.",
  },
  {
    tag: "쇼핑",
    command: "네이버스토어에서 바나나 한 송이 주문해줘",
    result:
      "상품을 찾아 장바구니에 담아 둡니다. 결제 직전 단계에서 멈추니, 확인하고 승인만 하시면 됩니다.",
  },
];

const row1Commands = [
  { tag: "금융", text: "토스로 계좌이체 해줘" },
  { tag: "쇼핑", text: "네이버스토어에서 바나나 주문해줘" },
  { tag: "공공", text: "주민등록 등본 발급해줘" },
  { tag: "모빌리티", text: "카카오택시 집으로 불러줘" },
  { tag: "메시지", text: "카카오톡으로 딸에게 도착했다고 보내줘" },
  { tag: "요금", text: "이번 달 휴대폰 요금 납부해줘" },
];

const row2Commands = [
  { tag: "의료", text: "동네 내과 진료 예약해줘" },
  { tag: "숙박", text: "강릉 가족 여행 숙소 예약해줘" },
  { tag: "배달", text: "자주 시키는 설렁탕집에서 포장 주문해줘" },
  { tag: "미디어", text: "유튜브에서 잔잔한 클래식 틀어줘" },
  { tag: "생활", text: "당근마켓에 올라온 새 글 읽어줘" },
  { tag: "금융", text: "이번 달 카드 결제 예정 금액 확인해줘" },
];

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: { tag: string; text: string }[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];

  return (
    <div className="flex overflow-hidden select-none group">
      <div
        className={`flex shrink-0 items-center gap-3 py-1.5 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((item, idx) => (
          <div
            key={idx}
            aria-hidden={idx >= items.length || undefined}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white border border-stone-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] whitespace-nowrap transition-colors hover:border-neutral-400"
          >
            <span className="text-[11px] font-semibold text-neutral-600">
              {item.tag}
            </span>
            <span className="h-3 w-[1px] bg-stone-200" aria-hidden="true" />
            <span className="text-sm sm:text-[15px] font-medium text-neutral-800 tracking-tight">
              “{item.text}”
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-[#FAFAF8] border-t border-stone-200/70 overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-sm font-semibold text-[#0B7A43] mb-3">
            주요 기능
          </p>
          <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.02em] leading-[1.25] text-neutral-900 break-keep">
            어떤 앱이든 직접 실행합니다
          </h2>
        </div>

        {/* Real usage examples: what you say -> what dori21 does */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12 sm:mb-14">
          {examples.map((example) => (
            <article
              key={example.command}
              className="rounded-2xl border border-stone-200/80 bg-white p-6 sm:p-7 text-left"
            >
              <p className="text-[13px] font-semibold text-[#0B7A43] mb-3">
                {example.tag}
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 leading-[1.45] break-keep tracking-tight">
                “{example.command}”
              </h3>
              <ArrowDown className="my-5 h-4 w-4 text-neutral-400" aria-hidden />
              <p className="text-[15px] text-neutral-600 leading-[1.75] break-keep">
                {example.result}
              </p>
            </article>
          ))}
        </div>

        {/* Flowing Command Pills Marquee with Left/Right Soft Fade */}
        <div className="relative max-w-5xl mx-auto space-y-3">
          {/* Left & Right Gradient Masks */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#FAFAF8] to-transparent z-10"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#FAFAF8] to-transparent z-10"
            aria-hidden
          />

          <MarqueeRow items={row1Commands} />
          <MarqueeRow items={row2Commands} reverse />

          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            @keyframes marquee-reverse {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0%); }
            }
            .animate-marquee {
              animation: marquee 38s linear infinite;
            }
            .animate-marquee-reverse {
              animation: marquee-reverse 42s linear infinite;
            }
            @media (prefers-reduced-motion: reduce) {
              .animate-marquee, .animate-marquee-reverse {
                animation: none;
              }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}