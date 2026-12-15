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
    <section className="pt-20 pb-24 lg:pt-28 lg:pb-32 bg-[#FAFAF8]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          {/* Left Column: Headline, Clear Explanation, CTA */}
          <div className="lg:col-span-6 text-left">
            {/* Main Headline */}
            <h1 className="text-[32px] sm:text-[40px] lg:text-[56px] font-bold tracking-[-0.025em] text-neutral-900 leading-[1.22] break-keep">
              dori21는 시각장애인을 위한 <span className="text-[#0B7A43]">AI 에이전트</span>입니다.
            </h1>

            {/* Explanation: quiet list separated by hairlines */}
            <ul className="mt-10 max-w-xl divide-y divide-stone-200/80 border-y border-stone-200/80">
              {points.map(({ icon: Icon, lead, body }) => (
                <li key={lead} className="flex gap-4 py-5">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-[#0B7A43]" aria-hidden />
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
            <div className="mt-10 flex flex-col gap-3.5">
              {/* Row 1: Galaxy Store */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto h-14 sm:h-[104px] sm:min-w-[272px] !px-8 sm:!px-9 rounded-2xl bg-neutral-900 text-white hover:bg-neutral-800 transition-colors cursor-pointer shadow-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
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
                  className="w-full sm:w-auto h-14 sm:h-[104px] sm:min-w-[272px] !px-8 sm:!px-9 rounded-2xl border-stone-300/90 bg-white text-neutral-900 hover:bg-stone-50 hover:border-neutral-400 transition-colors cursor-pointer shadow-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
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

              <p className="mt-1 text-[13px] text-neutral-500">
                두 스토어 모두 무료로 다운로드할 수 있어요.
              </p>
            </div>
          </div>

          {/* Right Column: Smartphone Mockup */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <SmartphoneMockup size="xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
