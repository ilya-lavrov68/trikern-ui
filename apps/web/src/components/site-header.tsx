import { lazy, Suspense, useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Github, Moon, Search, Sun } from "lucide-react"
import { Button } from "@trikern/ui/components/button"
import { cn } from "@trikern/ui/lib/utils"
import { ComponentsSidebarMobile } from "@/components/components-sidebar"
import { useTheme } from "@/components/theme-provider"

const MobileNav = lazy(() =>
  import("@/components/mobile-nav").then((module) => ({
    default: module.MobileNav,
  }))
)

const SiteSearchDialog = lazy(() =>
  import("@/components/site-search-dialog").then((module) => ({
    default: module.SiteSearchDialog,
  }))
)

const navItems = [
  { label: "Документация", to: "/docs" },
  { label: "Компоненты", to: "/components" },
  { label: "Blocks", to: "/blocks" },
  { label: "Charts", to: "/charts" },
  { label: "Темы", to: "/themes" },
]

const logoUrl = `${import.meta.env.BASE_URL}logos/WebsiteHeaderLogo.svg`

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.isContentEditable ||
    Boolean(target.closest("input, textarea, select, [contenteditable='true']"))
  )
}

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isComponentDetail = /^\/components\/[^/]+$/.test(pathname)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return

      const key = event.key.toLowerCase()
      if (((event.metaKey || event.ctrlKey) && key === "k") || key === "/") {
        event.preventDefault()
        setMobileMenuOpen(false)
        setSearchOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", handleShortcut)
    return () => document.removeEventListener("keydown", handleShortcut)
  }, [])

  const openSearch = () => {
    setMobileMenuOpen(false)
    setSearchOpen(true)
  }

  return (
    <>
      <header className="cn-glass-bar sticky top-0 z-50">
        <div className="site-container flex h-14 min-w-0 items-center gap-2 sm:gap-3">
          {isComponentDetail ? (
            <ComponentsSidebarMobile />
          ) : (
            <Suspense
              fallback={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="lg:hidden"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Открыть меню"
                >
                  <span aria-hidden="true" className="flex flex-col gap-1">
                    <span className="h-px w-4 bg-current" />
                    <span className="h-px w-4 bg-current" />
                  </span>
                </Button>
              }
            >
              <MobileNav
                items={navItems}
                open={mobileMenuOpen}
                onOpenChange={setMobileMenuOpen}
                className="lg:hidden"
              />
            </Suspense>
          )}

          <Link
            to="/"
            aria-label="Trikern UI — на главную"
            className="flex min-w-0 shrink-0 items-center"
          >
            <img
              src={logoUrl}
              alt="Trikern UI"
              className="h-7 w-auto max-w-32"
            />
          </Link>

          <nav
            aria-label="Основная навигация"
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex"
          >
            {navItems.map(({ label, to }) => (
              <Button
                key={to}
                render={
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      cn("rounded-md", isActive && "bg-muted text-foreground")
                    }
                  />
                }
                variant="ghost"
                size="sm"
                className="px-2.5"
              >
                {label}
              </Button>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="hidden w-40 justify-between rounded-md bg-background/60 px-2.5 text-muted-foreground hover:bg-background xl:inline-flex"
              onClick={openSearch}
              aria-label="Поиск по сайту"
            >
              <span className="inline-flex items-center gap-2">
                <Search aria-hidden="true" className="size-4" />
                Поиск
              </span>
              <kbd className="pointer-events-none inline-flex h-5 items-center rounded border bg-background px-1.5 font-sans text-[10px] font-medium text-muted-foreground">
                ⌘K
              </kbd>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="xl:hidden"
              onClick={openSearch}
              aria-label="Поиск по сайту"
              title="Поиск"
            >
              <Search aria-hidden="true" />
            </Button>

            <Button
              render={
                <a
                  href="https://github.com/ilya-lavrov68/trikern-ui"
                  target="_blank"
                  rel="noreferrer"
                />
              }
              variant="ghost"
              size="icon-sm"
              className="hidden sm:inline-flex"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github aria-hidden="true" className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={
                theme === "dark"
                  ? "Включить светлую тему"
                  : "Включить тёмную тему"
              }
              title={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
            >
              {theme === "dark" ? (
                <Sun aria-hidden="true" />
              ) : (
                <Moon aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <Suspense fallback={null}>
          <SiteSearchDialog onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
