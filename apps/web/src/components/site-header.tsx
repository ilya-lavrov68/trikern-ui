import { lazy, Suspense, useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Github, Monitor, Moon, Search, Sun } from "lucide-react"
import { Button } from "@trikern/ui/components/button"
import { Separator } from "@trikern/ui/components/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@trikern/ui/components/dropdown-menu"
import { cn } from "@trikern/ui/lib/utils"
import { ComponentsSidebarMobile } from "@/components/components-sidebar"
import { DocsSidebarMobile } from "@/components/docs-sidebar"
import { siteNavigationItems } from "@/components/mobile-section-nav"
import { useTheme } from "@/components/theme-provider"

const MobileNav = lazy(() =>
  import("@/components/mobile-nav").then((module) => ({
    default: module.MobileNav,
  }))
)

const logoUrl = `${import.meta.env.BASE_URL}logos/WhiteTextTrikern.svg`

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.isContentEditable ||
    Boolean(target.closest("input, textarea, select, [contenteditable='true']"))
  )
}

type SiteHeaderProps = {
  onOpenSearch: () => void
  onToggleSearch: () => void
}

export function SiteHeader({ onOpenSearch, onToggleSearch }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isComponentsSection =
    pathname === "/components" || pathname.startsWith("/components/")
  const isDocsSection =
    pathname === "/docs" ||
    pathname.startsWith("/docs/") ||
    pathname === "/installation"
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return

      const key = event.key.toLowerCase()
      if (((event.metaKey || event.ctrlKey) && key === "k") || key === "/") {
        event.preventDefault()
        setMobileMenuOpen(false)
        onToggleSearch()
      }
    }

    document.addEventListener("keydown", handleShortcut)
    return () => document.removeEventListener("keydown", handleShortcut)
  }, [onToggleSearch])

  const openSearch = () => {
    setMobileMenuOpen(false)
    onOpenSearch()
  }

  return (
    <header className="cn-glass-bar sticky top-0 z-50">
      <div className="site-container flex h-14 min-w-0 items-center gap-2 sm:gap-3">
        {isComponentsSection ? (
          <ComponentsSidebarMobile key={pathname} onOpenSearch={onOpenSearch} />
        ) : isDocsSection ? (
          <DocsSidebarMobile key={pathname} onOpenSearch={onOpenSearch} />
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
          <img src={logoUrl} alt="Trikern UI" className="h-7 w-auto max-w-32" />
        </Link>

        <nav
          aria-label="Основная навигация"
          className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex"
        >
          {siteNavigationItems.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  isActive || (to === "/docs" && pathname === "/installation")
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="hidden w-40 justify-between rounded-md border-border bg-background px-2.5 text-muted-foreground hover:bg-muted xl:inline-flex"
            onClick={openSearch}
            aria-label="Поиск по сайту"
            aria-describedby="site-search-shortcut-description"
          >
            <span className="inline-flex items-center gap-2">
              <Search aria-hidden="true" className="size-4" />
              Поиск
            </span>
            <kbd
              aria-hidden="true"
              className="pointer-events-none inline-flex h-5 items-center rounded border bg-background px-1.5 font-sans text-[10px] font-medium text-muted-foreground"
            >
              ⌘K
            </kbd>
          </Button>
          <span id="site-search-shortcut-description" className="sr-only">
            Сочетание клавиш: Command K на macOS или Control K на Windows и
            Linux.
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground hover:bg-muted hover:text-foreground xl:hidden"
            onClick={openSearch}
            aria-label="Поиск по сайту"
            title="Поиск"
          >
            <Search aria-hidden="true" />
          </Button>

          <Button
            nativeButton={false}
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
          <Separator
            orientation="vertical"
            className="mx-1 hidden h-4 sm:block"
            style={{ alignSelf: "center" }}
          />
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Выбрать тему оформления"
                  title="Тема оформления"
                />
              }
            >
              {theme === "system" ? (
                <Monitor aria-hidden="true" />
              ) : theme === "dark" ? (
                <Moon aria-hidden="true" />
              ) : (
                <Sun aria-hidden="true" />
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuRadioGroup
                value={theme}
                onValueChange={(value) =>
                  setTheme(value as "light" | "dark" | "system")
                }
              >
                <DropdownMenuRadioItem value="light">
                  Светлая
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="dark">
                  Тёмная
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="system">
                  Системная
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
