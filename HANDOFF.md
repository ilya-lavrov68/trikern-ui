# HANDOFF: доделать Этап 3 (сайт в структуре ui.shadcn.com)

**Дата:** 2026-12-24. Работай в `/workspace`, ветка текущая, коммить маленькими шагами.
**Пакеты:** pnpm@9 (node v20; `packageManager` в package.json указывает pnpm@11 — при установке используй `pnpm install --config.package-manager-strict=false`).

## Контекст проекта
Монорепо библиотеки компонентов на базе shadcn/ui + Base UI (@base-ui-components/react), дизайн-язык X/Twitter ("Maia").
- `packages/ui` — библиотека (`@trikern/ui`), src/components/*.tsx, src/styles/{animations.css, glass.css, style-maia.css}
- `apps/web` — сайт-витрина (`@trikern/web`, Vite + React Router), src/pages/component-page.tsx, component-showcase.tsx (~1818 строк), catalog.ts (каталог + `componentCategories`), App.tsx (маршруты).

## Уже сделано (НЕ переделывать)
- **Этап 1 (стекло)** — закоммичено: токены `--glass-*` и утилиты `.cn-glass`/`.cn-glass-bar` в `packages/ui/src/styles/glass.css`, подключено в globals.css; `prefers-reduced-transparency` + `@supports`-фолбэк; дубли удалены из `apps/web/src/site.css`.
- **Этап 2 (анимации)** — закоммичено (e48a6d2, 657196f):
  - Фикс аккордеона: transition `grid-template-rows 0fr→1fr` + `@starting-style` (обе фазы плавные), селекторы по `data-slot="accordion-content"/"collapsible-content"` + data-open/data-closed (Base UI, НЕ Radix data-state).
  - Единый источник motion: `packages/ui/src/styles/animations.css`, токены X: `--ease-out-x: cubic-bezier(0.22,1,0.36,1)`, enter 200ms / exit 150ms для оверлеев (переопределение через `--tw-animation-duration`/`--tw-ease` tw-animate-css), `--duration-accordion: 200ms`.
  - В style-maia.css все `duration-100` заменены на `duration-(--cn-duration-base)`; `prefers-reduced-motion` блок есть.
  - Проверено: typecheck OK, web build OK, в dist CSS есть `@starting-style` (×20), cn-glass, кривая X.

## ⚠️ КРИТИЧНО: сломанное состояние рабочей директории (незакоммичено)
В рабочей директории два незакоммиченных файла от прерванной работы:
1. **Создан** `apps/web/src/components/components-sidebar.tsx` — левый sidebar навигации (группа «Обзор» + категории из catalog.ts, sticky `top-14`, NavLink с подсветкой `bg-muted`).
2. **Отредактирован** `apps/web/src/App.tsx` — для маршрута `/components/:slug` добавлена трёхколоночная docs-раскладка (sidebar w-64 + контент + правый TOC-aside внутри component-page.tsx), остальные страницы без изменений.

**Проблема:** в App.tsx используется `ComponentsSidebar`, но строка импорта НЕ добавлена — проект сейчас не собирается.

### Шаг 0 (сделать первым!)
```bash
cd /workspace && git status && git diff   # убедиться, что состояние совпадает с описанием
```
Добавить в начало `apps/web/src/App.tsx`:
```tsx
import { ComponentsSidebar } from "@/components/components-sidebar";
```
(проверь alias `@/` в vite/tsconfig apps/web; если импорта уже нет в файле и код не ссылается — посмотри git diff и почини согласованно).
Затем:
```bash
pnpm --filter @trikern/web build && pnpm --filter @trikern/ui typecheck
git add -A && git commit -m "feat(web): docs layout with components sidebar for /components/:slug"
```

## Оставшаяся работа (по приоритету)

### A. Доделать Этап 3 — структура как ui.shadcn.com (главное)
Страница компонента должна быть один-в-один по СТРУКТУРЕ shadcn (layout: sidebar слева, контент по центру max-w ~48rem, TOC справа), но с визуальным стилем Maia/X (токены стекла, цвета темы). Не копировать брендинг/ассеты shadcn.
1. **Левый sidebar** (`components-sidebar.tsx`): проверить скролл внутри sticky-контейнера (`overflow-y-auto`), активный пункт, сворачиваемые группы категорий.
2. **Мобильная адаптация**: на <lg sidebar скрыть, открыть через Sheet (в apps/web уже есть MobileNav/drawer-компонент — переиспользовать). Кнопка-гамбургер в шапке.
3. **Scroll-spy для правого TOC** (в component-page.tsx сейчас статический список секций): IntersectionObserver по `h2/h3[id]`, подсветка активной ссылки; учти offset шапки (`rootMargin: "-80px 0px -70% 0px"`). Плавный скролл `scroll-behavior: smooth` уже может быть в globals — проверь.
4. **Хлебные крошки + prev/next** внизу страницы компонента (как у shadcn: предыдущий/следующий компонент по порядку каталога).
5. **Страница каталога `/components`**: сетка карточек-превью по категориям (componentCategories), каждая карточка — мини-живое демо или аккуратный placeholder + название + описание + ссылка.
6. **Шапка сайта**: единая верхняя панель с лого, ссылкой «Components», поиском (можно cmdk позже — не блокирует).

### B. Хвосты Этапа 2 (мелочь, после A или параллельно)
1. `navigation-menu`: `duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]` → унифицировать до `duration-(--cn-duration-slow)` (токен должен существовать; если нет — добавить в animations.css = 300ms).
2. hover-card/popover используют `data-starting-style` transitions, остальные — keyframes tw-animate. Визуально консистентно; при желании привести к одному паттерну, но это low priority — НЕ рисковать регрессиями ради косметики.
3. Прогнать вручную (или через `pnpm --filter @trikern/web dev`): accordion open/close, collapsible, dialog, sheet, popover, tooltip, dropdown-menu — убедиться, что вход И выход плавные везде, особенно там, где раньше был только exit.

### C. Опционально (предложить пользователю перед началом)
- Code-splitting `component-showcase.tsx` (chunk 517 kB): разбить на модули по slug и грузить `React.lazy` только демо текущего компонента на странице `/components/:slug`.
- Поиск по компонентам (cmdk диалог) в сайдбаре.

## Правила приёмки (каждый шаг)
```bash
pnpm --filter @trikern/ui typecheck
pnpm --filter @trikern/web build
```
Оба зелёные → `git add -A && git commit` с осмысленным message. Не пушить без спроса пользователя.
Не менять API компонентов packages/ui без необходимости; новые правки анимаций — только через animations.css / токены, не хардкодом в TSX.

## Известные подводные камни
- Base UI использует атрибуты `data-open` / `data-closed` / `data-starting-style` / `data-ending-style`, а НЕ Radix `data-state` — при написании CSS/CSS-анимаций опираться на них (см. animations.css).
- tw-animate-css@1.5.0: `animate-in/out` читают `var(--tw-animation-duration, var(--tw-duration, ...))` — так работают глобальные переопределения таймингов.
- Компоненты сайта должны использовать утилиты `cn-glass*`, а не инлайновые backdrop-filter.
- Если `pnpm` ругается на версию packageManager — флаг `--config.package-manager-strict=false`.

## Вопрос, который уже задан пользователю (может ждать ответа)
Нужен ли cmdk-поиск и code-splitting шоукейса сейчас, или только структура shadcn. По умолчанию делай A+B, C — спроси.
