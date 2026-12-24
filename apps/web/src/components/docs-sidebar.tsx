import { useState } from "react"
import { Search } from "lucide-react"
import { NavLink } from "react-router-dom"
import { Button } from "@trikern/ui/components/button"
import { Separator } from "@trikern/ui/components/separator"
import { MobileNavigationPopover } from "@/components/mobile-navigation-popover"
import { MobileSectionNav } from "@/components/mobile-section-nav"
import { cn } from "@trikern/ui/lib/utils"

const gettingStarted = [
  { label: "Начало работы", to: "/docs", end: true },
  { label: "Установка", to: "/installation", end: true },
]

const guides = [
  { label: "Переход на Base UI", to: "/docs/migration" },
  { label: "Темизация", to: "/docs/theming" },
  { label: "Доступность", to: "/docs/accessibility" },
]

type DocsSidebarNavigationProps = {
  className?: string
  onNavigate?: () => void
  onOpenSearch?: () => void
}

function DocsSidebarNavigation({
  className,
  onNavigate,
  onOpenSearch,
}: DocsSidebarNavigationProps) {
  return (
    <nav
      aria-label="Навигация документации"
      className={cn("grid content-start gap-4", className)}
    >
      {onOpenSearch && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onOpenSearch}
          className="mb-1 w-full justify-start gap-2 rounded-lg border-border bg-background px-3 text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <Search aria-hidden="true" className="size-4" />
          <span className="flex-1 text-left">Поиск по сайту</span>
          <kbd className="rounded border bg-muted px-1.5 py-0.5 font-sans text-[10px] text-muted-foreground">
            ⌘K
          </kbd>
        </Button>
      )}

      <div className="grid gap-1">
        <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">
          Начало
        </p>
        {gettingStarted.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "rounded-md px-2 py-1.5 text-sm transition-colors",
                isActive
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      <Separator />

      <div className="grid gap-1">
        <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">
          Руководства
        </p>
        {guides.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "rounded-md px-2 py-1.5 text-sm transition-colors",
                isActive
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

/** Desktop documentation navigation, pinned below the shared site header. */
export function DocsSidebar({
  className,
  onOpenSearch,
}: {
  className?: string
  onOpenSearch?: () => void
}) {
  return (
    <DocsSidebarNavigation
      onOpenSearch={onOpenSearch}
      className={cn(
        "demo-scrollbar sticky top-14 hidden max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-r px-4 py-6 lg:grid",
        className
      )}
    />
  )
}

/** Mobile counterpart for the documentation sidebar, opened from the header. */
export function DocsSidebarMobile({
  onOpenSearch,
}: {
  onOpenSearch: () => void
}) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <MobileNavigationPopover
      title="Документация"
      triggerLabel="навигацию документации"
      open={open}
      onOpenChange={setOpen}
      panelClassName="gap-6"
    >
      <div className="grid gap-6">
        <section className="grid gap-3">
          <p className="text-sm font-medium text-muted-foreground">
            Разделы сайта
          </p>
          <MobileSectionNav onNavigate={close} />
        </section>
        <DocsSidebarNavigation
          onNavigate={close}
          onOpenSearch={() => {
            close()
            onOpenSearch()
          }}
          className="gap-5 border-t pt-5"
        />
      </div>
    </MobileNavigationPopover>
  )
}
