'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { trackEvent } from '@/lib/analytics'

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-DWV89MEG50'
const GA_DISABLED = process.env.NEXT_PUBLIC_DISABLE_GA === '1'

type GaWindow = Window & {
  dataLayer?: unknown[]
  __mbctGaScheduled?: boolean
}

/** Loads GA4 only after the page is idle so blocked GTM never delays load in mainland China. */
function scheduleDeferredGa() {
  const win = window as GaWindow
  if (GA_DISABLED || !GA_ID || win.__mbctGaScheduled) return
  win.__mbctGaScheduled = true

  const loadGa = () => {
    win.dataLayer = win.dataLayer || []
    const pushArgs = (...args: unknown[]) => {
      win.dataLayer?.push(args)
    }
    ;(win as unknown as { gtag: (...args: unknown[]) => void }).gtag = pushArgs
    pushArgs('js', new Date())
    pushArgs('config', GA_ID, {
      send_page_view: false,
      cookie_flags: 'SameSite=None;Secure',
      transport_type: 'beacon',
    })
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
    document.head.appendChild(script)
  }

  const runWhenIdle = () => {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(loadGa, { timeout: 4000 })
    } else {
      setTimeout(loadGa, 2500)
    }
  }

  if (document.readyState === 'complete') {
    runWhenIdle()
  } else {
    window.addEventListener('load', runWhenIdle, { once: true })
  }
}

/** Sends one GA4 page_view for each real App Router navigation. */
export default function PageViewTracker() {
  const pathname = usePathname()

  useEffect(() => {
    scheduleDeferredGa()
  }, [])

  useEffect(() => {
    trackEvent('page_view', {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    })
    if (/^\/(zh|en)\/contact$/.test(pathname)) {
      trackEvent('contact_page_visit', { page_path: pathname })
    }
  }, [pathname])

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest('a[href]')
      if (!link) return
      const href = link.getAttribute('href') || ''
      // Track intent only; never send the visitor's phone, email, or message.
      if (href.startsWith('tel:')) trackEvent('phone_click', { page_path: window.location.pathname })
      else if (href.startsWith('mailto:')) trackEvent('email_click', { page_path: window.location.pathname })
      else {
        const url = new URL(href, window.location.href)
        if (url.origin === window.location.origin && /^\/(zh|en)\/contact$/.test(url.pathname)) {
          trackEvent('contact_link_click', { page_path: window.location.pathname, contact_type: url.searchParams.get('type')?.slice(0, 80) || 'general' })
        }
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
