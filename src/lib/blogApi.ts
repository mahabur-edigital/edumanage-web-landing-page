import { apiOrigin } from '../data/siteSettings'

// The blog's articles, from the IEMS API (Super Admin → Landing page → Blog).

export type CoverStyle = 'navy' | 'orange' | 'blue' | 'green'

export interface PostItem {
  slug: string
  title: string
  topic: string
  /** Null when the article has no summary. */
  summary: string | null
  readMinutes: number
  coverStyle: CoverStyle
  /** A path on the API, or null when the article uses its cover style. */
  coverImage: string | null
}

export interface Post extends PostItem {
  bodyHtml: string
  more: PostItem[]
}

export type Loaded<T> = { state: 'ok'; data: T } | { state: 'missing' } | { state: 'failed' }

const BLOG_API = `${apiOrigin}/api/v1/public/blog`
const COVER_STYLES: readonly string[] = ['navy', 'orange', 'blue', 'green']

/** A picture path from the API, with the API's host. */
export const pictureUrl = (path: string) => apiOrigin + path

const isText = (value: unknown): value is string => typeof value === 'string'

const isPostItem = (value: unknown): value is PostItem => {
  if (!value || typeof value !== 'object') return false
  const item = value as Record<string, unknown>
  return (
    isText(item.slug) &&
    isText(item.title) &&
    isText(item.topic) &&
    (item.summary === null || isText(item.summary)) &&
    typeof item.readMinutes === 'number' &&
    isText(item.coverStyle) &&
    COVER_STYLES.includes(item.coverStyle) &&
    (item.coverImage === null || isText(item.coverImage))
  )
}

const isPost = (value: unknown): value is Post => {
  if (!isPostItem(value)) return false
  const post = value as unknown as Record<string, unknown>
  return isText(post.bodyHtml) && Array.isArray(post.more) && post.more.every(isPostItem)
}

/**
 * The caller's signal, also cut off after `ms`. Built by hand: AbortSignal.any
 * is missing before Safari 17.4 and Chrome 116, and older phones still read the blog.
 */
function withTimeout(signal: AbortSignal, ms: number): { signal: AbortSignal; done: () => void } {
  const controller = new AbortController()
  const stop = () => controller.abort()
  const timer = setTimeout(stop, ms)
  if (signal.aborted) stop()
  else signal.addEventListener('abort', stop, { once: true })
  return {
    signal: controller.signal,
    done: () => {
      clearTimeout(timer)
      signal.removeEventListener('abort', stop)
    },
  }
}

/** GETs a route of the blog API. Never throws: a 404 is `missing`; anything else wrong is `failed`. */
async function load<T>(path: string, signal: AbortSignal, check: (data: unknown) => T | null): Promise<Loaded<T>> {
  const limited = withTimeout(signal, 20_000)
  try {
    const response = await fetch(`${BLOG_API}${path}`, { credentials: 'omit', signal: limited.signal })
    if (response.status === 404) return { state: 'missing' }
    if (!response.ok) return { state: 'failed' }
    const answer: unknown = await response.json()
    const data = check(answer && typeof answer === 'object' ? (answer as { data?: unknown }).data : null)
    return data === null ? { state: 'failed' } : { state: 'ok', data }
  } catch {
    return { state: 'failed' }
  } finally {
    limited.done()
  }
}

/** Every published article, newest first. */
export const loadPosts = (signal: AbortSignal) =>
  load('/posts', signal, (data) => {
    const items = data && typeof data === 'object' ? (data as { items?: unknown }).items : null
    return Array.isArray(items) && items.every(isPostItem) ? items : null
  })

/** One published article, with up to 3 others in `more`. */
export const loadPost = (slug: string, signal: AbortSignal) =>
  load(`/posts/${encodeURIComponent(slug)}`, signal, (data) => (isPost(data) ? data : null))
