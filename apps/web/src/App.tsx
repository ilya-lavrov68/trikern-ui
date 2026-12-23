import { lazy, Suspense, useCallback, useEffect, useState } from "react"
import { HashRouter, Route, Routes, useLocation } from "react-router-dom"
import { Toaster } from "@trikern/ui/components/toast"
import { ComponentsSidebar } from "@/components/components-sidebar"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

const HomePage = lazy(() =>
  import("@/pages/home-page").then((module) => ({ default: module.HomePage }))
)
const DocsPage = lazy(() =>
  import("@/pages/docs-page").then((module) => ({ default: module.DocsPage }))
)
const ComponentsPage = lazy(() =>
  import("@/pages/components-page").then((module) => ({
    default: module.ComponentsPage,
  }))
)
const ComponentPage = lazy(() =>
  import("@/pages/component-page").then((module) => ({
    default: module.ComponentPage,
  }))
)
const BlocksPage = lazy(() =>
  import("@/pages/blocks-page").then((module) => ({
    default: module.BlocksPage,
  }))
)
const ChartsPage = lazy(() =>
  import("@/pages/charts-page").then((module) => ({
    default: module.ChartsPage,
  }))
)
const ThemesPage = lazy(() =>
  import("@/pages/themes-page").then((module) => ({
    default: module.ThemesPage,
  }))
)
const NotFoundPage = lazy(() =>
  import("@/pages/not-found-page").then((module) => ({
    default: module.NotFoundPage,
  }))
)
const SiteSearchDialog = lazy(() =>
  import("@/components/site-search-dialog").then((module) => ({
    default: module.SiteSearchDialog,
  }))
)

function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
    const sections: Record<string, string> = {
      "/": "Главная",
      "/docs": "Документация",
      "/installation": "Установка",
      "/components": "Компоненты",
      "/blocks": "Blocks",
      "/charts": "Charts",
      "/themes": "Темы",
    }
    const page =
      sections[pathname] ??
      (pathname.startsWith("/components/")
        ? "Компонент"
        : pathname.startsWith("/docs/")
          ? "Документация"
          : "Страница не найдена")
    document.title = `${page} · Trikern UI`
  }, [pathname])

  return null
}

function PageLoading() {
  return (
    <div
      role="status"
      className="site-container flex min-h-[58vh] items-center justify-center py-16 text-sm text-muted-foreground"
    >
      Загружаем страницу…
    </div>
  )
}

function RouteContent({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { pathname } = useLocation()
  const isComponentDetail = /^\/components\/[^/]+/.test(pathname)

  return (
    <div key={pathname}>
      {isComponentDetail ? (
        /* shadcn-style docs layout: fixed left sidebar + content + TOC */
        <div className="mx-auto flex w-full max-w-[90rem] min-w-0">
          <aside className="w-64 shrink-0">
            <ComponentsSidebar onOpenSearch={onOpenSearch} />
          </aside>
          <div className="min-w-0 flex-1">
            <Suspense fallback={<PageLoading />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/docs" element={<DocsPage />} />
                <Route path="/docs/:slug" element={<DocsPage />} />
                <Route path="/installation" element={<DocsPage />} />
                <Route path="/components" element={<ComponentsPage />} />
                <Route path="/components/:slug" element={<ComponentPage />} />
                <Route path="/blocks" element={<BlocksPage />} />
                <Route path="/charts" element={<ChartsPage />} />
                <Route path="/themes" element={<ThemesPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </div>
        </div>
      ) : (
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/docs/:slug" element={<DocsPage />} />
            <Route path="/installation" element={<DocsPage />} />
            <Route path="/components" element={<ComponentsPage />} />
            <Route path="/components/:slug" element={<ComponentPage />} />
            <Route path="/blocks" element={<BlocksPage />} />
            <Route path="/charts" element={<ChartsPage />} />
            <Route path="/themes" element={<ThemesPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      )}
    </div>
  )
}

export function App() {
  const [searchOpen, setSearchOpen] = useState(false)
  const openSearch = useCallback(() => setSearchOpen(true), [])
  const toggleSearch = useCallback(() => setSearchOpen((open) => !open), [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])

  return (
    <HashRouter>
      <div className="style-maia site-shell">
        <button
          type="button"
          onClick={() => document.getElementById("main-content")?.focus()}
          className="sr-only z-[100] rounded-md bg-background px-3 py-2 text-sm text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:ring-2 focus:ring-ring"
        >
          Перейти к содержимому
        </button>
        <RouteEffects />
        <SiteHeader onOpenSearch={openSearch} onToggleSearch={toggleSearch} />
        <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
          <RouteContent onOpenSearch={openSearch} />
        </main>
        <SiteFooter />
        <Toaster />
        {searchOpen && (
          <Suspense fallback={null}>
            <SiteSearchDialog onClose={closeSearch} />
          </Suspense>
        )}
      </div>
    </HashRouter>
  )
}
