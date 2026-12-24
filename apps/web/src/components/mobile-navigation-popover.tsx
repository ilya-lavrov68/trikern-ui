import { useEffect, useState, type ReactNode } from "react"
import { Button } from "@trikern/ui/components/button"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@trikern/ui/components/popover"
import { cn } from "@trikern/ui/lib/utils"

type MobileNavigationPopoverProps = {
  title: string
  triggerLabel: string
  open: boolean
  onOpenChange: (open: boolean) => void
  children: ReactNode
  className?: string
  panelClassName?: string
}

function MenuGlyph({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-8 w-4 items-center justify-center"
    >
      <span className="relative size-4">
        <span
          className={cn(
            "absolute left-0 block h-0.5 w-4 bg-foreground transition-all duration-100",
            open ? "top-[0.4rem] -rotate-45" : "top-1"
          )}
        />
        <span
          className={cn(
            "absolute left-0 block h-0.5 w-4 bg-foreground transition-all duration-100",
            open ? "top-[0.4rem] rotate-45" : "top-2.5"
          )}
        />
      </span>
    </span>
  )
}

function getAlignOffset() {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return -16
  }

  return window.matchMedia("(max-width: 640px)").matches ? -16 : -24
}

export function MobileNavigationPopover({
  title,
  triggerLabel,
  open,
  onOpenChange,
  children,
  className,
  panelClassName,
}: MobileNavigationPopoverProps) {
  const [alignOffset, setAlignOffset] = useState(getAlignOffset)

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return undefined

    const mediaQuery = window.matchMedia("(max-width: 640px)")
    const handleChange = (event: MediaQueryListEvent) => {
      setAlignOffset(event.matches ? -16 : -24)
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  return (
    <Popover modal open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={cn(
              "touch-manipulation items-center justify-start gap-2.5 px-2 lg:hidden",
              className
            )}
            aria-label={`${open ? "Закрыть" : "Открыть"} ${triggerLabel}`}
            title={title}
          />
        }
      >
        <MenuGlyph open={open} />
        <span className="flex h-8 items-center text-lg leading-none font-medium">
          Меню
        </span>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        side="bottom"
        alignOffset={alignOffset}
        sideOffset={12}
        collisionPadding={0}
        className="cn-mobile-navigation-popover no-scrollbar h-[calc(100dvh_-_3.5rem)] w-screen max-w-none overflow-y-auto overscroll-contain rounded-none border-none bg-background p-0 ring-0 duration-100 lg:hidden data-open:animate-none"
      >
        <PopoverTitle className="sr-only">{title}</PopoverTitle>
        <div
          className={cn(
            "flex min-h-full flex-col gap-8 px-6 py-6",
            panelClassName
          )}
        >
          {children}
        </div>
      </PopoverContent>
    </Popover>
  )
}
