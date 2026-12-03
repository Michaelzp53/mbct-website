import Link from 'next/link'
import type { Metadata } from 'next'
import SiteBreadcrumb from '@/components/SiteBreadcrumb'
import { topicQuestions as topics } from '@/lib/topic-questions'
import ArticleCatalog from '@/components/ArticleCatalog'
import { articleCatalog, categoryLabel } from '@/lib/article-catalog'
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
  const title = isZh ? '专题｜连载与酒店问题索引' : 'Topics | Serials & Hotel Question Index'
  const description = isZh
    ? '迈创兄弟C&T专题索引：包含《未来酒店》连载专栏，以及酒店 AI 搜索、官网直订与 OTA 依赖等核心问题专题。'
    : 'MarvelBros C&T topic index featuring the Future Hotels serialized column alongside hotel AI search, direct booking, and OTA dependence.'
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
        ? '过去二十年靠地段、硬件和规模扩张赚钱的酒店逻辑正在失效。在这部长篇连载里，我们不谈虚无缥缈的未来概念，而是直面 AI 重构、消费代际更替与资产周期的挤压，拆解未来十年真正能活下来、赚到钱、值得长期持有的酒店究竟长什么样——写给每一位不想被周期淘汰的酒店业主与经营者。'
        : 'The old hotel playbook—winning on location, hardware, and sheer scale—is running out of road. In this serialized column, we skip sci-fi hype to examine how AI, generational shifts, and capital cycles are rewriting hospitality, uncovering what kinds of hotels will actually survive, compound value, and stay worth owning over the next decade.',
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
    <main className="min-h-screen bg-white text-slate-950 dark:bg-slate-950 dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <SiteBreadcrumb lang={lang} path="/topics" label={isZh ? '专题' : 'Topics'} />
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold leading-snug sm:text-4xl">{isZh ? '专题' : 'Topics'}</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[#5f5142] dark:text-slate-300">
          {isZh
            ? '按系列连载或核心问题进入专题。每条给出标题、摘要与最新篇目。'
            : 'Explore serialized columns and core hotel topics, each with a summary and latest articles.'}
        </p>
        <ul className="mt-10 space-y-4">
          {items.map((item) => (
            <li key={item.href}>
              <div className="rounded-2xl border border-[#92400e]/15 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04]">
                {item.badge && (
                  <p className="mb-2 inline-flex rounded-full bg-[#b08d57]/12 px-3 py-1 text-xs font-semibold text-[#8c6b39] dark:bg-[#c9a66b]/15 dark:text-[#c9a66b]">
                    {item.badge}
                  </p>
                )}
                <h2 className="text-xl font-semibold leading-7"><Link href={item.href} className="hover:underline">{item.title}</Link></h2>
                <p className="mt-2 text-base leading-7 text-[#5f5142] dark:text-slate-300">{item.description}</p>
                <p className="mt-3 text-sm font-medium text-[#92400e] dark:text-amber-300">
                  {item.countLabel}
                </p>
                {item.samples.length > 0 && (
                  <ul className="mt-4 space-y-1 border-t border-slate-200 pt-3 dark:border-slate-700">
                    {item.samples.map((sample) => (
                      <li key={sample.path}>
                        <Link href={`/${lang}${sample.path}`} className="text-sm leading-6 hover:underline">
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
        <ArticleCatalog
          lang={lang}
          items={articleCatalog().map((item) => ({
            slug: item.slug,
            system: item.system,
            title: isZh ? item.titleZh : item.titleEn,
            categoryLabel: categoryLabel(item.category, lang),
            stage: item.stage,
            path: item.path,
          }))}
        />
      </section>
    </main>
  )
}
