import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { Button } from "./ui/button";
import { Download, ShieldCheck } from "lucide-react";
import {
  GALAXY_STORE_URL,
  ONESTORE_APP_URL,
  GalaxyStoreQrButton,
  OneStoreQrButton,
} from "./OneStoreQrButton";

const faqs = [
  {
    q: "브라우저 기반 AI 에이전트나 기존 스마트폰 비서와 무엇이 다른가요?",
    a: "최근 등장한 AI 에이전트들이 주로 PC 웹 브라우저 안에서의 작업을 돕는다면, dori 21은 일상의 중심인 스마트폰 네이티브 앱을 직접 움직이는 모바일 AI 에이전트입니다.\n\n송금, 배달 주문, 택시 호출, 쇼핑 등 우리가 매일 반복하는 일상은 대부분 스마트폰 앱에서 일어납니다. dori 21은 웹 환경에 갇히지 않고, 화면의 버튼과 입력창을 실시간으로 인식해 사람이 직접 손가락으로 누르는 것처럼 앱을 끝까지 조작하여 일상의 번거로움을 완전히 해결해 드립니다.",
  },
  {
    q: "금융 거래나 계좌이체 시 비밀번호와 개인정보는 안전한가요?",
    a: "네, 완벽히 보호됩니다. dori 21은 온디바이스 보안 원칙을 준수하며 화면 분석 데이터는 AI 분석 직후 즉시 파기되고 서버에 영구 보관되지 않습니다. 특히 계좌 비밀번호 입력이나 공인인증서 확인과 같은 금융 보안 최종 승인 단계는 사용자가 직접 입력하도록 안전 절차를 거치므로 안심하고 사용하실 수 있습니다.",
  },
  {
    q: "어떤 스마트폰 앱들을 대신 조작할 수 있나요?",
    a: "안드로이드에 설치된 대부분의 일상 앱을 조작할 수 있습니다. 토스·카카오페이 등 금융 앱, 네이버·쿠팡 등 쇼핑 앱, 카카오 T 등 교통 앱, 정부24·병원 접수 앱 등 화면에 버튼과 텍스트가 있는 앱이라면 AI가 화면 구조를 인식하여 대신 작업을 수행합니다.",
  },
  {
    q: "아이폰(iOS)은 왜 지원하지 않나요?",
    a: "애플의 iOS 정책상 앱 외부의 다른 앱 화면을 인식하거나 버튼을 대신 터치해 주는 '접근성 자동화 제어 권한'이 원천 차단되어 있습니다. dori 21은 안드로이드 공식 접근성 서비스 API(AccessibilityService API)를 기반으로 작동하므로 현재는 안드로이드 스마트폰 전용으로 제공됩니다.",
  },
  {
    q: "어디에서 다운로드받을 수 있고, 이용 요금은 얼마인가요?",
    a: "삼성 갤럭시 스토어(Galaxy Store)와 원스토어(ONE store)에서 'dori 21' 또는 '도리 21'을 검색하여 무료로 다운로드하실 수 있습니다. 누구나 디지털 혜택을 누릴 수 있도록 기본 기능을 무료로 제공하고 있습니다.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#FAFAF8] border-t border-stone-200/70">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-widest uppercase text-neutral-600 mb-3">
            FAQ & Security
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] text-neutral-900 break-keep">
            궁금한 점이 있으신가요?
          </h2>
        </div>

        {/* Accordion FAQ List */}
        <div className="bg-white rounded-2xl border border-stone-200/70 px-6 py-2 sm:px-8 sm:py-4 mb-16">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-neutral-200/70 py-1">
                <AccordionTrigger className="text-left font-bold text-base text-neutral-900 hover:no-underline hover:text-neutral-600 transition-colors py-4 cursor-pointer">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-neutral-600 text-sm sm:text-[15px] leading-[1.75] break-keep whitespace-pre-line pt-1 pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Integrated Privacy Reassurance & Closing Download CTA */}
        <div id="privacy" className="text-center pt-4 border-t border-stone-200/70">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-600 mt-10 mb-3">
            <ShieldCheck className="w-4 h-4 text-neutral-800" aria-hidden="true" />
            <span>온디바이스 보안 설계 · 개인정보 무수집 원칙</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 mb-8 break-keep">
            개인정보 걱정 없이 지금 바로 시작해 보세요
          </h3>

          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3.5 md:gap-5">
            {/* Galaxy Store Pair */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto h-14 sm:h-[104px] sm:min-w-[232px] !px-7 rounded-2xl bg-neutral-900 text-white hover:bg-neutral-800 shadow-none cursor-pointer transition-colors focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                <a href={GALAXY_STORE_URL} target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center justify-center gap-3.5">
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

            {/* ONE store Pair */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-14 sm:h-[104px] sm:min-w-[232px] !px-7 rounded-2xl border-stone-300/90 bg-white text-neutral-900 hover:bg-stone-50 hover:border-neutral-400 shadow-none cursor-pointer transition-colors focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
              >
                <a href={ONESTORE_APP_URL} target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center justify-center gap-3.5">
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
          </div>
        </div>
      </div>
    </section>
  );
}
