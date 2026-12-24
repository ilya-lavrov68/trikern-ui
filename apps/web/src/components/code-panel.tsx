import { CopyButton } from "@/components/copy-button"

export function CodePanel({
  code,
  title = "Пример",
  language = "tsx",
  className = "",
}: {
  code: string
  title?: string
  language?: string
  className?: string
}) {
  return (
    <section
      className={`overflow-hidden rounded-xl border bg-card ${className}`}
    >
      <div className="flex min-h-11 items-center justify-between gap-3 border-b px-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="truncate font-mono text-xs text-muted-foreground">
            {title}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
            {language}
          </span>
          <CopyButton value={code} label="Копировать" className="h-7 px-2" />
        </div>
      </div>
      <pre
        tabIndex={0}
        className="demo-scrollbar max-h-[420px] overflow-auto bg-muted/25 p-4 text-[12px] leading-6 text-foreground focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:outline-none focus-visible:ring-inset sm:p-5 sm:text-[13px]"
      >
        <code>{code}</code>
      </pre>
    </section>
  )
}
