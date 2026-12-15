import { Button } from "./ui/button";
import { GALAXY_STORE_URL, ONESTORE_APP_URL } from "./OneStoreQrButton";

export function HeroSection() {
  return (
    <section className="bg-[#FAFAF8]">
      <div className="container mx-auto flex min-h-[calc(100svh-4rem)] max-w-4xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
        <p className="mb-10 text-sm font-medium tracking-wide text-neutral-500">
          dori21 — 시각장애인을 위한 AI 에이전트
        </p>

        <h1 className="break-keep text-[42px] font-bold leading-[1.18] tracking-[-0.03em] text-neutral-900 sm:text-6xl lg:text-[76px]">
          비밀번호 앞에서는,
          <br />
          <span className="text-[#0B7A43]">기다립니다.</span>
        </h1>

        <p className="mt-10 max-w-xl break-keep text-base leading-[1.8] text-neutral-600 sm:text-lg">
          말 한마디면 앱을 열고, 화면을 보고, 끝까지 실행합니다.
          본인 인증이 필요한 순간에만 당신을 부르고, 그 앞에서는 조용히 물러나 있습니다.
        </p>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            asChild
            size="lg"
            className="h-14 rounded-full bg-neutral-900 px-7 text-[15px] font-semibold text-white shadow-none transition-colors hover:bg-neutral-800 focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <a href={GALAXY_STORE_URL} target="_blank" rel="noopener noreferrer">
              갤럭시 스토어에서 다운로드
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 rounded-full border-stone-300 bg-transparent px-7 text-[15px] font-semibold text-neutral-900 shadow-none transition-colors hover:border-neutral-400 hover:bg-white focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
          >
            <a href={ONESTORE_APP_URL} target="_blank" rel="noopener noreferrer">
              원스토어에서 다운로드
            </a>
          </Button>
        </div>

        <p className="mt-5 text-[13px] text-neutral-500">두 스토어 모두 무료입니다.</p>
      </div>
    </section>
  );
}
