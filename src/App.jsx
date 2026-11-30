import { useEffect, useState } from 'react'
import LoaderOne from './components/ui/LoaderOne.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import ScrollEffects from './components/effects/ScrollEffects.jsx'
import CustomCursor from './components/effects/CustomCursor.jsx'
import EffectsSwitcher from './components/effects/EffectsSwitcher.jsx'
import Hero from './components/sections/Hero.jsx'
import Services from './components/sections/Services.jsx'
import WhyEveron from './components/sections/WhyEveron.jsx'
import FeaturedProducts from './components/sections/FeaturedProducts.jsx'
import GalleryWheel from './components/sections/GalleryWheel.jsx'
import ImageGallery from './components/sections/ImageGallery.jsx'
import StoryBook from './components/sections/StoryBook.jsx'
import PricingCardOne from './components/sections/PricingCardOne.jsx'
import PricingCardTwo from './components/sections/PricingCardTwo.jsx'
import MarqueeReviews from './components/sections/MarqueeReviews.jsx'
import Testimonials from './components/sections/Testimonials.jsx'
import ThreeColumnBlog from './components/sections/ThreeColumnBlog.jsx'
import BlogWithTestimonials from './components/sections/BlogWithTestimonials.jsx'
import FaqSection from './components/sections/FaqSection.jsx'
import Contact from './components/sections/Contact.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {loading && <LoaderOne />}
      <ScrollEffects />
      <CustomCursor />
      <EffectsSwitcher />
      <Navbar />
      {/* Reorder or delete sections here. */}
      <main>
        <Hero />
        <Services />
        <WhyEveron />
        <FeaturedProducts />
        <GalleryWheel />
        <ImageGallery />
        <StoryBook />
        <PricingCardOne />
        <PricingCardTwo />
        <MarqueeReviews />
        <Testimonials />
        <ThreeColumnBlog />
        <BlogWithTestimonials />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
