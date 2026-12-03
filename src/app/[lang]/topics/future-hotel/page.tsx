import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, BookOpen, Calendar, Clock, Sparkles } from 'lucide-react'
import SiteBreadcrumb from '@/components/SiteBreadcrumb'
import { formatEpisodeNumber, getAllFutureHotelEpisodes } from '@/lib/future-hotel'
import { ogImages } from '@/lib/seo'

const siteUrl = 'https://www.marvelbros.com'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const isZh = lang === 'zh'
  const title = isZh
    ? '未来酒店｜连载专题 · 迈创兄弟C&T'
    : 'Future Hotels | Serialized Column · MarvelBros C&T'
  const description = isZh
    ? '《未来酒店》是迈创兄弟C&T推出的长篇深度连载，每周三更。不谈空洞概念，聚焦 AI 重构、消费变迁与资产周期下，未来十年酒店业的生存法则、商业重塑与业主决策。'
    : 'Future Hotels is a serialized column by MarvelBros C&T, published three times weekly—examining how AI, shifting guest expectations, and asset cycles are reshaping hospitality over the next decade.'

  return {
    title,
    description,
    keywords: isZh
      ? ['未来酒店', '酒店业趋势', '酒店周期', '酒店数字化', '迈创兄弟C&T']
      : ['Future Hotels', 'hospitality trends', 'hotel industry cycles', 'hotel AI', 'MarvelBros C&T'],
    alternates: {
      canonical: `${siteUrl}/${lang}/topics/future-hotel`,
      languages: {
        'zh-CN': `${siteUrl}/zh/topics/future-hotel`,
        'en-US': `${siteUrl}/en/topics/future-hotel`,
        'x-default': `${siteUrl}/zh/topics/future-hotel`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${lang}/topics/future-hotel`,
      type: 'website',
      siteName: isZh ? '迈创兄弟C&T' : 'MarvelBros C&T',
      locale: isZh ? 'zh_CN' : 'en_US',
      alternateLocale: isZh ? 'en_US' : 'zh_CN',
      images: ogImages(isZh ? 'zh' : 'en'),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImages(isZh ? 'zh' : 'en')[0].url],
    },
  }
}

export default async function FutureHotelTopicPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const isZh = lang === 'zh'
  const episodes = getAllFutureHotelEpisodes()
  const latestFirst = [...episodes].reverse()

  const seriesTitle = isZh ? '未来酒店' : 'Future Hotels'
  const seriesSubtitle = isZh
    ? '过去二十年靠地段、硬件和规模扩张赚钱的酒店逻辑正在失效。在这部长篇连载里，我们不谈虚无缥缈的未来概念，而是直面 AI 重构、消费代际更替与资产周期的挤压，拆解未来十年真正能活下来、赚到钱、值得长期持有的酒店究竟长什么样——写给每一位不想被周期淘汰的酒店业主与经营者。'
    : 'The old hotel playbook—winning on location, hardware, and sheer scale—is running out of road. In this serialized column, we skip sci-fi hype to examine how AI, generational shifts, and capital cycles are rewriting hospitality, uncovering what kinds of hotels will actually survive, compound value, and stay worth owning over the next decade.'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/${lang}/topics/future-hotel#collection`,
    name: seriesTitle,
    description: seriesSubtitle,
    url: `${siteUrl}/${lang}/topics/future-hotel`,
    inLanguage: isZh ? 'zh-CN' : 'en-US',
    isPartOf: { '@id': `${siteUrl}/#website` },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: isZh ? '迈创兄弟C&T' : 'MarvelBros C&T',
      url: siteUrl,
    },
    mainEntity: {
      '@type': 'CreativeWorkSeries',
      name: seriesTitle,
      inLanguage: isZh ? 'zh-CN' : 'en-US',
      hasPart: episodes.map((ep) => ({
        '@type': 'Article',
        position: ep.episode,
        name: isZh ? ep.zh.title : ep.en.title,
        datePublished: ep.date,
        url: `${siteUrl}/${lang}/topics/future-hotel/${ep.slug}`,
      })),
    },
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] text-slate-950 dark:bg-[#0b0f17] dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <SiteBreadcrumb lang={lang} path="/topics/future-hotel" label={seriesTitle} />

      <section className="mx-auto max-w-5xl px-5 pb-20 pt-8 sm:px-8 lg:px-10">
        <div className="mb-4">
          <Link
            href={`/${lang}/topics`}
            className="inline-flex items-center text-sm font-medium text-[#8c6b39] hover:underline dark:text-[#c9a66b]"
          >
            {isZh ? '← 返回专题索引' : '← Back to Topics'}
          </Link>
        </div>

        <header className="rounded-3xl border border-[#e4ded4] bg-white p-8 shadow-sm dark:border-white/10 dark:bg-[#131924] sm:p-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#b08d57]/12 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#8c6b39] dark:bg-[#c9a66b]/15 dark:text-[#c9a66b]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {isZh
                ? '连载专题 · 每周三更（与公众号同步）'
                : 'Serialized Column · 3x Weekly (Synced with WeChat)'}
            </span>
          </div>

          <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-[#0f172a] dark:text-[#f8f6f2] sm:text-5xl">
            {seriesTitle}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
            {seriesSubtitle}
          </p>

          <div className="mt-8 grid gap-4 border-t border-[#e4ded4] pt-6 dark:border-white/10 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#f8f6f2] px-4 py-3 dark:bg-white/[0.04]">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {isZh ? '已发布期数' : 'Published Episodes'}
              </p>
              <p className="mt-1 text-2xl font-bold text-[#0f172a] dark:text-white">
                {episodes.length} {isZh ? '期' : ''}
              </p>
            </div>
            <div className="rounded-2xl bg-[#f8f6f2] px-4 py-3 dark:bg-white/[0.04]">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {isZh ? '更新节奏' : 'Schedule'}
              </p>
              <p className="mt-1 text-base font-semibold text-[#0f172a] dark:text-white">
                {isZh ? '每周三篇 · 公众号同步' : '3x Weekly · Synced'}
              </p>
            </div>
            <div className="rounded-2xl bg-[#f8f6f2] px-4 py-3 dark:bg-white/[0.04]">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {isZh ? '语言版本' : 'Languages'}
              </p>
              <p className="mt-1 text-base font-semibold text-[#0f172a] dark:text-white">
                {isZh ? '中英双语同步' : 'Bilingual (ZH / EN)'}
              </p>
            </div>
          </div>
        </header>

        <section className="mt-12" aria-labelledby="episodes-heading">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="episodes-heading"
              className="flex items-center gap-2 text-2xl font-bold text-[#0f172a] dark:text-white"
            >
              <BookOpen className="h-5 w-5 text-[#b08d57] dark:text-[#c9a66b]" />
              <span>{isZh ? '连载目录' : 'Episode Directory'}</span>
            </h2>
            {episodes.length > 0 && (
              <Link
                href={`/${lang}/topics/future-hotel/${episodes[0].slug}`}
                className="text-sm font-semibold text-[#8c6b39] hover:underline dark:text-[#c9a66b]"
              >
                {isZh ? '从第 01 期开始阅读 →' : 'Start from Episode 01 →'}
              </Link>
            )}
          </div>

          {latestFirst.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-[#d8cfbf] bg-white/80 p-10 text-center dark:border-white/15 dark:bg-white/[0.03]">
              <p className="text-lg font-semibold text-[#0f172a] dark:text-white">
                {isZh
                  ? '《未来酒店》首期连载即将上线，敬请期待'
                  : 'Episode 01 of Future Hotels is launching soon'}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {isZh
                  ? '本栏目将每周更新三篇，与迈创兄弟C&T公众号同步发布中英双语全文。'
                  : 'Three new bilingual episodes will be published each week in sync with our WeChat Official Account.'}
              </p>
            </div>
          ) : (
            <ol className="mt-6 space-y-4">
              {latestFirst.map((ep) => {
                const localized = isZh ? ep.zh : ep.en
                return (
                  <li key={ep.slug}>
                    <Link
                      href={`/${lang}/topics/future-hotel/${ep.slug}`}
                      className="group block rounded-2xl border border-[#e4ded4] bg-white p-6 transition-all hover:border-[#b08d57] hover:shadow-md dark:border-white/10 dark:bg-[#131924] dark:hover:border-[#c9a66b]"
                    >
                      <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span className="rounded-full bg-[#0f172a] px-3 py-1 font-semibold text-[#f8f6f2] dark:bg-[#c9a66b] dark:text-[#0b0f17]">
                          {isZh
                            ? `第 ${formatEpisodeNumber(ep.episode)} 期`
                            : `Ep. ${formatEpisodeNumber(ep.episode)}`}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {ep.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {ep.readTimeMinutes} {isZh ? '分钟阅读' : 'min read'}
                        </span>
                      </div>

                      <div className="mt-3 flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-bold text-[#0f172a] transition-colors group-hover:text-[#b08d57] dark:text-white dark:group-hover:text-[#c9a66b]">
                            {localized.title}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            {localized.summary}
                          </p>
                        </div>
                        <ArrowRight className="mt-1 h-5 w-5 flex-none text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#b08d57] dark:group-hover:text-[#c9a66b]" />
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ol>
          )}
        </section>

        <section className="mt-14 rounded-3xl bg-[#0f172a] p-8 text-[#f8f6f2] dark:border dark:border-white/10 dark:bg-[#131924] sm:p-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                {isZh
                  ? '需要结合您酒店的实际情况做一次深度诊断？'
                  : 'Looking to apply these shifts to your own hotel asset?'}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {isZh
                  ? '迈创兄弟C&T提供覆盖“投·建·筹·管·改·退”全生命周期的咨询与诊断服务。'
                  : 'MarvelBros C&T advises hotel owners across investment, development, pre-opening, operations, renovation, and exit.'}
              </p>
            </div>
            <Link
              href={`/${lang}/contact?type=diagnosis`}
              className="inline-flex flex-none items-center gap-2 rounded-full bg-[#c9a66b] px-6 py-3 text-sm font-semibold text-[#0b0f17] transition-colors hover:bg-[#dfbf86]"
            >
              <span>{isZh ? '预约项目诊断' : 'Book a Diagnostic'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </section>
    </main>
  )
}
