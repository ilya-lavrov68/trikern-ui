import { MobileNavigationPopover } from "@/components/mobile-navigation-popover"
import { MobileSectionNav } from "@/components/mobile-section-nav"

type MobileNavProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  className?: string
}

export function MobileNav({ open, onOpenChange, className }: MobileNavProps) {
  return (
    <MobileNavigationPopover
      title="Разделы сайта"
      triggerLabel="меню сайта"
      open={open}
      onOpenChange={onOpenChange}
      className={className}
    >
      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium text-muted-foreground">Меню</p>
        <MobileSectionNav
          onNavigate={() => onOpenChange(false)}
          variant="large"
          className="gap-3"
        />
      </div>
    </MobileNavigationPopover>
  )
}
