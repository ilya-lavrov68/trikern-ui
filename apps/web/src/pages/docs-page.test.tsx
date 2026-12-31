import { render, screen } from "@testing-library/react"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { expect, test } from "vitest"
import { DocsPage } from "@/pages/docs-page"

test("an unknown documentation slug renders the not-found page", () => {
  render(
    <MemoryRouter initialEntries={["/docs/not-a-real-doc"]}>
      <Routes>
        <Route path="/docs/:slug" element={<DocsPage />} />
      </Routes>
    </MemoryRouter>
  )

  expect(
    screen.getByRole("heading", { name: "Страница не найдена" })
  ).toBeTruthy()
  expect(screen.queryByRole("heading", { name: "Начало работы" })).toBeNull()
})
