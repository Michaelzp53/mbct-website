export type PrimaryTopic =
  | 'investment'
  | 'hotel-opening'
  | 'operations'
  | 'revenue'
  | 'cost'
  | 'marketing'
  | 'distribution'
  | 'renovation'
  | 'team'
  | 'governance'
  | 'ai-search'
  | 'cultural-tourism'
  | 'silver-economy'

export type KnowledgeLike = {
  title: string
  titleEn?: string
  slug?: string
  summary?: string
  summaryEn?: string
  firstLine?: string
  tag?: string
}

export const topicOrder: PrimaryTopic[] = [
  'investment',
  'hotel-opening',
  'operations',
  'revenue',
  'cost',
  'marketing',
  'distribution',
  'renovation',
  'team',
  'governance',
  'ai-search',
  'cultural-tourism',
  'silver-economy',
]

const topicKeywords: Array<[PrimaryTopic, RegExp]> = [
  ['silver-economy', /银发|适老|养老|长者|\b(silver economy|senior travelers?|older travelers?|age-friendly)\b/iu],
  ['cultural-tourism', /非遗|文旅|在地文化|文化旅游|研学|\b(cultural tourism|local heritage|cultural heritage|educational travel)\b/iu],
  ['governance', /经营治理|目标传递|业主.{0,12}(总经理|团队|管理公司)|管理公司.{0,12}(单店|业主|总经理)|组织变革|hotel governance|operating governance|owner.{0,30}(general manager|management team|operator)|management company.{0,30}(property|owner|general manager)|organizational change/iu],
  ['ai-search', /ai\s*(搜索|可见)|ai search|ai visibility|\bgeo\b|information platform|信息平台/iu],
  ['hotel-opening', /筹开|筹建|开业|\b(pre-opening|opening budget|hotel opening)\b/iu],
  ['investment', /投资|可行性|融资|品牌选择|加盟|\b(investments?|feasibility|financing|franchis\w*)\b/iu],
  ['renovation', /改造|焕新|翻新|重塑|\b(renovations?|renewal|reposition\w*)\b/iu],
  ['cost', /成本|人工(?!智能)|能耗|采购|人效|降本|\b(costs?|labor|labour|efficiency|energy)\b/iu],
  ['team', /团队|组织|岗位|排班|培训|绩效|交接|\b(teams?|staff|organization|training|handover)\b/iu],
  ['distribution', /渠道|直订|分销|\b(otas?|distribution|direct bookings?|channels?)\b/iu],
  ['revenue', /收益|房价|报价|利润|\b(revpar|adr|revenue|rates?|pricing|profits?)\b/iu],
  ['marketing', /获客|市场|推广|会员|客人|营销|搜索|\b(marketing|acquisition|guest awareness|members?)\b/iu],
  ['operations', /经营|运营|服务|投诉|客房|入住|体验|住客|非遗|\b(operations?|operating|services?|occupancy|reviews?)\b/iu],
]

export function getPrimaryTopic(article: KnowledgeLike): PrimaryTopic {
  // Classify the subject before incidental terms in the summary.
  const title = article.title
  if (title === "品牌合同快到期，续约、换牌还是独立经营？酒店业主该怎样决策？") return 'investment'
  if (title === "收购酒店前，怎样判断账面利润能否持续？") return 'investment'
  if (title === "酒店出售，一次付清和分期付款的报价怎样比较？") return 'investment'
  if (title === "买下一家在营酒店前，哪些物业问题应先于收益测算核实？") return 'investment'
  if (title === "旧楼改做酒店，新政说“可保持原土地用途”，业主还要过哪几道关？") return 'investment'
  if (title === "租赁物业做酒店，剩余租期怎样约束回本和估值？") return 'investment'
  if (title === "五部门要发展绿色酒店，单体酒店先做哪几项节能改造才算得过账？") return 'investment'
  if (title === "酒店准备出售，先整理哪一份买方能复核的数据室？") return 'investment'
  if (title === "酒店出售前还要不要改造？先比较三种出售准备方案") return 'investment'
  if (title === "酒店要不要装充电桩？先看住客停车多久、车位够不够") return 'investment'
  if (title === "轻资产酒店集团扩张，争取合同的资金该投向哪里？") return 'investment'
  if (title === "酒店收购一票否决信号：尽调出现哪四类硬伤必须立即放弃交易") return 'investment'
  if (title === "酒店收购估值：翻牌改造前必须核清的五项隐性负债") return 'investment'
  if (title === "酒店投后治理怎么落地：交割后业主先管住哪三项权力？") return 'governance'
  if (title === "从 RevPAR 到 GOPPAR：酒店精益经营管理的三张利润流失体检表") return 'operations'
  if (title === "酒店收购底价怎么定：从验真现金流倒推买方最高出价与撤退线") return 'investment'
  if (title === "酒店借持有型ABS退出怎么定价：金茂深圳JW万豪底价成交的三个信号") return 'investment'
  if (title === "账面营收涨了，年底落袋没多？2027 酒店业主必核的六笔“扣款账”") return 'operations'
  if (title === "酒店餐饮，该自营还是外包") return 'operations'
  if (title === "酒店早餐含在房价里，账应该怎么拆") return 'operations'
  if (title === "酒店宴会，这场会该不该接") return 'operations'
  if (title === "酒店餐厅，继续对外营业还是只服务住客") return 'operations'
  if (title === "酒店餐饮原料损耗从哪一环查起") return 'operations'
  if (title === "酒店餐饮菜单，先砍哪一类菜") return 'operations'
  if (title === "酒店餐饮外包以后，业主每月该看哪张表") return 'operations'
  if (/酒店AI不是PPT|hotel ai is not a slide deck|hotel-ai-implementation-operating-loop/iu.test(`${title} ${article.slug || ''}`)) return 'operations'
  const titleMatch = topicKeywords.find(([, pattern]) => pattern.test(title))
  if (titleMatch) return titleMatch[0]
  const englishMatch = topicKeywords.find(([, pattern]) => pattern.test(article.titleEn || ''))
  if (englishMatch) return englishMatch[0]
  const source = [article.summary, article.summaryEn, article.firstLine, article.tag]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  return topicKeywords.find(([, pattern]) => pattern.test(source))?.[0] ?? 'operations'
}

export function getTopicCopy(topic: PrimaryTopic, isZh: boolean) {
  const copy = {
    'cultural-tourism': {
      title: ['酒店如何融入在地文化', 'Hotels and local culture'],
      description: ['把文化资源转化为有内容、可交付的住客体验。', 'Turn cultural resources into meaningful, deliverable guest experiences.'],
      hub: ['酒店与文旅融合', 'Hotels and cultural tourism'],
      href: '/knowledge/category/hotel-cultural-tourism',
      contact: ['正在策划酒店文化体验？', 'Planning a cultural experience at your hotel?'],
      contactHref: '/contact?type=diagnosis',
    },
    'silver-economy': {
      title: ['酒店怎样服务银发客群', 'Serving older travelers'],
      description: ['从适老设施、服务流程与旅居产品理解银发需求。', 'Address older travelers’ needs through age-friendly facilities, service, and extended-stay products.'],
      hub: ['酒店与银发经济', 'Hotels and the silver economy'],
      href: '/knowledge/category/hotel-silver-economy',
      contact: ['想改善银发客人的入住体验？', 'Improving the stay for older guests?'],
      contactHref: '/contact?type=diagnosis',
    },
    investment: {
      title: ['准备投资酒店', 'Hotel investment decisions'],
      description: ['项目值不值得投、品牌怎么选、回报与风险怎么判断。', 'Assess project viability, brand choice, returns, and risk.'],
      hub: ['酒店投资判断框架', 'Hotel investment framework'],
      href: '/hotel-investment',
      contact: ['正在判断一个酒店项目？', 'Assessing a hotel project?'],
      contactHref: '/contact?type=plan',
    },
    'hotel-opening': {
      title: ['酒店正在筹开', 'Hotel pre-opening'],
      description: ['预算、工程接口、团队与开业节奏如何控制。', 'Control budget, operating interfaces, teams, and opening readiness.'],
      hub: ['筹开风险检查框架', 'Pre-opening risk checklist'],
      href: '/hotel-opening',
      contact: ['酒店正在筹开？', 'Preparing to open a hotel?'],
      contactHref: '/contact?type=plan',
    },
    operations: {
      title: ['酒店经营诊断', 'Hotel operating diagnosis'],
      description: ['从服务、流程与经营数据判断真正的瓶颈。', 'Find the real bottleneck across service, process, and operating data.'],
      hub: ['经营诊断方法', 'Operating diagnosis method'],
      href: '/hotel-operation-improvement',
      contact: ['经营动作很多，结果却不稳定？', 'Lots of activity, but unstable results?'],
      contactHref: '/contact?type=diagnosis',
    },
    revenue: {
      title: ['入住率不低但利润不好', 'Revenue and rate decisions'],
      description: ['从房价、RevPAR、渠道与成本看真正原因。', 'Read rate, RevPAR, channel, and cost together.'],
      hub: ['收益与房价判断方法', 'Revenue and rate framework'],
      href: '/hotel-operation-improvement',
      contact: ['入住率不错，但利润没有留下？', 'Occupancy is healthy, but profit is not?'],
      contactHref: '/contact?type=diagnosis',
    },
    cost: {
      title: ['成本越来越高', 'Cost and efficiency'],
      description: ['人工、能耗、采购和隐性服务成本怎么管。', 'Manage labor, energy, procurement, and hidden service cost.'],
      hub: ['成本与效率专题', 'Cost and efficiency framework'],
      href: '/hotel-operation-improvement',
      contact: ['成本越来越高，不确定先动哪里？', 'Costs are rising, but where should you start?'],
      contactHref: '/contact?type=diagnosis',
    },
    marketing: {
      title: ['酒店怎么获得更多客户', 'Market and guest acquisition'],
      description: ['内容、会员、产品表达与需求承接如何连起来。', 'Connect content, membership, product clarity, and demand capture.'],
      hub: ['市场与获客方法', 'Market and acquisition method'],
      href: '/hotel-operation-improvement',
      contact: ['客房卖不动，先判断是哪一段出了问题。', 'Rooms are not selling. First locate the broken step.'],
      contactHref: '/contact?type=diagnosis',
    },
    distribution: {
      title: ['OTA与渠道', 'OTA and distribution'],
      description: ['直订、OTA与渠道成本应该怎样一起判断。', 'Assess direct booking, OTAs, and channel cost together.'],
      hub: ['渠道与直订判断方法', 'Distribution and direct-booking method'],
      href: '/hotel-operation-improvement',
      contact: ['渠道订单多，但不确定利润留在哪里？', 'Orders are coming in, but where is the profit going?'],
      contactHref: '/contact?type=diagnosis',
    },
    renovation: {
      title: ['老酒店准备改造', 'Hotel renovation'],
      description: ['改什么、投多少钱、多久回本。', 'Decide what to change, what to invest, and how to judge payback.'],
      hub: ['酒店改造判断框架', 'Renovation decision framework'],
      href: '/hotel-investment',
      contact: ['老酒店准备改造？', 'Preparing to renovate an existing hotel?'],
      contactHref: '/contact?type=plan',
    },
    team: {
      title: ['团队很忙但效率不高', 'Team and organization'],
      description: ['从组织、流程、岗位和管理机制找到问题。', 'Find the issue in organization, process, roles, and management cadence.'],
      hub: ['团队与组织管理方法', 'Team and organization method'],
      href: '/hotel-operation-improvement',
      contact: ['团队很忙，但服务和效率没有改善？', 'The team is busy, but service and efficiency are not improving?'],
      contactHref: '/contact?type=diagnosis',
    },
    governance: {
      title: ['业主与经营团队', 'Owners and hotel management teams'],
      description: ['把业主目标翻译成经营变量，减少管理公司、总经理与部门之间的目标传递损耗。', 'Translate owner objectives into operating variables and reduce execution loss across owners, operators, general managers, and departments.'],
      hub: ['酒店经营治理方法', 'Hotel operating governance'],
      href: '/knowledge?topic=governance#topic-results',
      contact: ['目标说清了，结果为什么仍然没有发生？', 'The goal was clear, so why did the result still fail to materialize?'],
      contactHref: '/contact?type=diagnosis',
    },
    'ai-search': {
      title: ['线上获客与渠道变化', 'Digital acquisition and channel change'],
      description: ['判断官网内容、新搜索入口与客户承接怎样影响有效咨询和直订。', 'Assess how website content, new discovery paths, and lead handling affect qualified enquiries and direct bookings.'],
      hub: ['线上获客与信息承接专题', 'Digital acquisition and information hub'],
      href: '/topics/ai-hotel-growth',
      contact: ['酒店在新搜索入口里几乎看不到？', 'Is the hotel hard to find in new search entry points?'],
      contactHref: '/contact?type=ai-website-audit',
    },
  } satisfies Record<PrimaryTopic, { title: [string, string]; description: [string, string]; hub: [string, string]; href: string; contact: [string, string]; contactHref: string }>

  const item = copy[topic]
  const index = isZh ? 0 : 1
  return {
    ...item,
    title: item.title[index],
    description: item.description[index],
    hub: item.hub[index],
    contact: item.contact[index],
  }
}

// Editorial entry points answer the displayed question; full topic results remain automatic.
export const topicSelections: Partial<Record<PrimaryTopic, string[]>> = {
  revenue: ['revpar-recovery-three-tracks-2026-05-20', 'urban-business-hotel-more-orders-less-profit-2026-07-03', 'meeting-group-revenue-not-profit-2026-09-12'],
  operations: ['hotel-diagnosis-five-blind-spots-2026-06-15', 'renovation-operating-diagnosis-2026-06-05', 'hotel-ai-implementation-operating-loop-2026-09-05'],
  cost: ['hotel-labor-cost-restructuring-2026', 'hotel-supplier-switchability-test-2026-09-19'],
  renovation: ['renovation-operating-diagnosis-2026-06-05', 'hotel-renovation-asset-repricing-2026-08-21', 'accessibility-hotel-renovation-priority-2026-09-03'],
  team: ['hotel-general-manager-team-building-2026-05-22', 'owner-opportunity-goal-translation-2026-08-11'],
}

export function selectTopicArticles<T extends KnowledgeLike & { date: string }>(articles: T[], topic: PrimaryTopic): T[] {
  const pinned = topicSelections[topic]
  if (pinned) return pinned.flatMap(slug => {
    const article = articles.find(item => item.slug === slug)
    return article ? [article] : []
  })
  return articles.filter(article => getPrimaryTopic(article) === topic)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3)
}
