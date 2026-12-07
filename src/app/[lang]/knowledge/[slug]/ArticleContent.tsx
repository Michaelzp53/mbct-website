import { ArticleMarkdown } from '@/components/article-markdown'

export function isMarkdownTableRow(paragraph: string) {
  const line = paragraph.trim()
  return line.startsWith('|') && line.endsWith('|') && !line.includes('\n')
}

function tabBlockToMarkdownTable(paragraph: string) {
  const rows = paragraph.split('\n')
  if (rows.length < 2 || rows.some(row => !row.includes('\t'))) return paragraph
  const cells = rows.map(row => row.split('\t'))
  const width = cells[0].length
  if (cells.some(row => row.length !== width)) return paragraph
  return [
    `| ${cells[0].join(' | ')} |`,
    `| ${Array.from({ length: width }, () => '---').join(' | ')} |`,
    ...cells.slice(1).map(row => `| ${row.join(' | ')} |`),
  ].join('\n')
}

function isMarkdownSeparatorRow(line: string) {
  const cells = line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|')
  return cells.length > 0 && cells.every(cell => /^:?-{3,}:?$/.test(cell.trim()))
}

export function joinArticleParagraphs(paragraphs: string[]) {
  const blocks: string[] = []
  for (let index = 0; index < paragraphs.length;) {
    if (!isMarkdownTableRow(paragraphs[index])) {
      blocks.push(paragraphs[index])
      index += 1
      continue
    }
    const rows: string[] = []
    while (index < paragraphs.length && isMarkdownTableRow(paragraphs[index])) {
      rows.push(paragraphs[index].trim())
      index += 1
    }
    if (!rows.some(isMarkdownSeparatorRow)) {
      const columnCount = Math.max(rows[0].split('|').length - 2, 1)
      rows.splice(1, 0, `| ${Array.from({ length: columnCount }, () => '---').join(' | ')} |`)
    }
    blocks.push(rows.join('\n'))
  }
  return blocks.join('\n\n')
}

export default function ArticleContent({ content, articleTitle, lang, formatSourceBlocks = false }: { content: string[]; articleTitle: string; lang?: string; formatSourceBlocks?: boolean }) {
  const paragraphs = content
    .filter(paragraph => paragraph.trim() !== articleTitle.trim())
    .map(paragraph => {
      const stripped = paragraph.replace(/^(?:\*\*)?副标?题(?:\*\*)?[：:]\s*/u, '')
      const clean = formatSourceBlocks ? tabBlockToMarkdownTable(stripped) : stripped
      const isChineseHeading = (/^[一二三四五六七八九十]+、/u.test(clean) && clean.length < 100) || (/^第[一二三四五六七八九十]+、/u.test(clean) && clean.length < 60 && !clean.includes('\n'))
      const isRomanHeading = formatSourceBlocks && /^(?:VI|IV|V|III|II|I)\. \S/u.test(clean) && clean.length < 140 && !clean.includes('\n')
      const isBareInternalPath = /^\/(?:zh|en)\/[a-z0-9/_-]+$/i.test(clean.trim())
      if (isBareInternalPath) {
        const href = clean.trim()
        return `[${href}](${href})`
      }
      return isChineseHeading || isRomanHeading ? `## ${clean}` : clean
    })
  return <div data-article-body className="[overflow-wrap:anywhere]"><ArticleMarkdown content={joinArticleParagraphs(paragraphs)} lang={lang} /></div>
}
