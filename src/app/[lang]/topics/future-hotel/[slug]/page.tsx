import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react'
import {
  formatEpisodeNumber,
  getAllFutureHotelEpisodes,
  getEpisodeReadMinutes,
  getFutureHotelEpisodeBySlug,
  getFutureHotelNeighbors,
} from '@/lib/future-hotel'
import { ogImages } from '@/lib/seo'

const siteUrl = 'https://www.marvelbros.com'

function publicSlugs(episodeSlug: string): string[] {
  const short = episodeSlug.replace(/^\d{3}-/, '')
  return short !== episodeSlug ? [episodeSlug, short] : [episodeSlug]
}

export function generateStaticParams() {
  const episodes = getAllFutureHotelEpisodes()
  if (episodes.length === 0) {
    return [
      { lang: 'zh', slug: '_coming-soon' },
      { lang: 'en', slug: '_coming-soon' },
    ]
  }
  return episodes.flatMap((ep) =>
    publicSlugs(ep.slug).flatMap((slug) => [
      { lang: 'zh', slug },
      { lang: 'en', slug },
    ])
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}): Promise<Metadata> {
  const { lang, slug } = await params
  const isZh = lang === 'zh'
  const episode = getFutureHotelEpisodeBySlug(slug)

  if (!episode) {
    return {
      title: isZh ? '即将上线 | 未来酒店' : 'Launching Soon | Future Hotels',
      robots: { index: false, follow: false },
    }
  }

  const localized = isZh ? episode.zh : episode.en
  const seriesName = isZh ? '未来酒店' : 'Future Hotels'
  const epLabel = isZh
    ? `第 ${formatEpisodeNumber(episode.episode)} 期`
    : `Ep. ${formatEpisodeNumber(episode.episode)}`
  const canonicalSlug = episode.slug
  const canonical = `${siteUrl}/${lang}/topics/future-hotel/${canonicalSlug}`

  return {
    title: `${localized.title} | ${seriesName} ${epLabel}`,
    description: localized.summary,
    keywords: localized.seoKeywords,
    alternates: {
      canonical,
      languages: {
        'zh-CN': `${siteUrl}/zh/topics/future-hotel/${canonicalSlug}`,
        'en-US': `${siteUrl}/en/topics/future-hotel/${canonicalSlug}`,
        'x-default': `${siteUrl}/zh/topics/future-hotel/${canonicalSlug}`,
      },
    },
    openGraph: {
      title: localized.title,
      description: localized.summary,
      url: canonical,
      type: 'article',
      publishedTime: episode.date,
      siteName: isZh ? '迈创兄弟C&T' : 'MarvelBros C&T',
      locale: isZh ? 'zh_CN' : 'en_US',
      alternateLocale: isZh ? 'en_US' : 'zh_CN',
      images: ogImages(isZh ? 'zh' : 'en'),
    },
    twitter: {
      card: 'summary_large_image',
      title: localized.title,
      description: localized.summary,
      images: [ogImages(isZh ? 'zh' : 'en')[0].url],
    },
  }
}

export default async function FutureHotelEpisodePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}) {
  const { lang, slug } = await params
  const isZh = lang === 'zh'
  const episode = getFutureHotelEpisodeBySlug(slug)

  if (!episode) {
    if (slug === '_coming-soon') {
      return (
        <main className="min-h-screen bg-[#f8f6f2] px-5 py-24 text-center text-slate-950 dark:bg-[#0b0f17] dark:text-white">
          <h1 className="font-serif text-3xl font-bold">
            {isZh ? '《未来酒店》首期连载即将上线' : 'Future Hotels Episode 01 Launching Soon'}
          </h1>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            {isZh
              ? '本栏目将每周更新三篇，与公众号同步发布中英双语全文。'
              : 'Three new bilingual episodes will be published weekly.'}
          </p>
          <Link
            href={`/${lang}/topics/future-hotel`}
            className="mt-8 inline-flex items-center rounded-full bg-[#0f172a] px-6 py-3 text-sm font-semibold text-white dark:bg-[#c9a66b] dark:text-[#0b0f17]"
          >
            {isZh ? '返回《未来酒店》专题' : 'Back to Future Hotels'}
          </Link>
        </main>
      )
    }
    notFound()
  }

  const localized = isZh ? episode.zh : episode.en
  const { prev, next } = getFutureHotelNeighbors(slug)
  const seriesTitle = isZh ? '未来酒店' : 'Future Hotels'
  const epBadge = isZh
    ? `第 ${formatEpisodeNumber(episode.episode)} 期`
    : `Episode ${formatEpisodeNumber(episode.episode)}`
  const author = episode.author || (isZh ? '迈创兄弟C&T' : 'MarvelBros C&T')
  const url = `${siteUrl}/${lang}/topics/future-hotel/${episode.slug}`

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: localized.title,
    description: localized.summary,
    datePublished: episode.date,
    inLanguage: isZh ? 'zh-CN' : 'en-US',
    mainEntityOfPage: url,
    author: {
      '@type': 'Organization',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: isZh ? '迈创兄弟C&T' : 'MarvelBros C&T',
      url: siteUrl,
    },
    isPartOf: {
      '@type': 'CreativeWorkSeries',
      name: seriesTitle,
      url: `${siteUrl}/${lang}/topics/future-hotel`,
    },
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isZh ? '首页' : 'Home', item: `${siteUrl}/${lang}` },
      { '@type': 'ListItem', position: 2, name: isZh ? '专题' : 'Topics', item: `${siteUrl}/${lang}/topics` },
      { '@type': 'ListItem', position: 3, name: seriesTitle, item: `${siteUrl}/${lang}/topics/future-hotel` },
      { '@type': 'ListItem', position: 4, name: epBadge, item: url },
    ],
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] text-slate-950 dark:bg-[#0b0f17] dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c') }}
      />

      <nav
        aria-label={isZh ? '面包屑导航' : 'Breadcrumb'}
        className="mx-auto flex max-w-4xl flex-wrap items-center gap-2 px-5 py-4 text-sm text-slate-500 dark:text-slate-400 sm:px-8"
      >
        <Link href={`/${lang}`} className="hover:text-[#b08d57]">
          {isZh ? '首页' : 'Home'}
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/${lang}/topics`} className="hover:text-[#b08d57]">
          {isZh ? '专题' : 'Topics'}
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/${lang}/topics/future-hotel`} className="hover:text-[#b08d57]">
          {seriesTitle}
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-medium text-[#0f172a] dark:text-slate-200">
          {epBadge}
        </span>
      </nav>

      <article className="mx-auto max-w-4xl px-5 pb-20 pt-4 sm:px-8">
        <div className="rounded-3xl border border-[#e4ded4] bg-white p-7 shadow-sm dark:border-white/10 dark:bg-[#131924] sm:p-12">
          <header className="border-b border-[#e4ded4] pb-8 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="rounded-full bg-[#0f172a] px-3 py-1 font-semibold text-[#f8f6f2] dark:bg-[#c9a66b] dark:text-[#0b0f17]">
                {seriesTitle} · {epBadge}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {episode.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {getEpisodeReadMinutes(episode, lang)} {isZh ? '分钟' : 'min read'}
              </span>
              <span className="inline-flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                {author}
              </span>
            </div>

            <h1 className="mt-5 font-serif text-2xl font-bold leading-snug text-[#0f172a] dark:text-[#f8f6f2] sm:text-4xl">
              {localized.title}
            </h1>

            <p className="mt-4 rounded-2xl bg-[#f8f6f2] p-5 text-base leading-7 text-slate-700 dark:bg-white/[0.04] dark:text-slate-300">
              {localized.summary}
            </p>
          </header>

          <div className="mt-8 space-y-5 text-base leading-8 text-slate-800 dark:text-slate-200 [&_blockquote]:border-l-4 [&_blockquote]:border-[#b08d57] [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#0f172a] dark:[&_h2]:text-white [&_h3]:mt-7 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#0f172a] dark:[&_h3]:text-white [&_li]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_strong]:font-semibold [&_strong]:text-[#0f172a] dark:[&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-6">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {localized.content}
            </ReactMarkdown>
          </div>

          <footer className="mt-12 border-t border-[#e4ded4] pt-8 dark:border-white/10">
            <div className="grid gap-4 sm:grid-cols-2">
              {prev ? (
                <Link
                  href={`/${lang}/topics/future-hotel/${prev.slug}`}
                  className="group rounded-2xl border border-[#e4ded4] p-4 transition-colors hover:border-[#b08d57] dark:border-white/10 dark:hover:border-[#c9a66b]"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {isZh
                      ? `上一期 · 第 ${formatEpisodeNumber(prev.episode)} 期`
                      : `Previous · Ep. ${formatEpisodeNumber(prev.episode)}`}
                  </span>
                  <p className="mt-1.5 line-clamp-2 text-sm font-semibold text-[#0f172a] group-hover:text-[#b08d57] dark:text-white dark:group-hover:text-[#c9a66b]">
                    {isZh ? prev.zh.title : prev.en.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={`/${lang}/topics/future-hotel/${next.slug}`}
                  className="group rounded-2xl border border-[#e4ded4] p-4 text-right transition-colors hover:border-[#b08d57] dark:border-white/10 dark:hover:border-[#c9a66b]"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {isZh ? '下一篇' : 'Read next'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <p className="mt-1.5 line-clamp-2 text-sm font-semibold text-[#0f172a] group-hover:text-[#b08d57] dark:text-white dark:group-hover:text-[#c9a66b]">
                    {isZh ? next.zh.title : next.en.title}
                  </p>
                </Link>
              ) : (
                <Link
                  href={`/${lang}/topics/future-hotel`}
                  className="group rounded-2xl border border-[#e4ded4] p-4 text-right transition-colors hover:border-[#b08d57] dark:border-white/10 dark:hover:border-[#c9a66b]"
                >
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {isZh ? '下一篇' : 'Read next'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <p className="mt-1.5 line-clamp-2 text-sm font-semibold text-[#0f172a] group-hover:text-[#b08d57] dark:text-white dark:group-hover:text-[#c9a66b]">
                    {isZh ? '返回《未来酒店》栏目' : 'Back to Future Hotels'}
                  </p>
                </Link>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0f172a] p-6 text-[#f8f6f2] dark:bg-white/[0.06]">
              <div>
                <p className="text-sm font-semibold">
                  {isZh
                    ? '想把《未来酒店》的判断落地到您的项目？'
                    : 'Want to apply these insights to your property?'}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {isZh
                    ? '预约迈创兄弟C&T项目诊断，获取针对性的经营与资产建议。'
                    : 'Book a project diagnostic with MarvelBros C&T.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/${lang}/topics/future-hotel`}
                  className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                >
                  {isZh ? '返回连载目录' : 'All Episodes'}
                </Link>
                <Link
                  href={`/${lang}/contact?type=diagnosis`}
                  className="rounded-full bg-[#c9a66b] px-5 py-2 text-xs font-semibold text-[#0b0f17] hover:bg-[#dfbf86]"
                >
                  {isZh ? '预约项目诊断' : 'Book a Diagnostic'}
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </article>
    </main>
  )
}
