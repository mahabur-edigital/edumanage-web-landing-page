import { useEffect, useState } from 'react'
import { ArrowRight, BookOpen, CalendarDays, Clock3, Fingerprint, Wallet, UsersRound } from 'lucide-react'
import BlogHeader from '../components/BlogHeader'
import Footer from '../components/Footer'
import { loadPosts, pictureUrl, type CoverStyle, type Loaded, type PostItem } from '../lib/blogApi'
import blogHeroIllustration from '../assets/iems-blog-hero.png'

const ALL = 'All articles'

// Each cover style has its own art.
const articleIcons: Record<CoverStyle, typeof BookOpen> = {
  navy: BookOpen,
  orange: Fingerprint,
  blue: UsersRound,
  green: Wallet,
}

type ListState = Loaded<PostItem[]> | { state: 'loading' }

function Blog() {
  const [list, setList] = useState<ListState>({ state: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [activeCategory, setActiveCategory] = useState(ALL)

  useEffect(() => {
    document.title = 'School ERP Resources & Blog | IEMS'
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', 'Read practical guides about school management, student attendance, ERP workflows, and IEMS platform features.')
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadPosts(controller.signal).then((result) => {
      if (!controller.signal.aborted) setList(result)
    })
    return () => controller.abort()
  }, [attempt])

  const posts = list.state === 'ok' ? list.data : []
  const categories = [ALL, ...new Set(posts.map((post) => post.topic))]
  const visiblePosts = activeCategory === ALL ? posts : posts.filter((post) => post.topic === activeCategory)

  const retry = () => {
    setList({ state: 'loading' })
    setAttempt((value) => value + 1)
  }

  let cards
  if (list.state === 'loading') {
    cards = <p className="blog-list-status" role="status">Loading the articles…</p>
  } else if (list.state !== 'ok') {
    cards = (
      <div className="blog-list-status" role="alert">
        <p>We couldn’t load the articles. Check your connection and try again.</p>
        <button className="button button-secondary" type="button" onClick={retry}>Try again</button>
      </div>
    )
  } else if (!posts.length) {
    cards = <p className="blog-list-status">No articles yet. Please check back soon.</p>
  } else {
    cards = (
      <div className="blog-card-grid">
        {visiblePosts.map((post, index) => {
          const Icon = articleIcons[post.coverStyle]
          const featured = index === 0 && activeCategory === ALL
          return (
            <article className={`blog-card${featured ? ' blog-card-featured' : ''}`} key={post.slug}>
              <a className={`blog-card-art blog-art-${post.coverStyle}${post.coverImage ? ' has-picture' : ''}`} href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                {post.coverImage && <img className="blog-card-picture" src={pictureUrl(post.coverImage)} alt="" loading="lazy" decoding="async" />}
                <span className="blog-card-category">{post.topic}</span>
                {featured && <span className="blog-featured-label">FEATURED GUIDE</span>}
                {!post.coverImage && <div className="blog-art-illustration"><Icon size={31} strokeWidth={1.5} /><div className="blog-art-lines"><i /><i /><i /></div><span className="blog-art-check">✓</span></div>}
              </a>
              <div className="blog-card-content">
                <div className="blog-card-meta"><span><Clock3 size={12} /> {post.readMinutes} min read</span><span>IEMS guide</span></div>
                <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
                {post.summary && <p>{post.summary}</p>}
                <a className="blog-read-link" href={`/blog/${post.slug}`}>Read article <ArrowRight size={14} /></a>
              </div>
            </article>
          )
        })}
      </div>
    )
  }

  return (
    <div className="blog-page">
      <BlogHeader />
      <main>
        <section className="blog-hero">
          <div className="container blog-hero-inner">
            <div className="blog-hero-copy">
              <span className="section-kicker">THE IEMS JOURNAL</span>
              <h1>Ideas for a more<br /><span>connected school.</span></h1>
              <p>Practical guides, product walkthroughs, and thoughtful notes on the tools that keep school life moving.</p>
              <div className="blog-hero-foot"><span><BookOpen size={15} /> Guides for school teams</span><span><CalendarDays size={15} /> Product and workflow insights</span></div>
            </div>
            <div className="blog-hero-art" aria-hidden="true">
              <img className="blog-hero-illustration" src={blogHeroIllustration} alt="" />
            </div>
          </div>
        </section>
        <section className="blog-list-section section-pad">
          <div className="container">
            <div className="blog-list-heading"><div><span className="section-kicker">Browse the journal</span><h2>Helpful ideas, <span>for the work you do.</span></h2></div>{list.state === 'ok' && <span className="blog-count">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</span>}</div>
            {posts.length > 0 && (
              <div className="blog-category-filters" role="group" aria-label="Filter articles by topic">
                {categories.map((category) => (
                  <button className={activeCategory === category ? 'active' : ''} type="button" key={category} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
                    {category}
                  </button>
                ))}
              </div>
            )}
            {cards}
            <div className="blog-subscribe-note"><span className="blog-note-icon">✦</span><div><b>Have a school workflow question?</b><p>Tell us what your team is working on and we can walk through the relevant platform features.</p></div><a className="button button-secondary" href="/#demo">Talk to our team <ArrowRight size={14} /></a></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Blog
