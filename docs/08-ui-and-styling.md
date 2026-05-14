# 08 — UI and Styling

## Tailwind CSS 4

We use Tailwind 4 with PostCSS. Configuration:

- [tailwind.config.js](../tailwind.config.js) — design tokens: brand colours, spacing, breakpoints.
- [postcss.config.mjs](../postcss.config.mjs) — wires Tailwind into Next.js.
- [app/globals.css](../app/globals.css) — Tailwind directives and a small handful of custom utility classes.

Tailwind 4 ditches the old `tailwind.config.js`-only pattern for some things — design tokens can now also be declared in `globals.css` with `@theme`. Look in both files when you can't find a colour or spacing value.

## Combining classes safely

Three helpers handle messy class concatenation:

```ts
import { cn } from '@/utils/utils';

// cn merges Tailwind classes and resolves conflicts.
// later classes win: cn('p-2', 'p-4') === 'p-4'
<button className={cn('px-4 py-2', isPrimary && 'bg-purple-500', className)} />
```

Under the hood `cn` uses `clsx` + `tailwind-merge`. Use `cn` for any conditional or override-able class string.

For components with multiple variants (e.g. button sizes, card states), use `class-variance-authority` — examples in [components/atoms/](../components/atoms).

## Fonts

Two custom Google fonts, loaded via `next/font` in [app/layout.tsx](../app/layout.tsx):

| Font | Used for |
|---|---|
| **Nunito Sans** | Body text. |
| **Dela Gothic One** | Display headings (e.g. hero, section titles). |

`next/font` self-hosts the font files — no FOUT, no Google network call at runtime.

## Atomic design

```
atoms       → smallest reusable bits (button, icon, input)
molecules   → small compositions (card with image + title + button)
organisms   → page-section sized (navbar, modal, form)
templates   → multi-organism layout (MainLayout)
<feature>/  → page-specific sections
```

See [components/](../components) and the table in [03-project-structure.md](03-project-structure.md). When in doubt, start in the smallest layer that fits — promote a component upward only when it's reused elsewhere.

## Icons

Two libraries side by side:

- **Lucide React** (`lucide-react`) — the default, for general-purpose icons.
- **React Icons** (`react-icons`) — fallback for brand icons (Twitter, Twitch, YouTube etc.).

```tsx
import { Heart } from 'lucide-react';
import { FaTwitter } from 'react-icons/fa';
```

Custom one-off icons live as SVG components in [components/atoms/](../components/atoms) (e.g. `ArrowIcon.tsx`, `SaveIcon.tsx`).

## Images

Always use Next.js `<Image>` rather than `<img>`:

```tsx
import Image from 'next/image';

<Image src={getStrapiMediaUrl(creator.avatar)} alt={creator.name} width={120} height={120} />
```

Image optimisation is **disabled in development** (see [next.config.ts](../next.config.ts)) so localhost Strapi uploads work without Next.js's SSRF block. In production, optimisation kicks in and only the domains listed in `remotePatterns` are allowed. If you start using a new image host, add it there.

## Toasts

Set up in [providers/sonner.tsx](../providers/sonner.tsx). Use anywhere:

```tsx
import { toast } from 'sonner';
toast.success('Saved!');
toast.error('Something went wrong.');
```

## Modals

Modals are organisms (e.g. [CreatorInfoModal.tsx](../components/organisms/CreatorInfoModal.tsx), [CheckoutModal.tsx](../components/organisms/CheckoutModal.tsx)). The general pattern:

```tsx
// In parent:
const [open, setOpen] = useState(false);
<button onClick={() => setOpen(true)}>Open</button>
<MyModal open={open} onClose={() => setOpen(false)} />

// In modal:
if (!open) return null;
return <div className="fixed inset-0 ...">...</div>;
```

There's no shared `<Dialog>` wrapper yet — each modal handles its own backdrop and close logic. Radix `Dialog` is available if you'd rather use it.

## Responsive design

Tailwind breakpoints in order: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px), `2xl` (1536px). Mobile-first: a class without a prefix applies to all sizes; `md:flex` only applies from `md` up.

The site is designed mobile-first. Most pages should render correctly at 375px wide.

## Dark mode

There is no dark-mode toggle at the moment. The design is single-theme.
