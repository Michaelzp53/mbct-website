import Link from "next/link";
import {
  IconMenu,
  IconX,
  IconGlobe,
  IconArrowRight,
  IconChevronDown,
} from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitchLink, NavbarRouteCloser } from "./NavbarEnhancer";
import { lifecycleNavLinks } from "@/lib/lifecycle-stages";
import type { Dict } from "@/lib/dicts";

interface NavbarProps {
  lang: string;
  dict: Dict;
}

export function Navbar({ lang, dict }: NavbarProps) {
  const { nav } = dict;
  const isZh = lang === "zh";

  const knowledgeLinks = [
    { href: `/${lang}/knowledge`, label: isZh ? "决策文库" : "Decision Library" },
    { href: `/${lang}/lean`, label: isZh ? "管享精道" : "Operational Excellence" },
    { href: `/${lang}/topics`, label: isZh ? "专题连载" : "Series & Topics" },
  ];
  const stageLinks = lifecycleNavLinks(lang);
  const leafLinks = [
    { href: `/${lang}/services`, label: isZh ? "服务清单" : "Services" },
    { href: `/${lang}/cases`, label: isZh ? "实践案例" : "Case Studies" },
    { href: `/${lang}/about`, label: isZh ? "关于我们" : "About Us" },
  ];
  const primaryCta = {
    href: `/${lang}/contact?type=diagnosis`,
    label: isZh ? "预约项目诊断" : "Book a Diagnostic",
  };

  return (
    <>
      <NavbarRouteCloser />
      <header className="sticky top-0 z-50 w-full border-b border-[#e4ded4] bg-[#f8f6f2]/92 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#0b0f17]/92">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="flex min-h-[76px] items-center justify-between gap-4 py-2">
            <Link prefetch={false}
              href={`/${lang}/`}
              className="flex min-w-0 flex-shrink-0 items-center gap-3.5"
            >
              <img
                src="/logo-new.png"
                alt={isZh ? "迈创兄弟C&T 标志" : "MarvelBros C&T Logo"}
                width={46}
                height={46}
                className="h-[46px] w-[46px] flex-shrink-0 object-contain"
              />
              <span className="min-w-0">
                <span className="block font-serif text-[17px] font-semibold tracking-wide text-[#0f172a] dark:text-[#f8f6f2]">
                  MarvelBros C&amp;T
                </span>
                <span className="mt-0.5 block text-[11px] font-medium tracking-wider text-[#8c6b39] dark:text-[#c9a66b]">
                  {isZh
                    ? "投 · 建 · 筹 · 管 · 改 · 退 全生命周期咨询"
                    : "Invest · Build · Pre-Open · Operate · Renovate · Exit"}
                </span>
              </span>
            </Link>

            <nav
              aria-label={isZh ? "主导航" : "Main navigation"}
              className="hidden flex-shrink-0 items-stretch gap-1 self-stretch min-[1280px]:flex 2xl:gap-2"
            >
              <Link prefetch={false} href={`/${lang}/`} className="nav-top-link">
                {nav.home}
              </Link>
              <div className="group relative flex items-center">
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-controls="nav-knowledge"
                  className="nav-top-btn"
                >
                  <span>{isZh ? "知识中心" : "Knowledge Center"}</span>
                  <IconChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </button>
                <div id="nav-knowledge" className="nav-dropdown-wrap">
                  <div className="nav-dropdown-panel min-w-52">
                    {knowledgeLinks.map((item) => (
                      <Link prefetch={false} key={item.href} href={item.href} className="nav-drop-link">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <div className="group relative flex items-center">
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-controls="nav-lifecycle"
                  className="nav-top-btn"
                >
                  <span>{isZh ? "全周期方案" : "Lifecycle Advisory"}</span>
                  <IconChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </button>
                <div id="nav-lifecycle" className="nav-dropdown-wrap">
                  <div className="nav-dropdown-panel min-w-64">
                    {stageLinks.map((item) => (
                      <Link prefetch={false} key={item.href} href={item.href} className="nav-drop-link">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              {leafLinks.map((link) => (
                <Link prefetch={false} key={link.href} href={link.href} className="nav-top-link">
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden flex-shrink-0 items-center gap-3 min-[1280px]:flex">
              <LanguageSwitchLink
                lang={lang}
                className="inline-flex h-9 flex-shrink-0 items-center gap-1.5 rounded-full border border-[#dfd8cc] bg-white/80 px-3 text-xs font-medium text-slate-700 transition-colors hover:border-[#b08d57] hover:text-[#b08d57] dark:border-white/15 dark:bg-[#131924] dark:text-slate-200 dark:hover:border-[#c9a66b] dark:hover:text-[#c9a66b]"
              >
                <IconGlobe className="h-3.5 w-3.5" />
                <span>{lang === "zh" ? "EN" : "中文"}</span>
              </LanguageSwitchLink>
              <ThemeToggle lang={lang} />
              <Link prefetch={false}
                href={primaryCta.href}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0f172a] px-5 text-sm font-medium text-[#f8f6f2] shadow-xs transition-all hover:bg-[#b08d57] hover:text-white dark:bg-[#c9a66b] dark:text-[#0b0f17] dark:hover:bg-[#dfbf86]"
              >
                <span>{primaryCta.label}</span>
                <IconArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-[#e4ded4] text-slate-700 transition-colors hover:border-[#b08d57] hover:text-[#b08d57] dark:border-white/15 dark:text-slate-200 min-[1280px]:hidden"
              aria-label={isZh ? "打开导航菜单" : "Open navigation menu"}
              aria-haspopup="dialog"
              aria-controls="mobile-navigation"
              popoverTarget="mobile-navigation"
              popoverTargetAction="show"
            >
              <IconMenu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        popover="auto"
        role="dialog"
        aria-label={isZh ? "网站导航" : "Site navigation"}
        className="fixed inset-0 z-[100] m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 min-[1280px]:hidden"
      >
        <button
          type="button"
          className="absolute inset-0 bg-[#0b0f17]/40 backdrop-blur-[2px]"
          aria-label={isZh ? "点击菜单外部关闭" : "Close from outside menu"}
          popoverTarget="mobile-navigation"
          popoverTargetAction="hide"
        />

        <aside className="absolute inset-y-0 right-0 flex w-[min(86vw,340px)] flex-col overflow-y-auto border-l border-[#e4ded4] bg-[#f8f6f2] shadow-2xl dark:border-white/10 dark:bg-[#0b0f17]">
          <div className="flex items-center justify-between border-b border-[#e4ded4] p-5 dark:border-white/10">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo-new.png"
                alt={isZh ? "迈创兄弟C&T 标志" : "MarvelBros C&T Logo"}
                width={38}
                height={38}
                className="object-contain"
              />
              <span className="font-serif text-[16px] font-semibold text-[#0f172a] dark:text-white">
                MarvelBros C&amp;T
              </span>
            </div>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:text-[#b08d57] dark:text-slate-300"
              aria-label={isZh ? "关闭导航菜单" : "Close navigation menu"}
              popoverTarget="mobile-navigation"
              popoverTargetAction="hide"
            >
              <IconX className="h-5 w-5" />
            </button>
          </div>

          <nav
            className="flex flex-col px-5 py-3"
            aria-label={isZh ? "手机导航" : "Mobile navigation"}
          >
            <Link prefetch={false} href={`/${lang}/`} className="nav-mob-top">
              {nav.home}
            </Link>
            <span className="nav-mob-group">
              {isZh ? "知识中心" : "Knowledge Center"}
            </span>
            {knowledgeLinks.map((item) => (
              <Link prefetch={false} key={item.href} href={item.href} className="nav-mob-link">
                {item.label}
              </Link>
            ))}
            <span className="nav-mob-group">
              {isZh ? "全周期方案" : "Lifecycle Advisory"}
            </span>
            {stageLinks.map((item) => (
              <Link prefetch={false} key={item.href} href={item.href} className="nav-mob-link">
                {item.label}
              </Link>
            ))}
            {leafLinks.map((link) => (
              <Link prefetch={false} key={link.href} href={link.href} className="nav-mob-top">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto space-y-4 border-t border-[#e4ded4] p-5 dark:border-white/10">
            <Link prefetch={false}
              href={primaryCta.href}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#0f172a] px-4 py-2 text-sm font-medium text-[#f8f6f2] hover:bg-[#b08d57] dark:bg-[#c9a66b] dark:text-[#0b0f17]"
            >
              {primaryCta.label}
              <IconArrowRight className="ml-2 h-4 w-4" />
            </Link>

            <div className="flex items-center justify-between gap-3">
              <ThemeToggle lang={lang} />
              <LanguageSwitchLink
                lang={lang}
                className="flex items-center gap-2 rounded-full border border-[#dfd8cc] px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#b08d57] dark:border-white/15 dark:text-slate-200"
              >
                <IconGlobe className="h-3.5 w-3.5" />
                {lang === "zh" ? "EN" : "中文"}
              </LanguageSwitchLink>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
