import Link from 'next/link'
import type { Metadata } from 'next'
import SiteBreadcrumb from '@/components/SiteBreadcrumb'
import { topicQuestions as topics } from '@/lib/topic-questions'
import ArticleCatalog from '@/components/ArticleCatalog'
import { formatEpisodeNumber, getAllFutureHotelEpisodes } from '@/lib/future-hotel'
import { ogImages } from '@/lib/seo'

const siteUrl = 'https://www.marvelbros.com'

const aiHub = {
  slug: 'ai-hotel-growth',
  zh: {
    title: '酒店 AI 搜索获客专题',
    description: '客人先问 AI 时，酒店怎样被看见、被推荐，并接到官网与私域。',
  },
  en: {
    title: 'Hotel AI Search Growth Hub',
    description: 'How a hotel stays visible when guests ask AI first, then reaches the website and owned guests.',
  },
  articles: 3,
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const isZh = lang === 'zh'
  const title = isZh ? '专题连载｜连载专栏与酒店核心问题索引' : 'Series & Topics | Serials & Hotel Question Index'
  const description = isZh
    ? '迈创兄弟C&T专题连载：包含《未来酒店》连载专栏，以及酒店 AI 搜索、官网直订与 OTA 依赖等核心问题专题。'
    : 'MarvelBros C&T series and topics featuring the Future Hotels serialized column alongside hotel AI search, direct booking, and OTA dependence.'
  return {
    title,
    description,
    alternates: {
      canonical: `${siteUrl}/${lang}/topics`,
      languages: {
        'zh-CN': `${siteUrl}/zh/topics`,
        'en-US': `${siteUrl}/en/topics`,
        'x-default': `${siteUrl}/zh/topics`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${lang}/topics`,
      type: 'website',
      locale: isZh ? 'zh_CN' : 'en_US',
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

const aiHubSamples = [
  { path: '/knowledge/why-ai-search-does-not-recommend-your-hotel-2026-07-06', zh: '为什么你的酒店没有被 AI 推荐？', en: 'Why Is Your Hotel Not Recommended by AI?' },
  { path: '/knowledge/hotel-website-traffic-but-few-direct-bookings-2026-07-07', zh: '官网有访问量，为什么直订很少？', en: 'Why Traffic Does Not Become Direct Booking' },
  { path: '/lean/article/hotel-website-necessity-2026', zh: '酒店官网还有必要做吗？', en: 'Is a Hotel Website Still Necessary?' },
]

export default async function TopicsIndexPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  const isZh = lang === 'zh'
  const futureHotelEpisodes = getAllFutureHotelEpisodes()
  const latestFutureHotel = [...futureHotelEpisodes].reverse().slice(0, 3)

  const items = [
    {
      href: `/${lang}/topics/future-hotel`,
      badge: isZh ? '连载专题 · 每周三更' : 'Serialized Column · 3x Weekly',
      title: isZh ? '未来酒店' : 'Future Hotels',
      description: isZh
        ? '超越一间房的边界，探索未来酒店的商业趋势、空间重塑与无限想象。'
        : 'Beyond four walls and a bed: exploring the trends, reinvention, and possibilities shaping future hotels.',
      countLabel:
        futureHotelEpisodes.length > 0
          ? isZh
            ? `已连载 ${futureHotelEpisodes.length} 期`
            : `${futureHotelEpisodes.length} episode${futureHotelEpisodes.length > 1 ? 's' : ''}`
          : isZh
            ? '即将开更 · 每周三篇（中英双语）'
            : 'Launching soon · 3x weekly (ZH / EN)',
      samples: latestFutureHotel.map((ep) => ({
        path: `/topics/future-hotel/${ep.slug}`,
        label: isZh
          ? `第 ${formatEpisodeNumber(ep.episode)} 期：${ep.zh.title}`
          : `Ep. ${formatEpisodeNumber(ep.episode)}: ${ep.en.title}`,
      })),
    },
    {
      href: `/${lang}/topics/${aiHub.slug}`,
      badge: isZh ? '核心专题' : 'Featured Hub',
      title: isZh ? aiHub.zh.title : aiHub.en.title,
      description: isZh ? aiHub.zh.description : aiHub.en.description,
      countLabel: isZh ? `${aiHub.articles} 篇` : `${aiHub.articles} articles`,
      samples: aiHubSamples.map((sample) => ({
        path: sample.path,
        label: isZh ? sample.zh : sample.en,
      })),
    },
    ...Object.entries(topics).map(([slug, topic]) => ({
      href: `/${lang}/topics/${slug}`,
      badge: undefined,
      title: isZh ? topic.zh.title : topic.en.title,
      description: isZh ? topic.zh.description : topic.en.description,
      countLabel: isZh ? '1 篇' : '1 article',
      samples: [],
    })),
  ]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: isZh ? '专题索引' : 'Topic index',
    url: `${siteUrl}/${lang}/topics`,
    inLanguage: isZh ? 'zh-CN' : 'en-US',
    isPartOf: { '@id': `${siteUrl}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.title,
        url: `${siteUrl}${item.href}`,
      })),
    },
  }

  return (
    <main className="min-h-screen bg-[#f8f6f2] text-[#0f172a] dark:bg-[#0b0f17] dark:text-[#f1f5f9]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteBreadcrumb lang={lang} path="/topics" label={isZh ? '专题连载' : 'Series & Topics'} />
      <section className="mx-auto max-w-4xl px-5 py-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8c6b39] dark:text-[#c9a66b]">
          {isZh ? '知识中心 · 专题连载' : 'KNOWLEDGE CENTER · SERIES & TOPICS'}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold leading-snug text-[#0f172a] dark:text-white sm:text-4xl">{isZh ? '专题连载' : 'Series & Topics'}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {isZh
            ? '按系列连载或核心经营专题进入。每条提供导语与最新篇目。'
            : 'Explore serialized columns and core hotel topics, each with a summary and latest articles.'}
        </p>
        <ul className="mt-10 space-y-4">
          {items.map((item) => (
            <li key={item.href}>
              <div className="rounded-2xl border border-[#e4ded4] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all hover:border-[#b08d57] dark:border-white/10 dark:bg-[#131924] dark:hover:border-[#c9a66b]">
                {item.badge && (
                  <p className="mb-2 inline-flex rounded-full bg-[#f1ede6] px-3 py-1 text-xs font-semibold text-[#8c6b39] dark:bg-[#c9a66b]/15 dark:text-[#dfbf86]">
                    {item.badge}
                  </p>
                )}
                <h2 className="font-serif text-xl font-semibold leading-7 text-[#0f172a] dark:text-white"><Link href={item.href} className="hover:text-[#8c6b39] dark:hover:text-[#dfbf86]">{item.title}</Link></h2>
                <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
                <p className="mt-3 text-sm font-medium text-[#8c6b39] dark:text-[#c9a66b]">
                  {item.countLabel}
                </p>
                {item.samples.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-[#efeae2] pt-3 dark:border-white/10">
                    {item.samples.map((sample) => (
                      <li key={sample.path}>
                        <Link href={`/${lang}${sample.path}`} className="text-sm leading-6 text-slate-700 hover:text-[#8c6b39] hover:underline dark:text-slate-300 dark:hover:text-[#dfbf86]">
                          {sample.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
        <ArticleCatalog lang={lang} />
      </section>
    </main>
  )
}
