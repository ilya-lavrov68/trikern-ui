import { Link, useLocation, useParams } from "react-router-dom"
import { ChevronRight, BookOpen, BadgeCheck, ExternalLink } from "lucide-react"
import { Button } from "@trikern/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@trikern/ui/components/card"
import { CodePanel } from "@/components/code-panel"
import { NotFoundPage } from "@/pages/not-found-page"

const pages = [
  {
    slug: "start",
    title: "Начало работы",
    to: "/docs",
    eyebrow: "Документация",
  },
  {
    slug: "installation",
    title: "Установка",
    to: "/installation",
    eyebrow: "Документация",
  },
  {
    slug: "migration",
    title: "Переход на Base UI",
    to: "/docs/migration",
    eyebrow: "Руководство",
  },
  {
    slug: "theming",
    title: "Темизация",
    to: "/docs/theming",
    eyebrow: "Руководство",
  },
  {
    slug: "accessibility",
    title: "Доступность",
    to: "/docs/accessibility",
    eyebrow: "Руководство",
  },
]

const commands = {
  start: `pnpm dlx shadcn@latest add button --base base\n\nimport { Button } from "@/components/ui/button"`,
  installation: `pnpm dlx shadcn@latest add button input field --base base\n\n# Для примеров с Lucide\npnpm add lucide-react`,
  // avoid-ai-design-ignore: K1 — the neutral CLI seed is overridden by custom X-style tokens.
  migration: `// components.json\n{\n  "style": "base-maia",\n  "rsc": false,\n  "tsx": true,\n  "tailwind": {\n    "config": "",\n    "css": "src/app.css",\n    "baseColor": "neutral",\n    "cssVariables": true\n  },\n  "iconLibrary": "lucide",\n  "aliases": {\n    "components": "@/components",\n    "utils": "@/lib/utils",\n    "ui": "@/components/ui"\n  }\n}`,
  theming: `@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@custom-variant dark (&:is(.dark *));

:root {
  color-scheme: light;
  --background: #ffffff;
  --foreground: #0f0f0f;
  --card: #ffffff;
  --card-foreground: #0f0f0f;
  --muted: #f5f5f5;
  --muted-foreground: #666666;
  --border: #e5e5e5;
  --primary: #0f0f0f;
  --primary-foreground: #ffffff;
  --ring: #737373;
}

.dark {
  color-scheme: dark;
  --background: #000000;
  --foreground: #e7e9ea;
  --card: #080808;
  --card-foreground: #e7e9ea;
  --muted: #080808;
  --muted-foreground: #808080;
  --border: #222222;
  --primary: #e7e9ea;
  --primary-foreground: #000000;
  --ring: #8a8a8a;
}`,
  accessibility: `// Use a visible label and an accessible name\n<Field>\n  <FieldLabel htmlFor="email">Email</FieldLabel>\n  <Input id="email" type="email" autoComplete="email" />\n  <FieldDescription>We will only use this to contact you.</FieldDescription>\n</Field>`,
}

const copy = {
  start: {
    lead: "Trikern UI помогает быстро собрать интерфейс из доступных компонентов, сохраняя контроль над кодом, стилями и поведением.",
    sections: [
      {
        id: "what-is",
        title: "Как это работает",
        text: "Компоненты добавляются в ваш проект как исходный код. Используйте их по отдельности, меняйте разметку или подстраивайте дизайн-токены под свой продукт.",
      },
      {
        id: "requirements",
        title: "Перед началом",
        text: "Понадобится приложение на React, Tailwind CSS v4 и Node.js 20.19 или новее. Для примеров используется Lucide.",
      },
      {
        id: "first-component",
        title: "Добавьте первый компонент",
        text: "Запустите shadcn CLI из корня приложения, затем импортируйте компонент из созданного файла. Например, кнопку можно сразу поставить на страницу и проверить её варианты.",
      },
      {
        id: "next",
        title: "Что дальше",
        text: "Откройте каталог, выберите нужный компонент и посмотрите живой пример, API и команду установки.",
      },
    ],
  },
  installation: {
    lead: "Добавляйте только те файлы, которые нужны приложению. shadcn CLI создаст компонент в вашем проекте, где его можно свободно редактировать.",
    sections: [
      {
        id: "prepare",
        title: "Подготовьте проект",
        text: "Установите Tailwind CSS v4 и настройте алиасы TypeScript. Укажите в components.json стиль base-maia; нужную базу Base UI передавайте CLI через --base base.",
      },
      {
        id: "cli",
        title: "Добавьте компоненты",
        text: "Передайте CLI имена одного или нескольких компонентов. Команда ниже добавит button, input и field в приложение.",
      },
      {
        id: "icons",
        title: "Иконки",
        text: "В примерах Trikern UI используется Lucide. Если в вашем проекте уже подключена другая библиотека, замените iconLibrary в components.json и используйте соответствующие имена иконок.",
      },
      {
        id: "verify",
        title: "Проверьте результат",
        text: "Запустите приложение и проверьте состояния фокуса, disabled и responsive в контексте своего дизайна. Устанавливайте дополнительные зависимости только если их требует конкретный компонент.",
      },
    ],
  },
  migration: {
    lead: "Переходите постепенно: текущие shadcn/ui компоненты могут остаться рядом, а новые можно добавлять на базе Base UI.",
    sections: [
      {
        id: "config",
        title: "1. Проверьте конфигурацию",
        text: "Укажите в components.json стиль base-maia, а при добавлении передавайте CLI флаг --base base. Компоненты создаются в папках проекта и остаются доступными для редактирования.",
      },
      {
        id: "imports",
        title: "2. Сверьте импорты",
        text: "Обычно меняется путь до модуля и некоторые API-пропсы. Пройдитесь по используемым trigger/render, value и событиям; руководствуйтесь типами конкретного компонента.",
      },
      {
        id: "styles",
        title: "3. Сохраните токены",
        text: "Скопируйте нужные значения CSS-переменных и подключите тему Maia. Если приложение уже использует свою палитру, перенесите только структурные стили и настройте переменные в globals.css.",
      },
      {
        id: "incremental",
        title: "Переход частями",
        text: "Не требуется мигрировать всё приложение за один раз. Сначала переведите один маршрут или новый UI-поток, затем сравните поведение и визуальные токены.",
      },
    ],
  },
  theming: {
    lead: "Maia — отправная точка, а не ограничение. Цвета, радиусы, типографика и стили компонентов остаются в исходниках вашего приложения.",
    sections: [
      {
        id: "css",
        title: "Подключите тему",
        text: "Сначала импортируйте слои Tailwind CSS, tw-animate-css и shadcn/tailwind.css. Для компонентных стилей Maia оберните приложение в контейнер с классом style-maia.",
      },
      {
        id: "tokens",
        title: "Настройте CSS-переменные",
        text: "Переопределите базовые значения в :root и .dark. Все визуальные варианты компонентов используют общие токены — поэтому палитру можно поменять централизованно.",
      },
      {
        id: "dark-mode",
        title: "Светлая и тёмная темы",
        text: "Тема сайта переключается между light, dark и system, а выбор хранится локально в браузере. Для своего приложения используйте класс dark на корневом элементе и настройте prefers-color-scheme по требованиям продукта.",
      },
    ],
  },
  accessibility: {
    lead: "Доступность — часть компонента, но итоговый интерфейс зависит и от контента, композиции и проверок в самом приложении.",
    sections: [
      {
        id: "keyboard",
        title: "Клавиатура и фокус",
        text: "Проверьте порядок Tab, видимость фокуса и работу стрелок в меню, списках и диалогах. Для модальных окон пользователь должен иметь очевидный способ закрыть окно и вернуться к исходному действию.",
      },
      {
        id: "labels",
        title: "Имя и описание",
        text: "Связывайте FieldLabel с контролом, добавляйте понятное описание, а ошибки показывайте рядом с соответствующим полем. Не полагайтесь только на цвет для передачи состояния.",
      },
      {
        id: "motion",
        title: "Движение и контраст",
        text: "Учитывайте prefers-reduced-motion. Проверяйте контраст текста, границ и состояний в светлой и тёмной темах, особенно после изменения токенов.",
      },
      {
        id: "test",
        title: "Проверяйте сценарий целиком",
        text: "Используйте скринридер и клавиатуру на реальном маршруте. Живой пример — начало проверки, а не замена тестирования вашего продукта.",
      },
    ],
  },
} as const

type DocSlug = keyof typeof copy

export function DocsPage() {
  const params = useParams()
  const location = useLocation()
  const slug =
    params.slug ??
    (location.pathname === "/installation" ? "installation" : "start")
  const page = pages.find((item) => item.slug === slug)

  if (!page) return <NotFoundPage />

  const content = copy[page.slug as DocSlug]
  const code = commands[page.slug as DocSlug]

  return (
    <div className="site-container py-8 sm:py-12">
      <div className="mb-7 flex items-center gap-2 text-xs text-muted-foreground">
        <BookOpen className="size-4" />
        <span>{page.eyebrow}</span>
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{page.title}</span>
      </div>
      <div className="grid min-w-0 gap-10 xl:grid-cols-[minmax(0,1fr)_190px] xl:gap-16">
        <article className="grid min-w-0 content-start gap-8">
          <header className="border-b pb-8">
            <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
              {content.lead}
            </p>
          </header>
          <section
            id={content.sections[0].id}
            className="grid scroll-mt-24 gap-4"
          >
            <h2 className="font-heading text-xl font-semibold">
              {content.sections[0].title}
            </h2>
            <p className="docs-copy">{content.sections[0].text}</p>
            <CodePanel
              code={code}
              title={
                page.slug === "start"
                  ? "Быстрый старт"
                  : page.slug === "installation"
                    ? "Установка компонентов"
                    : page.title
              }
            />
          </section>
          <div className="grid gap-8">
            {content.sections.slice(1).map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="grid scroll-mt-24 gap-3"
              >
                <h2 className="font-heading text-xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                <p className="docs-copy">{section.text}</p>
              </section>
            ))}
          </div>
          {page.slug === "start" && (
            <Card className="border-dashed bg-muted/30">
              <CardHeader className="gap-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <BadgeCheck className="size-4 text-muted-foreground" />
                  Готовы посмотреть примеры?
                </CardTitle>
                <CardDescription>
                  У каждого компонента есть живая демонстрация и инструкция.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  nativeButton={false}
                  render={<Link to="/components" />}
                  size="sm"
                >
                  Открыть каталог <ChevronRight />
                </Button>
              </CardContent>
            </Card>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
            <span className="text-xs text-muted-foreground">
              Не нашли ответ? Посмотрите исходники проекта.
            </span>
            <a
              href="https://github.com/ilya-lavrov68/trikern-ui"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium underline underline-offset-4"
            >
              GitHub <ExternalLink className="size-3.5" />
            </a>
          </div>
        </article>
        <aside className="hidden xl:block">
          <nav
            aria-label="На этой странице"
            className="sticky top-24 grid gap-1 border-l pl-4"
          >
            <p className="mb-2 text-[10px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              На странице
            </p>
            {content.sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  const prefersReducedMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                  document.getElementById(section.id)?.scrollIntoView({
                    behavior: prefersReducedMotion ? "instant" : "smooth",
                    block: "start",
                  })
                }}
                className="rounded-md px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </div>
  )
}
