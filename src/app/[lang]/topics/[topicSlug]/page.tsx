import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, HelpCircle } from 'lucide-react'
import { topicQuestions as topics, type TopicQuestionSlug as TopicSlug } from '@/lib/topic-questions'

const siteUrl = 'https://www.marvelbros.com'

export function generateStaticParams() {
  return Object.keys(topics).flatMap((topicSlug) => [
    { lang: 'zh', topicSlug },
    { lang: 'en', topicSlug },
  ])
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; topicSlug: string }> }): Promise<Metadata> {
  const { lang, topicSlug } = await params
  const isZh = lang === 'zh'
  const topic = topics[topicSlug as TopicSlug]

  if (!topic) {
    return {
      title: isZh ? '专题未找到 | 迈创兄弟C&T' : 'Topic Not Found | MarvelBros C&T',
      robots: { index: false, follow: false },
    }
  }

  const data = isZh ? topic.zh : topic.en
  const canonical = `${siteUrl}/${lang}/topics/${topicSlug}`

  return {
    title: `${data.title} | ${isZh ? '迈创兄弟C&T' : 'MarvelBros C&T'}`,
    description: data.description,
    alternates: {
      canonical,
      languages: {
        'zh-CN': `${siteUrl}/zh/topics/${topicSlug}`,
        'en-US': `${siteUrl}/en/topics/${topicSlug}`,
        'x-default': `${siteUrl}/zh/topics/${topicSlug}`,
      },
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: canonical,
      type: 'article',
      siteName: 'MarvelBros C&T',
      locale: isZh ? 'zh_CN' : 'en_US',
    },
  }
}

export default async function TopicQuestionPage({ params }: { params: Promise<{ lang: string; topicSlug: string }> }) {
  const { lang, topicSlug } = await params
  const isZh = lang === 'zh'
  const topic = topics[topicSlug as TopicSlug]
  const data = topic ? (isZh ? topic.zh : topic.en) : null

  if (!data) {
    return (
      <main className="min-h-screen bg-white px-6 py-24 text-center text-slate-950 dark:bg-slate-950 dark:text-white">
        <h1 className="text-3xl font-bold">{isZh ? '专题未找到' : 'Topic Not Found'}</h1>
      </main>
    )
  }

  const url = `${siteUrl}/${lang}/topics/${topicSlug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: data.title,
        acceptedAnswer: {
          '@type': 'Answer',
          text: data.answer,
        },
      },
    ],
  }

  return (
    <main className="min-h-screen bg-white text-slate-950 dark:bg-slate-950 dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <Link href={`/${lang}/topics/ai-hotel-growth`} className="text-sm font-semibold text-[#92400e] hover:underline dark:text-amber-300">
          {isZh ? '返回酒店 AI 搜索获客专题' : 'Back to Hotel AI Search Growth Hub'}
        </Link>
        <div className="mt-8 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-[#92400e]/10 md:p-12 dark:bg-white/[0.06] dark:ring-white/10">
          <HelpCircle className="h-10 w-10 text-[#d97706] dark:text-amber-300" />
          <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">{data.title}</h1>
          <p className="mt-5 text-lg leading-8 text-[#5f5142] dark:text-slate-300">{data.description}</p>
          <div className="mt-8 rounded-lg bg-[#f4f7f8] p-6 dark:bg-slate-900">
            <h2 className="text-lg font-bold">{isZh ? '简短答案' : 'Short answer'}</h2>
            <p className="mt-3 leading-8 text-[#4b4034] dark:text-slate-300">{data.answer}</p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Link href={`/${lang}/services/ai-hotel-website`} className="rounded-lg bg-[#0b4a6f] px-5 py-4 text-sm font-semibold text-white hover:bg-[#073a58] dark:bg-sky-700 dark:hover:bg-sky-600">
              {isZh ? '查看 迈创兄弟C&T 服务' : 'View MarvelBros C&T Service'}
            </Link>
            <Link href={`/${lang}/knowledge/why-ai-search-does-not-recommend-your-hotel-2026-07-06`} className="rounded-2xl bg-[#fff7ed] px-5 py-4 text-sm font-semibold text-[#7c2d12] dark:bg-white/[0.08] dark:text-amber-200">
              {isZh ? '阅读相关文章' : 'Read Related Article'}
            </Link>
            <Link href={`/${lang}/contact`} className="inline-flex items-center rounded-2xl bg-[#fff7ed] px-5 py-4 text-sm font-semibold text-[#7c2d12] dark:bg-white/[0.08] dark:text-amber-200">
              {isZh ? '联系 迈创兄弟C&T' : 'Contact MarvelBros C&T'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <p className="mt-8 text-xs text-[#7c6b5b] dark:text-slate-400">{url}</p>
        </div>
      </section>
    </main>
  )
}
