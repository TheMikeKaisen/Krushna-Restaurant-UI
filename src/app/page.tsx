import { Ticker }        from '@/components/layout/Ticker'
import { Cursor }        from '@/components/ui/Cursor'
import { HeroSection }        from '@/components/sections/HeroSection'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { SmoothScroll } from '@/components/ui/SmoothScroll'
import { MarqueeStrip } from '@/components/sections/MarqueeStrip'
import { ValuesSection } from '@/components/sections/ValuesSection'
import { StorySection } from '@/components/sections/StorySection'
import { MenuSection } from '@/components/sections/MenuSection'
import { HScrollSection } from '@/components/sections/HScrollSection'
import { IngredientsSection } from '@/components/sections/IngredientsSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { ReservationSection } from '@/components/sections/ReservationSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { ContactSection } from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <ProgressBar />
      <Ticker />
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <ValuesSection />
        <StorySection />
        <MenuSection />
        <HScrollSection />
        <IngredientsSection />
        <GallerySection />
        <TestimonialsSection />
        <ReservationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
