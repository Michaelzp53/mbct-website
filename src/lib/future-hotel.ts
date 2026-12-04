import fs from 'fs'
import path from 'path'

export interface FutureHotelLocaleContent {
  title: string
  summary: string
  content: string
  seoKeywords?: string[]
}

export interface FutureHotelEpisode {
  episode: number
  slug: string
  date: string
  wechatDate?: string
  author?: string
  readTimeMinutes: number
  readTimeMinutesByLang?: { zh?: number; en?: number }
  tags?: string[]
  zh: FutureHotelLocaleContent
  en: FutureHotelLocaleContent
}

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content', 'future-hotel')

export function getAllFutureHotelEpisodes(): FutureHotelEpisode[] {
  if (!fs.existsSync(CONTENT_DIR)) {
    return []
  }

  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith('.json') && !file.startsWith('_'))

  const episodes: FutureHotelEpisode[] = []

  for (const file of files) {
    const fullPath = path.join(CONTENT_DIR, file)
    try {
      const raw = fs.readFileSync(fullPath, 'utf-8')
      const parsed = JSON.parse(raw) as FutureHotelEpisode
      if (
        typeof parsed.episode === 'number' &&
        typeof parsed.slug === 'string' &&
        parsed.slug.trim() !== '' &&
        parsed.zh?.title &&
        parsed.en?.title
      ) {
        episodes.push(parsed)
      }
    } catch (err) {
      console.error(`[future-hotel] Failed to parse ${file}:`, err)
    }
  }

  return episodes.sort((a, b) => a.episode - b.episode)
}

function matchesFutureHotelSlug(episodeSlug: string, requested: string): boolean {
  if (episodeSlug === requested) return true
  const short = episodeSlug.replace(/^\d{3}-/, '')
  return short !== episodeSlug && short === requested
}

export function getFutureHotelEpisodeBySlug(slug: string): FutureHotelEpisode | undefined {
  return getAllFutureHotelEpisodes().find((ep) => matchesFutureHotelSlug(ep.slug, slug))
}

export function getFutureHotelNeighbors(slug: string): {
  prev: FutureHotelEpisode | undefined
  next: FutureHotelEpisode | undefined
} {
  const episodes = getAllFutureHotelEpisodes()
  const index = episodes.findIndex((ep) => matchesFutureHotelSlug(ep.slug, slug))
  if (index < 0) {
    return { prev: undefined, next: undefined }
  }
  return {
    prev: index > 0 ? episodes[index - 1] : undefined,
    next: index < episodes.length - 1 ? episodes[index + 1] : undefined,
  }
}

export function formatEpisodeNumber(episode: number): string {
  return String(episode).padStart(2, '0')
}

export function getEpisodeReadMinutes(episode: FutureHotelEpisode, lang: string): number {
  const byLang = episode.readTimeMinutesByLang
  if (lang === 'en' && typeof byLang?.en === 'number') return byLang.en
  if (lang !== 'en' && typeof byLang?.zh === 'number') return byLang.zh
  return episode.readTimeMinutes
}
