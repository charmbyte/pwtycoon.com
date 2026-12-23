import { Outlet } from 'react-router-dom'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { PageMeta } from '@/components/layout/PageMeta'
import { ScrollManager } from '@/components/layout/ScrollManager'

export function SiteShell() {
  return (
    <div className="flex min-h-dvh flex-col">
      <PageMeta />
      <GoogleAnalytics />
      <ScrollManager />
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
