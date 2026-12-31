import { articlesData } from '@/app/[lang]/knowledge/[slug]/page'
import { plainArticleText } from '@/lib/article-labels'

// Existing article URLs omitted from the manually maintained hub index.
// Read their original metadata and text; do not duplicate or rewrite their bodies.
export const supplementalKnowledgeSlugs = [
  'hotel-owner-six-cash-deductions-2027-2026-12-31',
  'hotel-holding-abs-exit-three-signals-2026-12-26',
  'hotel-ota-dependence-ai-direct-booking-case-2026-12-22',
  'hotel-labor-cost-reduction-four-step-method-2026-12-19',
  'legacy-hotel-renovate-reposition-or-exit-2026-12-17',
  'hotel-operating-diagnosis-service-scope-2026-12-15',
  'hotel-gop-par-diagnostic-sheets-2026-12-10',
  'post-acquisition-hotel-governance-2026-12-08',
  'hotel-acquisition-floor-price-2026-12-05',
  'hotel-acquisition-valuation-five-hidden-liabilities-2026-11-30',
  'hotel-foreclosure-per-key-cost-veto-2026-11-27',
  'hotel-acquisition-veto-signals-2026-11-26',
  'asset-light-hotel-contract-capital-allocation',
  'hotel-fb-operate-or-outsource-2026-11-12',
  'hotel-breakfast-included-rate-revenue-cost-allocation-2026-11-12',
  'hotel-banquet-accept-decline-contribution-per-time-slot-2026-11-12',
  'hotel-restaurant-open-to-public-or-guests-only-2026-11-12',
  'hotel-fnb-food-cost-loss-where-to-check-2026-11-12',
  'hotel-fnb-menu-which-dishes-to-cut-first-2026-11-12',
  'hotel-fnb-outsourcing-monthly-review-table-2026-11-12',
  'green-hotel-energy-retrofit-payback-single-property-2026-11-12',
  'hotel-180-day-revpar-double-case',
  'youth-day-hotel-consumption-insights',
  '技术范式转移视角下的酒店业创新路径研究',
  'podcast-hotel-investor-decade',
  'china-midscale-hotel-market-q1-2026-analysis',
  'china-midscale-hotel-q1-2026',
  'china-midscale-hotel-q1-2026-en',
  'china-hotel-opening-q1-2026',
]

export function getKnowledgeIndexSupplements() {
  return supplementalKnowledgeSlugs.map(slug => {
    const article = articlesData[slug]
    const firstLine = plainArticleText(article.content.find(text => text.trim() && text !== article.title && !text.startsWith('#')) || '').slice(0, 220)
    const type = /报告|report/iu.test(article.tag) ? 'report' : /案例|case/iu.test(article.tag) ? 'case' : 'article'
    return {
      id: article.id, slug, type,
      title: article.title, titleEn: article.titleEn || article.title,
      summary: article.description || firstLine,
      summaryEn: article.descriptionEn || article.description || firstLine,
      firstLine, author: article.author, date: article.date,
      readTime: article.readTime, tag: article.tag,
      category: type === 'report' ? 'industry-report' : type === 'case' ? 'case-study' : 'industry-analysis',
      featured: false, image: '',
    }
  })
}
