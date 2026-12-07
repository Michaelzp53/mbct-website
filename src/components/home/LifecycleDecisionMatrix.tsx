'use client'

import { useState } from 'react'
import Link from 'next/link'
import { IconArrowRight, IconChevronDown, IconChevronUp } from '@/components/icons'

export interface DecisionCardItem {
  id: string
  index: number
  stageKey: string
  stageLabel: string
  title: string
  note: string
  href: string | null
}

interface LifecycleDecisionMatrixProps {
  lang: string
  items: DecisionCardItem[]
}

const FILTERS = [
  { id: 'all', zh: '全部阶段 (12)', en: 'All Stages (12)' },
  { id: 'hotel-investment', zh: '投 · 投资与选牌', en: 'Invest & Brand' },
  { id: 'hotel-opening', zh: '筹 · 筹开把关', en: 'Pre-Opening' },
  { id: 'hotel-revenue', zh: '管 · 经营与收益', en: 'Operations & GOP' },
  { id: 'hotel-renovation', zh: '改 · 存量改造', en: 'Renovation' },
  { id: 'hotel-exit', zh: '退 · 资产退出', en: 'Exit' },
] as const

export default function LifecycleDecisionMatrix({ lang, items }: LifecycleDecisionMatrixProps) {
  const isZh = lang !== 'en'
  const [activeStage, setActiveStage] = useState<string>('all')
  const [mobileExpanded, setMobileExpanded] = useState(false)

  return (
    <div>
      <div
        role="tablist"
        aria-label={isZh ? '按酒店全生命周期阶段筛选核心问题' : 'Filter core decisions by hotel lifecycle stage'}
        className="mt-7 flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const active = activeStage === filter.id
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveStage(filter.id)}
              className={active ? 'filter-on' : 'filter-off'}
            >
              {isZh ? filter.zh : filter.en}
            </button>
          )
        })}
      </div>

      {/* All 12 items stay mounted in the DOM so search engines and AI crawlers always index every link & diagnostic summary */}
      <div className="mt-7 grid gap-3.5 md:grid-cols-2">
        {items.map((item, idx) => {
          const matchesStage = activeStage === 'all' || item.stageKey === activeStage
          const mobileCollapsed = activeStage === 'all' && !mobileExpanded && idx >= 6
          const visibilityClass = !matchesStage
            ? 'hidden'
            : mobileCollapsed
              ? 'hidden md:flex'
              : 'flex'

          const inner = (
            <>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="dc-num">
                    {String(item.index).padStart(2, '0')}
                  </span>
                  {item.stageLabel ? (
                    <span className="dc-tag">
                      {item.stageLabel}
                    </span>
                  ) : null}
                </div>
                <h3 className="dc-title">
                  {item.title}
                </h3>
                <p className="dc-note">
                  {item.note}
                </p>
              </div>
              <IconArrowRight className="dc-ar" />
            </>
          )

          return (
            <article
              key={item.id}
              className={`group decision-card ${visibilityClass}`}
            >
              {item.href ? (
                <Link href={item.href} className="flex w-full items-start justify-between gap-4">
                  {inner}
                </Link>
              ) : (
                <div className="flex w-full items-start justify-between gap-4">{inner}</div>
              )}
            </article>
          )
        })}
      </div>

      {activeStage === 'all' && items.length > 6 ? (
        <div className="mt-5 text-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d5cdc0] bg-white px-6 py-2.5 text-sm font-medium text-[#0f172a] shadow-sm transition-colors hover:border-[#b08d57] hover:text-[#b08d57] dark:border-white/15 dark:bg-[#131924] dark:text-slate-100"
          >
            <span>
              {mobileExpanded
                ? (isZh ? '收起部分问题' : 'Show Fewer Decisions')
                : (isZh ? '展开全部 12 个问题' : 'Show All 12 Core Decisions')}
            </span>
            {mobileExpanded ? <IconChevronUp className="h-4 w-4" /> : <IconChevronDown className="h-4 w-4" />}
          </button>
        </div>
      ) : null}
    </div>
  )
}
