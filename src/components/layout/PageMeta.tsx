import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getCanonicalUrl, getPageMeta } from '@/data/seo'

/** Keeps the title and head tags right when navigating without a page load. */
export function PageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const { title, description } = getPageMeta(pathname)
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', description)
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', getCanonicalUrl(pathname))
  }, [pathname])

  return null
}
