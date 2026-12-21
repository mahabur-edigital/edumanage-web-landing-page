import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react'
import BlogHeader from '../components/BlogHeader'
import Footer from '../components/Footer'
import { prepareArticle } from '../lib/articleHtml'
import { loadPost, pictureUrl, type Loaded, type Post } from '../lib/blogApi'

interface BlogPostProps {
  /** null when the address cannot be read (a broken % escape). */
  slug: string | null
}

type PostState = Loaded<Post> | { state: 'loading' }

const DEFAULT_DESCRIPTION = 'Explore school management guides and product insights from IEMS.'

function NotFound() {
  return (
    <main className="blog-not-found container">
      <span className="section-kicker">404 · ARTICLE NOT FOUND</span>
      <h1>We couldn’t find that article.</h1>
      <p>The link may have changed. Browse the journal for more school ERP guides.</p>
      <a href="/blog" className="button button-primary">Back to the journal <ArrowRight size={15} /></a>
    </main>
  )
}

function BlogPost({ slug }: BlogPostProps) {
  const [loaded, setLoaded] = useState<PostState>(slug ? { state: 'loading' } : { state: 'missing' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!slug) return undefined
    const controller = new AbortController()
    loadPost(slug, controller.signal).then((result) => {
      if (!controller.signal.aborted) setLoaded(result)
    })
    return () => controller.abort()
  }, [slug, attempt])

  const post = loaded.state === 'ok' ? loaded.data : null
  const article = useMemo(() => (post ? prepareArticle(post.bodyHtml) : null), [post])

  useEffect(() => {
    document.title =
      loaded.state === 'ok' ? `${loaded.data.title} | IEMS` : loaded.state === 'missing' ? 'Article not found | IEMS' : 'IEMS Journal | IEMS'
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', loaded.state === 'ok' ? loaded.data.summary || DEFAULT_DESCRIPTION : DEFAULT_DESCRIPTION)
  }, [loaded])

  let content
  if (loaded.state === 'loading') {
    content = <main className="blog-not-found container" role="status"><p>Loading the article…</p></main>
  } else if (loaded.state === 'missing') {
    content = <NotFound />
  } else if (loaded.state === 'failed' || !post || !article) {
    content = (
      <main className="blog-not-found container">
        <span className="section-kicker">THE IEMS JOURNAL</span>
        <h1>We couldn’t load this article.</h1>
        <p>Check your connection and try again.</p>
        <button
          type="button"
          className="button button-primary"
          onClick={() => {
            setLoaded({ state: 'loading' })
            setAttempt((value) => value + 1)
          }}
        >
          Try again
        </button>
      </main>
    )
  } else {
    content = (
      <main className="article-page">
        <div className={`article-cover blog-art-${post.coverStyle}`}>
          <div className="container article-cover-inner">
            <a className="article-back-link" href="/blog"><ArrowLeft size={14} /> All articles</a>
            <span className="article-category">{post.topic}</span>
            <h1>{post.title}</h1>
            {post.summary && <p>{post.summary}</p>}
            <div className="article-meta"><span>IEMS editorial</span><span><Clock3 size={13} /> {post.readMinutes} min read</span></div>
          </div>
          <div className="article-cover-art" aria-hidden="true">
            {post.coverImage
              ? <img className="article-cover-picture" src={pictureUrl(post.coverImage)} alt="" />
              : <div className="article-art-card"><span /><span /><span /><i>✓</i></div>}
          </div>
        </div>
        <div className="container article-layout">
          <article className="article-content">
            {/* Cleaned by the API; prepareArticle only adds ids, hosts and the video frames. */}
            <div className="article-body" dangerouslySetInnerHTML={{ __html: article.html }} />
            <div className="article-end-note">This guide is general product information and does not replace your school’s operational, legal, or financial advice.</div>
          </article>
          <aside className="article-sidebar">
            {article.headings.length > 0 && (
              <div className="article-toc">
                <span className="section-kicker">IN THIS ARTICLE</span>
                {article.headings.map((heading) => <a href={`#${heading.id}`} key={heading.id}>{heading.text}</a>)}
              </div>
            )}
            <div className="article-sidebar-card"><span className="section-kicker">Explore IEMS</span><h2>See the workflows behind the guide.</h2><p>Browse the sample product screens and learn how the platform can fit your school.</p><a className="button button-primary button-full" href="/#product">Explore the platform <ArrowRight size={14} /></a></div>
            {post.more.length > 0 && (
              <div className="article-related"><span className="section-kicker">More from the journal</span>{post.more.map((article) => <a href={`/blog/${article.slug}`} key={article.slug}>{article.title}<ArrowRight size={13} /></a>)}</div>
            )}
          </aside>
        </div>
      </main>
    )
  }

  return (
    <div className="blog-page">
      <BlogHeader />
      {content}
      <Footer />
    </div>
  )
}

export default BlogPost
