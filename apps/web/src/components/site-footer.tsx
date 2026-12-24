import { Link } from "react-router-dom"

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="site-container flex flex-col gap-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Link to="/" className="font-medium">
            Trikern UI
          </Link>
          <span className="text-muted-foreground">Base UI, лицензия MIT</span>
        </div>
        <nav
          aria-label="Ссылки в подвале"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground"
        >
          <Link className="hover:text-foreground" to="/docs">
            Документация
          </Link>
          <Link className="hover:text-foreground" to="/components">
            Компоненты
          </Link>
          <a
            className="hover:text-foreground"
            href="https://github.com/ilya-lavrov68/trikern-ui"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  )
}
