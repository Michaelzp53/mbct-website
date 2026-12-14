import { brand, brandEmails, organizationId, lifecycleServices } from '@/lib/brand'
import { defaultOgImages } from '@/lib/seo'
import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/ThemeProvider'
import PageViewTracker from '@/components/analytics/PageViewTracker'
import '@/app/globals.css'

export const siteMetadata: Metadata = {
  metadataBase: new URL('https://www.marvelbros.com'),
  title: {
    template: '%s | 迈创兄弟C&T',
    default: '迈创兄弟C&T｜酒店经营知识、行业洞察与实战方法',
  },
  description: brand.zh.description,
  authors: [{ name: '迈创兄弟C&T' }],
  openGraph: {
    type: 'website',
    siteName: '迈创兄弟C&T',
    locale: 'zh_CN',
    images: defaultOgImages,
  },
  twitter: {
    card: 'summary_large_image',
    images: [defaultOgImages[0].url],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    'baidu-site-verification': 'codeva-gQwRux4oUu',
  },
}

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-DWV89MEG50'
const GA_DISABLED = process.env.NEXT_PUBLIC_DISABLE_GA === '1'
const gaInlineBootstrap =
  !GA_DISABLED && GA_ID
    ? `window.__mbctGaInline=!0;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.__mbctGaScheduled=!0;gtag("js",new Date());gtag("config",${JSON.stringify(GA_ID)},{send_page_view:!1,cookie_flags:"SameSite=None;Secure",transport_type:"beacon"});(function(){var s=document.createElement("script");s.async=!0;s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(${JSON.stringify(GA_ID)});document.head.appendChild(s)})();`
    : ''

export default function RootDocument({ children, lang = 'zh-CN' }: { children: React.ReactNode; lang?: string }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: 'MarvelBros C&T',
    alternateName: ['迈创兄弟C&T', 'MarvelBros C&T'],
    url: 'https://www.marvelbros.com',
    logo: 'https://www.marvelbros.com/logo-new.png',
    email: [...brandEmails],
    telephone: '+86-189-4157-9333',
    description: lang.startsWith('zh') ? brand.zh.description : brand.en.description,
    knowsAbout: [
      '酒店投资咨询',
      '酒店筹建筹开',
      '酒店经营诊断',
      '酒店经营改善',
      '酒店收益管理',
      '酒店市场获客',
      'Hotel investment consulting',
      'Hotel pre-opening management',
      'Hotel operational diagnosis',
      'Hotel operations improvement',
      'Hotel revenue management',
      'Hotel market acquisition',
    ],
    hasOfferCatalog: { '@type': 'OfferCatalog', name: lang.startsWith('zh') ? brand.zh.services : brand.en.services, itemListElement: lifecycleServices.map(service => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `https://www.marvelbros.com/${lang.startsWith('zh') ? 'zh' : 'en'}/services#${service.slug}`, name: lang.startsWith('zh') ? service.zh : service.en, provider: { '@id': organizationId } } })) },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+86-189-4157-9333',
      contactType: 'customer service',
      email: [...brandEmails],
      availableLanguage: ['Chinese', 'English'],
      areaServed: 'CN',
    },
  }

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://www.marvelbros.com/#website',
    url: 'https://www.marvelbros.com',
    name: 'MarvelBros C&T',
    alternateName: '迈创兄弟C&T',
    publisher: {
      '@id': 'https://www.marvelbros.com/#organization',
    },
    inLanguage: ['zh-CN', 'en-US'],
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `https://www.marvelbros.com/${lang.startsWith('zh') ? 'zh' : 'en'}/knowledge?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <html lang={lang} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {gaInlineBootstrap ? (
          <script
            data-mbct-ga="inline-bootstrap"
            dangerouslySetInnerHTML={{ __html: gaInlineBootstrap }}
          />
        ) : null}
      </head>
      <body className="font-sans antialiased">
        <script
          id="organization-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          id="website-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <svg
          className="hidden"
          aria-hidden="true"
          dangerouslySetInnerHTML={{
            __html:
              '<symbol id="i-ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></symbol>' +
              '<symbol id="i-aur" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10M7 17 17 7"/></symbol>' +
              '<symbol id="i-cd" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></symbol>' +
              '<symbol id="i-cu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></symbol>' +
              '<symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>' +
              '<symbol id="i-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></symbol>' +
              '<symbol id="i-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/></symbol>' +
              '<symbol id="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></symbol>' +
              '<symbol id="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></symbol>' +
              '<symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></symbol>' +
              '<symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></symbol>' +
              '<symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></symbol>' +
              '<symbol id="i-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></symbol>',
          }}
        />
        <ThemeProvider>
          <PageViewTracker />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
