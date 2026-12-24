import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import { expect, test } from "vitest"
import { ComponentsPage } from "@/pages/components-page"

test("the mobile catalog starts with categories and reveals matching components", async () => {
  const user = userEvent.setup()
  const originalWidth = window.innerWidth
  Object.defineProperty(window, "innerWidth", {
    configurable: true,
    value: 390,
  })

  try {
    render(
      <MemoryRouter initialEntries={["/components"]}>
        <ComponentsPage />
      </MemoryRouter>
    )

    expect(screen.queryByRole("link", { name: /Accordion/ })).toBeNull()
    const basicsToggle = screen
      .getAllByRole("button", { name: "Основы" })
      .find((button) => button.hasAttribute("aria-expanded"))
    expect(basicsToggle).toBeTruthy()
    await user.click(basicsToggle!)
    expect(await screen.findByRole("link", { name: /Accordion/ })).toBeTruthy()

    const formsFilter = screen
      .getAllByRole("button", { name: "Формы" })
      .find((button) => button.hasAttribute("aria-pressed"))
    expect(formsFilter).toBeTruthy()
    await user.click(formsFilter!)
    await waitFor(() => {
      expect(
        screen.getByRole("link", { name: /^Button Базовое действие/ })
      ).toBeTruthy()
      expect(screen.queryByRole("link", { name: /Accordion/ })).toBeNull()
    })
  } finally {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      value: originalWidth,
    })
  }
})
