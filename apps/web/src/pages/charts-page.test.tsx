import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { AnimationControllerProvider } from "recharts"
import { MemoryRouter } from "react-router-dom"
import { expect, test, vi } from "vitest"
import { ChartsPage } from "@/pages/charts-page"

test("exports the selected activity range as a UTF-8 CSV download", async () => {
  const user = userEvent.setup()
  const originalCreate = Object.getOwnPropertyDescriptor(URL, "createObjectURL")
  const originalRevoke = Object.getOwnPropertyDescriptor(URL, "revokeObjectURL")
  const createObjectURL = vi
    .fn<typeof URL.createObjectURL>()
    .mockReturnValue("blob:activity")
  const revokeObjectURL = vi.fn<typeof URL.revokeObjectURL>()
  const originalResizeObserver = globalThis.ResizeObserver
  let downloadedFile = ""

  Object.defineProperty(URL, "createObjectURL", {
    configurable: true,
    value: createObjectURL,
  })
  Object.defineProperty(URL, "revokeObjectURL", {
    configurable: true,
    value: revokeObjectURL,
  })
  const click = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      downloadedFile = this.download
    })

  globalThis.ResizeObserver = undefined as unknown as typeof ResizeObserver

  try {
    render(
      <MemoryRouter>
        <ChartsPage />
      </MemoryRouter>
    )

    await user.click(screen.getByRole("button", { name: "6 месяцев" }))
    await user.click(
      screen.getByRole("button", {
        name: "Скачать CSV с данными активности",
      })
    )

    expect(createObjectURL).toHaveBeenCalledOnce()
    expect(downloadedFile).toBe("trikern-ui-activity-6-months.csv")

    const blob = createObjectURL.mock.calls[0][0] as Blob
    const bytes = new Uint8Array(await blob.arrayBuffer())
    const csv = await blob.text()
    expect(blob.type).toBe("text/csv;charset=utf-8")
    expect(Array.from(bytes.slice(0, 3))).toEqual([0xef, 0xbb, 0xbf])
    expect(csv).toContain('"Период","Десктоп","Мобильные"')
    expect(csv).toContain('"Июн","2240","1280"')

    await waitFor(() => expect(revokeObjectURL).toHaveBeenCalledOnce())
  } finally {
    click.mockRestore()
    globalThis.ResizeObserver = originalResizeObserver

    if (originalCreate) {
      Object.defineProperty(URL, "createObjectURL", originalCreate)
    } else {
      Reflect.deleteProperty(URL, "createObjectURL")
    }

    if (originalRevoke) {
      Object.defineProperty(URL, "revokeObjectURL", originalRevoke)
    } else {
      Reflect.deleteProperty(URL, "revokeObjectURL")
    }
  }
})

test("charts respect the reduced-motion preference", () => {
  const originalMatchMedia = Object.getOwnPropertyDescriptor(
    window,
    "matchMedia"
  )
  const originalResizeObserver = globalThis.ResizeObserver
  let prefersReducedMotion = true
  const matchMedia = vi.fn().mockImplementation((media: string) => ({
    matches:
      media === "(prefers-reduced-motion: reduce)" && prefersReducedMotion,
    media,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
  const animationController = vi.fn(() => () => {})

  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: matchMedia,
  })
  globalThis.ResizeObserver = undefined as unknown as typeof ResizeObserver

  try {
    const renderCharts = () =>
      render(
        <AnimationControllerProvider value={animationController}>
          <MemoryRouter>
            <ChartsPage />
          </MemoryRouter>
        </AnimationControllerProvider>
      )

    const reducedMotionRender = renderCharts()
    expect(matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)")
    expect(animationController).not.toHaveBeenCalled()
    reducedMotionRender.unmount()

    prefersReducedMotion = false
    const motionAllowedRender = renderCharts()
    expect(animationController).toHaveBeenCalled()
    motionAllowedRender.unmount()
  } finally {
    globalThis.ResizeObserver = originalResizeObserver
    if (originalMatchMedia) {
      Object.defineProperty(window, "matchMedia", originalMatchMedia)
    } else {
      Reflect.deleteProperty(window, "matchMedia")
    }
  }
})
