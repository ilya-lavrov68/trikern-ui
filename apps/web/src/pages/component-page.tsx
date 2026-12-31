import { lazy, Suspense, useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ChevronRight, ExternalLink } from "lucide-react"
import { Badge } from "@trikern/ui/components/badge"
import { Button } from "@trikern/ui/components/button"
import { Card, CardHeader, CardTitle } from "@trikern/ui/components/card"
import { Separator } from "@trikern/ui/components/separator"
import { CodePanel } from "@/components/code-panel"
import {
  componentImport,
  componentInstallCommand,
  components,
  getComponent,
} from "@/lib/catalog"

const ComponentShowcase = lazy(() =>
  import("@/components/component-showcase").then((module) => ({
    default: module.ComponentShowcase,
  }))
)

const componentSections = [
  { id: "preview", label: "Пример" },
  { id: "install", label: "Установка" },
  { id: "usage", label: "Импорт" },
  { id: "api", label: "Экспорты" },
]

export function ComponentPage() {
  const { slug } = useParams()
  const component = getComponent(slug)
  const [activeSectionState, setActiveSectionState] = useState({
    slug,
    id: "preview",
  })
  const activeSection =
    activeSectionState.slug === slug ? activeSectionState.id : "preview"

  useEffect(() => {
    const article = document.getElementById("component-page-content")
    const headings = article?.querySelectorAll<HTMLElement>("h2[id], h3[id]")
    if (!headings?.length || !("IntersectionObserver" in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const activeHeading = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top
          )[0]

        if (activeHeading) {
          setActiveSectionState({ slug, id: activeHeading.target.id })
        }
      },
      { rootMargin: "-80px 0px -70% 0px" }
    )

    headings.forEach((heading) => observer.observe(heading))
    return () => observer.disconnect()
  }, [slug])

  if (!component) {
    return (
      <div className="site-container grid min-h-[55vh] content-center justify-items-start py-16">
        <div className="flex items-center gap-2">
          <Badge variant="outline">404</Badge>
          <span className="text-sm font-medium text-muted-foreground">
            Каталог компонентов
          </span>
        </div>
        <h1 className="mt-4 font-heading text-4xl font-semibold">
          Компонент не найден
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">
          Возможно, ссылка устарела. Вернитесь к каталогу и выберите компонент
          из списка.
        </p>
        <Button
          nativeButton={false}
          render={<Link to="/components" />}
          className="mt-6"
        >
          К каталогу <ChevronRight />
        </Button>
      </div>
    )
  }

  const index = components.findIndex((item) => item.slug === component.slug)
  const previous =
    components[(index - 1 + components.length) % components.length]
  const next = components[(index + 1) % components.length]
  const importCode =
    component.base === "guide"
      ? componentImport(component)
      : `import { ${component.exports.slice(0, 4).join(", ")} } from "@trikern/ui/components/${component.slug}"`

  return (
    <div className="site-container py-8 sm:py-12">
      <div className="mb-7 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <Link
          to="/components"
          className="transition-colors hover:text-foreground"
        >
          Компоненты
        </Link>
        <span aria-hidden="true">/</span>
        <span>{component.category}</span>
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{component.name}</span>
      </div>

      <div className="grid min-w-0 gap-10 xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-14">
        <article
          id="component-page-content"
          className="grid min-w-0 content-start gap-8 [&>*]:min-w-0"
        >
          <header className="max-w-3xl border-b pb-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">
                {component.base === "guide" ? "Руководство" : "Base UI"}
              </Badge>
            </div>
            <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              {component.name}
            </h1>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              {component.description}
            </p>
          </header>

          <section>
            <h2
              id="preview"
              className="mb-3 scroll-mt-24 text-xl font-semibold tracking-tight"
            >
              Пример
            </h2>
            <div className="flex min-h-[220px] items-center justify-center overflow-hidden rounded-xl border bg-card p-5 sm:min-h-[260px] sm:p-8">
              <div className="flex w-full max-w-2xl items-center justify-center">
                <Suspense
                  fallback={
                    <p className="text-sm text-muted-foreground">
                      Загружаем пример…
                    </p>
                  }
                >
                  <ComponentShowcase slug={component.slug} />
                </Suspense>
              </div>
            </div>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Интерактивный пример собран из исходников Trikern UI. Попробуйте
              управление клавиатурой и разные состояния.
            </p>
          </section>

          <section className="grid gap-3">
            <h2
              id="install"
              className="scroll-mt-24 text-xl font-semibold tracking-tight"
            >
              Установка
            </h2>
            {component.base === "guide" ? (
              <Card className="border-dashed bg-muted/20">
                <CardHeader className="gap-2">
                  <CardTitle className="text-sm">
                    Отдельный пакет не нужен
                  </CardTitle>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Form — нативный элемент HTML. Используйте его вместе с Field
                    и встроенной в браузер валидацией.
                  </p>
                </CardHeader>
              </Card>
            ) : (
              <CodePanel
                code={componentInstallCommand(component)}
                title="терминал"
                language="bash"
              />
            )}
          </section>

          <section className="grid gap-3">
            <h2
              id="usage"
              className="scroll-mt-24 text-xl font-semibold tracking-tight"
            >
              Импорт
            </h2>
            <CodePanel code={importCode} title={`${component.slug}.tsx`} />
            <p className="text-xs leading-5 text-muted-foreground">
              Используйте только нужные exports. Все пропсы доступны из
              TypeScript, а разметку и стили можно адаптировать в своём проекте.
            </p>
          </section>

          <section className="grid gap-4">
            <h2
              id="api"
              className="scroll-mt-24 text-xl font-semibold tracking-tight"
            >
              Экспорты
            </h2>
            <div className="overflow-hidden rounded-xl border bg-card">
              {component.exports.map((name, exportIndex) => (
                <div
                  key={name}
                  className={`flex items-center justify-between gap-3 px-4 py-3 ${exportIndex > 0 ? "border-t" : ""}`}
                >
                  <code className="font-mono text-xs">{name}</code>
                  <span className="text-[10px] text-muted-foreground">
                    {exportIndex === 0 ? "основной экспорт" : "составная часть"}
                  </span>
                </div>
              ))}
            </div>
            {component.docsUrl && (
              <a
                href={component.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                Документация Base UI <ExternalLink className="size-3.5" />
              </a>
            )}
          </section>

          <nav
            aria-label="Другие компоненты"
            className="grid gap-3 border-t pt-6 sm:grid-cols-2"
          >
            <Link
              to={`/components/${previous.slug}`}
              className="group flex items-center gap-3 rounded-lg border px-4 py-3 transition-colors hover:bg-muted/50"
            >
              <ArrowLeft className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5" />
              <span className="min-w-0">
                <span className="block text-[10px] text-muted-foreground">
                  Предыдущий
                </span>
                <span className="mt-1 block truncate text-sm font-medium">
                  {previous.name}
                </span>
              </span>
            </Link>
            <Link
              to={`/components/${next.slug}`}
              className="group flex items-center justify-end gap-3 rounded-lg border px-4 py-3 text-right transition-colors hover:bg-muted/50"
            >
              <span className="min-w-0">
                <span className="block text-[10px] text-muted-foreground">
                  Следующий
                </span>
                <span className="mt-1 block truncate text-sm font-medium">
                  {next.name}
                </span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          </nav>
        </article>

        <aside className="hidden xl:block">
          <nav
            aria-label="На этой странице"
            className="sticky top-24 grid gap-1 border-l pl-4"
          >
            <p className="mb-2 text-[10px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              На странице
            </p>
            {componentSections.map((item) => {
              const isActive = activeSection === item.id

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    const prefersReducedMotion = window.matchMedia(
                      "(prefers-reduced-motion: reduce)"
                    ).matches
                    document.getElementById(item.id)?.scrollIntoView({
                      behavior: prefersReducedMotion ? "instant" : "smooth",
                      block: "start",
                    })
                  }}
                  className={`rounded-md px-2 py-1.5 text-xs transition-colors ${
                    isActive
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
            <Separator className="my-3" />
            <Link
              to="/components"
              className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              Все компоненты <ChevronRight className="size-3.5" />
            </Link>
          </nav>
        </aside>
      </div>
    </div>
  )
}
