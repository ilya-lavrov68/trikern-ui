import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import { expect, test, vi } from "vitest"
import { SiteHeader } from "@/components/site-header"
import { ThemeProvider } from "@/components/theme-provider"

test("the header keeps the three main sections and can restore system theme", async () => {
  const user = userEvent.setup()

  const { container } = render(
    <MemoryRouter initialEntries={["/"]}>
      <ThemeProvider defaultTheme="dark">
        <SiteHeader onOpenSearch={vi.fn()} onToggleSearch={vi.fn()} />
      </ThemeProvider>
    </MemoryRouter>
  )

  expect(screen.getByRole("link", { name: "Документация" })).toBeTruthy()
  expect(screen.getByRole("link", { name: "Компоненты" })).toBeTruthy()
  expect(screen.getByRole("link", { name: "Charts" })).toBeTruthy()
  expect(screen.queryByRole("link", { name: "Blocks" })).toBeNull()
  expect(screen.queryByRole("link", { name: "Темы" })).toBeNull()

  const searchButton = container.querySelector<HTMLButtonElement>(
    '[aria-describedby="site-search-shortcut-description"]'
  )
  expect(searchButton?.getAttribute("aria-label")).toContain("Поиск")
  expect(
    container.querySelector("#site-search-shortcut-description")?.textContent
  ).toContain("Control K")

  const github = screen.getByRole("button", { name: "GitHub" })
  const themeButton = screen.getByRole("button", {
    name: "Выбрать тему оформления",
  })
  const divider = container.querySelector<HTMLElement>(
    '[data-slot="separator"]'
  )
  expect(divider).not.toBeNull()
  expect(divider?.style.alignSelf).toBe("center")
  expect(
    divider?.getAttribute("aria-orientation") ??
      divider?.getAttribute("data-orientation")
  ).toBe("vertical")
  expect(
    github.compareDocumentPosition(divider!) & Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy()
  expect(
    divider!.compareDocumentPosition(themeButton) &
      Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy()

  await user.click(themeButton)
  const themeMenu = await screen.findByRole("menu")
  expect(themeMenu.querySelectorAll('[role="menuitemradio"]')).toHaveLength(3)
  expect(screen.queryByText("Тема оформления")).toBeNull()

  await user.click(
    await screen.findByRole("menuitemradio", { name: "Системная" })
  )

  expect(localStorage.getItem("theme")).toBe("system")
})

test("the slash shortcut opens search but does not steal text input", async () => {
  const user = userEvent.setup()
  const onOpenSearch = vi.fn()
  const onToggleSearch = vi.fn()

  render(
    <MemoryRouter initialEntries={["/"]}>
      <ThemeProvider defaultTheme="dark">
        <SiteHeader
          onOpenSearch={onOpenSearch}
          onToggleSearch={onToggleSearch}
        />
        <input aria-label="Обычное поле" />
      </ThemeProvider>
    </MemoryRouter>
  )

  await user.keyboard("/")
  expect(onToggleSearch).toHaveBeenCalledOnce()

  await user.click(screen.getByRole("textbox", { name: "Обычное поле" }))
  await user.keyboard("/")
  expect(onToggleSearch).toHaveBeenCalledOnce()
  expect(
    (screen.getByRole("textbox", { name: "Обычное поле" }) as HTMLInputElement)
      .value
  ).toBe("/")
})
