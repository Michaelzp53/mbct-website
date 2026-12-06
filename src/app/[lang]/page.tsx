import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Phone, Mail } from 'lucide-react'
import { ownerDecisionHref, ownerDecisions } from '@/lib/owner-decisions'
import { getDict } from '@/lib/dicts'
import HeroWithStats from '@/components/HeroWithStats'
import LightInquiryForm from '@/components/LightInquiryForm'
import LifecycleDecisionMatrix from '@/components/home/LifecycleDecisionMatrix'
import { ogImages } from '@/lib/seo'
import { getLatestArticles } from '@/lib/latest-articles'
import { articleCatalog } from '@/lib/article-catalog'
import { LIFECYCLE_STAGES } from '@/lib/lifecycle-stages'
import { topicQuestions } from '@/lib/topic-questions'
import { getAllFutureHotelEpisodes } from '@/lib/future-hotel'

const stagePain: Record<string, [string, string]> = {
  'hotel-investment': ['先核真实需求、物业硬条件与回报边界，再决定进不进场。', 'Stress-test demand fundamentals, physical constraints, and IRR boundaries before committing capital.'],
  'hotel-development': ['开发阶段决定的不是图纸，是这家酒店未来十年的运营成本结构。', 'What development decides is not a drawing set. It is the hotel’s operating cost structure for the next decade.'],
  'hotel-opening': ['开业日前系统核查人员、IT 系统与现场运营能否同步运转。', 'Audit staffing readiness, PMS/distribution systems, and on-site execution ahead of opening day.'],
  'hotel-operation-improvement': ['订单变多而利润不涨时，优先穿透净价（Net ADR）与客源结构。', 'When volume grows while profit stalls, audit net realized ADR and segment contribution first.'],
  'hotel-renovation': ['先判断该不该改、改多少与回收周期，再谈停不停业。', 'Determine scope and CapEx payback first before deciding between phased refurbishment or closure.'],
  'hotel-exit': ['出售或停止经营前，先建立买方可核验的资产底账与估值依据。', 'Divestment or closure starts with audited operating books and a defensible valuation baseline.'],
}

const FACT_ZH = '迈创兄弟C&T 提供酒店投、建、筹、管、改、退六阶段的价值提升咨询，30+ 年酒店行业实战经验，已帮助开发商避免超 3,000 万元潜在损失。'
const FACT_EN = 'MarvelBros C&T advises hotel owners across investment, development, pre-opening, operations, renovation, and exit, backed by 30+ years of practice and over RMB 30 million in verified CapEx savings.'

const stageTag: Record<string, [string, string]> = {
  'hotel-investment': ['投 · 投资与选牌', 'Invest & Brand'],
  'hotel-development': ['建 · 项目建设', 'Development'],
  'hotel-opening': ['筹 · 筹开把关', 'Pre-Opening'],
  'hotel-operation-improvement': ['管 · 经营与收益', 'Operations & GOP'],
  'hotel-revenue': ['管 · 经营与收益', 'Operations & GOP'],
  'hotel-renovation': ['改 · 存量改造', 'Renovation'],
  'hotel-exit': ['退 · 资产退出', 'Exit'],
}

const notes: Record<string, [string, string]> = {
  buy: ['先核真实需求、物业硬条件与回报边界，再决定进不进场。', 'Stress-test demand fundamentals, physical constraints, and IRR boundaries before committing capital.'],
  brand: ['把续约、换牌与独立经营放在同一张全周期成本表上量化对比。', 'Compare franchise renewal, reflagging, and independent operation on one unified financial ledger.'],
  county: ['县域市场与一二线城市的客源结构与房价逻辑绝不能套用同一套假设。', 'Tier-1/2 metros and emerging county markets require distinct demand, CapEx, and payback assumptions.'],
  opening: ['开业日前系统核查人员、IT 系统与现场运营能否同步运转。', 'Audit staffing readiness, PMS/distribution systems, and on-site execution ahead of opening day.'],
  revenue: ['订单变多而利润不涨时，优先穿透净价（Net ADR）与客源结构。', 'When volume grows while profit stalls, audit net realized ADR and segment contribution first.'],
  price: ['房价体系与分销渠道必须联动治理，切忌盲目追求低价出租率。', 'Align pricing tiers and channel acquisition costs together rather than chasing low-margin occupancy.'],
  labor: ['人力成本先对齐班次波峰与人效产出，再谈编制优化。', 'Match staffing schedules and productivity to demand peaks before reducing headcount.'],
  fb: ['餐饮先精准核算自营与外包各自对酒店的净贡献度。', 'Look beyond top-line revenue to compare net departmental contribution of in-house vs. outsourced F&B.'],
  complaints: ['反复出现的结构性客诉必须回到经营动作整改，而不止于安抚。', 'Treat recurring complaints as structural operating signals requiring process fixes, not just apologies.'],
  renovation: ['先判断该不该改、改多少与回收周期，再谈停不停业。', 'Determine scope and CapEx payback first before deciding between phased refurbishment or closure.'],
  turnaround: ['扭亏先分清收入质量、刚性成本与现金流，绝不靠一次低价促销。', 'A turnaround restructures revenue quality, fixed costs, and cash flow—not one-off discounting.'],
  exit: ['出售或停止经营前，先建立买方可核验的资产底账与估值依据。', 'Divestment or closure starts with audited operating books and a defensible valuation baseline.'],
}

const steps = [
  ['先看问题', '核对项目阶段、财务底账、现场条件与业主核心决策目标。', 'Audit Data & Reality', 'Review project stage, P&L statements, on-site conditions, and owner objectives.'],
  ['再定路径', '识别最影响 GOP 与回报的核心变量，明确优先级与工作边界。', 'Isolate Key Drivers', 'Pinpoint the structural variables shaping outcomes and establish clear priorities.'],
  ['跨专业协作', '融合投资、筹开、运营收益与资产管理视角在同一工作台联动。', 'Multidisciplinary Design', 'Unite investment, pre-opening, commercial, and operational expertise into one plan.'],
  ['验证结果', '明确执行步骤、责任人与里程碑，通过周期性复盘兑现改善效果。', 'Verify & Sustain', 'Define clear ownership and milestones, reviewing audited results through implementation.'],
] as const

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const zh = lang !== 'en'
  const title = zh
    ? '酒店全生命周期价值提升咨询｜为酒店业主提供投资、筹开与经营改善的判断依据'
    : 'Hotel Lifecycle Value Enhancement Consultancy for Owners & Investors'
  const description = zh
    ? '迈创兄弟C&T 做酒店全生命周期价值提升咨询，覆盖投资、建设、筹开、经营改善、改造与退出。'
    : 'MarvelBros C&T advises hotel investors, owners, and operators across investment, development, pre-opening, operations, renovation, and exit.'
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `https://www.marvelbros.com/${zh ? 'zh' : 'en'}`,
      languages: { 'zh-CN': 'https://www.marvelbros.com/zh', 'en-US': 'https://www.marvelbros.com/en', 'x-default': 'https://www.marvelbros.com/zh' },
    },
    openGraph: { title, description, url: `https://www.marvelbros.com/${zh ? 'zh' : 'en'}`, type: 'website', locale: zh ? 'zh_CN' : 'en_US', images: ogImages(zh ? 'zh' : 'en') },
    twitter: { card: 'summary_large_image', title, description, images: [ogImages(zh ? 'zh' : 'en')[0].url] },
  }
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const isZh = lang !== 'en'
  const dict = getDict(lang)
  const cases = [dict.cases.items[0], dict.cases.items[5], dict.cases.items[1]]

  const latest = getLatestArticles(lang, 6)
  const catalog = articleCatalog()
  const knowledgeCount = catalog.filter((item) => item.system === 'knowledge').length
  const leanCount = catalog.filter((item) => item.system === 'lean' || item.system === 'qa').length
  const topicsCount = Object.keys(topicQuestions).length + getAllFutureHotelEpisodes().length
  const latestJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: isZh ? '迈创兄弟C&T 最新发布' : 'MarvelBros C&T Latest Articles',
    itemListElement: latest.map((article, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `https://www.marvelbros.com${article.href}`,
      name: article.title,
    })),
  }
  const hubs = [
    { href: `/${lang}/knowledge`, name: isZh ? '决策文库' : 'Decision Library', count: knowledgeCount, desc: isZh ? '投、建、筹、管、改、退各阶段的经营判断文章，含十二个核心问题入口。' : 'Decision articles across investment, development, pre-opening, operations, renovation, and exit.' },
    { href: `/${lang}/lean`, name: isZh ? '管享精道' : 'Operational Excellence', count: leanCount, desc: isZh ? '面向酒店管理者的精益经营问答与方法，按八个模块归类。' : 'Lean operating Q&A and methods for hotel managers, organized into eight modules.' },
    { href: `/${lang}/topics`, name: isZh ? '专题连载' : 'Series & Topics', count: topicsCount, desc: isZh ? '《未来酒店》连载与酒店 AI 搜索获客等专题。' : 'The Future Hotels series and topic hubs such as hotel AI search growth.' },
  ]

  const decisionItems = ownerDecisions.map((decision, index) => {
    const stageKey = decision.stage === 'hotel-operation-improvement' ? 'hotel-revenue' : (decision.stage ?? 'hotel-investment')
    const tag = decision.stage ? stageTag[decision.stage] : null
    const note = notes[decision.id]
    return {
      id: decision.id,
      index: index + 1,
      stageKey,
      stageLabel: tag ? (isZh ? tag[0] : tag[1]) : '',
      title: isZh ? decision.zh : decision.en,
      note: note ? (isZh ? note[0] : note[1]) : '',
      href: ownerDecisionHref(lang, decision),
    }
  })

  return (
    <div className="min-h-screen bg-[#f8f6f2] text-[#0f172a] dark:bg-[#0b0f17] dark:text-[#f1f5f9]">
      {/* Screen 1: Editorial Split Hero */}
      <HeroWithStats lang={lang} />

      {/* Screen 2: Institutional Trust Metrics Strip */}
      <section data-screen="2" className="border-b border-[#e4ded4] bg-white dark:border-white/10 dark:bg-[#101622]">
        <div className="mx-auto max-w-[1360px] px-5 py-10 sm:px-8 lg:px-12 xl:px-16">
          <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {([
              {
                value: isZh ? '30+ 年' : '30+ Years',
                label: isZh ? '酒店项目管理与资产咨询实战团队' : 'Hospitality project management & asset advisory leadership',
              },
              {
                value: isZh ? '3,000 万元+' : 'RMB 30M+',
                label: isZh ? '已帮助开发商规避的潜在投资与筹开损失' : 'Verified CapEx & pre-opening savings for hotel owners',
              },
              {
                value: '25%+',
                label: isZh ? '典型存量项目年度运营成本降幅' : 'Operating cost reduction in representative turnarounds',
              },
              {
                value: isZh ? '投·建·筹·管·改·退' : '6 Lifecycle Stages',
                label: isZh ? '六大阶段全生命周期价值闭环' : 'Invest · Build · Pre-Open · Operate · Renovate · Exit',
              },
            ] as const).map((item) => (
              <div key={item.value} className="border-l-2 border-[#b08d57] pl-4 dark:border-[#c9a66b]">
                <dt className="font-serif text-2xl font-semibold tracking-tight text-[#0f172a] dark:text-[#f8f6f2] sm:text-[26px] xl:text-[30px]">
                  {item.value}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 border-t border-[#efeae2] pt-5 text-sm leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-300">
            {isZh ? FACT_ZH : FACT_EN}
          </p>
        </div>
      </section>

      {/* Latest Articles: freshness entry for search engines and AI crawlers */}
      <section data-screen="latest" className="border-b border-[#e4ded4] bg-[#f8f6f2] py-16 dark:border-white/10 dark:bg-[#0b0f17] lg:py-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(latestJsonLd).replace(/</g, '\\u003c') }} />
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#c9a66b]">
                {isZh ? '知识中心 · 最新发布' : 'KNOWLEDGE CENTER · LATEST'}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#0f172a] dark:text-white sm:text-4xl">
                {isZh ? '最新发布' : 'Latest Articles'}
              </h2>
            </div>
            <Link href={`/${lang}/knowledge`} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0f172a] transition-colors hover:text-[#b08d57] dark:text-slate-200 dark:hover:text-[#c9a66b]">
              <span>{isZh ? '查看全部文章' : 'View All Articles'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((article, index) => (
              <article key={article.href} className={`group ${index >= 4 ? 'hidden md:flex' : 'flex'} flex-col rounded-xl border border-[#e4ded4] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#b08d57] hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)] dark:border-white/10 dark:bg-[#131924] dark:hover:border-[#c9a66b]`}>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="rounded-full bg-[#f1ede6] px-2.5 py-0.5 font-medium text-[#6b532e] dark:bg-[#c9a66b]/15 dark:text-[#e5c994]">{article.section}</span>
                  <time dateTime={article.date} className="font-medium tabular-nums text-slate-500 dark:text-slate-400">{article.date}</time>
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-[#0f172a] transition-colors group-hover:text-[#8c6b39] dark:text-white dark:group-hover:text-[#dfbf86]">
                  <Link href={article.href}>{article.title}</Link>
                </h3>
                {article.summary ? (
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{article.summary}</p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lifecycle Solutions: align owner pain points with service entries */}
      <section data-screen="stages" className="border-b border-[#e4ded4] bg-[#f1ede6] py-16 dark:border-white/10 dark:bg-[#101622] lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#c9a66b]">
                {isZh ? '全周期方案' : 'LIFECYCLE SOLUTIONS'}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#0f172a] dark:text-white sm:text-4xl">
                {isZh ? '您的项目在哪个阶段，就从哪里进入' : 'Start From the Stage Your Hotel Is In'}
              </h2>
            </div>
            <Link href={`/${lang}/services`} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0f172a] transition-colors hover:text-[#b08d57] dark:text-slate-200 dark:hover:text-[#c9a66b]">
              <span>{isZh ? '查看服务清单' : 'View Services'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LIFECYCLE_STAGES.map((stage) => (
              <Link key={stage.slug} href={`/${lang}/${stage.slug}`} className="group flex flex-col justify-between rounded-xl border border-[#e4ded4] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#b08d57] hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)] dark:border-white/10 dark:bg-[#131924] dark:hover:border-[#c9a66b]">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0f172a] font-serif text-lg font-semibold text-[#dfbf86] dark:bg-[#c9a66b] dark:text-[#0b0f17]">
                      {isZh ? stage.shortZh : stage.shortEn.slice(0, 1)}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#0f172a] dark:text-white">{isZh ? stage.navZh : stage.navEn}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{stagePain[stage.slug]?.[isZh ? 0 : 1]}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 border-t border-[#efeae2] pt-4 text-sm font-medium text-[#0f172a] group-hover:text-[#8c6b39] dark:border-white/10 dark:text-slate-200 dark:group-hover:text-[#dfbf86]">
                  {isZh ? '进入方案' : 'Open Solution'}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 3: Interactive 6-Stage Decision Matrix (100% SSR Crawlable) */}
      <section data-screen="3" className="border-b border-[#e4ded4] bg-white py-16 dark:border-white/10 dark:bg-[#0b0f17] lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#c9a66b]">
                {isZh ? '业主高频决策矩阵' : 'OWNER DECISION MATRIX'}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#0f172a] dark:text-white sm:text-4xl">
                {isZh ? '酒店全周期十二个核心问题' : 'Twelve Critical Decisions Across the Hotel Lifecycle'}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {isZh
                ? '按项目阶段筛选业主最常遇到的十二个判断，每一条都链接到对应的诊断文章。'
                : 'Filter by lifecycle stage to inspect real-world inflection points faced by hotel owners and asset managers.'}
            </p>
          </div>

          <LifecycleDecisionMatrix lang={lang} items={decisionItems} />
        </div>
      </section>

      {/* Screen 4: Four-Step Multidisciplinary Collaboration */}
      <section data-screen="4" className="border-b border-[#e4ded4] bg-[#ebe5da] py-16 text-[#0f172a] dark:border-white/10 dark:bg-[#101622] dark:text-[#f8f6f2] lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#dfbf86]">
                {isZh ? 'MBCT 协作机制' : 'ADVISORY METHODOLOGY'}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#0f172a] dark:text-white sm:text-4xl">
                {isZh ? '跨专业四步协作方法' : 'Four-Step Multidisciplinary Collaboration'}
              </h2>
            </div>
            <Link
              href={`/${lang}/about`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0f172a] transition-colors hover:text-[#8c6b39] dark:text-slate-200 dark:hover:text-[#dfbf86]"
            >
              <span>{isZh ? '了解团队如何协作' : 'Meet the Advisory Team'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([zh, zhBody, en, enBody], index) => (
              <li
                key={zh}
                className="rounded-xl border border-[#dfd8cc] border-t-[3px] border-t-[#b08d57] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.04)] dark:border-white/10 dark:border-t-[#c9a66b] dark:bg-white/[0.04]"
              >
                <p className="font-serif text-3xl font-semibold leading-none text-[#b08d57] dark:text-[#dfbf86]">
                  0{index + 1}
                </p>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#0f172a] dark:text-white">
                  {isZh ? zh : en}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {isZh ? zhBody : enBody}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Screen 5: Verified Case Studies */}
      <section data-screen="5" className="border-b border-[#e4ded4] py-16 dark:border-white/10 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#c9a66b]">
                {isZh ? '实战成果验证' : 'VERIFIED TRACK RECORD'}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#0f172a] dark:text-white sm:text-4xl">
                {isZh ? '实践案例' : 'Selected Case Studies'}
              </h2>
            </div>
            <Link
              href={`/${lang}/cases`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0f172a] transition-colors hover:text-[#b08d57] dark:text-slate-200 dark:hover:text-[#c9a66b]"
            >
              <span>{isZh ? '查看全部实践案例' : 'View All Case Studies'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {cases.map((item) => (
              <article
                key={item.client}
                className="flex flex-col justify-between rounded-2xl border border-[#e4ded4] bg-white p-7 shadow-[0_4px_20px_rgba(15,23,42,0.04)] transition-all hover:border-[#b08d57] dark:border-white/10 dark:bg-[#131924] dark:hover:border-[#c9a66b]"
              >
                <div>
                  <p className="font-serif text-3xl font-semibold tracking-tight text-[#b08d57] dark:text-[#c9a66b]">
                    {item.result.split(' - ')[0]}
                  </p>
                  <p className="mt-4 border-t border-[#efeae2] pt-4 text-sm leading-relaxed text-slate-700 dark:border-white/10 dark:text-slate-300">
                    <strong className="font-semibold text-[#0f172a] dark:text-white">{item.client}</strong>
                    {isZh ? '。' : '. '}
                    {item.coreProblem}
                  </p>
                </div>
                <p className="mt-5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {item.result}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 6: Knowledge Center Hubs */}
      <section data-screen="6" className="border-b border-[#e4ded4] bg-[#f1ede6] py-16 dark:border-white/10 dark:bg-[#101622] lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#c9a66b]">
            {isZh ? '知识中心' : 'KNOWLEDGE CENTER'}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#0f172a] dark:text-white sm:text-4xl">
            {isZh ? '三个栏目，查到下一步该怎么判断' : 'Three Libraries for the Next Decision'}
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {hubs.map((hub) => (
              <Link
                key={hub.href}
                href={hub.href}
                className="group flex flex-col justify-between rounded-2xl border border-[#e4ded4] border-t-[3px] border-t-[#b08d57] bg-white p-7 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all hover:-translate-y-0.5 hover:border-[#b08d57] hover:shadow-[0_12px_28px_rgba(15,23,42,0.07)] dark:border-white/10 dark:border-t-[#c9a66b] dark:bg-[#131924] dark:hover:border-[#c9a66b]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl font-semibold text-[#0f172a] dark:text-white">{hub.name}</h3>
                    <span className="font-serif text-lg font-semibold tabular-nums text-[#b08d57] dark:text-[#c9a66b]">{hub.count}{isZh ? ' 篇' : ''}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{hub.desc}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 border-t border-[#efeae2] pt-4 text-sm font-medium text-[#0f172a] group-hover:text-[#8c6b39] dark:border-white/10 dark:text-slate-200 dark:group-hover:text-[#dfbf86]">
                  {isZh ? '进入栏目' : 'Open Library'}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 7: Direct Consultation */}
      <section data-screen="7" className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1360px] items-start gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 xl:px-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#c9a66b]">
              {isZh ? '开启专业对话' : 'ADVISORY INQUIRY'}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-snug text-[#0f172a] dark:text-white sm:text-4xl">
              {isZh ? '您的酒店当前最该先解决哪一个问题？' : 'Which Critical Decision Should Your Hotel Address First?'}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {isZh
                ? '在酒店投资、筹开与经营中，越早做出专业判断，纠错成本越低。欢迎直接来电/加微信，或填写右侧简表预约初步项目诊断。'
                : 'Across hotel development and operations, earlier judgment means significantly lower correction cost. Call us directly or submit your project stage for an initial review.'}
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#e4ded4] bg-white p-6 dark:border-white/10 dark:bg-[#131924]">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                {isZh ? '直接联系（电话与微信同号）' : 'Direct Line (Phone & WeChat)'}
              </p>
              <p className="font-serif text-2xl font-semibold text-[#0f172a] dark:text-white sm:text-3xl">
                <a href="tel:+8618941579333" className="inline-flex items-center gap-2.5 hover:text-[#b08d57] dark:hover:text-[#c9a66b]">
                  <Phone className="h-5 w-5 text-[#b08d57] dark:text-[#c9a66b]" />
                  <span>+86 189 4157 9333</span>
                </a>
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                <a href="mailto:info@marvelbros.com" className="inline-flex items-center gap-2 hover:text-[#b08d57] dark:hover:text-[#c9a66b]">
                  <Mail className="h-4 w-4 text-[#b08d57] dark:text-[#c9a66b]" />
                  <span>info@marvelbros.com</span>
                </a>
              </p>
            </div>
          </div>

          <LightInquiryForm lang={lang} />
        </div>
      </section>
    </div>
  )
}
