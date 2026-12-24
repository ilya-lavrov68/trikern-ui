import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, useLocation } from "react-router-dom"
import { expect, test, vi } from "vitest"
import { IconPlaceholder } from "@trikern/ui/components/icon-placeholder"
import { ComponentShowcase } from "@/components/component-showcase"
import { SiteSearchDialog } from "@/components/site-search-dialog"
import { components } from "@/lib/catalog"

function CurrentPath() {
  const { pathname } = useLocation()
  return <output aria-label="Current path">{pathname}</output>
}

test("the Accordion demo opens and closes its panels without stale state", async () => {
  const user = userEvent.setup()
  const { container } = render(<ComponentShowcase slug="accordion" />)

  const installation = screen.getByRole("button", {
    name: "Как добавить компонент?",
  })
  const accessibility = screen.getByRole("button", {
    name: "Что с доступностью?",
  })

  expect(installation.getAttribute("aria-expanded")).toBe("true")
  expect(accessibility.getAttribute("aria-expanded")).toBe("false")

  await user.click(accessibility)

  await waitFor(() => {
    expect(accessibility.getAttribute("aria-expanded")).toBe("true")
    expect(installation.getAttribute("aria-expanded")).toBe("false")
  })
  expect(screen.getByText(/Поведение и семантика построены/)).toBeTruthy()
  expect(
    container.querySelectorAll('[data-slot="accordion-trigger-icon"]')
  ).toHaveLength(2)
})

test("the Carousel demo uses the Base UI registry structure and labels", () => {
  render(<ComponentShowcase slug="carousel" />)

  expect(screen.getByRole("region", { name: "Пример карусели" })).toBeTruthy()
  expect(screen.getAllByRole("group")).toHaveLength(3)
  expect(screen.getByRole("button", { name: "Предыдущий слайд" })).toBeTruthy()
  expect(screen.getByRole("button", { name: "Следующий слайд" })).toBeTruthy()
})

test("the Dialog demo exposes its project name field through the label", async () => {
  const user = userEvent.setup()
  render(<ComponentShowcase slug="dialog" />)

  await user.click(screen.getByRole("button", { name: "Открыть диалог" }))

  expect(screen.getByLabelText("Название")).toBeTruthy()
})

test("the Drawer demo leaves vertical space between its fields and actions", async () => {
  const user = userEvent.setup()
  render(<ComponentShowcase slug="drawer" />)

  await user.click(screen.getByRole("button", { name: "Открыть drawer" }))

  const drawerContent = document.querySelector('[data-slot="drawer-content"]')
  expect(drawerContent?.classList.contains("gap-4")).toBe(true)
  expect(drawerContent?.querySelector('[data-slot="field"]')).not.toBeNull()
  expect(
    drawerContent?.querySelector('[data-slot="drawer-footer"]')
  ).not.toBeNull()
})

test("the one-question Questionnaire demo exposes its submit action", () => {
  render(<ComponentShowcase slug="questionnaire" />)

  expect(screen.getByRole("button", { name: "Завершить" })).toBeTruthy()
  expect(screen.queryByRole("button", { name: "Далее" })).toBeNull()
})

test("the Alert Dialog demo marks its confirmation action as destructive", async () => {
  const user = userEvent.setup()
  render(<ComponentShowcase slug="alert-dialog" />)

  await user.click(screen.getByRole("button", { name: "Удалить проект" }))
  const deleteButton = await screen.findByRole("button", {
    name: /^Удалить$/,
  })

  expect(deleteButton.classList.contains("cn-button-variant-destructive")).toBe(
    true
  )

  await user.click(deleteButton)
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull())
})

test("the Dropdown Menu demo opens grouped actions without a runtime error", async () => {
  const user = userEvent.setup()
  render(<ComponentShowcase slug="dropdown-menu" />)

  await user.click(screen.getByRole("button", { name: /Действия/ }))

  expect(await screen.findByRole("menuitem", { name: /Открыть/ })).toBeTruthy()
  expect(screen.getByRole("menuitem", { name: /Дублировать/ })).toBeTruthy()
  expect(screen.getByRole("menuitem", { name: /Удалить/ })).toBeTruthy()
})

test("the site search navigates from a result and closes", async () => {
  const user = userEvent.setup()
  const onClose = vi.fn()

  render(
    <MemoryRouter initialEntries={["/"]}>
      <SiteSearchDialog onClose={onClose} />
      <CurrentPath />
    </MemoryRouter>
  )

  const input = screen.getByRole("combobox", {
    name: "Поиск по документации и компонентам",
  })
  await user.type(input, "carousel")
  expect(await screen.findByRole("option", { name: /Carousel/ })).toBeTruthy()
  await user.keyboard("{Enter}")

  await waitFor(() => {
    expect(screen.getByLabelText("Current path").textContent).toBe(
      "/components/carousel"
    )
    expect(onClose).toHaveBeenCalledOnce()
  })
})

test("sample metadata avoids decorative middle-dot separators", () => {
  for (const slug of ["item", "attachment", "message-scroller"]) {
    const { container, unmount } = render(<ComponentShowcase slug={slug} />)
    expect(container.textContent).not.toContain("·")
    unmount()
  }
})

test("the configured Lucide placeholder renders icons used by Base UI components", () => {
  const { container } = render(
    <IconPlaceholder lucide="ChevronDownIcon" data-testid="chevron" />
  )

  const icon = container.querySelector("svg")
  expect(icon).toBeTruthy()
  expect(icon?.getAttribute("aria-hidden")).toBe("true")
})

test("the site search groups results and matches component categories", async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter initialEntries={["/"]}>
      <SiteSearchDialog onClose={vi.fn()} />
    </MemoryRouter>
  )

  expect(
    screen.getByRole("dialog", { name: "Поиск по Trikern UI" })
  ).toBeTruthy()
  expect(screen.getByText("Документация")).toBeTruthy()
  expect(screen.getByText("Разделы")).toBeTruthy()
  expect(screen.getByText("Компоненты")).toBeTruthy()

  await user.type(
    screen.getByRole("combobox", {
      name: "Поиск по документации и компонентам",
    }),
    "формы"
  )

  expect(
    (await screen.findAllByRole("option", { name: /Button/ })).length
  ).toBeGreaterThan(0)
  expect(
    screen.getAllByRole("option", { name: /Input/ }).length
  ).toBeGreaterThan(0)
  expect(screen.queryByRole("option", { name: /Carousel/ })).toBeNull()
})

test("the site search moves the active result with the arrow keys", async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter initialEntries={["/"]}>
      <SiteSearchDialog onClose={vi.fn()} />
    </MemoryRouter>
  )

  await user.type(
    screen.getByRole("combobox", {
      name: "Поиск по документации и компонентам",
    }),
    "формы"
  )
  const options = await screen.findAllByRole("option")
  const selectedBefore = options.find(
    (option) => option.getAttribute("aria-selected") === "true"
  )
  expect(selectedBefore).toBeTruthy()

  await user.keyboard("{ArrowDown}")

  await waitFor(() => {
    const selectedAfter = options.find(
      (option) => option.getAttribute("aria-selected") === "true"
    )
    expect(selectedAfter).not.toBe(selectedBefore)
  })
})

test("the site search closes on Escape", async () => {
  const user = userEvent.setup()
  const onClose = vi.fn()

  render(
    <MemoryRouter initialEntries={["/"]}>
      <SiteSearchDialog onClose={onClose} />
    </MemoryRouter>
  )

  await user.keyboard("{Escape}")

  await waitFor(() => expect(onClose).toHaveBeenCalledOnce())
})

test("the site search shows its empty state for an unmatched query", async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter initialEntries={["/"]}>
      <SiteSearchDialog onClose={vi.fn()} />
    </MemoryRouter>
  )

  await user.type(
    screen.getByRole("combobox", {
      name: "Поиск по документации и компонентам",
    }),
    "неизвестный запрос xyz"
  )

  expect(await screen.findByText(/Ничего не найдено/)).toBeTruthy()
  expect(screen.queryByRole("option")).toBeNull()
})

for (const { name, slug } of components) {
  test(`the ${name} catalog preview renders`, () => {
    const originalResizeObserver = globalThis.ResizeObserver
    if (slug === "chart") {
      // In jsdom, skip the zero-size measurement and use ChartContainer's
      // deterministic initial dimensions instead.
      globalThis.ResizeObserver = undefined as unknown as typeof ResizeObserver
    }

    try {
      const { container } = render(<ComponentShowcase slug={slug} />)
      expect(container.firstElementChild).toBeTruthy()
    } finally {
      globalThis.ResizeObserver = originalResizeObserver
    }
  })
}
