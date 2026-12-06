'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { usePathname } from 'next/navigation'
import { containsChineseBody } from '@/lib/article-labels'
import { Children, type ReactNode } from 'react'
import { normalizeInternalArticleHref } from '@/lib/article-links'

function cleanText(children: ReactNode) {
  return Children.map(children, child => typeof child === 'string' ? child.replace(/\*\*/g, '') : child)
}

interface ArticleMarkdownProps {
  content: string
}

export function ArticleMarkdown({ content }: ArticleMarkdownProps) {
  const pathname = usePathname()
  const pageLang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'zh'
  const originalChinese = pathname.startsWith('/en/') && containsChineseBody(content)
  return (
    <div className="prose prose-lg dark:prose-invert mx-auto max-w-[44rem]">
      {originalChinese && <aside className="mb-6 rounded-lg border border-border bg-muted p-4 text-sm leading-7"><strong>Original Chinese article</strong><p>The full English translation of this archived article is not yet available. The original text is provided below; navigation and enquiry options are available in English.</p></aside>}
      <div lang={originalChinese ? 'zh-CN' : undefined}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h2 className="mt-8 mb-4 text-2xl font-bold text-foreground">{children}</h2>,
          h2: ({ children }) => (
            <h2 className="mt-12 mb-5 border-l-[3px] border-[#b08d57] pl-4 font-serif text-[24px] font-semibold leading-snug text-foreground">
              {cleanText(children)}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-9 mb-3 font-serif text-xl font-semibold leading-snug text-foreground">
              {cleanText(children)}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="text-lg font-bold text-foreground mt-6 mb-2">
              {cleanText(children)}
            </h4>
          ),
          p: ({ children }) => (
            <p className="mb-6 text-[17px] leading-[1.9] text-foreground/85">
              {cleanText(children)}
            </p>
          ),
          strong: ({ children }) => (
            <strong className="font-bold text-foreground">
              {children}
            </strong>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-6 mb-4 text-foreground">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 mb-4 text-foreground">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="mb-1 text-foreground">
              {children}
            </li>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-6 rounded-r-lg border-l-4 border-[#b08d57] bg-[#f8f6f2] py-3 pl-5 pr-4 not-italic text-foreground/80 dark:bg-white/[0.04]">
              {children}
            </blockquote>
          ),
          code: ({ children, className }) => {
            const isInline = !className
            return isInline ? (
              <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono text-foreground">
                {children}
              </code>
            ) : (
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto my-4">
                <code className="text-sm font-mono text-foreground">
                  {children}
                </code>
              </pre>
            )
          },
          hr: () => <hr className="my-8 border-border" />,
          a: ({ children, href }) => (
            <a href={normalizeInternalArticleHref(href, pageLang)} className="text-primary hover:underline">
              {children}
            </a>
          ),
          table: ({ children }) => (
            <div className="my-4 max-w-full overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse border border-border">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-muted">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th className="border border-border px-4 py-2 text-left font-bold text-foreground">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-border px-4 py-2 text-foreground">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
      </div>
    </div>
  )
}
