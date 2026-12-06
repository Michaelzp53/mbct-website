import BrandIdentity from '@/components/BrandIdentity'
import SiteBreadcrumb from '@/components/SiteBreadcrumb'
import { brand, organizationId } from '@/lib/brand'
import { ogImages } from '@/lib/seo'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Compass,
  LineChart,
  SearchCheck,
  Users,
} from 'lucide-react'
import PageHero from '@/components/PageHero'

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const isZh = lang === 'zh'
  const title = isZh ? '关于我们｜谁在帮助酒店看清问题并推动结果？' : 'About Us | Who Helps Hotels Turn Problems into Results?'
  const description = isZh ? brand.zh.description : brand.en.description
  return {
    title,
    description,
    alternates: {
      canonical: `https://www.marvelbros.com/${lang}/about`,
      languages: { zh: 'https://www.marvelbros.com/zh/about', en: 'https://www.marvelbros.com/en/about' },
    },
    openGraph: { title, description, url: `https://www.marvelbros.com/${lang}/about`, type: 'website', locale: isZh ? 'zh_CN' : 'en_US', images: ogImages(isZh ? 'zh' : 'en') },
    twitter: { card: 'summary_large_image', title, description, images: [ogImages(isZh ? 'zh' : 'en')[0].url] },
  }
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const isZh = lang === 'zh'

  const disciplines = [
    {
      icon: Compass,
      title: isZh ? '资深品牌策划 / 创始人' : 'Senior Brand Strategist / Founder',
      scope: isZh ? '负责公司专业方向、酒店品牌定位、价值主张与跨专业决策整合。' : 'Leads the firm’s professional direction, hotel positioning, value proposition, and cross-disciplinary decisions.',
      strength: isZh ? '突出优势：从业主目标和市场机会出发，统一品牌表达、产品逻辑与经营结果。' : 'Key strength: aligning brand expression, product logic, and operating outcomes around owner goals and market opportunity.',
    },
    {
      icon: LineChart,
      title: isZh ? '资深酒店运营专家' : 'Senior Hotel Operations Specialist',
      scope: isZh ? '负责经营诊断、收益与成本、服务质量、组织机制和改善落地。' : 'Covers operational diagnosis, revenue and cost, service quality, organization, and implementation.',
      strength: isZh ? '突出优势：穿透表面经营数据，找到收入质量、成本结构和执行机制中的真正瓶颈。' : 'Key strength: looking through headline metrics to find the real constraint in revenue quality, cost structure, and execution.',
    },
    {
      icon: Building2,
      title: isZh ? '资深酒店投资策划专家' : 'Senior Hotel Investment Planning Specialist',
      scope: isZh ? '负责可行性判断、投资边界、项目定位、品牌选择、投入结构与风险识别。' : 'Covers feasibility, investment boundaries, positioning, brand selection, capital structure, and risk.',
      strength: isZh ? '突出优势：在资金投入前识别项目逻辑和回报风险，把投资意愿转化为有条件的决策。' : 'Key strength: identifying project logic and return risk before capital is committed.',
    },
    {
      icon: BarChart3,
      title: isZh ? '资深酒店技术与支持专家' : 'Senior Hotel Technology and Support Specialist',
      scope: isZh ? '负责酒店系统、数据基础、技术适配、流程支持与数字能力落地。' : 'Covers hotel systems, data foundations, technology fit, process support, and digital implementation.',
      strength: isZh ? '突出优势：让技术匹配真实经营流程，避免系统采购与一线执行脱节。' : 'Key strength: fitting technology to real operating workflows so systems and frontline execution stay connected.',
    },
    {
      icon: SearchCheck,
      title: isZh ? '酒店数字化营销专家' : 'Hotel Digital Marketing Specialist',
      scope: isZh ? '负责市场增长、内容资产、官网转化、直订路径和搜索可见度。' : 'Covers market growth, content assets, website conversion, direct booking, and search visibility.',
      strength: isZh ? '突出优势：把内容、渠道与咨询入口连成可追踪的获客路径，而不是只增加曝光。' : 'Key strength: connecting content, channels, and inquiry paths into measurable acquisition rather than visibility alone.',
    },
  ]

  const priorities = [
    {
      number: '01',
      title: isZh ? '这个酒店项目值得投吗？' : 'Is this hotel project worth investing in?',
      copy: isZh ? '优先服务投资人、业主和筹备项目方，完成投前判断、定位选择、投入边界和风险识别。' : 'For investors, owners, and project sponsors needing feasibility, positioning, investment boundaries, and risk clarity.',
    },
    {
      number: '02',
      title: isZh ? '为什么酒店很忙，利润却没有改善？' : 'Why is the hotel busy while profit fails to improve?',
      copy: isZh ? '优先服务在营酒店业主和管理者，从收入质量、成本结构、渠道、产品和组织执行中锁定经营瓶颈。' : 'For owners and operators of trading hotels who need to identify constraints across revenue quality, cost, channels, product, and execution.',
    },
    {
      number: '03',
      title: isZh ? '怎样避免筹开阶段留下长期经营问题？' : 'How can pre-opening decisions avoid long-term operating problems?',
      copy: isZh ? '优先服务新建、改造和重新定位项目，让品牌、产品、建设标准、预算与运营准备相互匹配。' : 'For new-build, renovation, and repositioning projects aligning brand, product, development standards, budget, and readiness.',
    },
  ]

  const workflow = [
    [SearchCheck, isZh ? '先看问题' : 'Understand the issue', isZh ? '核对项目阶段、数据、现场条件和决策目标。' : 'Review stage, data, operating conditions, and decision goals.'],
    [Compass, isZh ? '再定路径' : 'Choose the path', isZh ? '找出最影响结果的变量，明确优先级与工作边界。' : 'Identify the variable shaping outcomes and set priorities and scope.'],
    [Users, isZh ? '跨专业协作' : 'Work across disciplines', isZh ? '投资、筹开、运营和增长视角共同参与，不让局部优化伤害整体结果。' : 'Bring investment, pre-opening, operations, and growth perspectives together.'],
    [CheckCircle2, isZh ? '验证结果' : 'Verify the result', isZh ? '明确执行步骤和负责人，通过复盘检查改善效果。' : 'Define actions and responsibilities, then review the evidence of improvement.'],
  ] as const

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: isZh ? '关于迈创兄弟C&T' : 'About MarvelBros C&T',
    url: `https://www.marvelbros.com/${lang}/about`,
    inLanguage: isZh ? 'zh-CN' : 'en-US',
    about: { '@id': organizationId },
    mainEntity: {
      '@type': 'Organization',
      '@id': organizationId,
      knowsAbout: disciplines.map((item) => item.title),
      audience: { '@type': 'Audience', audienceType: isZh ? '酒店投资人、业主和管理者' : 'Hotel investors, owners, and managers' },
    },
  }

  return (
    <div className="min-h-screen bg-[#f8f6f2] text-[#0f172a] dark:bg-[#0b0f17] dark:text-[#f1f5f9]">
      <SiteBreadcrumb lang={lang} path="/about" label={isZh ? '关于我们' : 'About Us'} />
      <script id="about-json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <PageHero
        title={isZh ? '把酒店经营问题看清、讲透、落到结果' : 'MarvelBros C&T sees the issue clearly, explains the logic, and follows through.'}
        titleSize="text-3xl md:text-4xl"
        subtitle={isZh ? brand.zh.description : brand.en.description}
        bgImage="/images/home-named/solutions-lounge.jpeg"
      />
      <BrandIdentity lang={lang} />

      <section className="relative border-b border-[#e4ded4] bg-[#ebe5da] py-14 text-[#0f172a] dark:border-white/10 dark:bg-[#101622] dark:text-[#f8f6f2] md:py-18">
        <div className="mx-auto grid max-w-[1360px] gap-8 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center lg:px-12 xl:px-16">
          <div className="border-l-2 border-[#b08d57] pl-5 dark:border-[#c9a66b]">
            <p className="font-serif text-4xl font-semibold text-[#8c6b39] dark:text-[#dfbf86] md:text-5xl">30+</p>
            <p className="mt-2 text-base font-medium text-[#0f172a] dark:text-slate-200">{isZh ? '年酒店行业实战经验基础' : 'years of practical hospitality experience'}</p>
          </div>
          <div className="max-w-4xl space-y-3">
            <h2 className="font-serif text-2xl font-semibold leading-snug text-[#0f172a] dark:text-white md:text-3xl">{isZh ? '迈创兄弟C&T：30年酒店全流程实战与咨询基础' : 'MarvelBros C&T: 30 years of hotel management consulting experience'}</h2>
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">{isZh ? '覆盖酒店投资、建设、筹开、运营、改造、市场策略、成本收益与获客路径。迈创兄弟C&T面向酒店投资人、业主和管理者提供全生命周期价值提升咨询，并通过知识中心持续公开经营判断与可执行方法。' : 'Covering investment, construction, pre-opening, operations, renovation, market strategy, cost and revenue, and guest-acquisition paths. MarvelBros C&T provides hotel lifecycle value advisory for investors, owners, and managers, sharing operating judgment and practical methods through its Knowledge Center.'}</p>
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {isZh ? '团队能力覆盖品牌策划、投资判断、运营管理、技术支持与数字化营销五个专业维度，围绕同一个经营目标协同推进，以问题诊断、可执行路径与项目结果验证专业能力。' : 'The team brings more than 30 years of practical hospitality experience across brand strategy, investment, operations, technology support, and digital marketing. Five specialist roles work around one business objective.'}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e4ded4] bg-white py-16 dark:border-white/10 dark:bg-[#0b0f17] md:py-22">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#c9a66b]">{isZh ? '五维专业分工' : 'FIVE SPECIALIST DISCIPLINES'}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#0f172a] dark:text-white sm:text-4xl">{isZh ? '从五个维度，围绕同一个经营结果推进' : 'Five dimensions advancing one shared business result'}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">{isZh ? '从品牌定位、投资判断到运营改善、技术支持和数字化增长，每一项专业判断都服务于酒店投资回报和长期经营结果。' : 'From brand positioning and investment decisions to operational improvement, technology support, and digital growth, every specialist judgment serves investment returns and durable operating outcomes.'}</p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {disciplines.map(({ icon: Icon, title, scope, strength }, index) => (
              <article key={title} className={`rounded-2xl border border-[#e4ded4] bg-[#f8f6f2] p-7 dark:border-white/10 dark:bg-[#131924] ${index === disciplines.length - 1 ? 'lg:col-span-2' : ''}`}>
                <div className="flex items-start gap-5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#0f172a] text-[#dfbf86] dark:bg-[#c9a66b]/20 dark:text-[#dfbf86]"><Icon className="size-5" /></div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#0f172a] dark:text-white">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{scope}</p>
                    <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#0f172a] dark:text-slate-200">{strength}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#e4ded4] bg-[#f1ede6] py-16 dark:border-white/10 dark:bg-[#101622] md:py-22">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#c9a66b]">{isZh ? '核心优先级' : 'CORE PRIORITIES'}</p>
          <h2 className="mt-2 max-w-4xl font-serif text-3xl font-semibold leading-tight text-[#0f172a] dark:text-white sm:text-4xl">{isZh ? '先看清哪三个问题，再决定怎么投入？' : 'Which three hotel questions should be solved first?'}</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {priorities.map((item) => (
              <article key={item.number} className="rounded-2xl border border-[#e4ded4] border-t-4 border-t-[#b08d57] bg-white p-7 shadow-[0_2px_12px_rgba(15,23,42,0.03)] dark:border-white/10 dark:border-t-[#c9a66b] dark:bg-[#131924]">
                <p className="font-serif text-2xl font-semibold text-[#b08d57] dark:text-[#c9a66b]">{item.number}</p>
                <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#0f172a] dark:text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-22">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-12 xl:px-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#e4ded4] bg-[#0f172a] shadow-sm dark:border-white/10">
            <Image src="/images/photography/team-advisory.jpg" alt={isZh ? '专业顾问团队围绕酒店项目开展讨论' : 'Professional advisers discussing a hotel project'} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-center" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#c9a66b]">{isZh ? '协作方式' : 'HOW WE WORK'}</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#0f172a] dark:text-white sm:text-4xl">{isZh ? '跨专业协作，如何避免各说各话？' : 'How does team collaboration prevent disconnected advice?'}</h2>
            <div className="mt-8 border-t border-[#e4ded4] dark:border-white/10">
              {workflow.map(([Icon, title, copy], index) => (
                <div key={title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-[#e4ded4] py-5 dark:border-white/10">
                  <Icon className="mt-1 size-5 text-[#b08d57] dark:text-[#c9a66b]" />
                  <div><p className="font-semibold text-[#0f172a] dark:text-white"><span className="mr-3 font-serif text-[#b08d57] dark:text-[#c9a66b]">0{index + 1}</span>{title}</p><p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{copy}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/${lang}/cases`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0f172a] px-7 py-3 text-sm font-medium text-[#f8f6f2] transition-colors hover:bg-[#b08d57] dark:bg-[#c9a66b] dark:text-[#0b0f17]">{isZh ? '查看实践案例' : 'Review Case Studies'}<ArrowRight className="size-4" /></Link>
              <Link href={`/${lang}/contact?type=diagnosis`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#d5cdc0] bg-white px-7 py-3 text-sm font-medium text-[#0f172a] transition-colors hover:border-[#b08d57] hover:text-[#8c6b39] dark:border-white/15 dark:bg-[#131924] dark:text-slate-100">{isZh ? '预约项目初步诊断' : 'Book a Project Diagnostic'}<ArrowRight className="size-4" /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
