import { Button } from "./ui/button";
import { Download, Hand, MessageCircle, ShieldCheck } from "lucide-react";
import { SmartphoneMockup } from "./SmartphoneMockup";
import {
  GALAXY_STORE_URL,
  ONESTORE_APP_URL,
  GalaxyStoreQrButton,
  OneStoreQrButton,
} from "./OneStoreQrButton";

const points = [
  {
    icon: Hand,
    lead: "화면을 보거나 터치하기 어려워도 괜찮습니다.",
    body: "당신의 다정한 눈과 손이 되어 스마트폰 화면을 직접 보고 대신 터치해 드립니다.",
  },
  {
    icon: MessageCircle,
    lead: "어떤 앱이든 편하게 말씀만 하세요.",
    body: "휴대폰 요금 납부, 계좌이체, 쇼핑, 서류 발급까지 말 한마디면 알아서 척척 마칩니다.",
  },
  {
    icon: ShieldCheck,
    lead: "소중한 개인정보는 들여다보거나 보관하지 않습니다.",
    body: "본인 인증이나 결제 승인처럼 중요한 순간에는 먼저 알림을 드리고 조용히 기다립니다.",
  },
];

export function HeroSection() {
  return (
    <section className="relative pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden bg-[#FAFAF8]">
      {/* Ambient background: soft brand glows + faint dot grid (decorative) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#0F9D58]/10 blur-3xl" />
        <div className="absolute bottom-[-30%] left-[-12%] h-[460px] w-[460px] rounded-full bg-amber-200/25 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(28,25,23,0.055)_1px,transparent_0)] bg-[size:26px_26px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_38%,black,transparent)]" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column: Headline, Clear Explanation, CTA */}
          <div className="lg:col-span-6 text-left space-y-8">
            {/* Availability pill */}
            <p className="motion-safe:animate-[hero-fade-up_0.7s_ease-out_both] inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-3.5 py-1.5 text-[13px] font-medium text-neutral-700 shadow-[0_1px_2px_rgba(28,25,23,0.05)] backdrop-blur">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0F9D58] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0F9D58]" />
              </span>
              갤럭시 스토어 · 원스토어에서 무료로 만나보세요
            </p>

            {/* Main Headline */}
            <h1 className="motion-safe:animate-[hero-fade-up_0.7s_ease-out_0.08s_both] text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[-0.025em] text-neutral-900 leading-[1.28] break-keep">
              dori21는 시각장애인을 위한{" "}
              <span className="relative inline-block whitespace-nowrap text-[#0B7A43]">
                AI 에이전트
                <svg
                  className="absolute -bottom-1.5 left-0 w-full text-[#0F9D58]/45"
                  viewBox="0 0 200 9"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M2 6.5C60 2.5 140 2.5 198 5.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              입니다.
            </h1>

            {/* Explanation: scannable cards with bold lead + soft supporting text */}
            <ul className="motion-safe:animate-[hero-fade-up_0.7s_ease-out_0.16s_both] space-y-3 max-w-xl pt-1">
              {points.map(({ icon: Icon, lead, body }) => (
                <li
                  key={lead}
                  className="flex gap-3.5 rounded-2xl border border-stone-200/70 bg-white/75 px-4 py-3.5 shadow-[0_1px_3px_rgba(28,25,23,0.04)] backdrop-blur transition duration-300 hover:border-[#0F9D58]/30 hover:shadow-[0_10px_28px_-14px_rgba(15,157,88,0.35)] motion-safe:hover:-translate-y-0.5"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F9D58]/10 text-[#0B7A43]">
                    <Icon className="h-[18px] w-[18px]" aria-hidden />
                  </span>
                  <p className="break-keep leading-[1.7]">
                    <strong className="block text-[15px] sm:text-base font-semibold text-neutral-900 mb-0.5">
                      {lead}
                    </strong>
                    <span className="text-sm sm:text-[15px] text-neutral-600">{body}</span>
                  </p>
                </li>
              ))}
            </ul>

            {/* Direct Download CTAs + Desktop QR Codes (Galaxy Store + ONE store) */}
            <div className="motion-safe:animate-[hero-fade-up_0.7s_ease-out_0.24s_both] flex flex-col gap-3.5 pt-1">
              {/* Row 1: Galaxy Store */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto h-14 sm:h-[104px] sm:min-w-[272px] !px-8 sm:!px-9 rounded-2xl bg-neutral-900 text-white hover:bg-neutral-800 shadow-[0_16px_32px_-16px_rgba(23,23,23,0.55)] transition duration-300 motion-safe:hover:-translate-y-0.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                >
                  <a href={GALAXY_STORE_URL} target="_blank" rel="noopener noreferrer">
                    <span className="flex items-center justify-center gap-3.5 sm:gap-4">
                      <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span className="text-left text-[15px] sm:text-[16px] font-semibold leading-[1.4] tracking-tight">
                        갤럭시 스토어에서
                        <span className="sm:hidden"> </span>
                        <br className="hidden sm:inline" />
                        다운로드하기
                      </span>
                    </span>
                  </a>
                </Button>
                <GalaxyStoreQrButton />
              </div>

              {/* Row 2: ONE store */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-14 sm:h-[104px] sm:min-w-[272px] !px-8 sm:!px-9 rounded-2xl border-stone-300/90 bg-white text-neutral-900 hover:bg-stone-50 hover:border-neutral-400 shadow-[0_12px_28px_-18px_rgba(28,25,23,0.35)] transition duration-300 motion-safe:hover:-translate-y-0.5 cursor-pointer focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                >
                  <a href={ONESTORE_APP_URL} target="_blank" rel="noopener noreferrer">
                    <span className="flex items-center justify-center gap-3.5 sm:gap-4">
                      <Download className="h-5 w-5 shrink-0 text-neutral-700" aria-hidden="true" />
                      <span className="text-left text-[15px] sm:text-[16px] font-semibold leading-[1.4] tracking-tight">
                        원스토어에서
                        <span className="sm:hidden"> </span>
                        <br className="hidden sm:inline" />
                        다운로드하기
                      </span>
                    </span>
                  </a>
                </Button>
                <OneStoreQrButton />
              </div>

              <p className="text-[13px] text-neutral-500">
                두 스토어 모두 무료로 다운로드할 수 있어요.
              </p>
            </div>
          </div>

          {/* Right Column: Smartphone Mockup with floating story chips */}
          <div className="motion-safe:animate-[hero-fade-up_0.8s_ease-out_0.2s_both] lg:col-span-6 flex justify-center items-center">
            <div className="relative">
              <SmartphoneMockup size="lg" />

              {/* Floating chip: voice request (desktop storytelling) */}
              <div
                className="motion-safe:animate-[hero-float_6s_ease-in-out_infinite] absolute -left-40 top-16 hidden lg:flex items-center gap-2.5 rounded-2xl border border-stone-200/80 bg-white/90 py-2.5 pl-3 pr-4 shadow-[0_16px_36px_-16px_rgba(28,25,23,0.35)] backdrop-blur"
                aria-hidden
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F9D58]/10 text-[#0B7A43]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-[13px] font-semibold text-neutral-900">
                    “버스 언제 와?”
                  </span>
                  <span className="block text-xs text-neutral-500">말로 요청하면 대신 확인해요</span>
                </span>
              </div>

              {/* Floating chip: safety pause (desktop storytelling) */}
              <div
                className="motion-safe:animate-[hero-float_7s_ease-in-out_1.2s_infinite] absolute -right-36 bottom-20 hidden lg:flex items-center gap-2.5 rounded-2xl border border-stone-200/80 bg-white/90 py-2.5 pl-3 pr-4 shadow-[0_16px_36px_-16px_rgba(28,25,23,0.35)] backdrop-blur"
                aria-hidden
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F9D58]/10 text-[#0B7A43]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-[13px] font-semibold text-neutral-900">
                    비밀번호 단계에선 멈춤
                  </span>
                  <span className="block text-xs text-neutral-500">직접 입력하실 때까지 기다려요</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
