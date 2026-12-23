import { useEffect, useState } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { ChevronDown, Menu } from "lucide-react"
import { Button } from "@trikern/ui/components/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@trikern/ui/components/collapsible"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@trikern/ui/components/sheet"
import { cn } from "@trikern/ui/lib/utils"
import {
  componentCategories,
  components,
  type ComponentCategory,
} from "@/lib/catalog"

type SidebarNavigationProps = {
  className?: string
  onNavigate?: () => void
}

function ComponentsSidebarNavigation({
  className,
  onNavigate,
}: SidebarNavigationProps) {
  const { pathname } = useLocation()
  const activeCategory = components.find(
    (component) => pathname === `/components/${component.slug}`
  )?.category
  const [openCategories, setOpenCategories] = useState<Set<ComponentCategory>>(
    () => (activeCategory ? new Set([activeCategory]) : new Set())
  )

  useEffect(() => {
    if (!activeCategory) return

    setOpenCategories((current) =>
      current.has(activeCategory)
        ? current
        : new Set(current).add(activeCategory)
    )
  }, [activeCategory])

  return (
    <nav
      aria-label="Список компонентов"
      className={cn("grid content-start gap-6", className)}
    >
      <div className="grid gap-1">
        <NavLink
          to="/components"
          end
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
          Обзор
        </NavLink>
      </div>

      {componentCategories.map((category) => {
        const items = components.filter(
          (component) => component.category === category
        )
        if (items.length === 0) return null

        const isOpen = openCategories.has(category)

        return (
          <Collapsible
            key={category}
            open={isOpen}
            onOpenChange={(open) =>
              setOpenCategories((current) => {
                const next = new Set(current)
                if (open) next.add(category)
                else next.delete(category)
                return next
              })
            }
            className="min-w-0"
          >
            <CollapsibleTrigger className="group flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
              <span className="truncate">{category}</span>
              <ChevronDown
                aria-hidden="true"
                className="size-3.5 shrink-0 transition-transform duration-200 group-data-[panel-open]:rotate-180"
              />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="min-h-0 overflow-hidden">
                <div className="grid gap-0.5 pt-1">
                  {items.map((item) => (
                    <NavLink
                      key={item.slug}
                      to={`/components/${item.slug}`}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        cn(
                          "truncate rounded-md px-2 py-1.5 text-sm transition-colors",
                          isActive
                            ? "bg-muted font-medium text-foreground"
                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                        )
                      }
                    >
                      {item.name}
                    </NavLink>
                  ))}
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        )
      })}
    </nav>
  )
}

/** Desktop docs navigation, pinned below the shared site header. */
export function ComponentsSidebar({ className }: { className?: string }) {
  return (
    <ComponentsSidebarNavigation
      className={cn(
        "demo-scrollbar sticky top-14 hidden max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-r px-4 py-6 lg:block",
        className
      )}
    />
  )
}

/** Mobile counterpart for component docs, opened from the site header. */
export function ComponentsSidebarMobile() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="lg:hidden"
            aria-label="Открыть список компонентов"
            title="Навигация компонентов"
          />
        }
      >
        <Menu aria-hidden="true" />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-72 max-w-none gap-0 overflow-hidden p-0"
      >
        <SheetHeader className="border-b px-4 py-4 pr-14">
          <SheetTitle className="text-sm">Компоненты</SheetTitle>
          <SheetDescription className="sr-only">
            Навигация по каталогу компонентов Trikern UI.
          </SheetDescription>
        </SheetHeader>
        <ComponentsSidebarNavigation
          onNavigate={() => setOpen(false)}
          className="demo-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4"
        />
      </SheetContent>
    </Sheet>
  )
}
