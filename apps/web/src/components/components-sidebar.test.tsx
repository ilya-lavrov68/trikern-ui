import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, useLocation } from "react-router-dom"
import { expect, test, vi } from "vitest"
import {
  ComponentsSidebar,
  ComponentsSidebarMobile,
} from "@/components/components-sidebar"

function CurrentPath() {
  const { pathname } = useLocation()
  return <output aria-label="Current path">{pathname}</output>
}

test("the component sidebar opens the shared site search", async () => {
  const user = userEvent.setup()
  const onOpenSearch = vi.fn()

  render(
    <MemoryRouter initialEntries={["/components/button"]}>
      <ComponentsSidebar onOpenSearch={onOpenSearch} />
    </MemoryRouter>
  )

  await user.click(screen.getByRole("button", { name: /поиск компонентов/i }))

  expect(onOpenSearch).toHaveBeenCalledOnce()
  expect(
    screen.getByRole("link", { name: "Button" }).getAttribute("aria-current")
  ).toBe("page")
})

test("mobile component search closes its navigation popover before opening", async () => {
  const user = userEvent.setup()
  const onOpenSearch = vi.fn()

  render(
    <MemoryRouter initialEntries={["/components/button"]}>
      <ComponentsSidebarMobile onOpenSearch={onOpenSearch} />
    </MemoryRouter>
  )

  await user.click(
    screen.getByRole("button", { name: "Открыть список компонентов" })
  )
  const panel = screen.getByRole("dialog", { name: "Компоненты" })
  expect(panel.getAttribute("data-slot")).toBe("popover-content")
  expect(panel.classList.contains("cn-popover-content")).toBe(true)
  expect(panel.classList.contains("cn-mobile-navigation-popover")).toBe(true)
  expect(document.querySelector('[data-slot="sheet-overlay"]')).toBeNull()

  await user.click(screen.getByRole("button", { name: /Поиск компонентов/i }))

  expect(onOpenSearch).toHaveBeenCalledOnce()
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
})

test("mobile component navigation can switch to another site section", async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter initialEntries={["/components/button"]}>
      <ComponentsSidebarMobile onOpenSearch={vi.fn()} />
      <CurrentPath />
    </MemoryRouter>
  )

  await user.click(
    screen.getByRole("button", { name: "Открыть список компонентов" })
  )
  expect(screen.getByRole("navigation", { name: "Разделы сайта" })).toBeTruthy()
  expect(
    screen.getByRole("button", { name: "Закрыть список компонентов" })
  ).toBeTruthy()

  await user.click(screen.getByRole("link", { name: "Документация" }))

  await waitFor(() => {
    expect(screen.getByLabelText("Current path").textContent).toBe("/docs")
    expect(screen.queryByRole("dialog")).toBeNull()
  })
})
