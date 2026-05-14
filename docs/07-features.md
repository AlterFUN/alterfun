# 07 — Features

A tour of every product feature with **where the code lives**. Use this as a map when you get a task like "add a button to the quest detail page" — find the feature, click the links.

## Creators

A **creator** is a content producer (VTuber, streamer, etc.) who runs quests and sells merch. Creators have characters, chapters, quests, merchandise, and videos.

- Browse: [app/creators/page.tsx](../app/creators/page.tsx) → [components/creators/](../components/creators)
- Detail: [app/creators/[id]/](../app/creators/%5Bid%5D)
- Featured on home: [components/home/](../components/home) (look for "Talents" sections)
- Apply as creator: form lives at the bottom of [app/page.tsx](../app/page.tsx) → [components/organisms/CreatorForm.tsx](../components/organisms/CreatorForm.tsx). Submits to [app/api/creator-applications/create/](../app/api/creator-applications/create).
- Data: `getCreators()`, `getCreatorById()` in [lib/strapi.ts](../lib/strapi.ts). Types in [types/strapi.ts](../types/strapi.ts).

## Quests

A **quest** is a task a fan can complete to earn Creator Coins (e.g. "post a fan-art tweet"). Quests have deadlines and a per-submission reward.

- Detail + submission: [app/quests/[id]/](../app/quests/%5Bid%5D)
- Card: [components/molecules/QuestCard.tsx](../components/molecules/QuestCard.tsx)
- Submit proof: [components/organisms/ParticipateModal.tsx](../components/organisms/ParticipateModal.tsx) → POSTs to [app/api/quest-submissions/create/](../app/api/quest-submissions/create).
- Bookmark: [components/atoms/SaveIcon.tsx](../components/atoms/SaveIcon.tsx) → POSTs to [app/api/bookmarks/toggle/](../app/api/bookmarks/toggle).
- Data: `getQuests()`, `getQuestById()`, `getQuestSubmissionsByUser()`, `getQuestSubmissionCountByQuest()` in [lib/strapi.ts](../lib/strapi.ts).

## Merchandise

Physical or digital items fans can redeem with Creator Coins.

- Browse: [app/merchandise/page.tsx](../app/merchandise/page.tsx) → [components/merchandise/](../components/merchandise)
- Detail: [app/merchandise/[id]/](../app/merchandise/%5Bid%5D)
- Success page (after purchase): [app/merchandise/success/](../app/merchandise/success)
- Cards: [components/molecules/MerchandiseCard.tsx](../components/molecules/MerchandiseCard.tsx), [components/molecules/MerchandiseCardHorizontal.tsx](../components/molecules/MerchandiseCardHorizontal.tsx)
- Checkout modal: [components/organisms/CheckoutModal.tsx](../components/organisms/CheckoutModal.tsx) → POSTs to [app/api/orders/create/](../app/api/orders/create).
- Wishlist: [components/atoms/WishlistButton.tsx](../components/atoms/WishlistButton.tsx) → POSTs to [app/api/merchandise-wishlist/toggle/](../app/api/merchandise-wishlist/toggle).
- Data: `getMerchandise()`, `getMerchandiseById()`, `getOrderItemsByUser()` in [lib/strapi.ts](../lib/strapi.ts).

## Bookmarks & Wishlist

Two parallel features:
- **Bookmarks** = saved quests. Stored in Strapi `bookmarks` collection.
- **Wishlist** = saved merch. Stored in Strapi `merchandise-wishlists` collection.

Both are user-scoped (`?filters[user][$eq]=<userId>`) and toggled via the corresponding `/api/.../toggle` route.

## Orders

When a user purchases merch, an **order item** row is written in Strapi. The user's order history is on [app/profile/](../app/profile).

- Create: `POST /api/orders/create`
- Read: `getOrderItemsByUser()` in [lib/strapi.ts](../lib/strapi.ts).

## Coin balance

Each user has a balance of coins for each creator (you earn creator A's coins by doing creator A's quests). Read via `getCoinBalancesByUser()` in [lib/strapi.ts](../lib/strapi.ts).

The blockchain side of this (transactions, transfers) lives in `@solana/*` library calls — but for most UI work you only need the cached balance from Strapi.

## Characters & Chapters

A creator has **characters** (e.g. alternate personas / avatars) and **chapters** (narrative arcs).

- `getCharactersByCreator(creatorId)`
- `getSortedCharacters(creator)` — synchronous helper, sorts characters by display order.
- `getChapters()`, `getChaptersByCreator(creatorId)`

Used on the creator detail page.

## Profile

The user's "my stuff" page at `/profile` ([app/profile/page.tsx](../app/profile/page.tsx)). Server component does auth + data load, then renders [ProfileClient.tsx](../app/profile/ProfileClient.tsx) which switches between tabs (bookmarks, wishlist, orders, submissions, coin balance).

## Home page

The landing page in [app/page.tsx](../app/page.tsx) composes sections from [components/home/](../components/home):

- Hero
- Featured creators ("Featured Talents")
- Featured quests
- Featured merchandise
- FAQ
- "Join as creator" application form ([components/organisms/CreatorForm.tsx](../components/organisms/CreatorForm.tsx))

Each section is its own organism. Adding a new section means creating it under `components/home/` and importing it into `app/page.tsx`.

## Navigation

- [components/organisms/Navbar.tsx](../components/organisms/Navbar.tsx) — top nav, login button.
- [components/organisms/Footer.tsx](../components/organisms/Footer.tsx) — footer.
- [components/organisms/LogoutConfirmModal.tsx](../components/organisms/LogoutConfirmModal.tsx) — confirm modal when user clicks log out.
