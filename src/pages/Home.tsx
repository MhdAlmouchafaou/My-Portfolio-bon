import { useState } from 'react'
import { SmoothScroll } from '@/components/SmoothScroll'
import { Preloader } from '@/components/Preloader'
import { ScrollProgress } from '@/components/ScrollProgress'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/sections/Hero'
import { About } from '@/sections/About'
import { BrandType } from '@/sections/BrandType'
import { FullscreenWork } from '@/sections/FullscreenWork'
import { StackedCards } from '@/sections/StackedCards'
import { Stack } from '@/sections/Stack'
import { Contact } from '@/sections/Contact'
import { useSEO } from '@/hooks/useSEO'
import { useLang } from '@/i18n/LanguageContext'

/** The single-page experience (hero scrollytelling → work → stack → contact). */
export function Home() {
  const [ready, setReady] = useState(false)
  const { lang } = useLang()

  useSEO({
    lang,
    path: '/',
    title:
      lang === 'fr'
        ? 'MHD Almouchafaou — Développeur Full Stack Web & Mobile'
        : 'MHD Almouchafaou — Full Stack Web & Mobile Developer',
    description:
      lang === 'fr'
        ? "MHD Almouchafaou, développeur full stack à Yaoundé. Création d'applications web et mobiles modernes : React, React Native, Node.js, Flutter."
        : 'MHD Almouchafaou, full stack developer based in Yaoundé. Building modern web and mobile apps: React, React Native, Node.js, Flutter.',
  })

  return (
    <SmoothScroll>
      <Preloader onDone={() => setReady(true)} />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <About />
        <FullscreenWork />
        <BrandType />
        <StackedCards />
        <Stack />
        <Contact />
      </main>
    </SmoothScroll>
  )
}
