import { useState } from "react"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, useLocation } from "react-router-dom"
import { expect, test } from "vitest"
import { MobileNav } from "@/components/mobile-nav"

function NavigationHarness() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <>
      <MobileNav open={open} onOpenChange={setOpen} />
      <output aria-label="Current path">{pathname}</output>
    </>
  )
}

test("the mobile site navigation opens, routes, and closes", async () => {
  const user = userEvent.setup()

  render(
    <MemoryRouter initialEntries={["/"]}>
      <NavigationHarness />
    </MemoryRouter>
  )

  const trigger = screen.getByRole("button", { name: "Открыть меню сайта" })
  expect(trigger.textContent).toContain("Меню")
  expect(trigger.getAttribute("aria-label")).toMatch(/меню/i)
  expect(trigger.classList.contains("px-2")).toBe(true)
  await user.click(trigger)
  const panel = screen.getByRole("dialog", { name: "Разделы сайта" })
  expect(panel.getAttribute("data-slot")).toBe("popover-content")
  expect(panel.classList.contains("cn-popover-content")).toBe(true)
  expect(panel.classList.contains("cn-mobile-navigation-popover")).toBe(true)
  expect(panel.classList.contains("w-screen")).toBe(true)
  expect(panel.classList.contains("h-[calc(100dvh_-_3.5rem)]")).toBe(true)
  expect(document.querySelector('[data-slot="sheet-overlay"]')).toBeNull()
  expect(
    screen.getByRole("navigation", { name: "Разделы сайта" }).textContent
  ).toContain("Charts")

  await user.keyboard("{Escape}")
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())

  await user.click(screen.getByRole("button", { name: "Открыть меню сайта" }))
  await screen.findByRole("dialog", { name: "Разделы сайта" })
  await user.click(screen.getByRole("link", { name: "Компоненты" }))

  await waitFor(() => {
    expect(screen.getByLabelText("Current path").textContent).toBe(
      "/components"
    )
    expect(screen.queryByRole("dialog")).toBeNull()
  })
})
