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
                    className="group flex min-h-24 flex-col justify-between gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-medium tracking-tight">
                        {component.name}
                      </h3>
                      {component.base === "guide" && (
                        <Badge variant="outline">Guide</Badge>
                      )}
                    </div>
                    <p className="text-sm leading-5 text-muted-foreground">
                      {component.description}
                    </p>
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
