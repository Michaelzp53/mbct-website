import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { STAGE_PAGES } from '@/components/HotelTopicPage'
import { caseBySlug, publishedCases, propertyLabel, stageLabel } from '@/lib/case-studies'
import { pageAlternates, siteUrl } from '@/lib/page-seo'

const stageHref: Record<string, string> = {
  investment: '/hotel-investment',
  development: '/hotel-development',
  opening: '/hotel-opening',
  operation: '/hotel-operation-improvement',
  renovation: '/hotel-renovation',
  exit: '/hotel-exit',
}

export function generateStaticParams() {
  return publishedCases.flatMap((item) => [{ lang: 'zh', slug: item.slug }, { lang: 'en', slug: item.slug }])
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params
  const item = caseBySlug(slug)
  if (!item) return { title: 'Case not found' }
  const isZh = lang !== 'en'
  const copy = isZh ? item.zh : item.en
  const heading = copy.title || copy.client
  const description = copy.summary || copy.coreProblem
  return {
    title: `${heading}｜${isZh ? '实践案例' : 'Case Study'}`,
    description,
    keywords: copy.seoKeywords,
    alternates: pageAlternates(lang, `/cases/${slug}`),
    openGraph: {
      title: heading,
      description,
      url: `${siteUrl}/${lang}/cases/${slug}`,
      type: 'article',
      locale: isZh ? 'zh_CN' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: heading,
      description,
    },
  }
}

export default async function CaseDetailPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const item = caseBySlug(slug)
  if (!item) notFound()
  const isZh = lang === 'zh'
  const copy = isZh ? item.zh : item.en
  const heading = copy.title || copy.client
  const serviceHref = `/${lang}${stageHref[item.stage]}`
  const serviceMeta = STAGE_PAGES.find((stage) => `/${stage.slug}` === stageHref[item.stage])
  const serviceLabel = isZh ? (serviceMeta?.titleZh || '阶段服务') : (serviceMeta?.titleEn || 'Stage service')
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: heading,
    description: copy.summary || copy.result,
    inLanguage: isZh ? 'zh-CN' : 'en-US',
    url: `${siteUrl}/${lang}/cases/${slug}`,
    ...(item.date ? { datePublished: item.date } : {}),
  }
  const faqJsonLd =
    copy.faq && copy.faq.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: copy.faq.map((entry) => ({
            '@type': 'Question',
            name: entry.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: entry.answer,
            },
          })),
        }
      : null

  return (
    <main className="min-h-screen bg-white text-slate-950 dark:bg-slate-950 dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      {faqJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }} />
      ) : null}
      <article className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <Link href={`/${lang}/cases`} className="text-sm font-semibold text-primary">{isZh ? '返回实践案例' : 'Back to case studies'}</Link>
        {item.image ? (
          <div className="relative mt-6 h-64 overflow-hidden rounded-2xl">
            <Image src={item.image} alt={heading} fill className="object-cover" sizes="800px" />
          </div>
        ) : null}
        <p className="mt-6 text-sm font-semibold text-primary">
          {stageLabel(item.stage, lang)} · {propertyLabel(item.property, lang)}
          {item.date ? ` · ${item.date}` : ''}
          {isZh && item.cluster ? ` · ${item.cluster}` : ''}
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">{heading}</h1>

        {copy.summary ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-base leading-7 text-slate-800 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {isZh ? '核心结论' : 'Key takeaway'}
            </p>
            <p className="mt-2">{copy.summary}</p>
          </div>
        ) : null}

        {copy.tags && copy.tags.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {copy.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        {copy.blocks && copy.blocks.length > 0 ? (
          <section className="mt-8 space-y-5">
            {copy.blocks.map((block, index) => {
              if (block.type === 'heading') {
                return (
                  <h2 key={index} className="pt-4 text-2xl font-bold leading-snug text-slate-950 dark:text-white">
                    {block.text}
                  </h2>
                )
              }
              if (block.type === 'table') {
                return (
                  <div key={index} className="my-6 overflow-x-auto border border-slate-200 dark:border-slate-800">
                    <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                      <thead className="bg-slate-100 dark:bg-slate-900">
                        <tr>
                          {block.headers.map((header) => (
                            <th key={header} className="border-b border-slate-200 px-3 py-3 font-semibold text-slate-900 dark:border-slate-800 dark:text-white">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {block.rows.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((cell, cellIndex) => (
                              <td
                                key={cellIndex}
                                className={`px-3 py-3 align-top leading-6 ${
                                  cellIndex === 0 ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              }
              return (
                <p key={index} className="text-base leading-8 text-slate-800 dark:text-slate-200 md:text-[17px]">
                  {block.text}
                </p>
              )
            })}
          </section>
        ) : null}

        {copy.faq && copy.faq.length > 0 ? (
          <section className="mt-12 border-t border-slate-200 pt-10 dark:border-slate-800" aria-labelledby="case-faq-heading">
            <h2 id="case-faq-heading" className="text-2xl font-bold">
              {isZh ? '常见问题' : 'Frequently Asked Questions'}
            </h2>
            <div className="mt-6 space-y-6">
              {copy.faq.map((entry) => (
                <div key={entry.question} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white">{entry.question}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300 md:text-base">{entry.answer}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {item.sources && item.sources.length > 0 ? (
          <section className="mt-12 border-t border-slate-200 pt-10 dark:border-slate-800" aria-labelledby="case-sources-heading">
            <h2 id="case-sources-heading" className="text-xl font-bold">
              {isZh ? '公开数据来源' : 'Public Data Sources'}
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700 dark:text-slate-300">
              {item.sources.map((src) => (
                <li key={src.url}>
                  <span>{src.title}（{src.date}）：</span>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-primary underline underline-offset-2 hover:opacity-80"
                  >
                    {src.url}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <section className={copy.blocks && copy.blocks.length > 0 ? 'mt-12 border-t border-slate-200 pt-10 dark:border-slate-800' : ''}>
          {copy.blocks && copy.blocks.length > 0 ? (
            <h2 className="text-xl font-bold">{isZh ? '案例档案卡片' : 'Case Profile Card'}</h2>
          ) : null}
          <dl className={copy.blocks && copy.blocks.length > 0 ? 'mt-6 space-y-6' : 'mt-10 space-y-6'}>
            {([
              [isZh ? '项目类型' : 'Project type', copy.projectType],
              [isZh ? '城市与体量' : 'City and scale', copy.cityScale],
              [isZh ? '核心问题' : 'Core problem', copy.coreProblem],
              [isZh ? '量化结果' : 'Quantified result', copy.result],
              [isZh ? '周期' : 'Timeline', copy.cycle],
              [isZh ? '客户授权说明' : 'Client authorization', copy.authorization],
            ] as Array<[string, string]>).map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-primary">{label}</dt>
                <dd className="mt-2 text-lg leading-8">{value}</dd>
              </div>
            ))}
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-primary">{isZh ? '执行动作' : 'Actions'}</dt>
              <dd className="mt-2">
                <ul className="list-disc space-y-2 pl-5 text-lg leading-8">
                  {copy.actions.map((action) => <li key={action}>{action}</li>)}
                </ul>
              </dd>
            </div>
          </dl>
        </section>

        {copy.internalLinks && copy.internalLinks.length > 0 ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {copy.internalLinks.map((link) => (
              <Link key={link.href} href={`/${lang}${link.href}`} className="rounded-2xl border border-border p-5 font-semibold hover:border-primary">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{link.category || (isZh ? '延伸阅读' : 'Related')}</span>
                <span className="mt-2 flex items-center gap-2 text-primary">{link.label}<ArrowRight className="h-4 w-4 flex-shrink-0" /></span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <Link href={serviceHref} className="rounded-2xl border border-border p-5 font-semibold hover:border-primary">
              {isZh ? '对应阶段服务' : 'Related stage service'}
              <span className="mt-2 flex items-center gap-2 text-primary">{serviceLabel}<ArrowRight className="h-4 w-4" /></span>
            </Link>
            <Link href={`/${lang}${copy.relatedArticle.href}`} className="rounded-2xl border border-border p-5 font-semibold hover:border-primary">
              {isZh ? '相关方法文章' : 'Related method article'}
              <span className="mt-2 flex items-center gap-2 text-primary">{copy.relatedArticle.title}<ArrowRight className="h-4 w-4" /></span>
            </Link>
          </div>
        )}
      </article>
    </main>
  )
}
