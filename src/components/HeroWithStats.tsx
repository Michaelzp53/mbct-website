import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { LIFECYCLE_STAGES } from '@/lib/lifecycle-stages'

interface HeroWithStatsProps {
  lang: string
}

export default function HeroWithStats({ lang }: HeroWithStatsProps) {
  const isZh = lang !== 'en'

  return (
    <section
      data-screen="1"
      className="relative overflow-hidden border-b border-[#1f293b] bg-[#090e1a] text-[#f8f6f2]"
    >
      {/* Full-bleed twilight architectural skyline background */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/home-named/hero-skyline-twilight.jpg"
          alt={isZh ? '城市地标与高端酒店天际线暮色全景' : 'Twilight urban landmark and hospitality skyline panorama'}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_42%]"
        />
        {/* Layered editorial scrim: deep navy-obsidian left for crisp legibility, airy twilight right to showcase the landmark */}
        <div className="absolute inset-0 bg-[#090e1a]/62 lg:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080d18]/92 via-[#0b1324]/72 to-[#0b1324]/18" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/80 via-transparent to-[#080d18]/35" />
      </div>

      <div className="relative mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
        <div className="grid items-end gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
          {/* Left Editorial Column */}
          <div>
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#e3c388]">
              <span className="h-px w-8 bg-[#d4b072]" />
              <span>{isZh ? '酒店全生命周期价值提升咨询' : 'Hotel Lifecycle Asset Advisory'}</span>
            </div>

            <h1 className="mt-5 font-serif text-[34px] font-semibold leading-[1.18] tracking-tight text-[#f8f6f2] drop-shadow-[0_2px_14px_rgba(0,0,0,0.4)] sm:text-5xl lg:text-[52px]">
              {isZh
                ? '酒店投、建、筹、管、改、退，从当前这一步做对判断'
                : 'Owner-Side Judgment Across Every Stage of the Hotel Lifecycle'}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.82] text-slate-200/95 sm:text-[17px]">
              {isZh
                ? '迈创兄弟C&T（MBCT）面向酒店投资人、业主与资产管理者，用财务底账与一线运营诊断，把投资测算、筹开把关、收益改善、改造升级与退出决策落到可执行路径。'
                : 'MarvelBros C&T advises hotel investors, owners, and asset managers across investment, development, pre-opening, operations, renovation, and exit—turning audited financials and field diagnostics into actionable asset value.'}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={`/${lang}/contact?type=diagnosis`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#c9a66b] px-7 py-3 text-sm font-semibold text-[#0b0f17] shadow-[0_10px_28px_rgba(0,0,0,0.32)] transition-all hover:bg-[#e0c28c]"
              >
                <span>{isZh ? '预约项目初步诊断' : 'Book a Project Diagnostic'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/${lang}/knowledge`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3 text-sm font-medium text-[#f8f6f2] backdrop-blur-sm transition-all hover:border-[#e0c28c] hover:bg-white/15 hover:text-[#f3d9a8]"
              >
                <span>{isZh ? '进入知识中心' : 'Explore Knowledge Center'}</span>
              </Link>
            </div>

            {/* Six-Stage Lifecycle Quick Triage */}
            <div className="mt-10 border-t border-white/15 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300/90">
                {isZh ? '按项目阶段直达全周期方案' : 'Direct Entry by Hotel Lifecycle Stage'}
              </p>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {LIFECYCLE_STAGES.map((stage) => (
                  <Link
                    key={stage.slug}
                    href={`/${lang}/${stage.slug}`}
                    className="group inline-flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-[#0b1222]/60 px-3.5 py-2.5 text-sm font-medium text-slate-100 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#d4b072]/75 hover:bg-[#0b1222]/82 hover:text-[#f3d9a8]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#c9a66b]/22 font-serif text-xs font-semibold text-[#e8cb94]">
                        {isZh ? stage.shortZh : stage.shortEn.slice(0, 1)}
                      </span>
                      <span>{isZh ? stage.navZh : stage.navEn}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#e8cb94]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Bottom Subtle Advisory Principle Plaque (leaves landmark skyline open above) */}
          <div className="lg:justify-self-end lg:pb-1">
            <aside className="max-w-md rounded-xl border border-white/15 bg-[#090e1a]/58 p-5 backdrop-blur-md sm:p-6">
              <div className="border-l-2 border-[#d4b072] pl-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e3c388]">
                  {isZh ? 'MBCT 咨询准则' : 'MBCT ADVISORY PRINCIPLE'}
                </p>
                <p className="mt-2 font-serif text-base font-medium leading-relaxed text-[#f8f6f2] sm:text-lg">
                  {isZh
                    ? '“没有真实财务底账与一线运营洞察，我们绝不凭经验下结论。”'
                    : '“Every recommendation is anchored in audited financials and on-site operational diagnostics.”'}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
