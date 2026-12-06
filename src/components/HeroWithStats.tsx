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
    <section data-screen="1" className="relative overflow-hidden border-b border-[#e4ded4] bg-[#f8f6f2] dark:border-white/10 dark:bg-[#0b0f17]">
      <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16 xl:px-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
          {/* Left Editorial Column */}
          <div>
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#8c6b39] dark:text-[#c9a66b]">
              <span className="h-px w-8 bg-[#b08d57] dark:bg-[#c9a66b]" />
              <span>{isZh ? '酒店全生命周期价值提升咨询' : 'Hotel Lifecycle Asset Advisory'}</span>
            </div>

            <h1 className="mt-5 font-serif text-[34px] font-semibold leading-[1.18] tracking-tight text-[#0f172a] dark:text-[#f8f6f2] sm:text-5xl lg:text-[50px]">
              {isZh
                ? '酒店投、建、筹、管、改、退，从当前这一步做对判断'
                : 'Owner-Side Judgment Across Every Stage of the Hotel Lifecycle'}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.8] text-slate-600 dark:text-slate-300 sm:text-[17px]">
              {isZh
                ? '迈创兄弟C&T（MBCT）面向酒店投资人、业主与资产管理者，用财务底账与一线运营诊断，把投资测算、筹开把关、收益改善、改造升级与退出决策落到可执行路径。'
                : 'MarvelBros C&T advises hotel investors, owners, and asset managers across investment, development, pre-opening, operations, renovation, and exit—turning audited financials and field diagnostics into actionable asset value.'}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={`/${lang}/contact?type=diagnosis`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0f172a] px-7 py-3 text-sm font-medium text-[#f8f6f2] shadow-sm transition-all hover:bg-[#b08d57] hover:text-white dark:bg-[#c9a66b] dark:text-[#0b0f17] dark:hover:bg-[#dfbf86]"
              >
                <span>{isZh ? '预约项目初步诊断' : 'Book a Project Diagnostic'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/${lang}/knowledge`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#d5cdc0] bg-white px-7 py-3 text-sm font-medium text-[#0f172a] transition-all hover:border-[#b08d57] hover:text-[#b08d57] dark:border-white/15 dark:bg-[#131924] dark:text-slate-100 dark:hover:border-[#c9a66b] dark:hover:text-[#c9a66b]"
              >
                <span>{isZh ? '进入知识中心' : 'Explore Knowledge Center'}</span>
              </Link>
            </div>

            {/* Six-Stage Lifecycle Quick Triage */}
            <div className="mt-9 border-t border-[#e4ded4] pt-6 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                {isZh ? '按项目阶段直达全周期方案' : 'Direct Entry by Hotel Lifecycle Stage'}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {LIFECYCLE_STAGES.map((stage) => (
                  <Link
                    key={stage.slug}
                    href={`/${lang}/${stage.slug}`}
                    className="group inline-flex items-center justify-between gap-2 rounded-lg border border-[#e4ded4] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0f172a] shadow-[0_1px_4px_rgba(15,23,42,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#b08d57] hover:text-[#b08d57] dark:border-white/10 dark:bg-[#131924] dark:text-slate-200 dark:hover:border-[#c9a66b] dark:hover:text-[#c9a66b]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#f1ede6] font-serif text-xs font-semibold text-[#8c6b39] dark:bg-[#c9a66b]/20 dark:text-[#dfbf86]">
                        {isZh ? stage.shortZh : stage.shortEn.slice(0, 1)}
                      </span>
                      <span>{isZh ? stage.navZh : stage.navEn}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#b08d57]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Architectural Visual Frame */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-[#dfd8cc] bg-[#0f172a] shadow-[0_24px_60px_rgba(15,23,42,0.16)] dark:border-[#c9a66b]/25 dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <div className="relative aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[5/4] lg:min-h-[470px]">
                <Image
                  src="/images/home-named/homepage-night-hotel.jpg"
                  alt={isZh ? '高端酒店建筑夜景与到达空间' : 'Luxury hotel architectural twilight arrival courtyard'}
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17]/90 via-[#0b0f17]/25 to-transparent" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#dfbf86]">
                  {isZh ? 'MBCT 咨询准则' : 'MBCT ADVISORY PRINCIPLE'}
                </p>
                <p className="mt-2 font-serif text-lg font-medium leading-snug text-[#f8f6f2] sm:text-xl">
                  {isZh
                    ? '“没有真实财务底账与一线运营洞察，我们绝不凭经验下结论。”'
                    : '“Every recommendation is anchored in audited financials and on-site operational diagnostics.”'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
