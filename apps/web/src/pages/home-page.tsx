import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import { Badge } from "@trikern/ui/components/badge"
import { Button } from "@trikern/ui/components/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@trikern/ui/components/card"
import { Checkbox } from "@trikern/ui/components/checkbox"
import { Field, FieldLabel } from "@trikern/ui/components/field"
import { Input } from "@trikern/ui/components/input"
import { Switch } from "@trikern/ui/components/switch"
import { CodePanel } from "@/components/code-panel"
import { components } from "@/lib/catalog"

const installCommand = "pnpm dlx shadcn@latest add button --base base"

export function HomePage() {
  return (
    <div className="w-full min-w-0 overflow-x-clip">
      <section className="border-b">
        <div className="site-container grid min-w-0 gap-8 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)] lg:items-center lg:gap-14 lg:py-16">
          <div className="min-w-0">
            <h1 className="max-w-2xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl">
              Компоненты для вашего продукта
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Trikern UI — исходники на Base UI в стиле shadcn. Выберите нужное
              и адаптируйте под свой интерфейс.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <Button render={<Link to="/components" />}>
                Открыть каталог
              </Button>
              <Button render={<Link to="/docs" />} variant="outline">
                Документация
              </Button>
            </div>
          </div>

          <div className="min-w-0 lg:ml-auto lg:w-full lg:max-w-xl">
            <div className="site-glass min-w-0 rounded-3xl p-3 sm:p-5">
              <Card className="min-w-0">
                <CardHeader className="grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <CardTitle className="min-w-0 text-base">
                    Рабочее пространство
                  </CardTitle>
                  <Badge variant="secondary">Черновик</Badge>
                </CardHeader>
                <CardContent className="grid min-w-0 gap-5">
                  <Field>
                    <FieldLabel htmlFor="home-project-name">
                      Название проекта
                    </FieldLabel>
                    <Input
                      id="home-project-name"
                      defaultValue="Запуск продукта"
                    />
                  </Field>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <label className="flex min-w-0 items-center gap-2.5 text-sm">
                      <Checkbox defaultChecked />
                      Уведомления
                    </label>
                    <div className="flex items-center gap-2.5 text-sm">
                      <span>Автосохранение</span>
                      <Switch defaultChecked aria-label="Автосохранение" />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 border-t pt-4">
                    <Button>Сохранить</Button>
                    <Button variant="outline">Отмена</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="site-container min-w-0 py-8 sm:py-10">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight">Компоненты</h2>
          <Button render={<Link to="/components" />} variant="ghost" size="sm">
            Весь каталог <ChevronRight aria-hidden="true" />
          </Button>
        </div>
        <div className="grid min-w-0 grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {components.slice(0, 12).map((component) => (
            <Link
              key={component.slug}
              to={`/components/${component.slug}`}
              className="group flex min-w-0 items-center justify-between gap-3 border-t py-3 text-sm transition-colors hover:text-foreground"
            >
              <span className="truncate text-muted-foreground group-hover:text-foreground">
                {component.name}
              </span>
              <ChevronRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t bg-muted/20">
        <div className="site-container grid min-w-0 gap-4 py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:items-center">
          <h2 className="text-lg font-semibold tracking-tight">Установка</h2>
          <CodePanel
            code={installCommand}
            title="терминал"
            language="bash"
            className="min-w-0"
          />
        </div>
      </section>
    </div>
  )
}
