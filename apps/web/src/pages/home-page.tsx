import { Link } from "react-router-dom"
import { Button } from "@trikern/ui/components/button"
import { CodePanel } from "@/components/code-panel"
import { components } from "@/lib/catalog"

const firstComponentCommand = "pnpm dlx shadcn@latest add button --base base"

export function HomePage() {
  return (
    <div className="site-container grid grid-cols-1 min-h-[calc(100svh-8rem)] content-start gap-12 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)] lg:content-center lg:items-center lg:gap-16">
      <section className="w-full max-w-3xl">
        <p className="text-sm font-medium text-muted-foreground">
          React-компоненты на базе Base UI
        </p>
        <h1 className="mt-4 max-w-3xl font-heading text-3xl leading-tight font-semibold tracking-tight sm:text-5xl sm:leading-tight">
          Компоненты остаются вашим кодом
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          Добавляйте через shadcn CLI только нужные части. Исходники остаются в
          проекте — меняйте разметку, стили и поведение под свой продукт.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button nativeButton={false} render={<Link to="/components" />}>
            Открыть каталог
          </Button>
          <Button
            nativeButton={false}
            render={<Link to="/installation" />}
            variant="outline"
          >
            Установка
          </Button>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          Живые примеры, API и команды установки для {components.length}{" "}
          компонентов.
        </p>
      </section>

      <section className="w-full max-w-2xl" aria-labelledby="first-component">
        <h2
          id="first-component"
          className="font-heading text-lg font-semibold tracking-tight"
        >
          Добавьте первую кнопку
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Скопируйте команду из документации и проверьте компонент в своём
          приложении.
        </p>
        <CodePanel
          code={firstComponentCommand}
          title="Быстрый старт"
          language="bash"
          className="mt-4"
        />
        <Link
          to="/docs"
          className="mt-4 inline-flex min-h-10 items-center text-sm font-medium underline underline-offset-4 hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          Как это работает
        </Link>
      </section>
    </div>
  )
}
