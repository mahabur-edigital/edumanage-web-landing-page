import { useEffect, useState } from 'react'
import { ArrowRight, BookOpen, CalendarDays, Clock3, Fingerprint, Wallet, UsersRound } from 'lucide-react'
import BlogHeader from '../components/BlogHeader'
import Footer from '../components/Footer'
import { blogPosts } from '../data/blogPosts'
import blogHeroIllustration from '../assets/iems-blog-hero.png'

const categories = ['All articles', ...new Set(blogPosts.map((post) => post.category))]

const articleIcons = {
  dashboard: BookOpen,
  attendance: Fingerprint,
  students: UsersRound,
  payroll: Wallet,
}

function Blog() {
  const [activeCategory, setActiveCategory] = useState('All articles')
  const visiblePosts = activeCategory === 'All articles'
    ? blogPosts
    : blogPosts.filter((post) => post.category === activeCategory)

  useEffect(() => {
    document.title = 'School ERP Resources & Blog | IEMS'
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', 'Read practical guides about school management, student attendance, ERP workflows, and IEMS platform features.')
  }, [])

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
            <div className="blog-list-heading"><div><span className="section-kicker">Browse the journal</span><h2>Helpful ideas, <span>for the work you do.</span></h2></div><span className="blog-count">{blogPosts.length} articles</span></div>
            <div className="blog-category-filters" role="group" aria-label="Filter articles by topic">
              {categories.map((category) => (
                <button className={activeCategory === category ? 'active' : ''} type="button" key={category} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
                  {category}
                </button>
              ))}
            </div>
            <div className="blog-card-grid">
              {visiblePosts.map((post, index) => {
                const Icon = articleIcons[post.icon]
                return (
                  <article className={`blog-card${index === 0 && activeCategory === 'All articles' ? ' blog-card-featured' : ''}`} key={post.slug}>
                    <a className={`blog-card-art blog-art-${post.theme}`} href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                      <span className="blog-card-category">{post.category}</span>
                      {index === 0 && activeCategory === 'All articles' && <span className="blog-featured-label">FEATURED GUIDE</span>}
                      <div className="blog-art-illustration"><Icon size={31} strokeWidth={1.5} /><div className="blog-art-lines"><i /><i /><i /></div><span className="blog-art-check">✓</span></div>
                    </a>
                    <div className="blog-card-content">
                      <div className="blog-card-meta"><span><Clock3 size={12} /> {post.readTime}</span><span>IEMS guide</span></div>
                      <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
                      <p>{post.excerpt}</p>
                      <a className="blog-read-link" href={`/blog/${post.slug}`}>Read article <ArrowRight size={14} /></a>
                    </div>
                  </article>
                )
              })}
            </div>
            <div className="blog-subscribe-note"><span className="blog-note-icon">✦</span><div><b>Have a school workflow question?</b><p>Tell us what your team is working on and we can walk through the relevant platform features.</p></div><a className="button button-secondary" href="/#demo">Talk to our team <ArrowRight size={14} /></a></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Blog
