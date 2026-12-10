import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, Clock3 } from 'lucide-react'
import BlogFooter from '../components/BlogFooter'
import BlogHeader from '../components/BlogHeader'
import { blogPosts } from '../data/blogPosts'

interface BlogPostProps {
  slug: string
}

function BlogPost({ slug }: BlogPostProps) {
  const post = blogPosts.find((article) => article.slug === slug)

  useEffect(() => {
    document.title = post ? `${post.title} | Rafsplaza` : 'Article not found | Rafsplaza'
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', post?.excerpt ?? 'Explore school management guides and product insights from Rafsplaza.')
  }, [post])

  if (!post) {
    return (
      <div className="blog-page">
        <BlogHeader />
        <main className="blog-not-found container">
          <span className="section-kicker">404 · ARTICLE NOT FOUND</span>
          <h1>We couldn’t find that article.</h1>
          <p>The link may have changed. Browse the journal for more school ERP guides.</p>
          <a href="/blog" className="button button-primary">Back to the journal <ArrowRight size={15} /></a>
        </main>
        <BlogFooter />
      </div>
    )
  }

  return (
    <div className="blog-page">
      <BlogHeader />
      <main className="article-page">
        <div className={`article-cover blog-art-${post.theme}`}>
          <div className="container article-cover-inner">
            <a className="article-back-link" href="/blog"><ArrowLeft size={14} /> All articles</a>
            <span className="article-category">{post.category}</span>
            <h1>{post.title}</h1>
            <p>{post.excerpt}</p>
            <div className="article-meta"><span>Rafsplaza editorial</span><span><Clock3 size={13} /> {post.readTime}</span></div>
          </div>
          <div className={`article-cover-art article-art-${post.icon}`} aria-hidden="true"><div className="article-art-card"><span /><span /><span /><i>✓</i></div></div>
        </div>
        <div className="container article-layout">
          <article className="article-content">
            <p className="article-intro">{post.introduction}</p>
            {post.sections.map((section, index) => (
              <section id={`article-section-${index}`} key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
              </section>
            ))}
            <div className="article-end-note">This guide is general product information and does not replace your school’s operational, legal, or financial advice.</div>
          </article>
          <aside className="article-sidebar">
            <div className="article-toc">
              <span className="section-kicker">IN THIS ARTICLE</span>
              {post.sections.map((section, index) => <a href={`#article-section-${index}`} key={section.heading}>{section.heading}</a>)}
            </div>
            <div className="article-sidebar-card"><span className="section-kicker">Explore Rafsplaza</span><h2>See the workflows behind the guide.</h2><p>Browse the sample product screens and learn how the platform can fit your school.</p><a className="button button-primary button-full" href="/#product">Explore the platform <ArrowRight size={14} /></a></div>
            <div className="article-related"><span className="section-kicker">More from the journal</span>{blogPosts.filter((article) => article.slug !== post.slug).slice(0, 3).map((article) => <a href={`/blog/${article.slug}`} key={article.slug}>{article.title}<ArrowRight size={13} /></a>)}</div>
          </aside>
        </div>
      </main>
      <BlogFooter />
    </div>
  )
}

export default BlogPost
