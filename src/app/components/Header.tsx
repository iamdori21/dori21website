import { DoriLogo } from "./DoriLogo";
import { Menu, Download } from "lucide-react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { GALAXY_STORE_URL, ONESTORE_APP_URL } from "./OneStoreQrButton";

const navItems = [
  { label: "작동 원리", href: "#how-it-works" },
  { label: "주요 기능", href: "#features" },
  { label: "요금제", href: "#pricing" },
  { label: "자주 묻는 질문", href: "#faq" },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Threads",
    href: "https://www.threads.net/",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098c1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015c-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164c1.43 1.783 3.631 2.698 6.54 2.717c2.623-.02 4.358-.631 5.8-2.045c1.647-1.613 1.618-3.593 1.09-4.798c-.31-.71-.873-1.3-1.634-1.75c-.192 1.352-.622 2.446-1.284 3.272c-.886 1.102-2.14 1.704-3.73 1.79c-1.202.065-2.361-.218-3.259-.801c-1.063-.695-1.655-1.815-1.666-3.153c-.012-1.461.64-2.671 1.884-3.502c1.171-.776 2.839-1.17 4.966-1.168c.552.001 1.107.031 1.658.092c-.104-1.391-.689-2.355-1.787-2.957c-.856-.466-1.939-.675-3.313-.64c-1.676.043-3.037.525-4.045 1.434l-1.341-1.53c1.36-1.218 3.167-1.847 5.379-1.9c1.848-.047 3.398.243 4.606.886c1.332.705 2.196 1.905 2.57 3.568c.376 1.674.341 3.734.103 6.131c1.238.995 2.128 2.278 2.585 3.861c.725 2.502.215 5.253-1.488 6.918C17.653 23.327 15.176 23.978 12.186 24Z" />
      </svg>
    ),
  },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/70 bg-[#FAFAF8]/95 backdrop-blur supports-[backdrop-filter]:bg-[#FAFAF8]/75">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-6xl">
        <a
          href="#"
          aria-label="dori 21 홈으로 이동"
          className="flex items-center rounded-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
        >
          <DoriLogo size="md" showIcon={false} />
        </a>

        <nav aria-label="주요 메뉴" className="hidden md:flex items-center space-x-7">
          {navItems.map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="rounded-md px-1 py-0.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              {nav.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center space-x-1 sm:space-x-1.5">
          {socialLinks.map((item) => (
            <Tooltip key={item.name}>
              <TooltipTrigger asChild>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="w-9 h-9 flex items-center justify-center rounded-full text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                >
                  {item.icon}
                </a>
              </TooltipTrigger>
              <TooltipContent sideOffset={6}>{item.name}</TooltipContent>
            </Tooltip>
          ))}

          {/* Mobile Menu Sheet (shadcn/ui) */}
          <div className="md:hidden pl-1">
            <Sheet>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="메뉴 열기"
                  className="w-10 h-10 flex items-center justify-center rounded-full text-neutral-700 hover:bg-neutral-200/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                >
                  <Menu className="w-5 h-5" aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-[#FAFAF8] border-stone-200/80 p-6">
                <SheetHeader className="p-0 pb-6 border-b border-stone-200/70 text-left">
                  <SheetTitle>
                    <DoriLogo size="sm" showIcon={false} />
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label="모바일 메뉴" className="flex flex-col space-y-4 pt-4">
                  {navItems.map((nav) => (
                    <SheetClose asChild key={nav.href}>
                      <a
                        href={nav.href}
                        className="rounded-md text-base font-semibold text-neutral-800 hover:text-neutral-600 transition-colors py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
                      >
                        {nav.label}
                      </a>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto pt-6 border-t border-stone-200/70 space-y-2.5">
                  <Button
                    asChild
                    className="w-full rounded-xl py-5 text-sm font-medium bg-neutral-900 text-white hover:bg-neutral-800 gap-2 shadow-none"
                  >
                    <a href={GALAXY_STORE_URL} target="_blank" rel="noopener noreferrer">
                      <Download className="w-4 h-4" aria-hidden="true" />
                      갤럭시 스토어에서 다운로드
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full rounded-xl py-5 text-sm font-medium border-stone-300/90 bg-white text-neutral-900 hover:bg-stone-50 gap-2 shadow-none"
                  >
                    <a href={ONESTORE_APP_URL} target="_blank" rel="noopener noreferrer">
                      <Download className="w-4 h-4 text-neutral-700" aria-hidden="true" />
                      원스토어에서 다운로드
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}