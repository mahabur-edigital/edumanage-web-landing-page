import Home from './pages/Home'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Contact from './pages/Contact'
import LegalPage from './pages/LegalPage'
import PricingPage from './pages/PricingPage'
import WhatsAppContact from './components/WhatsAppContact'
import MobileTabBar from './components/MobileTabBar'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  let page
  if (path === '/blog') {
    page = <Blog />
  } else if (path === '/payment' || path === '/pricing') {
    page = <PricingPage />
  } else if (path === '/contact') {
    page = <Contact />
  } else if (path === '/privacy-policy') {
    page = <LegalPage documentType="privacy" />
  } else if (path === '/terms-and-conditions') {
    page = <LegalPage documentType="terms" />
  } else if (path === '/refund-cancellation-policy') {
    page = <LegalPage documentType="refund" />
  } else if (path.startsWith('/blog/')) {
    page = <BlogPost slug={decodeURIComponent(path.slice('/blog/'.length))} />
  } else {
    page = <Home />
  }

  return (
    <>
      {page}
      <WhatsAppContact />
      <MobileTabBar />
    </>
  )
}

export default App
