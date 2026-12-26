---
name: trikern-ui
description: Use when selecting, importing, integrating, styling, documenting, testing, or modifying components from Trikern UI in this repository or in a consuming React application. Covers the source catalog, Base UI APIs, Maia styles, themes, accessibility, and project checks.
---

# Trikern UI: component-use skill

Use this guide before building an interface with Trikern UI or editing its component package. The repository's source code and live documentation are authoritative; do not infer a component API from a familiar shadcn, Radix, or Base UI example.

## 1. Locate the source of truth

Read the smallest relevant set of these files first:

- `README.md` — workspace setup, component contribution flow, and deployment.
- `AGENTS.md` — repository rules and required checks.
- `apps/web/src/lib/catalog.ts` — component slugs, names, categories, real exports, and whether an entry is a component or a guide.
- `apps/web/src/components/component-showcase.tsx` — live examples and composition patterns.
- `apps/web/src/pages/component-page.tsx` — how the docs display installation, imports, exports, and examples.
- `packages/ui/src/components/<slug>.tsx` — actual component API, primitive, props, and exports.
- `packages/ui/src/styles/globals.css` and `packages/ui/src/styles/style-maia.css` — design tokens and scoped component recipes.
- `packages/ui/src/styles/glass.css` — the designated glass treatment and its boundaries.

The website is routed with `HashRouter`; component pages use `/#/components/<slug>`, and guides use `/#/docs/<topic>`. Keep GitHub Pages URLs and routing compatible with `HashRouter`.

## 2. Choose the correct consumption model

### Inside this monorepo

`@trikern/ui` is a private workspace package, not a published package to install from npm. `apps/web` already depends on it through `workspace:*`. Import named exports directly from the matching component module:

```tsx
import { Button } from "@trikern/ui/components/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@trikern/ui/components/card"
```

Do not create a duplicate demo implementation or redirect the workspace alias to another copy. The shared source belongs in `packages/ui/src`.

### In a separate consuming application

Follow the site's source-copy model: prepare a React app with Tailwind CSS v4 and a shadcn `components.json`, then add only the requested component using the Base UI backend. The usual command shown by the catalog is:

```bash
pnpm dlx shadcn@latest add button --base base
```

Replace `button` with the real slug. Run the command in the consuming app, not as a substitute for editing this monorepo's shared package. Import the generated file using that app's configured alias (often `@/components/ui/...`). Do not tell the user to run `pnpm add @trikern/ui` unless the package has actually been published or made available to that app.

Check the individual docs page and generated component imports before adding dependencies. Add only dependencies needed by the chosen component and its example.

## 3. Use the real API

1. Find the component's `slug` in `catalog.ts`.
2. Read the corresponding source file and `exports` list. Import only names that really exist.
3. Inspect the matching showcase case for the intended compound-component structure and interactions.
4. Use the component's TypeScript props and current Base UI API. Trikern UI uses `@base-ui/react`; do not assume Radix props or older shadcn behavior. In particular, inspect `render`, controlled/uncontrolled state, and native-element props in the source before changing them.
5. Compose related parts as shown in the example. For example, a dialog normally uses `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, and a meaningful `DialogDescription` rather than a hand-built overlay.

Use `className` for local layout and token-based styling. Component internals use `cn()` from `packages/ui/src/lib/utils.ts` to combine `clsx` and `tailwind-merge`. Preserve the internal `cn-*` and `data-slot` hooks when editing markup: the Maia recipes and tests rely on them.

`Form` in the catalog is a **guide**, not a separately exported component. Use a native HTML `<form>` with `Field` and browser validation; check the `form` entry before inventing an import or installation command.

## 4. Keep styles and themes coherent

- Import `@trikern/ui/globals.css` once from the app entry point before app-specific CSS. In this site that is `apps/web/src/main.tsx`.
- Keep the app wrapper's `.style-maia` class. Maia component recipes are scoped there; Base UI portals are covered by `[data-base-ui-portal]` in the same stylesheet.
- Tailwind CSS v4, `tw-animate-css`, and `shadcn/tailwind.css` are already composed by `packages/ui/src/styles/globals.css`. Do not add a Tailwind v3 config or duplicate these imports without a migration requirement.
- Prefer semantic tokens such as `bg-background`, `text-foreground`, `bg-card`, `border-border`, `text-muted-foreground`, and `ring-ring` over hard-coded colors. The CSS variables in `globals.css` are canonical.
- Preserve the current theme contract: light, dark, and system modes; the `.dark` class selects dark tokens. The website's provider and storage key live in `apps/web/src/components/theme-provider.tsx` and `apps/web/src/main.tsx`; do not copy site-specific persistence assumptions into another product without checking its needs.
- Current visual direction: X-inspired near-black surfaces are dark-theme-only; preserve the light palette. Use glass only on the header and intended floating layers, not on ordinary cards. The shared recipes live in `glass.css`; do not add a global blur or glass treatment to `Card`. Respect its reduced-transparency and no-backdrop-filter fallbacks. Avoid decorative shadows; use the existing border and focus-ring tokens instead.
- Make new rules scoped and token-driven. Avoid duplicating site-specific theme or glass rules in `apps/web/src/site.css` when they belong to the shared UI package.

## 5. Preserve semantics and accessibility

Base UI supplies interaction behavior, but the app still owns meaningful labels, descriptions, content, and tested flows.

- Prefer semantic buttons and links. For a router link rendered through `Button`, follow the existing `nativeButton={false}` and `render={<Link ... />}` pattern in the site.
- Connect `FieldLabel` to its control; add helpful descriptions and associate errors with the relevant field. Do not communicate state by color alone.
- Use an alert dialog for a consequential confirmation and a dialog for general modal content. Keep a clear title, description where appropriate, close/cancel behavior, and focus return.
- Check keyboard operation, visible focus, disabled and invalid states, and responsive layout. Do not remove primitive-provided keyboard or focus behavior to simplify styling.
- Prefer role/name-based tests and real user interactions over brittle selectors; retain `data-slot` hooks where project tests depend on them.

## 6. When adding or changing a component

Keep the library source and the site catalog/demo synchronized:

1. Implement or update `packages/ui/src/components/<slug>.tsx`; add shared CSS to `packages/ui/src/styles/` only when needed.
2. Verify the module's actual exports and their TypeScript props.
3. For a new catalog entry, update `apps/web/src/lib/catalog.ts` with its slug, category, description, exports, `base`, and any valid Base UI docs link. `base: "guide"` is reserved for guides such as Form.
4. Add or update the matching live example in `apps/web/src/components/component-showcase.tsx`.
5. Update relevant tests, especially `apps/web/src/lib/catalog.test.ts` and `apps/web/src/components/component-showcase.test.tsx`. The catalog test checks that listed exports exist in the UI package.
6. Keep import, install, and documentation examples accurate; `component-page.tsx` derives these from the catalog.
7. Avoid broad regex edits to component CSS or markup. Make targeted changes and inspect the full diff.

## 7. Validate changes

For component or style changes, run the checks appropriate to the touched scope:

```bash
corepack pnpm --filter @trikern/ui lint
corepack pnpm --filter @trikern/ui typecheck
corepack pnpm --filter @trikern/web lint
corepack pnpm --filter @trikern/web typecheck
corepack pnpm --filter @trikern/web test
corepack pnpm --filter @trikern/web build
corepack pnpm scan
```

Run Prettier on changed files and `git diff --check`. Do not commit `node_modules`, `apps/web/dist`, or other generated build output. If a check is not run, say so rather than implying it passed.
