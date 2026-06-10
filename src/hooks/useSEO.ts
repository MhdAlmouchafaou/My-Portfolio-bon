import { useEffect } from 'react'

const SITE = 'https://mhd-almouchafaou.online'

type SEOOptions = {
  title: string
  description: string
  /** Path only, e.g. "/" or "/projet/sbc-collect". */
  path?: string
  image?: string
  /** Optional JSON-LD object injected as a <script> for this page. */
  jsonLd?: object
  lang?: 'fr' | 'en'
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  )
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Per-page SEO: updates document title, description, canonical, Open Graph /
 * Twitter tags, and injects optional page-scoped JSON-LD. Runs client-side so
 * each SPA route exposes correct metadata to crawlers and link unfurlers.
 */
export function useSEO({
  title,
  description,
  path = '/',
  image = `${SITE}/og-image.jpg`,
  jsonLd,
  lang = 'fr',
}: SEOOptions) {
  useEffect(() => {
    const url = `${SITE}${path}`

    document.title = title
    document.documentElement.lang = lang

    setMeta('name', 'description', description)
    setLink('canonical', url)

    // Open Graph
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:locale', lang === 'fr' ? 'fr_FR' : 'en_US')

    // Twitter
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)

    // Page-scoped JSON-LD
    const id = 'page-jsonld'
    let script = document.getElementById(id) as HTMLScriptElement | null
    if (jsonLd) {
      if (!script) {
        script = document.createElement('script')
        script.id = id
        script.type = 'application/ld+json'
        document.head.appendChild(script)
      }
      script.textContent = JSON.stringify(jsonLd)
    } else if (script) {
      script.remove()
    }

    return () => {
      // Clean up the page-scoped JSON-LD when leaving the route.
      document.getElementById(id)?.remove()
    }
  }, [title, description, path, image, jsonLd, lang])
}

export const SEO_SITE = SITE
