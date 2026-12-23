import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import { expect, test, vi } from "vitest"
import { ComponentsSidebar } from "@/components/components-sidebar"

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
