# 09 — State and Forms

## State management — we don't have a store

There is **no Redux, no Zustand, no MobX, no global Jotai/Recoil atom**. By design.

Why: server components do most of the heavy lifting. Each page re-renders on the server with fresh data, so we rarely need long-lived client-side state. What little we do need fits comfortably in `useState` / `useReducer` inside the component that owns it.

The state we *do* have, in order of where to look:

| State | Where it lives |
|---|---|
| **The current user / session** | NextAuth `SessionProvider` + Privy `usePrivy`, both surfaced via [hooks/use-account.ts](../hooks/use-account.ts). |
| **Page data** (creators, quests, merch) | Fetched in server components via [lib/strapi.ts](../lib/strapi.ts). Passed as props. |
| **Modal open/closed, form values, filters** | Local `useState` in the component that owns it. |
| **Mutations that need to revalidate** | Call the API route, then `router.refresh()` to re-fetch the server component. |
| **Polling / live data** (rare) | `useSWR` for the few cases where this is needed. |

### When you think you need a store

You probably don't. Try one of these first:

1. **Lift state up.** Move `useState` to the nearest common parent.
2. **Use the URL.** Filters and tabs go in the query string (`?tab=orders`) so refresh + share work.
3. **Refresh the page.** After a mutation, `router.refresh()` re-renders the server component with new data — no client cache needed.

If you genuinely need cross-tree state, talk to the team before pulling in a library.

## Forms — Formik + Yup

Every non-trivial form uses [Formik](https://formik.org) for state and [Yup](https://github.com/jquense/yup) for validation.

### Pattern

1. Define a Yup schema in [utils/validationSchema.ts](../utils/validationSchema.ts).
2. Define initial values in [utils/formik.ts](../utils/formik.ts).
3. Wrap fields in `<Formik initialValues={...} validationSchema={...} onSubmit={...}>`.
4. Use the shared [components/atoms/FormInput.tsx](../components/atoms/FormInput.tsx) / [LabeledTextInput.tsx](../components/atoms/LabeledTextInput.tsx) which already integrate with Formik's context.

### Worked example — Creator application form

Files:
- Schema: `registerCreatorSchema` in [utils/validationSchema.ts](../utils/validationSchema.ts)
- Initial values: [utils/formik.ts](../utils/formik.ts)
- UI: [components/organisms/CreatorForm.tsx](../components/organisms/CreatorForm.tsx)
- Submit handler posts to [/api/creator-applications/create](../app/api/creator-applications/create).

Skeleton:

```tsx
'use client';
import { Formik, Form } from 'formik';
import { registerCreatorSchema } from '@/utils/validationSchema';
import { FormInput } from '@/components/atoms';

<Formik
  initialValues={initialCreatorValues}
  validationSchema={registerCreatorSchema}
  onSubmit={async (values) => {
    const res = await fetch('/api/creator-applications/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (res.ok) toast.success('Submitted!');
  }}
>
  {({ isSubmitting }) => (
    <Form>
      <FormInput name="currentName" label="Name" />
      <FormInput name="email" label="Email" />
      {/* ... more fields ... */}
      <SubmitButton disabled={isSubmitting} />
    </Form>
  )}
</Formik>
```

### Validation tips

- Use `.trim()` on string fields so trailing spaces don't pass `.min(1)` checks. (Pattern already in `registerCreatorSchema`.)
- For file uploads, use `Yup.mixed<File>()` with `.test('fileSize', ...)` and `.test('fileType', ...)` — see the `image` field in [utils/validationSchema.ts](../utils/validationSchema.ts).
- For checkbox agreements (terms & conditions), use `.oneOf([true], 'message')`.

## Mutations — write to the server

The general flow: client → `/api/<thing>` route → Strapi.

```tsx
const res = await fetch('/api/bookmarks/toggle', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ questId }),
});
if (!res.ok) {
  toast.error('Failed');
  return;
}
router.refresh(); // re-fetch the server component so UI reflects the change
```

`router.refresh()` is the magic word. It's the App Router equivalent of "re-render with fresh data" without doing a full page reload. Use it after any mutation.
