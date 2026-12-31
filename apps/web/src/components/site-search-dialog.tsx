import { useState } from "react"
import { BookOpen, LayoutGrid, Layers3 } from "lucide-react"
import { useNavigate } from "react-router-dom"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@trikern/ui/components/command"
import { components } from "@/lib/catalog"

type SearchGroupName = "Документация" | "Разделы" | "Компоненты"

type SearchItem = {
  title: string
  path: string
  group: SearchGroupName
  description: string
  keywords: string[]
}

const documentationItems: SearchItem[] = [
  {
    title: "Начало работы",
    path: "/docs",
    group: "Документация",
    description: "Добавьте первый компонент в проект.",
    keywords: ["старт", "start", "quick start"],
  },
  {
    title: "Установка",
    path: "/installation",
    group: "Документация",
    description: "Настройте проект и установите компоненты.",
    keywords: ["install", "setup", "cli"],
  },
  {
    title: "Переход на Base UI",
    path: "/docs/migration",
    group: "Документация",
    description: "Перенесите компоненты постепенно.",
    keywords: ["migration", "миграция"],
  },
  {
    title: "Темизация",
    path: "/docs/theming",
    group: "Документация",
    description: "Настройте цвета и CSS-переменные.",
    keywords: ["theme", "tokens", "css", "цвета"],
  },
  {
    title: "Доступность",
    path: "/docs/accessibility",
    group: "Документация",
    description: "Клавиатура, фокус и семантика.",
    keywords: ["accessibility", "a11y", "клавиатура"],
  },
]

const sectionItems: SearchItem[] = [
  {
    title: "Каталог компонентов",
    path: "/components",
    group: "Разделы",
    description: "Живые примеры, API и установка.",
    keywords: ["components", "библиотека"],
  },
  {
    title: "Charts",
    path: "/charts",
    group: "Разделы",
    description: "Графики и примеры визуализации данных.",
    keywords: ["графики", "данные", "charts"],
  },
]

const componentItems: SearchItem[] = components.map((component) => ({
  title: component.name,
  path: `/components/${component.slug}`,
  group: "Компоненты",
  description: component.description,
  keywords: [component.slug, component.category],
}))

const searchGroups: { name: SearchGroupName; items: SearchItem[] }[] = [
  { name: "Документация", items: documentationItems },
  { name: "Разделы", items: sectionItems },
  { name: "Компоненты", items: componentItems },
]

function exactSearchGroups(searchQuery: string) {
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase()
  if (!normalizedQuery) return []

  return searchGroups.flatMap(({ name, items }) => {
    const exactItems = items.filter((item) => {
      const slug = item.path.slice(item.path.lastIndexOf("/") + 1)
      return [item.title, slug].some(
        (value) => value.trim().toLocaleLowerCase() === normalizedQuery
      )
    })

    return exactItems.length > 0 ? [{ name, items: exactItems }] : []
  })
}

function SearchGroupIcon({ group }: { group: SearchGroupName }) {
  const Icon =
    group === "Документация"
      ? BookOpen
      : group === "Разделы"
        ? LayoutGrid
        : Layers3

  return <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
}

export function SiteSearchDialog({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState("")
  const exactGroups = exactSearchGroups(searchQuery)
  const groups = exactGroups.length > 0 ? exactGroups : searchGroups

  return (
    <CommandDialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      title="Поиск по Trikern UI"
      description="Найдите страницу документации или компонент"
      showCloseButton
      className="top-[10vh] max-h-[80vh] w-[calc(100vw-2rem)] max-w-xl gap-0 overflow-hidden border border-border bg-popover p-0 text-popover-foreground sm:max-w-2xl"
    >
      <Command
        label="Поиск по документации и компонентам"
        loop
        shouldFilter={exactGroups.length === 0}
        className="h-[min(72vh,38rem)] rounded-none border-0 bg-popover p-0 text-popover-foreground"
      >
        <div className="site-search-input-shell shrink-0 border-b bg-popover px-4 py-3 pr-14">
          <CommandInput
            autoFocus
            onValueChange={setSearchQuery}
            aria-label="Поиск по документации и компонентам"
            placeholder="Найти компонент, раздел или документацию…"
            className="text-base placeholder:text-muted-foreground/80"
          />
        </div>
        <CommandList className="max-h-none min-h-0 flex-1 p-2">
          <CommandEmpty>
            Ничего не найдено. Проверьте запрос или введите другое слово.
          </CommandEmpty>
          {groups.map(({ name, items }) => (
            <CommandGroup key={name} heading={name}>
              {items.map((item) => (
                <CommandItem
                  key={item.path}
                  value={item.path}
                  onSelect={() => {
                    navigate(item.path)
                    onClose()
                  }}
                  keywords={[
                    item.title,
                    item.group,
                    item.description,
                    ...item.keywords,
                  ]}
                  className="min-h-11 cursor-pointer gap-3 rounded-md px-3 py-2"
                >
                  <SearchGroupIcon group={name} />
                  <span className="min-w-0 flex-1 truncate">{item.title}</span>
                  <span className="hidden max-w-[45%] truncate text-xs text-muted-foreground sm:block">
                    {item.description}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t bg-muted px-4 py-3 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <kbd className="rounded border bg-background px-1.5 py-0.5 font-sans text-[10px]">
              ↑↓
            </kbd>
            Переместиться
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="rounded border bg-background px-1.5 py-0.5 font-sans text-[10px]">
              ↵
            </kbd>
            Открыть
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="rounded border bg-background px-1.5 py-0.5 font-sans text-[10px]">
              Esc
            </kbd>
            Закрыть
          </span>
        </div>
      </Command>
    </CommandDialog>
  )
}
