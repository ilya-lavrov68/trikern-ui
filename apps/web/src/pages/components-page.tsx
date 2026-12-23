import { useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { Search } from "lucide-react"
import { Badge } from "@trikern/ui/components/badge"
import { Button } from "@trikern/ui/components/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@trikern/ui/components/input-group"
import {
  componentCategories,
  components,
  type ComponentCategory,
} from "@/lib/catalog"

function ComponentMiniPreview({ category }: { category: ComponentCategory }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-32 items-center justify-center overflow-hidden border-b bg-[linear-gradient(135deg,var(--muted),var(--background))] p-5"
    >
      <div className="w-full max-w-60">
        {category === "Основы" && (
          <div className="rounded-lg border bg-card p-3 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="h-2 w-20 rounded-full bg-foreground/80" />
              <span className="size-5 rounded-md bg-muted" />
            </div>
            <div className="mt-3 h-2 rounded-full bg-muted" />
            <div className="mt-2 h-2 w-2/3 rounded-full bg-muted" />
          </div>
        )}

        {category === "Формы" && (
          <div className="grid gap-2 rounded-lg border bg-card p-3 shadow-sm">
            <div className="flex h-7 items-center rounded-md border bg-background px-2">
              <span className="h-1.5 w-16 rounded-full bg-muted-foreground/40" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5">
                <span className="size-3.5 rounded border bg-background" />
                <span className="h-1.5 w-12 rounded-full bg-muted-foreground/40" />
              </span>
              <span className="h-7 w-16 rounded-md bg-primary" />
            </div>
          </div>
        )}

        {category === "Навигация" && (
          <div className="flex items-center gap-2 rounded-lg border bg-card px-3 py-3 shadow-sm">
            <span className="size-5 rounded-md bg-muted" />
            <span className="h-1.5 w-10 rounded-full bg-foreground/70" />
            <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
            <span className="h-1.5 w-12 rounded-full bg-muted-foreground/35" />
            <span className="ml-auto h-6 w-14 rounded-md border bg-background" />
          </div>
        )}

        {category === "Оверлеи" && (
          <div className="flex h-20 items-center justify-center rounded-lg border bg-background/60 p-2">
            <div className="w-40 rounded-lg border bg-popover p-3 shadow-lg">
              <div className="h-1.5 w-16 rounded-full bg-foreground/70" />
              <div className="mt-2 h-1 w-full rounded-full bg-muted" />
              <div className="mt-1 h-1 w-2/3 rounded-full bg-muted" />
              <div className="mt-3 flex justify-end gap-1.5">
                <span className="h-5 w-10 rounded border bg-background" />
                <span className="h-5 w-10 rounded bg-primary" />
              </div>
            </div>
          </div>
        )}

        {category === "Обратная связь" && (
          <div className="grid gap-3 rounded-lg border bg-card p-3 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="h-5 w-12 rounded-full bg-primary/15" />
              <span className="h-5 w-14 rounded-full border bg-background" />
              <span className="h-5 w-10 rounded-full bg-muted" />
            </div>
            <div className="flex items-center gap-2">
              <span className="size-6 rounded-full bg-foreground/15" />
              <span className="h-1.5 w-20 rounded-full bg-muted-foreground/40" />
            </div>
          </div>
        )}

        {category === "Данные" && (
          <div className="flex h-20 items-end justify-center gap-2 rounded-lg border bg-card px-4 pt-2 pb-3 shadow-sm">
            <span className="h-6 w-5 rounded-t bg-primary/35" />
            <span className="h-10 w-5 rounded-t bg-primary/55" />
            <span className="h-7 w-5 rounded-t bg-primary/40" />
            <span className="h-12 w-5 rounded-t bg-primary/80" />
            <span className="h-9 w-5 rounded-t bg-primary/60" />
          </div>
        )}

        {category === "AI-интерфейсы" && (
          <div className="grid gap-2">
            <div className="flex justify-start">
              <span className="h-7 w-36 rounded-xl rounded-bl-sm border bg-card shadow-sm" />
            </div>
            <div className="flex justify-end">
              <span className="h-7 w-28 rounded-xl rounded-br-sm bg-primary/15" />
            </div>
            <div className="flex justify-start">
              <span className="h-7 w-32 rounded-xl rounded-bl-sm border bg-card shadow-sm" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function ComponentsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState("")
  const currentCategory = searchParams.get("category") ?? "Все компоненты"

  const filteredComponents = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("ru")

    return components.filter((component) => {
      const matchesCategory =
        currentCategory === "Все компоненты" ||
        component.category === (currentCategory as ComponentCategory)
      const haystack =
        `${component.name} ${component.slug} ${component.category} ${component.description}`.toLocaleLowerCase(
          "ru"
        )

      return (
        matchesCategory &&
        (!normalizedQuery || haystack.includes(normalizedQuery))
      )
    })
  }, [currentCategory, query])

  const grouped = useMemo(
    () =>
      componentCategories
        .map((category) => ({
          category,
          items: filteredComponents.filter(
            (component) => component.category === category
          ),
        }))
        .filter((group) => group.items.length > 0),
    [filteredComponents]
  )

  function selectCategory(category: string) {
    setSearchParams(category === "Все компоненты" ? {} : { category })
  }

  return (
    <div className="site-container py-8 md:py-12">
      <header className="max-w-3xl border-b pb-6">
        <p className="text-sm text-muted-foreground">Trikern UI / Библиотека</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Компоненты
        </h1>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          Компоненты и примеры на Base UI. Изучайте API, смотрите состояния и
          добавляйте в проект только нужные файлы.
        </p>
      </header>

      <div className="grid gap-4 border-b py-4 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center">
        <div className="flex gap-1 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
          {["Все компоненты", ...componentCategories].map((category) => {
            const active = currentCategory === category
            return (
              <Button
                key={category}
                type="button"
                variant={active ? "secondary" : "ghost"}
                size="sm"
                onClick={() => selectCategory(category)}
                aria-pressed={active}
                className="shrink-0"
              >
                {category}
              </Button>
            )
          })}
        </div>

        <InputGroup>
          <InputGroupAddon>
            <Search aria-hidden="true" className="size-4" />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Поиск компонентов"
            placeholder="Поиск компонентов…"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
          {query && (
            <InputGroupAddon align="inline-end" className="py-1">
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={() => setQuery("")}
              >
                Очистить
              </Button>
            </InputGroupAddon>
          )}
        </InputGroup>
      </div>

      <div className="flex items-center justify-between gap-3 py-4 text-sm text-muted-foreground">
        <span>
          {filteredComponents.length} из {components.length} компонентов
        </span>
      </div>

      {grouped.length === 0 ? (
        <div className="rounded-lg border border-dashed px-6 py-12 text-center">
          <p className="font-medium">Ничего не найдено</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Измените поисковый запрос или категорию.
          </p>
          <Button
            type="button"
            variant="link"
            size="sm"
            className="mt-2"
            onClick={() => {
              setQuery("")
              selectCategory("Все компоненты")
            }}
          >
            Сбросить фильтры
          </Button>
        </div>
      ) : (
        <div className="grid gap-8">
          {grouped.map(({ category, items }) => (
            <section key={category} aria-labelledby={`category-${category}`}>
              <div className="mb-3 flex items-center justify-between border-b pb-2">
                <h2
                  id={`category-${category}`}
                  className="text-lg font-semibold tracking-tight"
                >
                  {category}
                </h2>
                <span className="text-xs text-muted-foreground">
                  {items.length}
                </span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((component) => (
                  <Link
                    key={component.slug}
                    to={`/components/${component.slug}`}
                    className="group overflow-hidden rounded-xl border bg-card transition-[border-color,background-color,box-shadow,transform] hover:-translate-y-0.5 hover:bg-muted/20 hover:shadow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <ComponentMiniPreview category={category} />
                    <div className="grid min-h-32 content-between gap-3 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-medium tracking-tight transition-colors group-hover:text-foreground">
                          {component.name}
                        </h3>
                        {component.base === "guide" && (
                          <Badge variant="outline">Guide</Badge>
                        )}
                      </div>
                      <p className="line-clamp-2 text-sm leading-5 text-muted-foreground">
                        {component.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
