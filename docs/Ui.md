# UI Coding Standards

## Overview

All UI in this project must be built exclusively with **shadcn/ui** components. No custom UI components are to be created under any circumstances. If a UI element is needed, find the appropriate shadcn/ui component and install it.

---

## shadcn/ui — The Only UI Library

### Rule: No custom components

- **NEVER** create custom UI components (buttons, inputs, cards, modals, badges, etc.)
- **ALWAYS** use a shadcn/ui component instead
- If a shadcn/ui component doesn't exist for a specific need, compose existing shadcn/ui components together

### Installing components

All components must be installed fresh via the shadcn CLI:

```bash
npx shadcn@latest add <component-name>
```

Examples:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
npx shadcn@latest add dialog
npx shadcn@latest add table
npx shadcn@latest add select
npx shadcn@latest add badge
```

> Do **not** hand-write or copy-paste component code into `src/components/ui/`. Always use the CLI to add components so they are correctly configured for this project's style and theme.

### Importing components

Once installed, import from the `@/components/ui/` path alias:

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
```

---

## Date Formatting

All dates must be formatted using **date-fns** only. No other date library or manual formatting is permitted.

### Install

```bash
npm install date-fns
```

### Required format

Dates must be displayed in the following format:

```
1st Sep 2025
2nd Aug 2025
3rd Jan 2026
4th Jun 2024
```

### Implementation

Use the `"do MMM yyyy"` format string:

```tsx
import { format } from "date-fns";

format(new Date("2025-09-01"), "do MMM yyyy"); // → "1st Sep 2025"
format(new Date("2025-08-02"), "do MMM yyyy"); // → "2nd Aug 2025"
format(new Date("2026-01-03"), "do MMM yyyy"); // → "3rd Jan 2026"
format(new Date("2024-06-04"), "do MMM yyyy"); // → "4th Jun 2024"
```

---

## Icons

Use **lucide-react** exclusively for all icons — it is the icon library bundled with shadcn/ui.

```tsx
import { Plus, Trash2, Pencil } from "lucide-react";
```

---

## Class Merging Utility

Use the `cn()` helper from `@/lib/utils` whenever combining Tailwind classes conditionally:

```tsx
import { cn } from "@/lib/utils";

<div className={cn("base-class", condition && "conditional-class")} />
```

---

## Styling Rules

- Use **Tailwind CSS classes only** — no inline `style` props, no CSS modules, no raw CSS
- Use CSS variables defined in `globals.css` for colors (e.g. `bg-primary`, `text-muted-foreground`)
- Do not hardcode color values — use the theme tokens

---

## Component Structure

- **Server Components** are the default — do not add `'use client'` unless the component requires browser APIs, event handlers, or React hooks
- Keep `'use client'` components as small and leaf-level as possible
