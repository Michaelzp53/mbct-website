import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, Clock, User, Tag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { getArticleBySlug, getAllSlugs } from './articles-data'
import ArticleComments from '../../../knowledge/[slug]/ArticleComments'
import NewsletterSubscribe from '../../../knowledge/[slug]/NewsletterSubscribe'
import ArticleEngagementTracker from '@/components/knowledge/ArticleEngagementTracker'
import { ArticleMarkdown } from '@/components/article-markdown'
import { leanCategoryBySlug, getLeanArticleCategory } from '@/lib/knowledge-taxonomy'
import ArticleNeighbors from '@/components/ArticleNeighbors'

const storedValueRefundSlug = 'hotel-stored-value-card-refund-rules-2026-11-07'
const cashGuestsSlug = 'hotel-self-check-in-cash-guests'
const aiGuestOpsPilotSlug = 'ai-guest-ops-without-replacing-pms-four-pilot-gates-2026-12-31'
const aiGuestOpsPilotTags = {
  zh: ['酒店AI试点', '酒店PMS外挂工具', '住中工单管理'],
  en: ['hotel AI pilot', 'PMS overlay tools', 'hotel guest operations'],
}
const channelOutageGuardrailsSlug = 'hotel-channel-outage-overbooking-reconciliation-guardrails-2027-01-02'
const channelOutageGuardrailsTags = {
  zh: ['酒店渠道直连断线', '酒店防超售', '渠道人工对账', '酒店系统风控', '酒店精益经营管理'],
  en: ['hotel channel manager outage', 'hotel overbooking prevention', 'OTA reconciliation checklist', 'hospitality system risk control', 'lean hotel operations'],
}
const cashGuestsSeoDescription = {
  zh: '酒店采用自助办理入住，现金客人如何接待？从人工承接权限、房费和约定押金的凭据、支付与依法登记到故障切换，梳理一条可核对的接待路径，避免重复收费或绕过登记条件。',
  en: 'How should hotels using self-service check-in serve cash-paying guests? Map a checkable reception process covering staff authority, records for room charges and agreed deposits, payment, legally required registration and backup procedures, without duplicate charges or bypassing registration conditions.',
}
const cashGuestsKeywords = {
  zh: ['自助办理入住', '酒店现金支付', '人工办理入住', '现金房费与押金'],
  en: ['self-service check-in', 'hotel cash payments', 'staff-assisted hotel check-in', 'cash room charges and deposits'],
}
const storedValueRefundSeoTitleEn = 'Hotel Stored-Value Card Refunds: Why "Refund the Balance" Is Not Enough'
const storedValueRefundKeywords = {
  zh: ['酒店储值卡退款', '酒店储值卡退款怎么算', '充值赠送金额退款', '酒店预付卡消费记录'],
  en: ['hotel stored-value card refund', 'how to calculate a hotel stored-value card refund', 'refunding bonus top-up credit', 'hotel prepaid card consumption records'],
}

// 7大分类
const categories = [
  { id: 'investment', labelZh: '投资决策', labelEn: 'Investment', color: '#ef4444' },
  { id: 'preparation', labelZh: '筹备筹开', labelEn: 'Preparation', color: '#f97316' },
  { id: 'team', labelZh: '团队建设', labelEn: 'Team Building', color: '#8b5cf6' },
  { id: 'operations', labelZh: '运营升级', labelEn: 'Operations', color: '#22c55e' },
  { id: 'marketing', labelZh: '营销策略', labelEn: 'Marketing', color: '#3b82f6' },
  { id: 'digital', labelZh: '数字平台', labelEn: 'Digital', color: '#06b6d4' },
  { id: 'cost', labelZh: '成本优化', labelEn: 'Cost Control', color: '#f59e0b' },
]

export async function generateStaticParams() {
  const slugs = getAllSlugs()

  return slugs.flatMap((slug) => [
    { lang: 'zh', slug },
    { lang: 'en', slug },
  ])
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params
  const isZh = lang === 'zh'
  const articleData = getArticleBySlug(slug)

  if (!articleData) {
    return {
      title: isZh ? '文章未找到 | 迈创兄弟C&T' : 'Article Not Found | MarvelBros C&T',
      robots: { index: false, follow: false },
    }
  }

  const title = isZh ? articleData.titleZh : articleData.titleEn
  const seoTitle = slug === storedValueRefundSlug && !isZh ? storedValueRefundSeoTitleEn : title
  const description = slug === cashGuestsSlug
    ? cashGuestsSeoDescription[isZh ? 'zh' : 'en']
    : isZh ? articleData.summaryZh : articleData.summaryEn
  const winterFireTags = isZh
    ? ['冬季消防检查', '酒店消防自查', '隐患整改台账', '常闭防火门']
    : ['winter fire safety inspections', 'hotel fire safety self-inspection', 'fire hazard rectification log', 'fire doors kept closed']
  const keywords = slug === storedValueRefundSlug
    ? storedValueRefundKeywords[isZh ? 'zh' : 'en']
    : slug === 'hotel-winter-fire-inspection-rectification-evidence-2026-11-15'
      ? winterFireTags
      : slug === cashGuestsSlug
        ? cashGuestsKeywords[isZh ? 'zh' : 'en']
        : slug === aiGuestOpsPilotSlug
          ? aiGuestOpsPilotTags[isZh ? 'zh' : 'en']
          : slug === channelOutageGuardrailsSlug
            ? channelOutageGuardrailsTags[isZh ? 'zh' : 'en']
            : articleData.tags
  const canonical = `https://www.marvelbros.com/${lang}/lean/article/${slug}`

  return {
    title: `${seoTitle} | ${isZh ? '迈创兄弟C&T' : 'MarvelBros C&T'}`,
    description,
    keywords,
    alternates: {
      canonical,
      languages: {
        'zh-CN': `https://www.marvelbros.com/zh/lean/article/${slug}`,
        'en-US': `https://www.marvelbros.com/en/lean/article/${slug}`,
        'x-default': `https://www.marvelbros.com/zh/lean/article/${slug}`,
      },
    },
    openGraph: {
      title: seoTitle,
      description,
      url: canonical,
      type: 'article',
      siteName: 'MarvelBros C&T',
      locale: isZh ? 'zh_CN' : 'en_US',
      images: [{ url: 'https://www.marvelbros.com/hero-hung-li-1HbWj9BDbjE-unsplash.jpg', width: 1920, height: 1079, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://www.marvelbros.com/hero-hung-li-1HbWj9BDbjE-unsplash.jpg'],
    },
  }
}

export default async function LeanArticlePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const isZh = lang === 'zh'

  // 获取文章数据
  const articleData = getArticleBySlug(slug)

  // 如果文章不存在，显示404
  if (!articleData) {
    notFound()
  }

  const ui = {
    backToList: isZh ? '返回文章列表' : 'Back to Articles',
    official: isZh ? '迈创兄弟C&T' : 'Official',
    comments: isZh ? '评论交流' : 'Comments',
    commentsCount: isZh ? '条评论' : 'comments',
    writeComment: isZh ? '写下你的评论...' : 'Write your comment...',
    submit: isZh ? '发表' : 'Post',
    reply: isZh ? '回复' : 'Reply',
    like: isZh ? '点赞' : 'Like',
    loadMore: isZh ? '加载更多' : 'Load More',
  }

  const category = leanCategoryBySlug[getLeanArticleCategory(articleData)]
  const articleTitle = isZh ? articleData.titleZh : articleData.titleEn
  const winterFireTags = isZh
    ? ['冬季消防检查', '酒店消防自查', '隐患整改台账', '常闭防火门']
    : ['Winter Fire Safety Inspections', 'Hotel Fire Safety Self-Inspection', 'Fire Hazard Rectification Log', 'Fire Doors Kept Closed']
  const visibleTags = slug === storedValueRefundSlug
    ? storedValueRefundKeywords[isZh ? 'zh' : 'en']
    : slug === 'hotel-winter-fire-inspection-rectification-evidence-2026-11-15'
      ? winterFireTags
      : slug === cashGuestsSlug
        ? cashGuestsKeywords[isZh ? 'zh' : 'en']
        : slug === aiGuestOpsPilotSlug
          ? aiGuestOpsPilotTags[isZh ? 'zh' : 'en']
          : slug === channelOutageGuardrailsSlug
            ? channelOutageGuardrailsTags[isZh ? 'zh' : 'en']
            : articleData.tags
  const articleContent = isZh ? articleData.contentZh : (articleData.contentEn?.trim() || articleData.contentZh)
  const displayContent = (() => {
    if (slug === cashGuestsSlug) {
      const headings = isZh
        ? ['自助办理入住，为什么还要单独安排现金收付？', '现金接待这件事，酒店该把责任和权限交给谁？', '房费和按约收取的押金，怎样留下能核对的收付记录？', '款项已经确认，什么时候可以继续交付入住凭证？', '支付、核验或设备出故障，原安排要改哪一步？', '上线或减员前，业主怎样验收，什么情况下应先停下来？', '哪些情况不能直接照搬这套安排？']
        : ['Why does self-service check-in still need separate cash payment arrangements?', 'Who should have responsibility and authority for serving cash-paying guests?', 'How can hotels keep checkable payment records for room charges and deposits collected as agreed?', 'Once payment is confirmed, when can check-in credentials be issued?', 'If payment, verification or equipment fails, which step in the original arrangements needs to change?', 'Before rollout or staffing cuts, what should the owner verify, and when should the hotel stop first?', 'When should these arrangements not be copied directly?']
      let text = articleContent.startsWith(articleTitle) ? articleContent.slice(articleTitle.length).trim() : articleContent
      for (const heading of headings) text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      const lines = text.split('\n')
      const tableStart = lines.findIndex((line) => line.includes('\t'))
      if (tableStart >= 0) {
        const rows: string[][] = []
        let index = tableStart
        while (index < lines.length && lines[index].includes('\t')) {
          rows.push(lines[index].split('\t'))
          index += 1
        }
        const markdownTable = [
          `| ${rows[0].join(' | ')} |`,
          '| --- | --- | --- | --- |',
          ...rows.slice(1).map((row) => `| ${row.join(' | ')} |`),
        ].join('\n')
        lines.splice(tableStart, index - tableStart, markdownTable)
        text = lines.join('\n')
      }
      const referenceLabel = isZh ? '参考资料' : 'References'
      const referenceAt = text.lastIndexOf(`\n\n${referenceLabel}\n`)
      if (referenceAt >= 0) {
        const reference = text.slice(referenceAt).replace(/\n/g, '\n\n').replace(/\n{3,}/g, '\n\n')
        text = text.slice(0, referenceAt) + reference
      }
      const linkLabel = isZh
        ? '酒店团队集中抵店，怎样安排入住才能少排队？'
        : 'Hotel Group Arrivals: How Can Check-in Be Organised to Reduce Queues?'
      const linkTarget = `https://www.marvelbros.com/${isZh ? 'zh' : 'en'}/lean/article/hotel-group-arrival-pre-check-in-queues-2026-10-23`
      text = text.replace(linkLabel, `[${linkLabel}](${linkTarget})`)
      return text
    }
    if (slug === storedValueRefundSlug) {
      const chapters = isZh
        ? ["酒店储值卡退款，先确认为什么退", "同一笔消费，退款原因会改变扣减", "赠送服务和利息，不能塞进余额一起算", "让另一人凭记录复算，而不是再问一次前台"]
        : ["Hotel Stored-Value Card Refunds: First Establish Why the Money Is Being Returned", "The Same Purchase, Different Deductions Depending on Why the Refund Is Made", "Complimentary Services and Interest Cannot Be Folded into the Balance", "Let Another Person Recalculate from the Records, Instead of Asking the Front Desk Again"]
      const recordTitle = isZh ? "退款结算记录" : "Refund Settlement Record"
      const subheads = isZh
        ? ["资料与依据", "折价与另核", "复核与执行"]
        : ["Records and Basis", "Pricing and Separate Checks", "Review and Execution"]
      let text = articleContent.startsWith(articleTitle) ? articleContent.slice(articleTitle.length).trim() : articleContent
      for (const heading of chapters) text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      text = text.replace(`\n\n${recordTitle}\n\n`, `\n\n### ${recordTitle}\n\n`)
      for (const heading of subheads) text = text.replace(`\n\n${heading}\n\n`, `\n\n#### ${heading}\n\n`)
      const links: Array<[string, string]> = isZh
        ? [
            ["《最高人民法院关于审理预付式消费民事纠纷案件适用法律若干问题的解释》", "https://www.court.gov.cn/zixun/xiangqing/459321.html"],
            ["最高法2025年3月14日答记者问", "https://www.court.gov.cn/zixun/xiangqing/459341.html"],
            ["此项七日无理由退款只退本金、不退利息", "https://www.court.gov.cn/zixun/xiangqing/459341.html"],
            ["人手有限时如何分开经办与复核职责", "https://www.marvelbros.com/zh/lean/article/hotel-purchasing-receiving-payment-duties-limited-staff-2026-10-31"],
          ]
        : [
            ["The Interpretation of the Supreme People's Court on Several Issues Concerning the Application of Law in the Trial of Civil Disputes over Prepaid Consumption", "https://www.court.gov.cn/zixun/xiangqing/459321.html"],
            ["answers to reporters' questions on March 14, 2025", "https://www.court.gov.cn/zixun/xiangqing/459341.html"],
            ["this seven-day no-reason refund covers the principal only, not interest", "https://www.court.gov.cn/zixun/xiangqing/459341.html"],
            ["how to separate handling and review duties when staff are limited", "https://www.marvelbros.com/en/lean/article/hotel-purchasing-receiving-payment-duties-limited-staff-2026-10-31"],
          ]
      for (const [label, target] of links) text = text.replace(label, `[${label}](${target})`)
      return text
    }
    if (slug === "hotel-checkout-versus-stayover-room-attendant-workload-scheduling-2026-11-06") {
      const headings = isZh
        ? ["为什么退房与续住不能用同一把尺", "客房排班表怎样看见间数以外的工作", "一张五行观察表，先用于一个真实班次", "哪些情况要停下来，哪些结论不能提前下"]
        : ["Why Checkout and Stayover Rooms Should Not Be Measured Against the Same Yardstick", "How Room Attendant Scheduling Can Reveal Work Beyond Room Counts", "Start with One Actual Shift and a Five-Line Observation Sheet", "When to Stop and Which Conclusions Not to Draw Prematurely"]
      let text = articleContent.slice(articleTitle.length).trim()
      for (const heading of headings) text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      // Keep the approved five-line sheets as line breaks inside the same paragraph.
      text = text.replace(/([^\n])\n(?!\n)/g, "$1  \n")
      return text
    }
    if (slug === "hotel-artificial-carbonated-bath-signature-experience-2026-11-04") {
      const headings = isZh
        ? ["先厘清一个前提：人工碳酸浴不是天然温泉", "它回应的是酒店差异化的四个投资条件", "落在哪里：两类酒店与三类场景的选择", "同一套设施，五类客群各有入口", "工程与运营：决定成败的硬条件", "公开案例能证明什么，不能证明什么", "先试点再测算：把判断交给单店数据"]
        : ["First, a premise: an artificial carbonated bath is not a natural hot spring", "It answers four investment tests for hotel differentiation", "Where to place it: choosing across two hotel types and three scenarios", "One facility, five guest segments, five entry points", "Engineering and operations: the hard conditions that decide success", "What public cases can prove, and what they cannot", "Pilot first, measure later: let single-hotel data make the call"]
      let text = articleContent.slice(articleTitle.length).trim()
      for (const heading of headings) text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      return text
    }
    if (slug === "hotel-autumn-break-family-pricing-date-bands-2026-11-04") {
      const headings = isZh
        ? ["秋假不是整月同质化淡季", "先看本店日期带，再看家庭产品", "不要用整月折扣代替结构判断", "把判断落到一张检查表上", "谁适用，谁先不要照搬", "先做一次可撤回的小测试"]
        : ["Autumn break is not a uniform off-season month", "Start with the hotel’s date bands, then family products", "Do not replace structural judgment with a month-wide discount", "Put the judgment on one checklist", "Who should use this, and who should not copy it yet", "Run one reversible small test"]
      let text = articleContent.slice(articleTitle.length).trim()
      for (const heading of headings) text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      if (isZh) {
        text = text.replace(
          "家庭房与连通房配置的贡献比较方法（https://www.marvelbros.com/zh/lean/article/hotel-family-room-extra-bed-suite-connecting-rooms-2026-10-18）",
          "[家庭房与连通房配置的贡献比较方法](/zh/lean/article/hotel-family-room-extra-bed-suite-connecting-rooms-2026-10-18)"
        )
      } else {
        text = text.replace(
          "the contribution comparison method for family rooms and connecting rooms (https://www.marvelbros.com/en/lean/article/hotel-family-room-extra-bed-suite-connecting-rooms-2026-10-18)",
          "[the contribution comparison method for family rooms and connecting rooms](/en/lean/article/hotel-family-room-extra-bed-suite-connecting-rooms-2026-10-18)"
        )
      }
      return text
    }
    if (slug === "hotel-purchasing-receiving-payment-duties-limited-staff-2026-10-31") {
      const headings = isZh ? ["先分清每个人究竟确认什么", "采购、验收和付款的职责怎样落到人", "人员兼岗时，把缺口写出来", "纸面分工还要对应实际权限", "紧急采购要有一条能走通的路", "用一张职责表和一笔采购验证"] : ["Establish what each person is actually confirming", "Assign purchasing, receiving and payment responsibilities", "Make gaps in combined roles explicit", "Match the responsibility chart to actual access rights", "Provide a workable route for urgent purchases", "Test the arrangements with one responsibility chart and one purchase"]
      let text = articleContent.slice(articleTitle.length).trim()
      for (const heading of headings) text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      const links = [["《企业内部控制应用指引第7号——采购业务》", "Application Guideline No. 7 for Enterprise Internal Control: Purchasing", "https://kjs.mof.gov.cn/zhengcefabu/201005/P020230421440664863663.pdf"], ["《小企业内部控制规范（试行）》", "Internal Control Standards for Small Enterprises (Trial)", "https://www.mof.gov.cn/gkml/caizhengwengao/2017wg/wg201708/201711/t20171108_2746247.htm"], ["酒店客用品库存积压，采购量该怎么调整？", "Hotel Guest Supply Overstock: How Should Purchasing Quantities Be Adjusted?", "/{lang}/lean/article/hotel-guest-supply-overstock-purchasing-quantities-2026-10-21"]]
      for (const [zhText, enText, target] of links) {
        const label = isZh ? zhText : enText
        text = text.replace(label, `[${label}](${target.replace('{lang}', lang)})`)
      }
      const downloads = isZh ? [["采购职责与权限表", "/downloads/2026-10-31-purchasing-responsibility-matrix-zh.csv"], ["从需求提出一直追到付款", "/downloads/2026-10-31-purchase-walkthrough-zh.csv"]] : [["purchasing responsibility and authority chart", "/downloads/2026-10-31-purchasing-responsibility-matrix-en.csv"], ["trace it from the request through to payment", "/downloads/2026-10-31-purchase-walkthrough-en.csv"]]
      for (const [label, target] of downloads) text = text.replace(label, `[${label}](${target})`)
      return text
    }
    if (slug === "hotel-breakfast-sales-non-residents-capacity-profit-2026-10-27") {
      const headings = isZh ? ["酒店早餐对外销售，先查最忙的那一段", "先决定能承诺什么，再决定卖多少张券", "新增收入扣掉哪些成本，才有比较意义", "把判断落到一张销售表上", "先用可比场次验证，不急着常态化"] : ["Check the busiest period before selling breakfast to non-residents", "Decide what can be promised before deciding how many vouchers to sell", "Which costs must be deducted from additional revenue?", "Put the decision on one sales assessment sheet", "Verify the offer in comparable services before making it routine"]
      let text = articleContent.slice(articleTitle.length).trim()
      for (const heading of headings) text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      const sourceLabel = isZh ? '前香汇官方餐厅页面' : 'official QT Kitchen page'
      text = text.replace(sourceLabel, `[${sourceLabel}](https://www.shangri-la.com/cn/shanghai/qiantanshangrila/dining/restaurants/qt-kitchen/)`)
      const relatedLabel = isZh ? '必要品项是否可得' : 'availability of necessary items'
      text = text.replace(relatedLabel, `[${relatedLabel}](/${lang}/lean/article/hotel-breakfast-waste-menu-replenishment-2026-10-13)`)
      return text
    }
    if (slug === 'hotel-winter-energy-assessment-heating-costs-2026-10-25') {
      const headings = isZh ? ["冬季酒店电费，要放回供暖方式里看", "沿着热量走一遍，比先买设备更有效", "白天鹅宾馆：先做诊断，再提高供热效率", "万豪案例：体检结果怎样变成分项投入", "选热源时，比较的是每单位有效供热成本", "把冬季体检做成一张有优先级的措施表", "冬季能源控制，最后要同时过两道验收"] : ["Understand winter electricity costs in the context of the heating system", "Follow the heat before buying equipment", "White Swan Hotel: diagnose first, then improve heat-generation efficiency", "The Marriott case: turn an assessment into specific investments", "Compare heat sources by the cost of useful heat delivered", "Turn the winter assessment into a prioritized action sheet", "Winter energy control needs two forms of acceptance"]
      let text = articleContent.slice(articleTitle.length).trim()
      for (const heading of headings) text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      const links = [["国家发展改革委2020年公布的白天鹅宾馆案例", "A White Swan Hotel case published by China's National Development and Reform Commission in 2020", "https://www.ndrc.gov.cn/xwdt/gdzt/qgjnxcz/jnjsyy/jzjesj/202006/t20200626_1232106.html"], ["项目实施机构CEE", "project delivery organization Center for Energy and Environment, or CEE", "https://www.mncee.org/case-study-marriott-city-center"], ["ENERGY STAR商业建筑检查清单", "ENERGY STAR's commercial-building checklist", "https://www.energystar.gov/buildings/save-energy-commercial-buildings/ways-save/checklists"], ["ASHRAE控制设计资料", "ASHRAE's controls guidance", "https://handbook.ashrae.org/Handbooks/A23/IP/A23_Ch48/A23_Ch48_ip.aspx"], ["比较前后要对齐天气、采暖范围和热水服务", "Align weather, heated areas and hot-water service when comparing periods", "/{lang}/lean/article/hotel-energy-management-after-golden-week-2026-10-07"]]
      for (const [zhText, enText, target] of links) {
        const label = isZh ? zhText : enText
        text = text.replace(label, `[${label}](${target.replace('{lang}', lang)})`)
      }
      return text
    }
    if (slug === 'hotel-overdue-corporate-accounts-new-credit-bookings-2026-10-24') {
      const headings = isZh ? ["先确认逾期，别把账龄当成付款期限", "新订单要和已有未收款放在一起看", "在三种处理方式之间作出具体选择", "让批准条件进入预订与结算环节", "把客户挂账决策写在同一张表上", "先用一个客户检验这套决定是否能执行"] : ["Check the due date before treating an aged balance as overdue", "Review new bookings alongside existing unpaid exposure", "Choose a specific response from three options", "Carry approved conditions into reservations and settlement", "Record the corporate credit decision on one sheet", "Test whether the decision can be implemented with one client"]
      let text = articleContent.slice(articleTitle.length).trim()
      for (const heading of headings) text = text.replace(`

${heading}

`, `

## ${heading}

`)
      const relatedTitle = isZh ? '酒店月底周转紧，回款和付款要排到同一张表' : 'Hotel Cash Is Tight at Month-end: Put Collections and Payments on the Same Schedule'
      text = text.replace(relatedTitle, `[${relatedTitle}](/${lang}/lean/article/hotel-cash-collection-payment-calendar-2026-08-17)`)
      text = text.replace('Oracle OPERA Cloud 26.2', '[Oracle OPERA Cloud 26.2](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.2/ocsuh/t_accounts_receivable_creating_account_receivables_accounts.htm)')
      if (!isZh) text = text.replace('OPERA Cloud 26.2', '[OPERA Cloud 26.2](https://docs.oracle.com/en/industries/hospitality/opera-cloud/26.2/ocsuh/t_accounts_receivable_creating_account_receivables_accounts.htm)')
      return text
    }
    if (slug === 'hotel-group-arrival-pre-check-in-queues-2026-10-23') return articleContent.slice(articleTitle.length).trim()
    if (slug === 'hotel-guest-supply-overstock-purchasing-quantities-2026-10-21') {
      const headings = isZh ? ['先把客用品库存分清楚', '怎样看清实际消耗', '酒店客用品采购，要同时算数量和到货日', '把采购量核对表带进审批', '先试调一组常用品'] : ['Clarify the guest supply inventory', 'Establish actual consumption', 'Calculate quantities alongside delivery dates', 'Bring a purchasing quantity checklist into approval', 'Trial an adjustment with a small group of common items']
      let text = articleContent.slice(articleTitle.length).trim()
      for (const heading of headings) text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      return text
    }
    if (slug === 'hotel-winter-fire-inspection-rectification-evidence-2026-11-15') {
      const headings = isZh
        ? ['冬季消防检查会查什么？', '为什么先查后场这四处？', '当场能改和限期整改怎么分？', '为什么说整改留证比自查更难？', '一条隐患的证据要留到什么程度？', '委托管理、特许加盟和业主自营，谁来签？', '怎样先试一轮，什么时候算做到了？', '这套方法管不到什么？', '延伸阅读', '参考资料']
        : ['What do winter fire safety inspections check?', 'Why check these four back-of-house areas first?', 'How do you distinguish an immediate correction from deadline-based rectification?', 'Why is documenting rectification harder than finding a hazard?', 'How much evidence is enough to close one hazard?', 'Under a management contract, franchise or owner-operated model, who signs?', 'How should you run the first cycle, and when is it working?', 'What does this method not cover?', 'Further reading', 'References']
      let text = articleContent.startsWith(`${articleTitle}\n\n`)
        ? articleContent.slice(articleTitle.length + 2)
        : articleContent.slice(articleTitle.length).trim()
      for (const heading of headings) text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)

      const tableHeader = isZh
        ? '隐患｜整改责任人｜期限｜复查证据'
        : 'Hazard | Rectification owner | Deadline | Reinspection evidence'
      const lines = text.split('\n')
      const tableIndex = lines.indexOf(tableHeader)
      if (tableIndex >= 0) {
        const rows: string[][] = []
        for (let index = tableIndex; index < lines.length && lines[index].trim(); index += 1) {
          if (index === tableIndex + 1 && !isZh) rows.push(['---', '---', '---', '---'])
          else rows.push((isZh ? lines[index].split('｜') : lines[index].split('|')).map((cell) => cell.trim()))
        }
        const markdownTable = [
          `| ${rows[0].join(' | ')} |`,
          '| --- | --- | --- | --- |',
          ...rows.slice(1).filter((row) => row.some((cell) => cell !== '---')).map((row) => `| ${row.join(' | ')} |`),
        ].join('\n')
        const tableEnd = lines.findIndex((line, index) => index > tableIndex && !line.trim())
        const end = tableEnd < 0 ? lines.length : tableEnd
        lines.splice(tableIndex, end - tableIndex, markdownTable)
        text = lines.join('\n')
      }

      const links = isZh
        ? [
            ['本站讨论云南旅馆治安走查的旧文', 'https://www.marvelbros.com/zh/knowledge/yunnan-hotel-security-rules-four-checks-2026-09-15'],
            ['云南旅馆治安新规10月1日施行，酒店总经理要先完成哪四项走查？', 'https://www.marvelbros.com/zh/knowledge/yunnan-hotel-security-rules-four-checks-2026-09-15'],
            ['酒店入住率下降，为什么电费没有跟着降？', 'https://www.marvelbros.com/zh/lean/article/hotel-winter-energy-assessment-heating-costs-2026-10-25'],
            ['山东省消防救援局：《关于加强冬季火灾防控工作的通告》，2026年11月11日。', 'https://sd.119.gov.cn/art/2026/11/11/art_192759_8201.html'],
            ['人民网四川频道：《四川冕宁开展消防安全大排查大整治 防范化解重点场所火灾风险》，2026年11月14日。', 'http://sc.people.com.cn/n2/2026/1114/c407319-41751129.html'],
          ]
        : [
            ['An earlier article on this site about hotel security checks in Yunnan', 'https://www.marvelbros.com/en/knowledge/yunnan-hotel-security-rules-four-checks-2026-09-15'],
            ['How should a hotel general manager complete four security checks under Yunnan’s new rules for hotels, effective 1 October?', 'https://www.marvelbros.com/en/knowledge/yunnan-hotel-security-rules-four-checks-2026-09-15'],
            ['Hotel Occupancy Has Fallen. Why Has the Electricity Bill Not Followed?', 'https://www.marvelbros.com/en/lean/article/hotel-winter-energy-assessment-heating-costs-2026-10-25'],
            ['Shandong Provincial Fire and Rescue Department, “Notice on Strengthening Winter Fire Prevention and Control,” 11 November 2026.', 'https://sd.119.gov.cn/art/2026/11/11/art_192759_8201.html'],
            ['People’s Daily Online, Sichuan channel, “Mianning, Sichuan, Conducts Extensive Fire Safety Inspections and Rectification to Prevent and Mitigate Fire Risks at Key Venues,” 14 November 2026.', 'http://sc.people.com.cn/n2/2026/1114/c407319-41751129.html'],
          ]
      const originalReferenceUrls = isZh
        ? links.map(([, url]) => url)
        : [
            '',
            'https://www.marvelbros.com/zh/knowledge/yunnan-hotel-security-rules-four-checks-2026-09-15',
            'https://www.marvelbros.com/zh/lean/article/hotel-winter-energy-assessment-heating-costs-2026-10-25',
            'https://sd.119.gov.cn/art/2026/11/11/art_192759_8201.html',
            'http://sc.people.com.cn/n2/2026/1114/c407319-41751129.html',
          ]
      for (const [index, [label, url]] of links.entries()) {
        const reference = `${label}\n${originalReferenceUrls[index]}`
        text = text.includes(reference)
          ? text.replace(reference, `[${label}](${url})`)
          : text.replace(label, `[${label}](${url})`)
      }
      if (isZh) {
        for (const heading of [
          '冬季消防检查会查什么？',
          '为什么先查后场这四处？',
          '当场能改和限期整改怎么分？',
          '为什么说整改留证比自查更难？',
          '一条隐患的证据要留到什么程度？',
          '委托管理、特许加盟和业主自营，谁来签？',
          '怎样先试一轮，什么时候算做到了？',
          '这套方法管不到什么？',
          '延伸阅读',
        ]) {
          text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
        }
      }
      return text
    }
    if (slug === cashGuestsSlug && isZh) {
      let text = articleContent.startsWith(`${articleTitle}\n\n`)
        ? articleContent.slice(articleTitle.length + 2)
        : articleContent
      for (const heading of [
        '自助办理入住，为什么还要单独安排现金收付？',
        '现金接待这件事，酒店该把责任和权限交给谁？',
        '房费和按约收取的押金，怎样留下能核对的收付记录？',
        '款项已经确认，什么时候可以继续交付入住凭证？',
        '支付、核验或设备出故障，原安排要改哪一步？',
        '上线或减员前，业主怎样验收，什么情况下应先停下来？',
        '哪些情况不能直接照搬这套安排？',
      ]) {
        text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      }
      return text
    }
    if (slug === 'hotel-stored-value-card-refund-rules-2026-11-07' && isZh) {
      let text = articleContent.startsWith(`${articleTitle}\n\n`)
        ? articleContent.slice(articleTitle.length + 2)
        : articleContent
      for (const heading of [
        '酒店储值卡退款，先确认为什么退',
        '同一笔消费，退款原因会改变扣减',
        '赠送服务和利息，不能塞进余额一起算',
        '让另一人凭记录复算，而不是再问一次前台',
      ]) {
        text = text.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
      }
      return text
    }
    if (slug === aiGuestOpsPilotSlug) {
      return articleContent.startsWith(`${articleTitle}\n\n`)
        ? articleContent.slice(articleTitle.length + 2)
        : articleContent
    }
    const energyArticle = slug === 'hotel-energy-management-after-golden-week-2026-10-07'

    if (!energyArticle && slug !== 'hotel-orders-cash-shortage-operating-loan-2026-09-29') return articleContent
    const sectionTitles = energyArticle
      ? (isZh
          ? ['客人少了，设备未必跟着少开', '先调整运行，再讨论投入', '一份能落实到现场的运行调整单', '账单变小，还要解释为什么', '节能升级，应当同时守住服务']
          : ['Fewer guests do not necessarily mean less equipment running', 'Adjust operations before discussing investment', 'An operating adjustment sheet that can be used on site', 'A smaller bill still needs an explanation', 'Better energy management must also protect service'])
      : isZh
      ? ['订单多，为什么还会缺现金', '政策说了什么，没说什么', '借款前五问：把焦虑变成可核对的问题', '先走完这笔现金，再决定是否开口借款']
      : ['Why can bookings rise while cash runs short?', 'What the policy says—and does not say', 'Five questions before borrowing', 'Follow the cash before approaching a lender']
    let content = articleContent.startsWith(`${articleTitle}\n\n`)
      ? articleContent.slice(articleTitle.length + 2)
      : articleContent
    for (const heading of sectionTitles) {
      content = content.replace(`\n\n${heading}\n\n`, `\n\n## ${heading}\n\n`)
    }
    return content
  })()
  const articleUrl = `https://www.marvelbros.com/${lang}/lean/article/${slug}`
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: articleTitle,
    description: slug === cashGuestsSlug
      ? cashGuestsSeoDescription[isZh ? 'zh' : 'en']
      : isZh ? articleData.summaryZh : articleData.summaryEn,
    datePublished: articleData.date,
    dateModified: articleData.date,
    author: {
      '@type': 'Organization',
      '@id': 'https://www.marvelbros.com/#organization',
      name: isZh ? '迈创兄弟C&T' : 'MarvelBros C&T',
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://www.marvelbros.com/#organization',
      name: 'MarvelBros C&T',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.marvelbros.com/logo-new.png',
      },
    },
    mainEntityOfPage: articleUrl,
    url: articleUrl,
    inLanguage: isZh ? 'zh-CN' : 'en-US',
    articleSection: category ? (isZh ? category.zh : category.en) : articleData.category,
    keywords: slug === storedValueRefundSlug
      ? storedValueRefundKeywords[isZh ? 'zh' : 'en']
      : slug === 'hotel-winter-fire-inspection-rectification-evidence-2026-11-15'
        ? winterFireTags
        : slug === cashGuestsSlug
          ? cashGuestsKeywords[isZh ? 'zh' : 'en']
          : articleData.tags,
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isZh ? '首页' : 'Home',
        item: `https://www.marvelbros.com/${lang}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: isZh ? '管享精道' : 'Lean Insights',
        item: `https://www.marvelbros.com/${lang}/lean`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: articleTitle,
        item: articleUrl,
      },
    ],
  }
  const contentLines = articleContent.split('\n').map((line) => line.trim()).filter(Boolean)
  const faqStart = contentLines.findIndex((line) => /^(##\s*)?(常见问题|FAQ|Frequently Asked Questions)$/i.test(line))
  const faqJsonLd = faqStart >= 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: contentLines
          .slice(faqStart + 1)
          .reduce<Array<{ '@type': 'Question'; name: string; acceptedAnswer: { '@type': 'Answer'; text: string } }>>((items, line, index, source) => {
            const text = line.replace(/^#+\s*/, '')
            const next = source[index + 1]?.replace(/^#+\s*/, '')
            if (text.endsWith('？') || text.endsWith('?')) {
              items.push({
                '@type': 'Question',
                name: text,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: next || '',
                },
              })
            }
            return items
          }, [])
          .slice(0, 8),
      }
    : null

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c') }}
      />
      {faqJsonLd?.mainEntity.length ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
        />
      ) : null}
      {/* Header */}
      <div className="border-b border-[#e4ded4] bg-[#f1ede6] dark:border-white/10 dark:bg-[#101622]">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href={`/${lang}/lean`}
            className="mb-6 inline-flex items-center text-sm font-medium text-slate-600 transition-colors hover:text-[#8c6b39] dark:text-slate-300 dark:hover:text-[#dfbf86]"
          >
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            {ui.backToList}
          </Link>

          {/* Category & Tags */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {category && (
              <Badge
                className="border-0 text-white"
                style={{ backgroundColor: category.color }}
              >
                {isZh ? category.zh : category.en}
              </Badge>
            )}
            <Badge variant="outline" className="border-[#b08d57]/50 text-[#8c6b39] dark:border-[#c9a66b]/50 dark:text-[#dfbf86]">
              {ui.official}
            </Badge>
            {visibleTags.map((tag, i) => (
              <Badge key={i} variant="secondary" className="text-xs">
                <Tag className="mr-1 h-3 w-3" />
                {tag}
              </Badge>
            ))}
          </div>

          {/* Title */}
          <h1 className="mb-4 font-serif text-[28px] font-semibold leading-[1.3] tracking-tight text-[#0f172a] dark:text-white md:text-[38px]">
            {articleTitle}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#b08d57]" />
              {(slug === 'hotel-winter-fire-inspection-rectification-evidence-2026-11-15' || slug === cashGuestsSlug || slug === aiGuestOpsPilotSlug || slug === channelOutageGuardrailsSlug) && !isZh ? 'MarvelBros C&T' : articleData.author}
            </span>
            <time dateTime={articleData.date} className="flex items-center gap-1.5 tabular-nums">
              <Clock className="h-3.5 w-3.5 text-[#b08d57]" />
              {articleData.date}
            </time>
            <span className="ml-auto">
              {(isZh ? articleData.readTimeMinutesByLang?.zh : articleData.readTimeMinutesByLang?.en) ?? articleData.readTimeMinutes ?? articleData.readTime} {isZh ? '分钟阅读' : 'min read'}
            </span>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <article className="rounded-2xl border border-[#e4ded4] bg-card p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)] dark:border-white/10 sm:p-8 md:p-12">
          <div data-article-body className="min-w-0 [overflow-wrap:anywhere]"><ArticleMarkdown content={displayContent} lang={lang} /></div>
          <ArticleEngagementTracker articleSlug={slug} articleType="lean" />

          <aside className="my-10 grid gap-4 rounded-2xl border border-[#e4ded4] bg-[#f8f6f2] p-6 dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8c6b39] dark:text-[#c9a66b]">
                {isZh ? '结合您的酒店交流' : 'Related Advisory'}
              </p>
              <p className="mt-2 font-serif text-xl font-semibold text-[#0f172a] dark:text-white">
                {isZh ? '您的酒店也遇到同类经营难题？先做一次初步诊断。' : 'Facing a similar operating issue? Start with an initial diagnostic.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={`/${lang}/services`} className="inline-flex min-h-11 items-center rounded-full border border-[#d5cdc0] bg-white px-5 text-sm font-medium text-[#0f172a] hover:border-[#b08d57] hover:text-[#8c6b39] dark:border-white/15 dark:bg-[#131924] dark:text-slate-100">
                {isZh ? '查看服务清单' : 'View Services'}
              </Link>
              <Link href={`/${lang}/contact?type=diagnosis&article=${encodeURIComponent(slug)}`} className="inline-flex min-h-11 items-center rounded-full bg-[#0f172a] px-5 text-sm font-medium text-[#f8f6f2] hover:bg-[#b08d57] dark:bg-[#c9a66b] dark:text-[#0b0f17]">
                {isZh ? '预约初步诊断' : 'Book a Diagnostic'}
              </Link>
            </div>
          </aside>

          <ArticleComments slug={`lean/${slug}`} lang={lang} />
          <ArticleNeighbors lang={lang} path={`/lean/article/${slug}`} system="lean" />
          <NewsletterSubscribe lang={lang} />
        </article>
      </div>
    </div>
  )
}
