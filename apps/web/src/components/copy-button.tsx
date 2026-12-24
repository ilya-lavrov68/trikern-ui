import { useState } from "react"
import { Copy, CopyCheck } from "lucide-react"

export function CopyButton({
  value,
  label = "Скопировать",
  className = "",
}: {
  value: string
  label?: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      const field = document.createElement("textarea")
      field.value = value
      field.style.position = "fixed"
      field.style.opacity = "0"
      document.body.appendChild(field)
      field.select()
      document.execCommand("copy")
      field.remove()
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Скопировано" : label}
      title={copied ? "Скопировано" : label}
      className={`inline-flex h-8 items-center gap-1.5 rounded-md border bg-background px-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground ${className}`}
    >
      {copied ? (
        <CopyCheck
          aria-hidden="true"
          className="size-3.5 text-muted-foreground"
        />
      ) : (
        <Copy aria-hidden="true" className="size-3.5" />
      )}
      <span>{copied ? "Скопировано" : label}</span>
    </button>
  )
}
