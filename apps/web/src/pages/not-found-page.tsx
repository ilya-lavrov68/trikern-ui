import { Link } from "react-router-dom"
import { ArrowLeft, Compass } from "lucide-react"
import { Button } from "@trikern/ui/components/button"

export function NotFoundPage() {
  return (
    <div className="site-container grid min-h-[55vh] content-center justify-items-start py-16">
      <div className="flex size-12 items-center justify-center rounded-2xl border bg-muted/40">
        <Compass className="size-5 text-muted-foreground" />
      </div>
      <p className="mt-6 font-mono text-xs text-muted-foreground">ОШИБКА 404</p>
      <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
        Страница не найдена
      </h1>
      <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground">
        Возможно, адрес изменился или ссылка устарела. Перейдите на главную или
        откройте каталог компонентов.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button nativeButton={false} render={<Link to="/" />}>
          <ArrowLeft className="size-4" />
          На главную
        </Button>
        <Button
          nativeButton={false}
          render={<Link to="/components" />}
          variant="outline"
        >
          Каталог компонентов
        </Button>
      </div>
    </div>
  )
}
