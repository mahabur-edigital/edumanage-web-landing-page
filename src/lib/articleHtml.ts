import { apiOrigin } from '../data/siteSettings'

// Readies an article's text from the API for the page. The API has already
// cleaned it (blog-html.ts there): only plain article tags, our own pictures
// and YouTube links are left. This adds what the page needs on top.

const PICTURE_PATH = '/api/v1/public/blog/images/'
const VIDEO = /^https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})$/

export interface ArticleHeading {
  id: string
  text: string
}

const isOutside = (href: string) => {
  try {
    const url = new URL(href, window.location.href)
    return /^https?:$/.test(url.protocol) && url.hostname !== window.location.hostname
  } catch {
    return false
  }
}

export function prepareArticle(html: string): { html: string; headings: ArticleHeading[] } {
  // DOMParser builds an inert document: nothing in it runs or loads.
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const body = doc.body

  const headings: ArticleHeading[] = []
  body.querySelectorAll('h2').forEach((heading, index) => {
    const id = `article-section-${index}`
    heading.id = id
    const text = heading.textContent?.trim() ?? ''
    if (text) headings.push({ id, text })
  })

  body.querySelectorAll('img').forEach((image) => {
    const src = image.getAttribute('src') ?? ''
    if (src.startsWith(PICTURE_PATH)) image.setAttribute('src', apiOrigin + src)
    image.setAttribute('loading', 'lazy')
    image.setAttribute('decoding', 'async')
  })

  body.querySelectorAll('table').forEach((table) => {
    const wrap = doc.createElement('div')
    wrap.className = 'article-table'
    table.replaceWith(wrap)
    wrap.append(table)
  })

  body.querySelectorAll('oembed').forEach((embed) => {
    const target = embed.closest('figure') ?? embed
    const match = (embed.getAttribute('url') ?? '').match(VIDEO)
    if (!match) {
      target.remove()
      return
    }
    // The frame's address is built from the checked id alone.
    const frame = doc.createElement('iframe')
    frame.src = `https://www.youtube-nocookie.com/embed/${match[1]}`
    frame.title = 'YouTube video'
    frame.setAttribute('loading', 'lazy')
    frame.setAttribute('allow', 'encrypted-media; picture-in-picture')
    frame.setAttribute('allowfullscreen', '')
    frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin')
    const box = doc.createElement('div')
    box.className = 'article-video'
    box.append(frame)
    target.replaceWith(box)
  })

  body.querySelectorAll('a[href]').forEach((link) => {
    if (!isOutside(link.getAttribute('href') ?? '')) return
    link.setAttribute('target', '_blank')
    link.setAttribute('rel', 'noopener noreferrer')
  })

  return { html: body.innerHTML, headings }
}
