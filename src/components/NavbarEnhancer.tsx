'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

interface LanguageSwitchLinkProps {
  lang: string
  className: string
  children: React.ReactNode
}

/**
 * SSR renders a working /en or /zh link even with JS disabled.
 * On the client, it upgrades href to the matching path in the other language
 * and preserves query/hash on click.
 */
export function LanguageSwitchLink({ lang, className, children }: LanguageSwitchLinkProps) {
  const isZh = lang === 'zh'
  const otherLang = isZh ? 'en' : 'zh'
  const pathname = usePathname()
  const languageHref = pathname
    ? pathname.replace(/^\/(zh|en)(?=\/|$)/, `/${otherLang}`)
    : `/${otherLang}`

  return (
    <a
      href={languageHref}
      onClick={(event) => {
        event.currentTarget.href = `${languageHref}${window.location.search}${window.location.hash}`
      }}
      hrefLang={otherLang}
      aria-label={isZh ? 'Read this page in English' : '以中文阅读本页'}
      className={className}
    >
      {children}
    </a>
  )
}

/** Closes the native mobile popover and blurs focused header items after soft navigation. */
export function NavbarRouteCloser() {
  const pathname = usePathname()

  useEffect(() => {
    const menu = document.getElementById('mobile-navigation')
    if (menu?.matches(':popover-open')) menu.hidePopover()
    const active = document.activeElement
    if (active instanceof HTMLElement && active.closest('header')) active.blur()
  }, [pathname])

  return null
}
