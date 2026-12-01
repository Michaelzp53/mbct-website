'use client'

import { useState } from 'react'
import { Check, Copy, ArrowRight, Mail } from 'lucide-react'
import { LIFECYCLE_STAGES } from '@/lib/lifecycle-stages'
import { brandEmails } from '@/lib/brand'

// Third-party form backend placeholder; replace with the real Formspree (or
// equivalent) endpoint once wired. No site-side database write.
const FORM_ENDPOINT = '/api/contact'
const PRIMARY_EMAIL = brandEmails[0] || 'info@marvelbros.com'

const stages = LIFECYCLE_STAGES.map((stage) => ({
  id: stage.caseStage,
  zh: stage.shortZh,
  en: stage.shortEn,
}))

export default function LightInquiryForm({ lang }: { lang: string }) {
  const isZh = lang !== 'en'
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'draft' | 'fail'>('idle')
  const [copied, setCopied] = useState(false)
  const [copiedDraft, setCopiedDraft] = useState(false)
  const [draftText, setDraftText] = useState('')
  const [draftMailto, setDraftMailto] = useState('')
  const [selectedStage, setSelectedStage] = useState<string>(stages[0]?.id ?? 'investment')

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const contact = String(form.get('contact') || '').trim()
    const stage = String(form.get('stage') || selectedStage).trim()
    const concern = String(form.get('concern') || '').trim()
    if (!contact || !stage || !concern) return
    const stageLabel = stages.find((item) => item.id === stage)?.[isZh ? 'zh' : 'en'] || stage

    if (!FORM_ENDPOINT) {
      const body = [
        `${isZh ? '酒店当前阶段' : 'Hotel Stage'}: ${stageLabel}`,
        `${isZh ? '称呼与联系方式' : 'Name & Contact'}: ${contact}`,
        `${isZh ? '核心困扰' : 'Key Challenge'}:\n${concern}`,
      ].join('\n')
      const subject = isZh
        ? `首页快速诊断｜${stageLabel} - ${contact.slice(0, 40)}`
        : `Initial Hotel Diagnostic | ${stageLabel} - ${contact.slice(0, 40)}`
      const mailtoUrl = `mailto:${PRIMARY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setDraftText(body)
      setDraftMailto(mailtoUrl)
      setStatus('draft')
      window.location.href = mailtoUrl
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: contact.slice(0, 100),
          phone: contact.slice(0, 50),
          email: '',
          company: '',
          service: `首页轻表单｜${stageLabel}`.slice(0, 255),
          message: concern.slice(0, 10000),
        }),
      })
      setStatus(response.ok ? 'ok' : 'fail')
    } catch {
      setStatus('fail')
    }
  }

  async function copyPhone() {
    await navigator.clipboard.writeText('+86 189 4157 9333')
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  async function copyDraft() {
    if (!draftText) return
    await navigator.clipboard.writeText(draftText)
    setCopiedDraft(true)
    setTimeout(() => setCopiedDraft(false), 2500)
  }

  return (
    <div className="rounded-2xl border border-[#e4ded4] bg-white p-6 shadow-[0_12px_36px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-[#131924] sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#efeae2] pb-5 dark:border-white/10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8c6b39] dark:text-[#c9a66b]">
            {isZh ? '快速项目诊断表单' : 'INITIAL PROJECT DIAGNOSTIC'}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {isZh ? '提交后我们将先做初步研判，再与您预约深度沟通时间。' : 'Share your stage and key challenge for an initial advisory review.'}
          </p>
        </div>
        <button
          type="button"
          onClick={copyPhone}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#dfd8cc] bg-[#f8f6f2] px-4 text-xs font-medium text-[#0f172a] transition-colors hover:border-[#b08d57] hover:text-[#b08d57] dark:border-white/15 dark:bg-[#0b0f17] dark:text-slate-200 dark:hover:border-[#c9a66b]"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? (isZh ? '已复制号码' : 'Copied') : (isZh ? '复制微信/手机号' : 'Copy Phone / WeChat')}</span>
        </button>
      </div>

      {!FORM_ENDPOINT && (
        <p role="note" className="mb-5 rounded-lg border border-amber-300/60 bg-amber-50/80 px-3.5 py-2.5 text-xs leading-6 text-amber-950 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-200">
          {isZh ? (
            <>
              在线表单维护中：填写后点击按钮将自动生成预设邮件草稿，也可直接致电/微信 +86 189 4157 9333 或发邮件至{' '}
              <a className="font-medium underline" href={`mailto:${PRIMARY_EMAIL}`}>{PRIMARY_EMAIL}</a>。
            </>
          ) : (
            <>
              Online form maintenance: submitting prepares a pre-filled email draft, or contact +86 189 4157 9333 /{' '}
              <a className="font-medium underline" href={`mailto:${PRIMARY_EMAIL}`}>{PRIMARY_EMAIL}</a> directly.
            </>
          )}
        </p>
      )}

      <form onSubmit={onSubmit} className="grid gap-5" data-source="首页轻表单">
        <fieldset className="grid gap-2.5">
          <legend className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-600 dark:text-slate-300">
            {isZh ? '酒店当前所处阶段' : 'Current Hotel Stage'}
          </legend>
          <div className="flex flex-wrap gap-2">
            {stages.map((item) => {
              const active = selectedStage === item.id
              return (
                <label
                  key={item.id}
                  className={`inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                    active
                      ? 'border-[#0f172a] bg-[#0f172a] text-[#f8f6f2] dark:border-[#c9a66b] dark:bg-[#c9a66b] dark:text-[#0b0f17]'
                      : 'border-[#dfd8cc] bg-[#f8f6f2] text-slate-700 hover:border-[#b08d57] dark:border-white/15 dark:bg-[#0b0f17] dark:text-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="stage"
                    value={item.id}
                    checked={active}
                    onChange={() => setSelectedStage(item.id)}
                    required
                    className="sr-only"
                  />
                  {isZh ? item.zh : item.en}
                </label>
              )
            })}
          </div>
        </fieldset>

        <label className="grid gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-slate-600 dark:text-slate-300">
          {isZh ? '称呼与联系方式' : 'Name & Contact (Phone / WeChat / Email)'}
          <input
            name="contact"
            required
            maxLength={100}
            placeholder={isZh ? '例如：张先生 · 138xxxx8888' : 'e.g., Alex Chen · +86 138xxxx8888'}
            className="min-h-11 rounded-lg border border-[#dfd8cc] bg-[#f8f6f2] px-3.5 text-sm font-normal text-[#0f172a] outline-none transition-colors focus:border-[#b08d57] dark:border-white/15 dark:bg-[#0b0f17] dark:text-slate-100 dark:focus:border-[#c9a66b]"
          />
        </label>

        <label className="grid gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-slate-600 dark:text-slate-300">
          {isZh ? '一句话核心困扰' : 'Key Challenge in One Sentence'}
          <textarea
            name="concern"
            required
            maxLength={1000}
            rows={3}
            placeholder={isZh ? '例如：存量酒店出租率稳定但 GOP 持续承压，评估经营改善或换牌改造...' : 'e.g., Stable occupancy but declining GOP over two quarters; assessing turnaround vs. rebranding...'}
            className="rounded-lg border border-[#dfd8cc] bg-[#f8f6f2] px-3.5 py-2.5 text-sm font-normal text-[#0f172a] outline-none transition-colors focus:border-[#b08d57] dark:border-white/15 dark:bg-[#0b0f17] dark:text-slate-100 dark:focus:border-[#c9a66b]"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isZh ? '严格保密您的项目与财务信息' : 'All project details are kept strictly confidential.'}
          </p>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#0f172a] px-6 text-sm font-medium text-[#f8f6f2] transition-all hover:bg-[#b08d57] hover:text-white disabled:opacity-60 dark:bg-[#c9a66b] dark:text-[#0b0f17] dark:hover:bg-[#dfbf86]"
          >
            <span>
              {status === 'sending'
                ? (isZh ? '提交中...' : 'Sending...')
                : (!FORM_ENDPOINT ? (isZh ? '生成诊断邮件草稿' : 'Prepare Diagnostic Email') : (isZh ? '提交初步诊断需求' : 'Request Diagnostic'))}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {status === 'ok' && (
          <p className="rounded-lg bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
            {isZh ? '已收到您的需求。我们会先做初步研判，再与您预约沟通时间。' : 'Received. Our senior advisers will review your inquiry and schedule a conversation.'}
          </p>
        )}
        {status === 'draft' && (
          <div role="status" className="space-y-2.5 rounded-lg border border-amber-400/50 bg-amber-50/90 px-3.5 py-3 text-xs leading-6 text-amber-950 dark:border-amber-500/35 dark:bg-amber-950/40 dark:text-amber-100">
            <p className="font-medium">
              {isZh
                ? '已为您生成诊断邮件草稿。如未自动打开邮件客户端，请点击下方发送或复制内容发至微信/邮箱：'
                : 'Your pre-filled diagnostic email draft is ready. Open it below or copy the text to send via email/WeChat:'}
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={draftMailto}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-3.5 py-1.5 font-medium text-white hover:bg-[#b08d57] dark:bg-[#c9a66b] dark:text-[#0b0f17]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{isZh ? '打开邮件客户端发送' : 'Open Mail App'}</span>
              </a>
              <button
                type="button"
                onClick={copyDraft}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-600/40 bg-white px-3.5 py-1.5 font-medium text-amber-950 hover:bg-amber-100/60 dark:bg-transparent dark:text-amber-100"
              >
                {copiedDraft ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedDraft ? (isZh ? '已复制内容' : 'Copied') : (isZh ? '一键复制内容' : 'Copy Text')}</span>
              </button>
            </div>
          </div>
        )}
        {status === 'fail' && (
          <p className="rounded-lg bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
            {isZh ? '提交未成功，请直接致电/微信 +86 189 4157 9333，或发邮件至 ' : 'Submission failed. Please contact +86 189 4157 9333 directly, or email '}
            <a className="underline" href={`mailto:${PRIMARY_EMAIL}`}>{PRIMARY_EMAIL}</a>
          </p>
        )}
      </form>
    </div>
  )
}
