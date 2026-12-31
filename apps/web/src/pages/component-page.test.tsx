import { render } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { expect, test, vi } from "vitest"
import { ComponentPage } from "@/pages/component-page"

test("the component table of contents uses instant scrolling with reduced motion", async () => {
  const user = userEvent.setup()
  const originalMatchMedia = Object.getOwnPropertyDescriptor(
    window,
    "matchMedia"
  )
  const matchMedia = vi.fn().mockReturnValue({ matches: true })
  const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView")
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: matchMedia,
  })

  try {
    const { container } = render(
      <MemoryRouter initialEntries={["/components/button"]}>
        <Routes>
          <Route path="/components/:slug" element={<ComponentPage />} />
        </Routes>
      </MemoryRouter>
    )

    const installLink = container.querySelector<HTMLAnchorElement>(
      'nav[aria-label="На этой странице"] a[href="#install"]'
    )
    expect(installLink).not.toBeNull()
    await user.click(installLink!)

    expect(matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)")
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: "instant",
      block: "start",
    })
  } finally {
    scrollIntoView.mockRestore()
    if (originalMatchMedia) {
      Object.defineProperty(window, "matchMedia", originalMatchMedia)
    } else {
      Reflect.deleteProperty(window, "matchMedia")
    }
  }
})
