import { NavLink, useLocation } from "react-router-dom"
import { cn } from "@trikern/ui/lib/utils"
import { componentCategories, components } from "@/lib/catalog"

/**
 * Left navigation for the components section — structure mirrors the
 * ui.shadcn.com docs layout (grouped sidebar + active highlight), visuals
 * stay in the Maia/X design language.
 */
export function ComponentsSidebar({ className }: { className?: string }) {
  const { pathname } = useLocation()

  return (
    <nav
      aria-label="Список компонентов"
      className={cn(
        "demo-scrollbar sticky top-14 hidden max-h-[calc(100vh-3.5rem)] overflow-y-auto overscroll-contain border-r px-4 py-6 lg:block",
        className
      )}
    >
      <div className="grid gap-6">
        <div className="grid gap-1">
          <NavLink
            to="/components"
            end
            className={({ isActive }) =>
              cn(
                "rounded-md px-2 py-1.5 text-sm transition-colors",
                isActive && pathname === "/components"
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )
            }
          >
            Обзор
          </NavLink>
        </div>

        {componentCategories.map((category) => {
          const items = components.filter((c) => c.category === category)
          if (items.length === 0) return null

          return (
            <div key={category} className="grid gap-0.5">
              <p className="mb-1 px-2 text-xs font-medium text-muted-foreground">
                {category}
              </p>
              {items.map((item) => (
                <NavLink
                  key={item.slug}
                  to={`/components/${item.slug}`}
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
          )
        })}
      </div>
    </nav>
  )
}
