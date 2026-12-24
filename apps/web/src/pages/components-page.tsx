import { useEffect, useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { ArrowUpRight, ChevronDown, Search } from "lucide-react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@trikern/ui/components/collapsible"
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

function useCompactCatalog() {
  const [isCompact, setIsCompact] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 640
  )

  useEffect(() => {
    const updateViewport = () => setIsCompact(window.innerWidth < 640)
    window.addEventListener("resize", updateViewport)
    return () => window.removeEventListener("resize", updateViewport)
  }, [])

  return isCompact
}

export function ComponentsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState("")
  const [openOverrides, setOpenOverrides] = useState<
    Map<ComponentCategory, boolean>
  >(() => new Map())
  const currentCategory = searchParams.get("category") ?? "Все компоненты"
  const hasSearchQuery = query.trim().length > 0
  const isCompact = useCompactCatalog()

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
          {grouped.map(({ category, items }) => {
            const isOpen =
              hasSearchQuery ||
              currentCategory === category ||
              (openOverrides.get(category) ?? !isCompact)

            return (
              <section
                key={category}
                aria-labelledby={`category-${category}`}
                className="min-w-0"
              >
                <Collapsible
                  open={isOpen}
                  onOpenChange={(open) =>
                    setOpenOverrides((current) =>
                      new Map(current).set(category, open)
                    )
                  }
                >
                  <div className="mb-2 flex items-center border-b">
                    <h2
                      id={`category-${category}`}
                      className="min-w-0 flex-1 text-lg font-semibold tracking-tight"
                    >
                      <CollapsibleTrigger className="group flex min-h-11 w-full items-center justify-between gap-3 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                        <span className="truncate">{category}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className="size-4 shrink-0 text-muted-foreground transition-transform group-data-[panel-open]:rotate-180"
                        />
                      </CollapsibleTrigger>
                    </h2>
                    <span className="pl-3 text-xs text-muted-foreground">
                      {items.length}
                    </span>
                  </div>
                  <CollapsibleContent>
                    <div className="grid gap-0 sm:grid-cols-2 sm:gap-2 lg:grid-cols-3">
                      {items.map((component) => (
                        <Link
                          key={component.slug}
                          to={`/components/${component.slug}`}
                          className="group flex min-h-0 flex-col justify-start gap-2 border-b px-2 py-3 transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:min-h-32 sm:justify-between sm:gap-5 sm:rounded-lg sm:border sm:bg-card sm:p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h3 className="font-medium tracking-tight">
                                {component.name}
                              </h3>
                              <p className="mt-1.5 text-sm leading-5 text-muted-foreground">
                                {component.description}
                              </p>
                            </div>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                            />
                          </div>
                          {component.base === "guide" && (
                            <Badge variant="outline" className="w-fit">
                              Guide
                            </Badge>
                          )}
                        </Link>
                      ))}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}
