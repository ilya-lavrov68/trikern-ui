import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, useLocation } from "react-router-dom"
import { expect, test, vi } from "vitest"
import { DocsSidebar, DocsSidebarMobile } from "@/components/docs-sidebar"

function CurrentPath() {
  const { pathname } = useLocation()
  return <output aria-label="Current path">{pathname}</output>
}

test("the documentation sidebar groups getting started and guides", () => {
  render(
    <MemoryRouter initialEntries={["/docs/theming"]}>
      <DocsSidebar />
    </MemoryRouter>
  )

  const navigation = screen.getByRole("navigation", {
    name: "Навигация документации",
  })

  expect(navigation.textContent).toContain("Начало")
  expect(navigation.textContent).toContain("Установка")
  expect(navigation.textContent).toContain("Руководства")
  expect(navigation.textContent).toContain("Доступность")
  expect(
    screen.getByRole("link", { name: "Темизация" }).getAttribute("aria-current")
  ).toBe("page")
})

test("mobile documentation search closes its popover before opening", async () => {
  const user = userEvent.setup()
  const onOpenSearch = vi.fn()

  render(
    <MemoryRouter initialEntries={["/docs"]}>
      <DocsSidebarMobile onOpenSearch={onOpenSearch} />
    </MemoryRouter>
  )

  await user.click(
    screen.getByRole("button", { name: "Открыть навигацию документации" })
  )
  const panel = screen.getByRole("dialog", { name: "Документация" })
  expect(panel.getAttribute("data-slot")).toBe("popover-content")
  expect(panel.classList.contains("cn-mobile-navigation-popover")).toBe(true)
  expect(document.querySelector('[data-slot="sheet-overlay"]')).toBeNull()

  await user.click(screen.getByRole("button", { name: /Поиск по сайту/i }))

  expect(onOpenSearch).toHaveBeenCalledOnce()
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
})

test("mobile documentation keeps the other site sections one tap away", async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter initialEntries={["/docs/theming"]}>
      <DocsSidebarMobile onOpenSearch={vi.fn()} />
      <CurrentPath />
    </MemoryRouter>
  )

  await user.click(
    screen.getByRole("button", { name: "Открыть навигацию документации" })
  )
  expect(screen.getByRole("navigation", { name: "Разделы сайта" })).toBeTruthy()
  expect(
    screen.getByRole("button", {
      name: "Закрыть навигацию документации",
    })
  ).toBeTruthy()

  await user.click(screen.getByRole("link", { name: "Charts" }))

  await waitFor(() => {
    expect(screen.getByLabelText("Current path").textContent).toBe("/charts")
    expect(screen.queryByRole("dialog")).toBeNull()
  })
})

test("mobile section navigation marks installation as part of documentation", async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter initialEntries={["/installation"]}>
      <DocsSidebarMobile onOpenSearch={vi.fn()} />
    </MemoryRouter>
  )

  await user.click(
    screen.getByRole("button", { name: "Открыть навигацию документации" })
  )

  expect(
    screen
      .getByRole("navigation", { name: "Разделы сайта" })
      .querySelector('a[href="/docs"]')
      ?.getAttribute("aria-current")
  ).toBe("page")
})
