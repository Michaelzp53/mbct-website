'use client'

import Link from 'next/link'
import { Suspense, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { articleLabel } from '@/lib/article-labels'
import { getPrimaryTopic, getTopicCopy, selectTopicArticles, topicOrder, type KnowledgeLike, type PrimaryTopic } from '@/lib/knowledge-topics'

type CatalogItem = { slug: string; path: string; titleZh: string; titleEn: string }
type TopicArticle = KnowledgeLike & { slug: string; date: string; tag: string; title: string; summary: string }

function ArticleList({ lang, isZh, catalog, current }: {
  lang: string
  isZh: boolean
  catalog: CatalogItem[]
  current: number
}) {
  const pageSize = 24
  const pageCount = Math.max(1, Math.ceil(catalog.length / pageSize))
  const page = Math.min(Math.max(current, 1), pageCount)
  const slice = catalog.slice((page - 1) * pageSize, page * pageSize)
  const pageHref = (number: number) => `/${lang}/knowledge${number === 1 ? '' : `?page=${number}`}`
  return (
    <section className="mt-8" aria-label={isZh ? '文章分页' : 'Article pages'}>
      <h2 className="text-2xl font-semibold leading-snug">{isZh ? '文章列表' : 'Article list'}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{isZh ? `共 ${catalog.length} 篇，第 ${page}/${pageCount} 页。` : `${catalog.length} articles, page ${page} of ${pageCount}.`}</p>
      <ul className="mt-4 space-y-2">
        {slice.map((article) => (
          <li key={article.slug}>
            <Link href={`/${lang}${article.path}`} className="text-base leading-7 hover:underline">
              {isZh ? article.titleZh : article.titleEn}
            </Link>
          </li>
        ))}
      </ul>
      <nav className="mt-6 flex flex-wrap gap-2" aria-label={isZh ? '文章列表分页' : 'Article list pages'}>
        {Array.from({ length: pageCount }, (_, index) => {
          const number = index + 1
          return <Link key={number} href={pageHref(number)} className={`px-3 py-2 text-sm font-semibold ${number === page ? 'bg-[#0b4a6f] text-white' : 'border border-slate-300 dark:border-slate-700'}`} aria-current={number === page ? 'page' : undefined}>{number}</Link>
        })}
      </nav>
    </section>
  )
}

function QueryOverlay({ lang, isZh, catalog, topicArticles }: {
  lang: string
  isZh: boolean
  catalog: CatalogItem[]
  topicArticles: TopicArticle[]
}) {
  const query = useSearchParams()
  const requestedTopic = query.get('topic') || ''
  const requestedPage = query.get('page') || ''
  const selectedTopic = topicOrder.includes(requestedTopic as PrimaryTopic) ? requestedTopic as PrimaryTopic : null
  const pageSize = 24
  const pageCount = Math.max(1, Math.ceil(catalog.length / pageSize))
  const parsed = Number(requestedPage)
  const current = Number.isFinite(parsed) && parsed > 0 ? Math.min(Math.floor(parsed), pageCount) : 1
  const selectedSlugs = new Set(selectedTopic ? selectTopicArticles(topicArticles, selectedTopic).map(article => article.slug) : [])
  const selectedTopicArticles = selectedTopic
    ? topicArticles.filter((article) => getPrimaryTopic(article) === selectedTopic || selectedSlugs.has(article.slug))
    : []
  const replaceList = current !== 1

  useEffect(() => {
    const list = document.getElementById('knowledge-static-list')
    if (list) list.hidden = replaceList
  }, [replaceList])

  if (!replaceList && !selectedTopic) return null
  return (
    <>
      {replaceList && <ArticleList lang={lang} isZh={isZh} catalog={catalog} current={current} />}
      {selectedTopic && (
        <section id="topic-results" className="mb-16 scroll-mt-24">
          <div className="flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-primary">{isZh ? '主题内容' : 'Topic content'}</p>
              <h2 className="mt-2 text-2xl font-bold text-foreground">{getTopicCopy(selectedTopic, isZh).title}</h2>
            </div>
            <Link href={`/${lang}/knowledge`} className="text-sm font-semibold text-primary hover:opacity-80">
              {isZh ? '返回问题导航' : 'Back to question navigation'}
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {selectedTopicArticles.map((article) => (
              <Link
                key={`topic-result-${article.slug}`}
                href={`/${lang}/knowledge/${encodeURIComponent(article.slug)}`}
                className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
              >
                <p className="text-xs font-medium text-primary">{isZh ? article.tag : articleLabel(article.tag, 'en')}</p>
                <h3 className="mt-2 font-semibold text-card-foreground">{isZh ? article.title : article.titleEn || article.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{isZh ? article.summary : article.summaryEn || article.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export function KnowledgeQuerySections(props: {
  lang: string
  isZh: boolean
  catalog: CatalogItem[]
  topicArticles: TopicArticle[]
}) {
  return (
    <>
      <div id="knowledge-static-list">
        <ArticleList lang={props.lang} isZh={props.isZh} catalog={props.catalog} current={1} />
      </div>
      <Suspense fallback={null}>
        <QueryOverlay {...props} />
      </Suspense>
    </>
  )
}
