import { Link, useLocation } from "react-router-dom"
import { cn } from "@trikern/ui/lib/utils"

export const siteNavigationItems = [
  { label: "Документация", to: "/docs" },
  { label: "Компоненты", to: "/components" },
  { label: "Charts", to: "/charts" },
]

export function MobileSectionNav({
  onNavigate,
  className,
  variant = "default",
}: {
  onNavigate?: () => void
  className?: string
  variant?: "default" | "large"
}) {
  const { pathname } = useLocation()
  const isInstallation = pathname === "/installation"

  return (
    <nav
      aria-label="Разделы сайта"
      className={cn("grid content-start gap-1", className)}
    >
      {siteNavigationItems.map(({ label, to }) => {
        const isCurrentSection =
          to === "/docs"
            ? isInstallation || pathname === to || pathname.startsWith(`${to}/`)
            : to === "/components"
              ? pathname === to || pathname.startsWith(`${to}/`)
              : pathname === to

        return (
          <Link
            key={to}
            to={to}
            onClick={onNavigate}
            aria-current={isCurrentSection ? "page" : undefined}
            className={cn(
              "flex items-center transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              variant === "large"
                ? "min-h-11 rounded-md px-3 py-2 text-2xl font-medium"
                : "min-h-10 rounded-md px-3 py-2 text-sm",
              isCurrentSection
                ? variant === "large"
                  ? "text-foreground"
                  : "bg-muted font-medium text-foreground"
                : variant === "large"
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            )}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
