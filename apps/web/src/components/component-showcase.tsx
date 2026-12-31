import { useState } from "react"
import {
  BadgeCheck,
  Bold,
  Bookmark,
  BookOpen,
  ChevronRight,
  Copy,
  File,
  LayoutGrid,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  ThumbsUp,
} from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@trikern/ui/components/accordion"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@trikern/ui/components/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@trikern/ui/components/alert-dialog"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteItem,
  AutocompleteInput,
  AutocompleteList,
} from "@trikern/ui/components/autocomplete"
import { AspectRatio } from "@trikern/ui/components/aspect-ratio"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@trikern/ui/components/avatar"
import { Badge } from "@trikern/ui/components/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@trikern/ui/components/breadcrumb"
import { Button } from "@trikern/ui/components/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@trikern/ui/components/button-group"
import { Calendar } from "@trikern/ui/components/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@trikern/ui/components/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@trikern/ui/components/carousel"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@trikern/ui/components/chart"
import { Checkbox } from "@trikern/ui/components/checkbox"
import { CheckboxGroup } from "@trikern/ui/components/checkbox-group"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@trikern/ui/components/collapsible"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@trikern/ui/components/combobox"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@trikern/ui/components/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@trikern/ui/components/context-menu"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@trikern/ui/components/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@trikern/ui/components/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@trikern/ui/components/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@trikern/ui/components/empty"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@trikern/ui/components/field"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@trikern/ui/components/hover-card"
import { Input } from "@trikern/ui/components/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@trikern/ui/components/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@trikern/ui/components/input-otp"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@trikern/ui/components/item"
import { Kbd, KbdGroup } from "@trikern/ui/components/kbd"
import { Label } from "@trikern/ui/components/label"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@trikern/ui/components/menubar"
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@trikern/ui/components/meter"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@trikern/ui/components/number-field"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@trikern/ui/components/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@trikern/ui/components/message-scroller"
import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@trikern/ui/components/marker"
import {
  NativeSelect,
  NativeSelectOption,
} from "@trikern/ui/components/native-select"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@trikern/ui/components/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@trikern/ui/components/pagination"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@trikern/ui/components/popover"
import { Progress } from "@trikern/ui/components/progress"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireItem,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@trikern/ui/components/questionnaire"
import { RadioGroup, RadioGroupItem } from "@trikern/ui/components/radio-group"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@trikern/ui/components/resizable"
import { ScrollArea } from "@trikern/ui/components/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@trikern/ui/components/select"
import { Separator } from "@trikern/ui/components/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@trikern/ui/components/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@trikern/ui/components/sidebar"
import { Skeleton } from "@trikern/ui/components/skeleton"
import { Slider } from "@trikern/ui/components/slider"
import { Spinner } from "@trikern/ui/components/spinner"
import { Switch } from "@trikern/ui/components/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@trikern/ui/components/table"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "@trikern/ui/components/toolbar"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@trikern/ui/components/tabs"
import { Textarea } from "@trikern/ui/components/textarea"
import { toast } from "@trikern/ui/components/toast"
import { Toggle } from "@trikern/ui/components/toggle"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@trikern/ui/components/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@trikern/ui/components/tooltip"
import {
  Attachment,
  AttachmentAction,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@trikern/ui/components/attachment"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@trikern/ui/components/bubble"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@trikern/ui/components/code-block"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceLine,
  TraceTitle,
} from "@trikern/ui/components/trace"

const demoAvatarSrc = `${import.meta.env.BASE_URL}avatars/anna-kim.svg`

const activity = [
  { name: "Пн", value: 24 },
  { name: "Вт", value: 38 },
  { name: "Ср", value: 32 },
  { name: "Чт", value: 57 },
  { name: "Пт", value: 46 },
  { name: "Сб", value: 68 },
  { name: "Вс", value: 55 },
]

const revenueConfig = {
  value: { label: "Активность", color: "var(--chart-1)" },
}

const sampleFiles = ["button.tsx", "dialog.tsx", "select.tsx"]
const carouselSlides = ["Основы", "Композиция", "Темизация"]

export function ComponentShowcase({ slug }: { slug: string }) {
  const [checked, setChecked] = useState(true)
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [value, setValue] = useState("standard")
  const [query, setQuery] = useState("")
  const [notice, setNotice] = useState("Ничего не выбрано")
  const [progress, setProgress] = useState(65)

  switch (slug) {
    case "accordion":
      return (
        <Accordion defaultValue={["installation"]} className="w-full">
          <AccordionItem value="installation">
            <AccordionTrigger>Как добавить компонент?</AccordionTrigger>
            <AccordionContent>
              Установите пакет и импортируйте только нужные части. Стили можно
              полностью изменить в своём проекте.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="accessibility">
            <AccordionTrigger>Что с доступностью?</AccordionTrigger>
            <AccordionContent>
              Поведение и семантика построены на Base UI: управление
              клавиатурой, фокус и ARIA-состояния уже предусмотрены.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )
    case "alert":
      return (
        <Alert className="max-w-xl">
          <BadgeCheck aria-hidden="true" className="size-4" />
          <AlertTitle>Изменения сохранены</AlertTitle>
          <AlertDescription>
            Настройки обновлены. Можно продолжить работу.
          </AlertDescription>
        </Alert>
      )
    case "alert-dialog":
      return (
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive" />}>
            Удалить проект
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Удалить проект?</AlertDialogTitle>
              <AlertDialogDescription>
                Действие нельзя отменить. Все файлы проекта будут удалены.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Отмена</AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                onClick={() => setNotice("Проект удалён")}
              >
                Удалить
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )
    case "aspect-ratio":
      return (
        <div className="w-full max-w-sm">
          <AspectRatio
            ratio={16 / 9}
            className="overflow-hidden rounded-xl border bg-muted"
          >
            <div className="flex size-full flex-col items-center justify-center bg-[linear-gradient(135deg,var(--muted),var(--background))]">
              <LayoutGrid
                aria-hidden="true"
                className="mb-2 size-8 text-muted-foreground"
              />
              <span className="text-sm font-medium">16 : 9</span>
              <span className="text-xs text-muted-foreground">
                Контейнер с постоянными пропорциями
              </span>
            </div>
          </AspectRatio>
        </div>
      )
    case "autocomplete":
      return (
        <Autocomplete items={["React", "Vue", "Svelte", "Solid"]}>
          <AutocompleteInput
            aria-label="Найти библиотеку"
            placeholder="Например, React"
            className="max-w-xs"
          />
          <AutocompleteContent>
            <AutocompleteEmpty>Совпадений нет.</AutocompleteEmpty>
            <AutocompleteList>
              {(item: string) => (
                <AutocompleteItem key={item} value={item}>
                  {item}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      )
    case "avatar":
      return (
        <div className="flex items-center gap-5">
          <Avatar className="size-12">
            <AvatarImage
              src={demoAvatarSrc}
              alt="Иллюстрированный аватар Анны"
            />
            <AvatarFallback>ИК</AvatarFallback>
          </Avatar>
          <AvatarGroup>
            <Avatar>
              <AvatarFallback>ИК</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>АК</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>МЛ</AvatarFallback>
            </Avatar>
          </AvatarGroup>
          <span className="text-sm text-muted-foreground">
            Участники команды
          </span>
        </div>
      )
    case "badge":
      return (
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Готово</Badge>
          <Badge variant="secondary">Beta</Badge>
          <Badge variant="outline">Черновик</Badge>
          <Badge variant="destructive">Ошибка</Badge>
        </div>
      )
    case "breadcrumb":
      return (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#/">Главная</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#/docs">Документация</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Компоненты</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      )
    case "button":
      return (
        <div className="flex flex-wrap items-center gap-2">
          <Button>Сохранить</Button>
          <Button variant="secondary">Вторичное</Button>
          <Button variant="outline">Контур</Button>
          <Button variant="ghost">Призрачная</Button>
          <Button variant="destructive">Удалить</Button>
        </div>
      )
    case "button-group":
      return (
        <div className="flex flex-wrap items-center gap-5">
          <ButtonGroup>
            <Button variant="outline">Предыдущая</Button>
            <Button variant="outline">Следующая</Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button variant="outline" size="icon" aria-label="Добавить">
              <Plus />
            </Button>
            <ButtonGroupSeparator orientation="vertical" />
            <ButtonGroupText>2 выбранных</ButtonGroupText>
          </ButtonGroup>
        </div>
      )
    case "calendar":
      return (
        <Calendar
          mode="single"
          selected={new Date(2026, 11, 11)}
          className="rounded-xl border"
        />
      )
    case "card":
      return (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>План команды</CardTitle>
            <CardDescription>
              Состояние текущего рабочего пространства
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-semibold">12 480</span>
              <span className="text-sm text-muted-foreground">запросов</span>
            </div>
          </CardContent>
          <CardFooter className="justify-between border-t">
            <span className="text-xs text-muted-foreground">
              Обновлено сегодня
            </span>
            <Button size="sm" variant="outline">
              Открыть
            </Button>
          </CardFooter>
        </Card>
      )
    case "carousel":
      return (
        <Carousel
          aria-label="Пример карусели"
          className="w-full max-w-md overflow-hidden"
        >
          <CarouselContent>
            {carouselSlides.map((item, index) => (
              <CarouselItem key={item}>
                <div className="rounded-xl border bg-card p-6">
                  <span className="text-xs text-muted-foreground tabular-nums">
                    0{index + 1} / 0{carouselSlides.length}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-medium">
                    {item}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Листайте слайды стрелками или клавиатурой.
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious
            aria-label="Предыдущий слайд"
            className="top-3 right-11 bottom-auto left-auto z-10 my-0"
          />
          <CarouselNext
            aria-label="Следующий слайд"
            className="top-3 right-3 bottom-auto left-auto z-10 my-0"
          />
        </Carousel>
      )
    case "chart":
      return (
        <div className="w-full max-w-lg">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <div className="text-sm font-medium">Активность за неделю</div>
              <div className="mt-1 text-xs text-muted-foreground">
                Переходы, по дням
              </div>
            </div>
            <Badge variant="secondary">+12,8%</Badge>
          </div>
          <ChartContainer config={revenueConfig} className="h-48 w-full">
            <AreaChart
              data={activity}
              margin={{ left: 0, right: 8, top: 6, bottom: 0 }}
            >
              <defs>
                <linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--color-value)"
                    stopOpacity={0.28}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-value)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tickMargin={10}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="var(--color-value)"
                strokeWidth={2}
                fill="url(#activityFill)"
                isAnimationActive="auto"
                animationDuration={200}
                animationEasing="ease-out"
              />
            </AreaChart>
          </ChartContainer>
        </div>
      )
    case "checkbox":
      return (
        <div className="grid gap-3">
          <label className="flex items-center gap-3 text-sm">
            <Checkbox defaultChecked />
            <span>Показывать уведомления</span>
          </label>
          <label className="flex items-center gap-3 text-sm">
            <Checkbox />
            <span>Получать дайджест раз в неделю</span>
          </label>
          <label className="flex items-center gap-3 text-sm">
            <Checkbox indeterminate />
            <span>Выбрать все вложенные пункты</span>
          </label>
        </div>
      )
    case "checkbox-group":
      return (
        <CheckboxGroup
          aria-label="Каналы уведомлений"
          defaultValue={["email"]}
          className="w-full max-w-sm"
        >
          <label className="flex items-center gap-3 text-sm">
            <Checkbox name="notification-channel" value="email" />
            <span>Электронная почта</span>
          </label>
          <label className="flex items-center gap-3 text-sm">
            <Checkbox name="notification-channel" value="push" />
            <span>Push-уведомления</span>
          </label>
          <label className="flex items-center gap-3 text-sm">
            <Checkbox name="notification-channel" value="digest" />
            <span>Еженедельный дайджест</span>
          </label>
        </CheckboxGroup>
      )
    case "collapsible":
      return (
        <Collapsible
          defaultOpen
          className="w-full max-w-md rounded-xl border px-4"
        >
          <CollapsibleTrigger className="flex w-full items-center justify-between py-3 text-sm font-medium">
            Последние файлы <ChevronRight className="size-4" />
          </CollapsibleTrigger>
          <CollapsibleContent className="pb-3">
            <ul className="grid gap-2 border-t pt-3 text-sm text-muted-foreground">
              {sampleFiles.map((file) => (
                <li key={file} className="flex items-center gap-2">
                  <File className="size-4" />
                  {file}
                </li>
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      )
    case "combobox":
      return (
        <div className="w-full max-w-xs">
          <Combobox items={["React", "TypeScript", "Vite", "Tailwind CSS"]}>
            <ComboboxInput
              aria-label="Технология"
              triggerLabel="Показать варианты технологии"
              placeholder="Найдите технологию…"
            />
            <ComboboxContent>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
      )
    case "command":
      return (
        <Command className="w-full max-w-sm rounded-xl border">
          <div className="border-b px-3">
            <CommandInput
              aria-label="Поиск команд"
              placeholder="Введите команду…"
            />
          </div>
          <CommandList className="max-h-52 p-2">
            <CommandEmpty>Команды не найдены.</CommandEmpty>
            <CommandGroup heading="Предложения">
              <CommandItem value="Создать проект">
                <Plus className="size-4" />
                Создать проект
              </CommandItem>
              <CommandItem value="Настройки">
                <Settings2 className="size-4" />
                Настройки
              </CommandItem>
              <CommandItem value="Избранное">
                <Bookmark className="size-4" />
                Избранное
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      )
    case "context-menu":
      return (
        <ContextMenu>
          <ContextMenuTrigger className="flex h-28 w-full max-w-sm items-center justify-center rounded-xl border border-dashed bg-muted/20 text-sm text-muted-foreground">
            Нажмите правой кнопкой мыши
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>
              <File className="size-4" />
              Открыть
            </ContextMenuItem>
            <ContextMenuItem>
              <Copy className="size-4" />
              Копировать
            </ContextMenuItem>
            <ContextMenuItem>
              <MoreHorizontal className="size-4" />
              Другие действия
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      )
    case "dialog":
      return (
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            Открыть диалог
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Настройки проекта</DialogTitle>
              <DialogDescription>
                Укажите понятное название для команды.
              </DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel htmlFor="dialog-project-name">Название</FieldLabel>
              <Input id="dialog-project-name" defaultValue="Trikern UI" />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Отмена
              </DialogClose>
              <DialogClose render={<Button />}>Сохранить</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )
    case "drawer":
      return (
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            Открыть drawer
          </DrawerTrigger>
          <DrawerContent className="mx-auto max-w-xl">
            <DrawerHeader>
              <DrawerTitle>Обновление профиля</DrawerTitle>
              <DrawerDescription>
                Изменения видны участникам команды.
              </DrawerDescription>
            </DrawerHeader>
            <div className="px-4">
              <Field>
                <FieldLabel htmlFor="drawer-display-name">
                  Отображаемое имя
                </FieldLabel>
                <Input id="drawer-display-name" defaultValue="Илья Лавров" />
              </Field>
            </div>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Сохранить</DrawerClose>
              <DrawerClose render={<Button variant="ghost" />}>
                Отмена
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      )
    case "dropdown-menu":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            Действия <MoreHorizontal className="ml-2 size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Проект</DropdownMenuLabel>
              <DropdownMenuItem>
                <File className="size-4" />
                Открыть
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Copy className="size-4" />
                Дублировать
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">Удалить</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    case "empty":
      return (
        <Empty className="min-h-60 max-w-lg rounded-xl border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Search className="size-5" />
            </EmptyMedia>
            <EmptyTitle>Ничего не найдено</EmptyTitle>
            <EmptyDescription>
              Попробуйте изменить запрос или создать новый элемент.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" size="sm">
              <Plus className="size-4" />
              Создать запись
            </Button>
          </EmptyContent>
        </Empty>
      )
    case "field":
      return (
        <Field className="w-full max-w-sm">
          <FieldLabel htmlFor="field-email">Email</FieldLabel>
          <Input
            id="field-email"
            type="email"
            placeholder="name@example.com"
            defaultValue="user@"
            aria-invalid="true"
          />
          <FieldDescription>Используйте рабочий адрес почты.</FieldDescription>
          <FieldError>Введите корректный email.</FieldError>
        </Field>
      )
    case "form":
      return (
        <form
          className="grid w-full max-w-sm gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            setNotice("Форма отправлена")
          }}
        >
          <Field>
            <FieldLabel htmlFor="form-name">Имя</FieldLabel>
            <Input id="form-name" required placeholder="Анна Иванова" />
          </Field>
          <Field>
            <FieldLabel htmlFor="form-email">Электронная почта</FieldLabel>
            <Input
              id="form-email"
              required
              type="email"
              placeholder="anna@example.com"
            />
            <FieldDescription>
              Мы используем адрес только для связи.
            </FieldDescription>
          </Field>
          <div className="flex items-center gap-3">
            <Button type="submit">Отправить</Button>
            <span className="text-xs text-muted-foreground">{notice}</span>
          </div>
        </form>
      )
    case "hover-card":
      return (
        <HoverCard>
          <HoverCardTrigger
            render={
              <a
                className="font-medium underline underline-offset-4"
                href="#/components"
              >
                @trikern
              </a>
            }
          />{" "}
          <HoverCardContent>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>TK</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold">Trikern UI</p>
                <p className="text-xs text-muted-foreground">
                  Компоненты для React
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Открытая библиотека и документация на русском языке.
            </p>
          </HoverCardContent>
        </HoverCard>
      )
    case "input":
      return (
        <Field className="w-full max-w-sm">
          <FieldLabel htmlFor="project-name">Название проекта</FieldLabel>
          <Input id="project-name" placeholder="Например, dashboard" />
          <FieldDescription>
            Используйте короткое уникальное имя.
          </FieldDescription>
        </Field>
      )
    case "input-group":
      return (
        <div className="grid w-full max-w-sm gap-3">
          <FieldLabel htmlFor="search-field">Поиск в библиотеке</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <Search className="size-4" />
            </InputGroupAddon>
            <InputGroupInput
              id="search-field"
              placeholder="Компонент или API…"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                variant="ghost"
                size="icon-xs"
                aria-label="Очистить поиск"
                onClick={() => setQuery("")}
              >
                ×
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
      )
    case "input-otp":
      return (
        <div className="grid gap-3">
          <p className="text-sm font-medium">Код подтверждения</p>
          <InputOTP maxLength={6} aria-label="Шестизначный код">
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <p className="text-xs text-muted-foreground">
            Введите код из письма.
          </p>
        </div>
      )
    case "item":
      return (
        <Item variant="outline" className="w-full max-w-md">
          <ItemMedia variant="icon">
            <File className="size-5" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Design tokens.md</ItemTitle>
            <ItemDescription>
              Изменён 12 минут назад, размер 4,2 КБ
            </ItemDescription>
          </ItemContent>
          <ItemMedia variant="default">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Дополнительные действия"
            >
              <MoreHorizontal />
            </Button>
          </ItemMedia>
        </Item>
      )
    case "kbd":
      return (
        <div className="flex items-center gap-3 text-sm">
          <span>Открыть поиск</span>
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
          <span className="text-muted-foreground">или</span>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </div>
      )
    case "label":
      return (
        <div className="grid w-full max-w-sm gap-2">
          <Label htmlFor="label-example">Рабочее пространство</Label>
          <Input id="label-example" placeholder="Название команды" />
        </div>
      )
    case "menubar":
      return (
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>Файл</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                Новый проект{" "}
                <span className="ml-auto text-xs text-muted-foreground">
                  ⌘N
                </span>
              </MenubarItem>
              <MenubarItem>Открыть…</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Правка</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Отменить</MenubarItem>
              <MenubarItem>Повторить</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Вид</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Увеличить масштаб</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      )
    case "meter":
      return (
        <Meter value={72} min={0} max={100} className="max-w-sm">
          <MeterLabel>Использовано хранилища</MeterLabel>
          <MeterValue>{(_formattedValue, value) => `${value}%`}</MeterValue>
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
      )
    case "navigation-menu":
      return (
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Начать</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[300px] gap-2 p-3">
                  <li>
                    <NavigationMenuLink
                      href="#/installation"
                      className="block rounded-lg p-3 hover:bg-muted"
                    >
                      <span className="text-sm font-medium">Установка</span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        Добавьте пакет в проект.
                      </span>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink
                      href="#/docs/theming"
                      className="block rounded-lg p-3 hover:bg-muted"
                    >
                      <span className="text-sm font-medium">Темизация</span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        Настройте свои токены.
                      </span>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                href="#/components"
                className="rounded-md px-3 py-2 text-sm"
              >
                Компоненты
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )
    case "number-field":
      return (
        <div className="grid gap-2">
          <Label htmlFor="team-size">Количество мест</Label>
          <NumberField id="team-size" defaultValue={5} min={1} max={12}>
            <NumberFieldGroup>
              <NumberFieldDecrement aria-label="Уменьшить количество мест" />
              <NumberFieldInput />
              <NumberFieldIncrement aria-label="Увеличить количество мест" />
            </NumberFieldGroup>
          </NumberField>
        </div>
      )
    case "pagination":
      return (
        <div className="grid gap-3">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  text="Назад"
                />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  isActive
                >
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink
                  href="#"
                  onClick={(event) => event.preventDefault()}
                >
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink
                  href="#"
                  onClick={(event) => event.preventDefault()}
                >
                  3
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  text="Далее"
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
          <p className="text-center text-xs text-muted-foreground">
            Показаны записи 1–10 из 84
          </p>
        </div>
      )
    case "popover":
      return (
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>
            Показать подробности
          </PopoverTrigger>
          <PopoverContent className="w-72">
            <PopoverTitle>Информация о плане</PopoverTitle>
            <PopoverDescription>
              Следующее списание — 12 декабря.
            </PopoverDescription>
            <Separator className="my-3" />
            <div className="flex justify-between text-sm">
              <span>Команда</span>
              <span className="font-medium">Pro</span>
            </div>
          </PopoverContent>
        </Popover>
      )
    case "progress":
      return (
        <div className="grid w-full max-w-sm gap-3">
          <div className="flex justify-between text-sm">
            <span>Загрузка файлов</span>
            <span className="text-muted-foreground">{progress}%</span>
          </div>
          <Progress value={progress} aria-label="Загрузка файлов" />
          <Button
            size="sm"
            variant="outline"
            className="w-fit"
            onClick={() =>
              setProgress((current) =>
                current >= 100 ? 0 : Math.min(current + 10, 100)
              )
            }
          >
            Обновить прогресс
          </Button>
        </div>
      )
    case "radio-group":
      return (
        <RadioGroup
          defaultValue="standard"
          onValueChange={(next) => setValue(next ?? "standard")}
          className="gap-3"
        >
          <label className="flex items-center gap-3 text-sm">
            <RadioGroupItem value="standard" />
            <span>Стандартный — бесплатно</span>
          </label>
          <label className="flex items-center gap-3 text-sm">
            <RadioGroupItem value="team" />
            <span>Команда — 12 € / месяц</span>
          </label>
          <p className="text-xs text-muted-foreground">Выбрано: {value}</p>
        </RadioGroup>
      )
    case "resizable":
      return (
        <ResizablePanelGroup className="h-44 w-full max-w-lg overflow-hidden rounded-xl border bg-card">
          <ResizablePanel defaultSize={38} minSize={25}>
            <div className="h-full p-4">
              <p className="text-sm font-medium">Файлы</p>
              <ul className="mt-3 grid gap-2 text-xs text-muted-foreground">
                {sampleFiles.map((file) => (
                  <li key={file}>{file}</li>
                ))}
              </ul>
            </div>
          </ResizablePanel>
          <ResizableHandle
            aria-label="Изменить размер панели файлов"
            withHandle
          />
          <ResizablePanel defaultSize={62} minSize={30}>
            <div className="h-full min-w-0 p-4">
              <p className="text-sm font-medium">button.tsx</p>
              <pre
                role="region"
                aria-label="Код компонента Button"
                tabIndex={0}
                className="mt-3 max-w-full overflow-x-auto rounded-sm text-xs whitespace-pre text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {`export function Button() {
  return <button />
}`}
              </pre>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      )
    case "scroll-area":
      return (
        <ScrollArea className="h-48 w-full max-w-sm rounded-xl border">
          <div className="p-4">
            <h3 className="text-sm font-medium">Компоненты</h3>
            <ul className="mt-3 grid gap-3 text-sm text-muted-foreground">
              {[
                "Accordion",
                "Alert",
                "Avatar",
                "Badge",
                "Button",
                "Calendar",
                "Card",
                "Checkbox",
                "Dialog",
                "Input",
                "Select",
                "Tabs",
              ].map((name) => (
                <li key={name} className="border-b pb-2 last:border-0">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </ScrollArea>
      )
    case "select":
      return (
        <div className="grid w-full max-w-xs gap-2">
          <FieldLabel htmlFor="showcase-plan">План</FieldLabel>
          <Select
            items={[
              { label: "Free", value: "Free" },
              { label: "Pro", value: "Pro" },
              { label: "Team", value: "Team" },
            ]}
            defaultValue="Pro"
            onValueChange={(next) => next && setValue(next)}
          >
            <SelectTrigger id="showcase-plan" aria-label="План">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Free">Free</SelectItem>
              <SelectItem value="Pro">Pro</SelectItem>
              <SelectItem value="Team">Team</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">Выбрано: {value}</p>
        </div>
      )
    case "separator":
      return (
        <div className="w-full max-w-md">
          <div className="text-sm font-medium">Профиль</div>
          <p className="mt-1 text-sm text-muted-foreground">
            Управляйте настройками аккаунта.
          </p>
          <Separator className="my-4" />
          <div className="flex items-center justify-between">
            <span className="text-sm">Уведомления</span>
            <Switch defaultChecked aria-label="Уведомления" />
          </div>
        </div>
      )
    case "sheet":
      return (
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>
            Открыть панель
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Профиль</SheetTitle>
              <SheetDescription>
                Управление настройками аккаунта.
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-4 px-4">
              <Field>
                <FieldLabel htmlFor="sheet-name">Имя</FieldLabel>
                <Input id="sheet-name" defaultValue="Анна Иванова" />
              </Field>
              <Field>
                <FieldLabel htmlFor="sheet-username">
                  Имя пользователя
                </FieldLabel>
                <Input id="sheet-username" defaultValue="@anna" />
              </Field>
            </div>
            <SheetFooter>
              <SheetClose render={<Button />}>Сохранить</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      )
    case "sidebar":
      return (
        <SidebarProvider defaultOpen>
          <div className="flex h-56 w-full max-w-xl overflow-hidden rounded-xl border">
            <Sidebar collapsible="none" className="w-52 border-r bg-muted/30">
              <div className="p-3">
                <p className="text-sm font-semibold">Trikern UI</p>
              </div>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Документация</SidebarGroupLabel>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton isActive>
                        <BookOpen />
                        Начало
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <LayoutGrid />
                        Компоненты
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <Settings2 />
                        Настройки
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex h-12 items-center border-b px-3">
                <SidebarTrigger />
                <span className="ml-2 min-w-0 truncate text-sm font-medium">
                  Рабочее пространство
                </span>
              </div>
              <div className="p-4 text-sm text-muted-foreground">
                Область содержимого
              </div>
            </div>
          </div>
        </SidebarProvider>
      )
    case "skeleton":
      return (
        <Card className="w-full max-w-sm">
          <CardHeader className="flex-row items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="grid flex-1 gap-2">
              <Skeleton className="h-3 w-2/5" />
              <Skeleton className="h-3 w-3/5" />
            </div>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-5/6" />
            <Skeleton className="h-3 w-2/3" />
          </CardContent>
        </Card>
      )
    case "slider":
      return (
        <div className="grid w-full max-w-sm gap-4">
          <div className="flex justify-between text-sm">
            <span>Громкость</span>
            <span className="text-muted-foreground">42%</span>
          </div>
          <Slider
            aria-label="Громкость"
            defaultValue={[42]}
            max={100}
            step={1}
          />
        </div>
      )
    case "spinner":
      return (
        <div className="flex items-center gap-3">
          <Spinner className="size-5" />
          <span className="text-sm text-muted-foreground">
            Сохраняем изменения…
          </span>
        </div>
      )
    case "switch":
      return (
        <div className="flex items-center gap-4">
          <div>
            <p className="text-sm font-medium">Автоматические обновления</p>
            <p className="text-xs text-muted-foreground">
              Устанавливать новые версии автоматически.
            </p>
          </div>
          <Switch
            checked={checked}
            onCheckedChange={setChecked}
            aria-label="Автоматические обновления"
          />
        </div>
      )
    case "table":
      return (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Компонент</TableHead>
              <TableHead>Статус</TableHead>
              <TableHead className="text-right">Версия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Button</TableCell>
              <TableCell>
                <Badge variant="secondary">Стабильный</Badge>
              </TableCell>
              <TableCell className="text-right text-xs tabular-nums">
                1.4.0
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Calendar</TableCell>
              <TableCell>
                <Badge variant="secondary">Стабильный</Badge>
              </TableCell>
              <TableCell className="text-right text-xs tabular-nums">
                1.4.0
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Questionnaire</TableCell>
              <TableCell>
                <Badge variant="outline">Beta</Badge>
              </TableCell>
              <TableCell className="text-right text-xs tabular-nums">
                0.9.2
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )
    case "tabs":
      return (
        <Tabs defaultValue="overview" className="w-full max-w-md">
          <TabsList className="w-full">
            <TabsTrigger
              value="overview"
              className="min-w-0 px-1 text-xs sm:px-2 sm:text-sm"
            >
              Обзор
            </TabsTrigger>
            <TabsTrigger
              value="usage"
              className="min-w-0 px-1 text-xs sm:px-2 sm:text-sm"
            >
              <span className="sm:hidden">Пример</span>
              <span className="hidden sm:inline">Использование</span>
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="min-w-0 px-1 text-xs sm:px-2 sm:text-sm"
            >
              Настройки
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="overview"
            className="pt-4 text-sm text-muted-foreground"
          >
            Сводная информация о компоненте.
          </TabsContent>
          <TabsContent
            value="usage"
            className="pt-4 text-sm text-muted-foreground"
          >
            Пример установки и использования.
          </TabsContent>
          <TabsContent
            value="settings"
            className="pt-4 text-sm text-muted-foreground"
          >
            Параметры доступны через props.
          </TabsContent>
        </Tabs>
      )
    case "textarea":
      return (
        <Field className="w-full max-w-sm">
          <FieldLabel htmlFor="comment-textarea">Комментарий</FieldLabel>
          <Textarea
            id="comment-textarea"
            placeholder="Напишите сообщение…"
            rows={4}
          />
          <FieldDescription>Максимум 500 символов.</FieldDescription>
        </Field>
      )
    case "toast":
      return (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            onClick={() =>
              toast.add({
                type: "success",
                title: "Изменения сохранены",
                description: "Ваш проект обновлён.",
              })
            }
          >
            Успешно
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.add({ type: "info", title: "Новая версия доступна" })
            }
          >
            Информация
          </Button>
          <Button
            variant="destructive"
            onClick={() =>
              toast.add({ type: "error", title: "Не удалось сохранить" })
            }
          >
            Ошибка
          </Button>
        </div>
      )
    case "toggle":
      return (
        <div className="flex items-center gap-4">
          <Toggle aria-label="Выделить жирным" variant="outline" defaultPressed>
            <Bold className="size-4" />
          </Toggle>
          <span className="text-sm text-muted-foreground">
            Текущий toggle включён
          </span>
        </div>
      )
    case "toggle-group":
      return (
        <ToggleGroup defaultValue={["left"]} aria-label="Выравнивание">
          <ToggleGroupItem value="left">Слева</ToggleGroupItem>
          <ToggleGroupItem value="center">По центру</ToggleGroupItem>
          <ToggleGroupItem value="right">Справа</ToggleGroupItem>
        </ToggleGroup>
      )
    case "toolbar":
      return (
        <Toolbar aria-label="Панель форматирования" className="w-full max-w-lg">
          <ToolbarGroup aria-label="Форматирование текста">
            <ToolbarButton aria-label="Полужирный">
              <Bold aria-hidden="true" className="size-4" />
            </ToolbarButton>
            <ToolbarButton>Курсив</ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarInput
            aria-label="Размер шрифта"
            type="number"
            defaultValue={16}
          />
          <ToolbarLink href="#/docs/installation">Справка</ToolbarLink>
        </Toolbar>
      )
    case "tooltip":
      return (
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>
            Наведите курсор
          </TooltipTrigger>
          <TooltipContent>Короткое пояснение к действию</TooltipContent>
        </Tooltip>
      )
    case "native-select":
      return (
        <div className="grid w-full max-w-xs gap-2">
          <FieldLabel htmlFor="native-theme">Тема оформления</FieldLabel>
          <NativeSelect id="native-theme" defaultValue="system">
            <NativeSelectOption value="light">Светлая</NativeSelectOption>
            <NativeSelectOption value="dark">Тёмная</NativeSelectOption>
            <NativeSelectOption value="system">
              Как в системе
            </NativeSelectOption>
          </NativeSelect>
        </div>
      )
    case "attachment":
      return (
        <Attachment className="w-full max-w-sm">
          <AttachmentMedia variant="icon">
            <File className="size-5" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>design-system.pdf</AttachmentTitle>
            <AttachmentDescription>PDF, 2,4 МБ, загружен</AttachmentDescription>
          </AttachmentContent>
          <AttachmentAction aria-label="Действия с вложением">
            <MoreHorizontal />
          </AttachmentAction>
        </Attachment>
      )
    case "bubble":
      return (
        <BubbleGroup className="w-full max-w-lg gap-3">
          <Bubble>
            <BubbleContent>
              Привет! Готов обновить компоненты к релизу.
            </BubbleContent>
            <BubbleReactions>
              <button
                type="button"
                aria-label={`Нравится, отметок: ${2 + Number(liked)}`}
                aria-pressed={liked}
                onClick={() => setLiked((isLiked) => !isLiked)}
                className={`inline-flex items-center justify-center gap-1 rounded-full border px-2 py-1 text-xs leading-none transition-colors hover:bg-muted motion-reduce:transition-none ${liked ? "border-primary/30 bg-primary/10 text-primary" : "bg-background"}`}
              >
                <ThumbsUp aria-hidden="true" className="size-3.5" />
                {2 + Number(liked)}
              </button>
              <button
                type="button"
                aria-label={`Сохранить сообщение: ${Number(saved)}`}
                aria-pressed={saved}
                onClick={() => setSaved((isCelebrated) => !isCelebrated)}
                className={`inline-flex items-center justify-center gap-1 rounded-full border px-2 py-1 text-xs leading-none transition-colors hover:bg-muted motion-reduce:transition-none ${saved ? "border-primary/30 bg-primary/10 text-primary" : "bg-background"}`}
              >
                <Bookmark aria-hidden="true" className="size-3.5" />
                {Number(saved)}
              </button>
            </BubbleReactions>
          </Bubble>
          <Bubble align="end" variant="tinted">
            <BubbleContent>Отлично, примеры уже в документации.</BubbleContent>
          </Bubble>
        </BubbleGroup>
      )
    case "message-scroller":
      return (
        <MessageScrollerProvider defaultScrollPosition="end">
          <MessageScroller className="h-56 w-full max-w-md rounded-2xl border p-3">
            <MessageScrollerViewport aria-label="Сообщения команды">
              <MessageScrollerContent className="justify-end gap-3">
                <MessageScrollerItem>
                  <Message align="start">
                    <MessageAvatar className="size-7 text-[10px]">
                      АК
                    </MessageAvatar>
                    <MessageContent>
                      <MessageHeader>Анна, 10:41</MessageHeader>
                      <div className="w-fit rounded-2xl bg-muted px-3 py-2 text-sm">
                        Состояние прокрутки сохраняется у последнего сообщения.
                      </div>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
                <MessageScrollerItem>
                  <Message align="end">
                    <MessageContent>
                      <div className="w-fit rounded-2xl bg-primary px-3 py-2 text-sm text-primary-foreground">
                        Можно вернуться к новым сообщениям кнопкой.
                      </div>
                      <MessageFooter>Прочитано</MessageFooter>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton direction="end" />
          </MessageScroller>
        </MessageScrollerProvider>
      )
    case "questionnaire":
      return (
        <Questionnaire
          className="w-full max-w-md gap-4"
          items={[
            {
              name: "usage",
              required: true,
              choices: [
                { value: "product" },
                { value: "prototype" },
                { value: "learning" },
              ],
            },
          ]}
        >
          <QuestionnaireProgress>Вопрос 1 из 1</QuestionnaireProgress>
          <QuestionnaireItem name="usage" required>
            <QuestionnaireTitle>
              Как вы используете библиотеку?
            </QuestionnaireTitle>
            <QuestionnaireDescription className="mt-1">
              Выберите подходящий сценарий.
            </QuestionnaireDescription>
            <QuestionnaireChoices className="mt-4 gap-2">
              <QuestionnaireChoice value="product">
                В продукте
              </QuestionnaireChoice>
              <QuestionnaireChoice value="prototype">
                В прототипе
              </QuestionnaireChoice>
              <QuestionnaireChoice value="learning">
                Для обучения
              </QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireActions>
            <span className="text-xs text-muted-foreground">
              Ответ можно изменить позже
            </span>
            <QuestionnaireSubmit>Завершить</QuestionnaireSubmit>
          </QuestionnaireActions>
        </Questionnaire>
      )
    case "marker":
      return (
        <div className="grid gap-3">
          <Marker className="max-w-sm rounded-full border bg-muted/30 px-3 py-2">
            <MarkerIcon>
              <BadgeCheck className="size-4" />
            </MarkerIcon>
            <MarkerContent className="text-sm">
              Проверка завершена
            </MarkerContent>
          </Marker>
          <Marker
            variant="separator"
            className="max-w-sm gap-3 text-xs text-muted-foreground"
          >
            <MarkerContent>сегодня, 12:40</MarkerContent>
          </Marker>
        </div>
      )
    case "trace":
      return (
        <Trace className="max-w-md gap-2">
          <TraceLine status="running">
            <TraceTitle>Выполняется обработка запроса</TraceTitle>
            <TraceDescription>0,8 с</TraceDescription>
          </TraceLine>
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine status="pending">
                <TraceTitle>Детали выполнения</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <div className="ml-4 border-l pl-3 text-xs leading-6 text-muted-foreground">
                Получен запрос → найдены 3 источника → подготовлен ответ
              </div>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </Trace>
      )
    case "code-block":
      return (
        <CodeBlock className="w-full max-w-xl">
          <CodeBlockHeader>
            <CodeBlockTitle>
              <code className="text-xs">button.tsx</code>
            </CodeBlockTitle>
          </CodeBlockHeader>
          <CodeBlockContent
            lineNumbers
          >{`import { Button } from "@trikern/ui/components/button"\n\nexport function SaveButton() {\n  return <Button>Сохранить</Button>\n}`}</CodeBlockContent>
        </CodeBlock>
      )
    case "message":
      return (
        <MessageGroup className="w-full max-w-lg gap-4">
          <Message align="start">
            <MessageAvatar className="size-8 text-xs">AI</MessageAvatar>
            <MessageContent>
              <MessageHeader>Trikern Assistant</MessageHeader>
              <div className="rounded-xl border bg-card px-4 py-3 text-sm leading-6">
                Для формы используйте{" "}
                <code className="rounded bg-muted px-1 py-0.5 text-xs">
                  Field
                </code>
                , чтобы связать label, описание и состояние ошибки.
              </div>
              <MessageFooter>Только что</MessageFooter>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>
              <div className="rounded-xl bg-primary px-4 py-3 text-sm text-primary-foreground">
                Покажи пример с Textarea.
              </div>
            </MessageContent>
          </Message>
        </MessageGroup>
      )
    default:
      return (
        <div className="rounded-lg border border-dashed px-4 py-8 text-center text-sm text-muted-foreground">
          Для <code className="text-foreground">{slug}</code> доступны component
          exports и API. Образец композиции приведён ниже.
        </div>
      )
  }
}
