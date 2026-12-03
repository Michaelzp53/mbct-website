'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Check, CheckCircle, Copy, Loader2, Mail } from 'lucide-react'
import type { Dict } from '@/lib/dicts'
import { trackEvent } from '@/lib/analytics'
import { brandEmails } from '@/lib/brand'

// Third-party form backend (e.g. Formspree). Replace the empty placeholder
// with the real form endpoint once ready. The form no longer writes to any
// site-side database.
const FORM_ENDPOINT = '/api/contact'
const PRIMARY_EMAIL = brandEmails[0] || 'info@marvelbros.com'

function resolveDefaultService(contactType: string, services: string[], zh: boolean) {
  const type = contactType.toLowerCase()
  const pick = (...candidates: string[]) => services.find((service) => candidates.some((item) => service.includes(item))) || ''

  if (type.startsWith('ai-') || type.includes('ai')) {
    return pick('AI 信息平台', 'AI信息平台', 'AI Information') || (zh ? '酒店 AI 信息平台建设与内容托管' : services[1] || '')
  }
  if (type === 'diagnosis' || type === 'ops' || type === 'operation') {
    return pick('经营诊断', '诊断与改善', 'Operational diagnosis', 'Operating diagnosis') || services[0] || ''
  }
  if (type === 'plan' || type === 'investment' || type === 'feasibility') {
    return pick('可行性', 'Feasibility') || ''
  }
  if (type === 'opening' || type === 'pre-opening') {
    return pick('筹开', 'Pre-opening', '筹建') || ''
  }
  return ''
}

function readContactQuery(contactType?: string, article?: string) {
  if (contactType || article || typeof window === 'undefined') {
    return { type: contactType || 'general', article: article || '' }
  }
  const query = new URLSearchParams(window.location.search)
  return {
    type: query.get('type')?.slice(0, 80) || 'general',
    article: query.get('article')?.slice(0, 250) || '',
  }
}

export function ContactLeanNote({ lang }: { lang: string }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    setShow(new URLSearchParams(window.location.search).get('article') === 'lean-question')
  }, [])
  if (!show) return null
  const zh = lang === 'zh'
  return <p className="mt-4 text-base font-medium leading-7">{zh ? '这不是留言板，是诊断入口：写下你的酒店现状，我们按阶段回你一份判断。' : 'This is a diagnosis entry, not a message board. Write down the hotel’s current situation, and we will answer with a stage judgment.'}</p>
}

export function ContactForm({ dict, lang, contactType, article }: { dict: Dict; lang: string; contactType?: string; article?: string }) {
  const zh = lang === 'zh'
  const [type, setType] = useState(contactType || 'general')
  const [fromQuery, setFromQuery] = useState(article || '')
  useEffect(() => {
    const next = readContactQuery(contactType, article)
    setType(next.type)
    setFromQuery(next.article)
    const picked = resolveDefaultService(next.type, dict.contact.services, zh)
    if (picked) setForm((current) => ({ ...current, service: current.service || picked }))
  }, [contactType, article, dict.contact.services, zh])
  const submitting = useRef(false)
  const defaultService = useMemo(() => resolveDefaultService(type, dict.contact.services, zh), [type, dict.contact.services, zh])
  const [form, setForm] = useState({
    name: '',
    phone: '',
    projectStage: '',
    message: '',
    email: '',
    company: '',
    service: defaultService,
    location: '',
  })
  const [privacy, setPrivacy] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'draft' | 'error'>('idle')
  const [draftText, setDraftText] = useState('')
  const [draftMailto, setDraftMailto] = useState('')
  const [copiedDraft, setCopiedDraft] = useState(false)

  const inputClass = 'mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40'
  const update = (key: keyof typeof form, value: string) => setForm(current => ({ ...current, [key]: value }))
  const emailFallback = (
    <a className="font-medium underline" href={`mailto:${PRIMARY_EMAIL}`}>{PRIMARY_EMAIL}</a>
  )

  function buildSummaryText() {
    return [
      `${zh ? '称呼' : 'Name'}: ${form.name}`,
      `${zh ? '电话/微信' : 'Phone / WeChat'}: ${form.phone}`,
      `${zh ? '项目阶段' : 'Project stage'}: ${form.projectStage}`,
      form.email ? `${zh ? '邮箱' : 'Email'}: ${form.email}` : '',
      form.company ? `${zh ? '酒店/公司' : 'Hotel / Company'}: ${form.company}` : '',
      form.location ? `${zh ? '所在地' : 'Location'}: ${form.location}` : '',
      form.service ? `${zh ? '咨询类型' : 'Service'}: ${form.service}` : '',
      fromQuery ? `${zh ? '来源文章' : 'Article reference'}: ${fromQuery}` : '',
      `${zh ? '问题描述' : 'Question'}:\n${form.message}`,
    ].filter(Boolean).join('\n')
  }

  async function copyDraft() {
    if (!draftText) return
    await navigator.clipboard.writeText(draftText)
    setCopiedDraft(true)
    window.setTimeout(() => setCopiedDraft(false), 2500)
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!privacy || submitting.current) return
    submitting.current = true
    setStatus('loading')

    if (!FORM_ENDPOINT) {
      const body = buildSummaryText()
      const subject = zh
        ? `酒店项目咨询｜${form.projectStage || '初步诊断'} - ${form.name}`
        : `Hotel Advisory Inquiry | ${form.projectStage || 'Diagnostic'} - ${form.name}`
      const mailtoUrl = `mailto:${PRIMARY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setDraftText(body)
      setDraftMailto(mailtoUrl)
      setStatus('draft')
      submitting.current = false
      window.location.href = mailtoUrl
      return
    }

    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 20000)
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          ...form,
          service: form.service || (type.startsWith('ai-') ? (zh ? 'AI信息平台咨询' : 'AI information platform') : (zh ? '酒店经营交流' : 'Hotel advisory conversation')),
          message: [
            `${zh ? '项目阶段' : 'Project stage'}: ${form.projectStage}`,
            form.location ? `${zh ? '酒店所在地' : 'Hotel location'}: ${form.location}` : '',
            fromQuery ? `Article reference: ${fromQuery}` : '',
            `Contact type: ${type}`,
            form.message,
          ].filter(Boolean).join('\n'),
        }),
      })
      if (!response.ok) throw new Error('Not received')
      setStatus('success')
      trackEvent('contact_form_submit_success', {
        contact_type: type,
        from_article: fromQuery || undefined,
      })
    } catch {
      const body = buildSummaryText()
      const subject = zh
        ? `酒店项目咨询｜${form.projectStage || '初步诊断'} - ${form.name}`
        : `Hotel Advisory Inquiry | ${form.projectStage || 'Diagnostic'} - ${form.name}`
      setDraftText(body)
      setDraftMailto(`mailto:${PRIMARY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`)
      setStatus('draft')
      window.location.href = `mailto:${PRIMARY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    } finally {
      window.clearTimeout(timeout)
      submitting.current = false
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
      {status === 'success' ? (
        <div role="status" className="py-8 text-center">
          <CheckCircle className="mx-auto mb-4 h-12 w-12 text-green-600" />
          <h3 className="text-xl font-semibold">{zh ? '您的问题已收到' : 'Your enquiry has been received'}</h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{
            zh
              ? '咨询已进入我们的联系邮箱，我们会结合您提供的背景尽快与您交流。'
              : 'Your enquiry has been sent to our advisory mailbox. We will follow up using the context you provided.'
          }</p>
          <div className="mt-4 text-sm text-primary">{emailFallback}</div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {!FORM_ENDPOINT && (
            <div role="note" className="rounded-lg border border-amber-300/60 bg-amber-50/80 p-3.5 text-sm leading-6 text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200">
              {zh ? (
                <>
                  在线表单维护中：填写后点击提交将自动带入内容唤起邮件草稿，也可直接致电/微信 <a className="font-medium underline" href="tel:+8618941579333">+86 189 4157 9333</a> 或发邮件至 {emailFallback}。
                </>
              ) : (
                <>
                  Online form maintenance: submitting will prepare a pre-filled email draft with your details, or contact us directly at <a className="font-medium underline" href="tel:+8618941579333">+86 189 4157 9333</a> / {emailFallback}.
                </>
              )}
            </div>
          )}
          <p className="text-sm leading-7 text-muted-foreground">{zh ? '先填写四项信息，帮助我们理解您的问题。更详细的项目资料可以稍后交流。' : 'Start with four details so we can understand your question. Further project information can follow later.'}</p>
          {fromQuery && <p className="rounded-lg bg-primary/5 p-3 text-sm">{zh ? '本次咨询将附上您刚才阅读的文章或提问入口。' : 'The article or question entry point will be included with this enquiry.'}</p>}
          {status === 'draft' && (
            <div role="status" className="space-y-3 rounded-lg border border-amber-400/50 bg-amber-50/90 p-4 text-sm leading-6 text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/40 dark:text-amber-100">
              <p className="font-medium">
                {zh
                  ? '已为您生成咨询邮件草稿（填写内容仍保留在下方）。如未自动打开邮件客户端，请点击下方按钮发送或一键复制内容发至微信/邮箱：'
                  : 'Your pre-filled email draft is ready below. If your mail app did not open automatically, click below to open it or copy your inquiry text:'}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={draftMailto}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f172a] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#b08d57] dark:bg-[#c9a66b] dark:text-[#0b0f17]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{zh ? '打开邮件客户端发送' : 'Open Mail App'}</span>
                </a>
                <button
                  type="button"
                  onClick={copyDraft}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-600/40 bg-white px-3.5 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-100/60 dark:bg-transparent dark:text-amber-100"
                >
                  {copiedDraft ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedDraft ? (zh ? '已复制留言内容' : 'Copied') : (zh ? '一键复制留言内容' : 'Copy Inquiry Text')}</span>
                </button>
              </div>
            </div>
          )}
          {status === 'error' && <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm leading-7">
            {zh ? '暂时无法确认提交成功。您的填写内容仍保留在此，请稍后重试，或直接发邮件至 ' : 'We could not confirm receipt. Your details are still here. Retry later or email '}
            {emailFallback}
          </div>}
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-medium">{zh ? '您的称呼 *' : 'Your name *'}
              <input required autoComplete="name" maxLength={100} value={form.name} onChange={e => update('name', e.target.value)} className={inputClass} />
            </label>
            <label className="block text-sm font-medium">{zh ? '电话或微信 *' : 'Phone or WeChat *'}
              <input required autoComplete="tel" maxLength={50} value={form.phone} onChange={e => update('phone', e.target.value)} className={inputClass} />
            </label>
          </div>
          <label className="block text-sm font-medium">{zh ? '项目阶段 *' : 'Project stage *'}
            <select required value={form.projectStage} onChange={e => update('projectStage', e.target.value)} className={inputClass}>
              <option value="">{zh ? '请选择' : 'Select one'}</option>
              {(zh ? ['投前评估', '定位与设计', '筹建筹开', '在营改善', '改造与重塑', '学习与研究'] : ['Pre-investment', 'Positioning and design', 'Pre-opening', 'Operating improvement', 'Renovation', 'Learning and research']).map(stage => <option key={stage}>{stage}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">{zh ? '目前最想解决的问题 *' : 'What would you most like to resolve? *'}
            <textarea required rows={4} maxLength={8000} value={form.message} onChange={e => update('message', e.target.value)} placeholder={zh ? '例如：入住率提高了，但利润没有改善，应当从哪里开始检查？' : 'For example: occupancy improved but profit did not. Where should we start investigating?'} className={inputClass} />
          </label>
          <details className="rounded-lg border border-border p-4" open={Boolean(defaultService)}>
            <summary className="cursor-pointer text-sm font-medium">{zh ? '补充项目资料（选填）' : 'Add project details (optional)'}</summary>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-sm">{zh ? '联系邮箱' : 'Email'}<input type="email" autoComplete="email" maxLength={255} value={form.email} onChange={e => update('email', e.target.value)} className={inputClass} /></label>
              <label className="text-sm">{zh ? '酒店或公司名称' : 'Hotel or company'}<input maxLength={255} value={form.company} onChange={e => update('company', e.target.value)} className={inputClass} /></label>
              <label className="text-sm">{zh ? '酒店所在地' : 'Hotel location'}<input maxLength={100} value={form.location} onChange={e => update('location', e.target.value)} className={inputClass} /></label>
              <label className="text-sm">{dict.contact.form.service}<select value={form.service} onChange={e => update('service', e.target.value)} className={inputClass}><option value="">{zh ? '暂不确定' : 'Not sure yet'}</option>{dict.contact.services.map(service => <option key={service}>{service}</option>)}</select></label>
            </div>
          </details>
          <div className="flex items-start gap-3 text-sm leading-6">
            <input id="contact-privacy" required type="checkbox" checked={privacy} onChange={e => setPrivacy(e.target.checked)} className="mt-1 h-4 w-4 accent-amber-500" />
            <label htmlFor="contact-privacy">{dict.contact.form.privacy} <Link className="text-primary underline" href={`/${lang}/privacy`}>{zh ? '查看隐私政策' : 'Privacy policy'}</Link></label>
          </div>
          <button type="submit" disabled={!privacy || status === 'loading'} className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 font-semibold text-neutral-950 hover:bg-amber-400 disabled:opacity-50">
            {status === 'loading' && <Loader2 className="h-5 w-5 animate-spin" />}
            {status === 'loading'
              ? dict.contact.form.submitting
              : (!FORM_ENDPOINT ? (zh ? '生成咨询邮件草稿' : 'Prepare Inquiry Email') : (zh ? '提交问题' : 'Send enquiry'))}
          </button>
        </form>
      )}
    </div>
  )
}
