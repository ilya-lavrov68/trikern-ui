# Trikern UI

Открытая библиотека React-компонентов и документация на русском языке. Компоненты можно изучать в живых примерах, добавлять в свой проект и адаптировать под собственную дизайн-систему.

**Сайт:** [ilya-lavrov68.github.io/trikern-ui](https://ilya-lavrov68.github.io/trikern-ui/)

## Возможности

- Каталог компонентов, сгруппированный по назначению, с поиском и примерами.
- Документация по установке, темизации и доступности.
- Charts — графики с токенами темы.
- Maia, Tailwind CSS v4, Geist и Lucide; интерактивные основы — Base UI.
- Режимы light/dark/system, командный поиск и copy-to-clipboard.

## Структура репозитория

```text
apps/web/                 Vite-приложение: сайт и документация
packages/ui/              @trikern/ui: компоненты, хуки и стили
.github/workflows/        GitHub Pages deployment workflow
pnpm-workspace.yaml       Конфигурация pnpm monorepo
```

Приложение использует `HashRouter`, чтобы внутренние страницы работали на GitHub Pages без серверного rewrite. Не меняйте это на `BrowserRouter`, если одновременно не добавляете надёжный fallback для Pages.

## Локальная разработка

Требуется Node.js `>=20.19.0` и Corepack.

```bash
corepack enable
corepack pnpm install
corepack pnpm dev
```

Vite поднимет сайт на `http://localhost:5173`.

## Проверки и production build

```bash
corepack pnpm --filter @trikern/ui lint
corepack pnpm --filter @trikern/web lint
corepack pnpm --filter @trikern/ui typecheck
corepack pnpm --filter @trikern/web typecheck
corepack pnpm --filter @trikern/web test
corepack pnpm --filter @trikern/web build
```

Или запустите build всех workspace-пакетов командой `corepack pnpm build`.

## Добавление компонента

Компоненты хранятся в `packages/ui/src/components/`, а список и описания для сайта — в `apps/web/src/lib/catalog.ts`. После добавления обновите каталог и пример в `apps/web/src/components/component-showcase.tsx`, если он нужен.

Для добавления Base UI-компонента в приложение используйте shadcn CLI из корня проекта:

```bash
corepack pnpm dlx shadcn@latest add button --base base -c apps/web
```

Настройки генератора находятся в `apps/web/components.json`; приложение импортирует исходники пакета через workspace `@trikern/ui`.

## Публикация

GitHub Actions собирает `apps/web` и публикует содержимое `apps/web/dist` в GitHub Pages. Для Pages Vite получает базовый URL `/trikern-ui/`; локальная разработка использует `/`.
