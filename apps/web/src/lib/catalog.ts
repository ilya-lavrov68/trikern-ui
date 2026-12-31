export type ComponentCategory =
  | "Основы"
  | "Формы"
  | "Навигация"
  | "Оверлеи"
  | "Обратная связь"
  | "AI-интерфейсы"
  | "Данные"

export type ComponentEntry = {
  slug: string
  name: string
  category: ComponentCategory
  description: string
  exports: string[]
  base: "base" | "guide"
  docsUrl?: string
}

const baseDocs = "https://base-ui.com/react/components"

export const components: ComponentEntry[] = [
  {
    slug: "accordion",
    name: "Accordion",
    category: "Основы",
    description:
      "Сворачиваемые секции для структурированного длинного контента.",
    exports: [
      "Accordion",
      "AccordionItem",
      "AccordionTrigger",
      "AccordionContent",
    ],
    base: "base",
    docsUrl: `${baseDocs}/accordion`,
  },
  {
    slug: "alert",
    name: "Alert",
    category: "Обратная связь",
    description:
      "Контекстное сообщение: подсказка, предупреждение или важное состояние.",
    exports: ["Alert", "AlertTitle", "AlertDescription", "AlertAction"],
    base: "base",
  },
  {
    slug: "alert-dialog",
    name: "Alert Dialog",
    category: "Оверлеи",
    description:
      "Модальное подтверждение действия, которое нельзя отменить случайным кликом.",
    exports: [
      "AlertDialog",
      "AlertDialogTrigger",
      "AlertDialogContent",
      "AlertDialogAction",
      "AlertDialogCancel",
    ],
    base: "base",
    docsUrl: `${baseDocs}/alert-dialog`,
  },
  {
    slug: "aspect-ratio",
    name: "Aspect Ratio",
    category: "Основы",
    description: "Сохраняет заданные пропорции блока при изменении ширины.",
    exports: ["AspectRatio"],
    base: "base",
  },
  {
    slug: "autocomplete",
    name: "Autocomplete",
    category: "Формы",
    description:
      "Свободный ввод с фильтруемыми подсказками и выбором варианта.",
    exports: [
      "Autocomplete",
      "AutocompleteInput",
      "AutocompleteContent",
      "AutocompleteList",
      "AutocompleteItem",
      "AutocompleteGroup",
      "AutocompleteGroupLabel",
      "AutocompleteEmpty",
    ],
    base: "base",
    docsUrl: `${baseDocs}/autocomplete`,
  },
  {
    slug: "avatar",
    name: "Avatar",
    category: "Обратная связь",
    description:
      "Изображение пользователя с надёжным fallback, пока ресурс загружается или недоступен.",
    exports: ["Avatar", "AvatarImage", "AvatarFallback", "AvatarGroup"],
    base: "base",
    docsUrl: `${baseDocs}/avatar`,
  },
  {
    slug: "badge",
    name: "Badge",
    category: "Обратная связь",
    description: "Компактная метка для статуса, категории или счётчика.",
    exports: ["Badge"],
    base: "base",
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    category: "Навигация",
    description: "Показывает положение текущей страницы в иерархии разделов.",
    exports: [
      "Breadcrumb",
      "BreadcrumbList",
      "BreadcrumbItem",
      "BreadcrumbLink",
      "BreadcrumbPage",
      "BreadcrumbSeparator",
    ],
    base: "base",
  },
  {
    slug: "button",
    name: "Button",
    category: "Формы",
    description:
      "Базовое действие с вариантами, размерами, состояниями и доступной клавиатурной навигацией.",
    exports: ["Button", "buttonVariants"],
    base: "base",
    docsUrl: `${baseDocs}/button`,
  },
  {
    slug: "button-group",
    name: "Button Group",
    category: "Формы",
    description:
      "Объединяет связанные действия в компактную горизонтальную или вертикальную группу.",
    exports: ["ButtonGroup", "ButtonGroupSeparator", "ButtonGroupText"],
    base: "base",
  },
  {
    slug: "calendar",
    name: "Calendar",
    category: "Формы",
    description:
      "Календарная сетка для выбора дат, диапазонов и навигации по месяцам.",
    exports: ["Calendar", "CalendarDayButton"],
    base: "base",
    docsUrl: `${baseDocs}/calendar`,
  },
  {
    slug: "card",
    name: "Card",
    category: "Основы",
    description:
      "Контейнер для связанного содержимого, заголовка, описания и действий.",
    exports: [
      "Card",
      "CardHeader",
      "CardTitle",
      "CardDescription",
      "CardContent",
      "CardFooter",
    ],
    base: "base",
  },
  {
    slug: "carousel",
    name: "Carousel",
    category: "Основы",
    description:
      "Лента слайдов с управлением клавиатурой и адаптивным выравниванием.",
    exports: [
      "Carousel",
      "CarouselContent",
      "CarouselItem",
      "CarouselPrevious",
      "CarouselNext",
    ],
    base: "base",
    docsUrl: `${baseDocs}/carousel`,
  },
  {
    slug: "chart",
    name: "Chart",
    category: "Данные",
    description:
      "Обёртки над Recharts с токенами темы, легендой и подсказками.",
    exports: [
      "ChartContainer",
      "ChartTooltip",
      "ChartTooltipContent",
      "ChartLegend",
      "ChartLegendContent",
    ],
    base: "base",
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    category: "Формы",
    description:
      "Выбор независимых параметров с поддержкой смешанного состояния.",
    exports: ["Checkbox"],
    base: "base",
    docsUrl: `${baseDocs}/checkbox`,
  },
  {
    slug: "checkbox-group",
    name: "Checkbox Group",
    category: "Формы",
    description:
      "Объединяет флажки в доступную группу с общим значением и проверкой.",
    exports: ["CheckboxGroup"],
    base: "base",
    docsUrl: `${baseDocs}/checkbox-group`,
  },
  {
    slug: "collapsible",
    name: "Collapsible",
    category: "Основы",
    description: "Показывает и скрывает локальную область содержимого.",
    exports: ["Collapsible", "CollapsibleTrigger", "CollapsibleContent"],
    base: "base",
    docsUrl: `${baseDocs}/collapsible`,
  },
  {
    slug: "combobox",
    name: "Combobox",
    category: "Формы",
    description: "Поиск по списку с выбором одного или нескольких значений.",
    exports: [
      "Combobox",
      "ComboboxInput",
      "ComboboxContent",
      "ComboboxList",
      "ComboboxItem",
    ],
    base: "base",
    docsUrl: `${baseDocs}/combobox`,
  },
  {
    slug: "command",
    name: "Command",
    category: "Навигация",
    description: "Поиск действий, команд и переходов с клавиатуры.",
    exports: [
      "Command",
      "CommandInput",
      "CommandList",
      "CommandItem",
      "CommandDialog",
    ],
    base: "base",
    docsUrl: `${baseDocs}/command`,
  },
  {
    slug: "context-menu",
    name: "Context Menu",
    category: "Оверлеи",
    description:
      "Контекстные действия, открываемые по правому клику или клавиатурой.",
    exports: [
      "ContextMenu",
      "ContextMenuTrigger",
      "ContextMenuContent",
      "ContextMenuItem",
    ],
    base: "base",
  },
  {
    slug: "dialog",
    name: "Dialog",
    category: "Оверлеи",
    description:
      "Модальное окно для задачи, требующей внимания, ввода или подтверждения.",
    exports: [
      "Dialog",
      "DialogTrigger",
      "DialogContent",
      "DialogTitle",
      "DialogDescription",
      "DialogClose",
    ],
    base: "base",
    docsUrl: `${baseDocs}/dialog`,
  },
  {
    slug: "drawer",
    name: "Drawer",
    category: "Оверлеи",
    description:
      "Выдвижная панель с поддержкой жестов и адаптивного размещения.",
    exports: [
      "Drawer",
      "DrawerTrigger",
      "DrawerContent",
      "DrawerHeader",
      "DrawerTitle",
      "DrawerClose",
    ],
    base: "base",
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown Menu",
    category: "Оверлеи",
    description:
      "Меню действий и настроек с подменю, чекбоксами и управлением с клавиатуры.",
    exports: [
      "DropdownMenu",
      "DropdownMenuTrigger",
      "DropdownMenuContent",
      "DropdownMenuItem",
    ],
    base: "base",
    docsUrl: `${baseDocs}/menu`,
  },
  {
    slug: "empty",
    name: "Empty",
    category: "Обратная связь",
    description:
      "Пустое состояние с ясным объяснением и следующим возможным действием.",
    exports: [
      "Empty",
      "EmptyHeader",
      "EmptyTitle",
      "EmptyDescription",
      "EmptyContent",
      "EmptyMedia",
    ],
    base: "base",
  },
  {
    slug: "field",
    name: "Field",
    category: "Формы",
    description:
      "Связывает контрол с label, описанием, состоянием ошибки и группой полей.",
    exports: [
      "Field",
      "FieldLabel",
      "FieldDescription",
      "FieldError",
      "FieldGroup",
      "FieldSet",
    ],
    base: "base",
    docsUrl: `${baseDocs}/field`,
  },
  {
    slug: "form",
    name: "Form",
    category: "Формы",
    description:
      "Руководство по нативным HTML-формам и компонентам Field. Отдельного компонента Form в registry нет.",
    exports: ["HTMLFormElement", "Field", "FieldError"],
    base: "guide",
    docsUrl: `${baseDocs}/field`,
  },
  {
    slug: "hover-card",
    name: "Hover Card",
    category: "Оверлеи",
    description:
      "Ненавязчивый предварительный просмотр ссылки при наведении или фокусе.",
    exports: ["HoverCard", "HoverCardTrigger", "HoverCardContent"],
    base: "base",
    docsUrl: `${baseDocs}/hover-card`,
  },
  {
    slug: "input",
    name: "Input",
    category: "Формы",
    description:
      "Поле ввода с нативными атрибутами, состояниями и интеграцией с Field.",
    exports: ["Input"],
    base: "base",
    docsUrl: `${baseDocs}/input`,
  },
  {
    slug: "input-group",
    name: "Input Group",
    category: "Формы",
    description:
      "Объединяет поле ввода с текстом, иконками и компактными действиями.",
    exports: [
      "InputGroup",
      "InputGroupAddon",
      "InputGroupButton",
      "InputGroupText",
      "InputGroupInput",
    ],
    base: "base",
  },
  {
    slug: "input-otp",
    name: "Input OTP",
    category: "Формы",
    description: "Ввод одноразового кода с отдельными визуальными ячейками.",
    exports: ["InputOTP", "InputOTPGroup", "InputOTPSlot", "InputOTPSeparator"],
    base: "base",
  },
  {
    slug: "item",
    name: "Item",
    category: "Основы",
    description:
      "Структурирует строку списка: медиа, текст, дополнительное описание и действия.",
    exports: [
      "Item",
      "ItemMedia",
      "ItemContent",
      "ItemActions",
      "ItemTitle",
      "ItemDescription",
    ],
    base: "base",
  },
  {
    slug: "kbd",
    name: "Kbd",
    category: "Обратная связь",
    description: "Визуально оформляет обозначения клавиш и сочетаний.",
    exports: ["Kbd", "KbdGroup"],
    base: "base",
  },
  {
    slug: "label",
    name: "Label",
    category: "Формы",
    description: "Доступное текстовое имя для поля или управляющего элемента.",
    exports: ["Label"],
    base: "base",
    docsUrl: `${baseDocs}/label`,
  },
  {
    slug: "menubar",
    name: "Menubar",
    category: "Навигация",
    description:
      "Постоянная строка меню с перемещением между пунктами клавишами.",
    exports: [
      "Menubar",
      "MenubarMenu",
      "MenubarTrigger",
      "MenubarContent",
      "MenubarItem",
    ],
    base: "base",
    docsUrl: `${baseDocs}/menubar`,
  },
  {
    slug: "meter",
    name: "Meter",
    category: "Данные",
    description: "Показывает текущее значение показателя в заданном диапазоне.",
    exports: [
      "Meter",
      "MeterLabel",
      "MeterValue",
      "MeterTrack",
      "MeterIndicator",
    ],
    base: "base",
    docsUrl: `${baseDocs}/meter`,
  },
  {
    slug: "navigation-menu",
    name: "Navigation Menu",
    category: "Навигация",
    description:
      "Группирует основные ссылки и раскрывающиеся панели навигации.",
    exports: [
      "NavigationMenu",
      "NavigationMenuList",
      "NavigationMenuItem",
      "NavigationMenuTrigger",
      "NavigationMenuContent",
      "NavigationMenuLink",
    ],
    base: "base",
  },
  {
    slug: "number-field",
    name: "Number Field",
    category: "Формы",
    description:
      "Числовое поле с точным вводом, шагами и управлением с клавиатуры.",
    exports: [
      "NumberField",
      "NumberFieldGroup",
      "NumberFieldInput",
      "NumberFieldDecrement",
      "NumberFieldIncrement",
      "NumberFieldScrubArea",
      "NumberFieldScrubAreaCursor",
    ],
    base: "base",
    docsUrl: `${baseDocs}/number-field`,
  },
  {
    slug: "pagination",
    name: "Pagination",
    category: "Навигация",
    description:
      "Переход между страницами набора результатов с доступными подписями.",
    exports: [
      "Pagination",
      "PaginationContent",
      "PaginationItem",
      "PaginationLink",
      "PaginationPrevious",
      "PaginationNext",
    ],
    base: "base",
  },
  {
    slug: "popover",
    name: "Popover",
    category: "Оверлеи",
    description:
      "Контекстная область рядом с триггером для редактирования или дополнительной информации.",
    exports: [
      "Popover",
      "PopoverTrigger",
      "PopoverContent",
      "PopoverTitle",
      "PopoverDescription",
    ],
    base: "base",
    docsUrl: `${baseDocs}/popover`,
  },
  {
    slug: "progress",
    name: "Progress",
    category: "Обратная связь",
    description: "Отображает ход задачи или неопределённое состояние загрузки.",
    exports: [
      "Progress",
      "ProgressTrack",
      "ProgressIndicator",
      "ProgressLabel",
      "ProgressValue",
    ],
    base: "base",
    docsUrl: `${baseDocs}/progress`,
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    category: "Формы",
    description:
      "Выбор одного значения из группы взаимно исключающих вариантов.",
    exports: ["RadioGroup", "RadioGroupItem"],
    base: "base",
  },
  {
    slug: "resizable",
    name: "Resizable",
    category: "Основы",
    description:
      "Изменение размеров смежных панелей мышью, касанием и клавиатурой.",
    exports: ["ResizablePanelGroup", "ResizablePanel", "ResizableHandle"],
    base: "base",
  },
  {
    slug: "scroll-area",
    name: "Scroll Area",
    category: "Основы",
    description: "Прокручиваемая область с единым видом полос прокрутки.",
    exports: ["ScrollArea", "ScrollBar"],
    base: "base",
    docsUrl: `${baseDocs}/scroll-area`,
  },
  {
    slug: "select",
    name: "Select",
    category: "Формы",
    description: "Выбор одного или нескольких значений из списка в popover.",
    exports: [
      "Select",
      "SelectTrigger",
      "SelectValue",
      "SelectContent",
      "SelectItem",
    ],
    base: "base",
    docsUrl: `${baseDocs}/select`,
  },
  {
    slug: "separator",
    name: "Separator",
    category: "Основы",
    description: "Визуально и семантически отделяет соседние группы контента.",
    exports: ["Separator"],
    base: "base",
  },
  {
    slug: "sheet",
    name: "Sheet",
    category: "Оверлеи",
    description: "Боковая или нижняя панель поверх текущей страницы.",
    exports: [
      "Sheet",
      "SheetTrigger",
      "SheetContent",
      "SheetHeader",
      "SheetTitle",
      "SheetClose",
    ],
    base: "base",
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    category: "Навигация",
    description:
      "Полноценная навигационная панель с мобильным режимом и сворачиванием.",
    exports: [
      "SidebarProvider",
      "Sidebar",
      "SidebarContent",
      "SidebarGroup",
      "SidebarMenu",
      "SidebarTrigger",
    ],
    base: "base",
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    category: "Обратная связь",
    description:
      "Нейтральная заглушка, повторяющая форму загружаемого контента.",
    exports: ["Skeleton"],
    base: "base",
  },
  {
    slug: "slider",
    name: "Slider",
    category: "Формы",
    description:
      "Регулятор одного значения или диапазона с клавиатурным управлением.",
    exports: ["Slider"],
    base: "base",
    docsUrl: `${baseDocs}/slider`,
  },
  {
    slug: "spinner",
    name: "Spinner",
    category: "Обратная связь",
    description: "Индикатор неопределённой загрузки или ожидания.",
    exports: ["Spinner"],
    base: "base",
  },
  {
    slug: "switch",
    name: "Switch",
    category: "Формы",
    description: "Включает или выключает настройку одним действием.",
    exports: ["Switch"],
    base: "base",
    docsUrl: `${baseDocs}/switch`,
  },
  {
    slug: "table",
    name: "Table",
    category: "Данные",
    description:
      "Семантическая структура таблицы с согласованными отступами и границами.",
    exports: [
      "Table",
      "TableHeader",
      "TableBody",
      "TableFooter",
      "TableHead",
      "TableRow",
      "TableCell",
      "TableCaption",
    ],
    base: "base",
  },
  {
    slug: "tabs",
    name: "Tabs",
    category: "Навигация",
    description:
      "Переключает связанные панели, сохраняя один активный tab stop.",
    exports: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
    base: "base",
    docsUrl: `${baseDocs}/tabs`,
  },
  {
    slug: "textarea",
    name: "Textarea",
    category: "Формы",
    description: "Многострочное поле для текста и развёрнутых комментариев.",
    exports: ["Textarea"],
    base: "base",
    docsUrl: `${baseDocs}/textarea`,
  },
  {
    slug: "toast",
    name: "Toast",
    category: "Обратная связь",
    description:
      "Краткое уведомление с таймером, действиями и объявлением для скринридера.",
    exports: [
      "Toaster",
      "Toast",
      "ToastTitle",
      "ToastDescription",
      "ToastAction",
      "toast",
    ],
    base: "base",
    docsUrl: `${baseDocs}/toast`,
  },
  {
    slug: "toggle",
    name: "Toggle",
    category: "Формы",
    description:
      "Кнопка-переключатель с доступным объявлением состояния pressed.",
    exports: ["Toggle", "toggleVariants"],
    base: "base",
    docsUrl: `${baseDocs}/toggle`,
  },
  {
    slug: "toggle-group",
    name: "Toggle Group",
    category: "Формы",
    description: "Группа переключателей с одиночным или множественным выбором.",
    exports: ["ToggleGroup", "ToggleGroupItem"],
    base: "base",
  },
  {
    slug: "toolbar",
    name: "Toolbar",
    category: "Навигация",
    description:
      "Панель действий с логичной клавиатурной навигацией между контролами.",
    exports: [
      "Toolbar",
      "ToolbarGroup",
      "ToolbarButton",
      "ToolbarLink",
      "ToolbarInput",
      "ToolbarSeparator",
    ],
    base: "base",
    docsUrl: `${baseDocs}/toolbar`,
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    category: "Обратная связь",
    description: "Короткое пояснение при наведении или клавиатурном фокусе.",
    exports: ["Tooltip", "TooltipTrigger", "TooltipContent"],
    base: "base",
    docsUrl: `${baseDocs}/tooltip`,
  },
  {
    slug: "native-select",
    name: "Native Select",
    category: "Формы",
    description:
      "Стилизованный нативный select с сохранением поведения браузера и формы.",
    exports: ["NativeSelect", "NativeSelectOption", "NativeSelectOptGroup"],
    base: "base",
  },
  {
    slug: "attachment",
    name: "Attachment",
    category: "AI-интерфейсы",
    description:
      "Карточка вложения с состояниями загрузки, обработки и ошибки.",
    exports: [
      "Attachment",
      "AttachmentMedia",
      "AttachmentContent",
      "AttachmentTitle",
      "AttachmentDescription",
      "AttachmentAction",
    ],
    base: "base",
  },
  {
    slug: "bubble",
    name: "Bubble",
    category: "AI-интерфейсы",
    description: "Контейнер сообщения с реакциями и вариантами выравнивания.",
    exports: ["BubbleGroup", "Bubble", "BubbleContent", "BubbleReactions"],
    base: "base",
  },
  {
    slug: "message-scroller",
    name: "Message Scroller",
    category: "AI-интерфейсы",
    description:
      "Область чата с управлением прокруткой к началу или последнему сообщению.",
    exports: [
      "MessageScroller",
      "MessageScrollerViewport",
      "MessageScrollerContent",
      "MessageScrollerItem",
      "MessageScrollerButton",
    ],
    base: "base",
  },
  {
    slug: "questionnaire",
    name: "Questionnaire",
    category: "AI-интерфейсы",
    description:
      "Пошаговый опрос с вариантами, валидацией, прогрессом и действиями.",
    exports: [
      "Questionnaire",
      "QuestionnaireItem",
      "QuestionnaireChoices",
      "QuestionnaireChoice",
      "QuestionnaireNext",
      "QuestionnairePrevious",
      "QuestionnaireSubmit",
    ],
    base: "base",
  },
  {
    slug: "marker",
    name: "Marker",
    category: "AI-интерфейсы",
    description:
      "Составная метка для источников, статусов и структурированных данных.",
    exports: ["Marker", "MarkerIcon", "MarkerContent"],
    base: "base",
  },
  {
    slug: "trace",
    name: "Trace",
    category: "AI-интерфейсы",
    description: "Пошаговая лента событий с раскрываемыми деталями выполнения.",
    exports: [
      "Trace",
      "TraceLine",
      "TraceTitle",
      "TraceDescription",
      "TraceCollapsible",
    ],
    base: "base",
  },
  {
    slug: "code-block",
    name: "Code Block",
    category: "AI-интерфейсы",
    description: "Блок кода с заголовком, строками, действиями и копированием.",
    exports: [
      "CodeBlock",
      "CodeBlockHeader",
      "CodeBlockContent",
      "CodeBlockCopyButton",
    ],
    base: "base",
  },
  {
    slug: "message",
    name: "Message",
    category: "AI-интерфейсы",
    description:
      "Структурированное сообщение в диалоге: автор, тело и нижняя панель.",
    exports: [
      "MessageGroup",
      "Message",
      "MessageAvatar",
      "MessageContent",
      "MessageHeader",
      "MessageFooter",
    ],
    base: "base",
  },
]

export const componentCategories: ComponentCategory[] = [
  "Основы",
  "Формы",
  "Навигация",
  "Оверлеи",
  "Обратная связь",
  "Данные",
  "AI-интерфейсы",
]

export function getComponent(slug: string | undefined) {
  return components.find((component) => component.slug === slug)
}

export function componentInstallCommand(component: ComponentEntry) {
  if (component.base === "guide")
    return "<!-- Form — встроенный элемент HTML, отдельная установка не нужна. -->"
  return `pnpm dlx shadcn@latest add ${component.slug} --base base`
}

export function componentImport(component: ComponentEntry) {
  if (component.base === "guide")
    return 'import { Field, FieldLabel, FieldError } from "@trikern/ui/components/field"'
  const first = component.exports[0]
  return `import { ${first} } from "@trikern/ui/components/${component.slug}"`
}
