# Инструкции для агентов Trikern UI

## Проект

Trikern UI — монорепозиторий с React-компонентами и русскоязычным сайтом-документацией.

- `apps/web/` — Vite, React 19, React Router, Tailwind CSS v4; главная, документация, каталог компонентов и Charts.
- `packages/ui/src/components/` — исходники общих компонентов на Base UI.
- `packages/ui/src/styles/globals.css` — CSS-слои, базовые переменные и imports; `style-maia.css` содержит Maia-компонентные стили.
- `apps/web/src/lib/catalog.ts` — каталог, описания, категории и команды установки для сайта.
- `apps/web/src/components/component-showcase.tsx` — интерактивные примеры компонентов.
- `.github/workflows/deploy-pages.yml` — сборка и публикация на GitHub Pages.

## Команды

Требуется Node.js `>=20.19.0` и Corepack. В корневом `package.json` зафиксирован pnpm.

```bash
corepack pnpm install
corepack pnpm dev
corepack pnpm --filter @trikern/ui lint
corepack pnpm --filter @trikern/web lint
corepack pnpm --filter @trikern/ui typecheck
corepack pnpm --filter @trikern/web typecheck
corepack pnpm --filter @trikern/web build
```

`apps/web` разрешает пакет `@trikern/ui` из workspace-исходников. Сборка создаёт артефакты в `apps/web/dist`; не коммитьте build-выход.

## Обязательные соглашения

- Веб-приложение использует **HashRouter**: GitHub Pages не поддерживает серверный rewrite для вложенных путей. Сохраняйте маршрутизацию вида `https://ilya-lavrov68.github.io/trikern-ui/#/components/button`.
- Сохраняйте Pages base `/trikern-ui/` в CI и публичный адрес `https://ilya-lavrov68.github.io/trikern-ui/`.
- Не заменяйте `@trikern/ui` на alias к демо-копиям: общие компоненты живут в `packages/ui/src`.
- Корень приложения обёрнут в `.style-maia`; при переносе компонентов убедитесь, что Maia-селекторы остаются внутри этого scope.
- Стили Base UI импортируются из `@trikern/ui/globals.css`; сайт-стили — из `apps/web/src/site.css`.
- Не удаляйте, не переименовывайте и не перемещайте уже существующие проектные assets без необходимости. Статические логотипы лежат в `apps/web/public/logos/`.
- Не добавляйте в Git `node_modules`, build-выходы или крупные сгенерированные артефакты.

## Скилл Trikern UI

Перед выбором, интеграцией или изменением компонентов библиотеки следуйте `skills/trikern-ui/SKILL.md`. В нём описаны рабочие импорты, модель использования в отдельном приложении, темы, доступность и синхронизация исходников с каталогом сайта.

## Изменения компонентов

При добавлении или изменении компонента:

1. Обновите исходник в `packages/ui/src/components/` и при необходимости CSS в `packages/ui/src/styles/`.
2. Сверьте экспорты и реальные типы компонента; пример для сайта держите в `apps/web/src/components/component-showcase.tsx`.
3. Обновите `apps/web/src/lib/catalog.ts`, если компонент должен отображаться в документации.
4. Запустите typecheck пакета и сайта, затем production build.

`Form` в каталоге — руководство по нативным HTML-формам и `Field`, а не отдельный компонент Base UI.

## GitHub Pages

Публикуемый адрес фиксирован: `https://ilya-lavrov68.github.io/trikern-ui/`. Vite использует `/trikern-ui/` при `GITHUB_ACTIONS`, локально — `/`. Workflow собирает `apps/web`, создаёт `404.html` fallback и загружает `apps/web/dist`.
