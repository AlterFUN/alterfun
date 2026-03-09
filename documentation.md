# AlterFun Web Documentation

Welcome to the documentation for the **AlterFun Web** frontend application! This document provides an overview of the repository's purpose, structure, key technologies, and main features.

## 📌 Project Overview
**AlterFun** is a Web3 platform designed to empower digital creators (such as VTubers and streamers). It bridges the gap between creators and fans by allowing fans to complete quests, earn coins, and exchange them for exclusive merchandise or governance rights. The platform leverages blockchain technology (Solana) for transparent creator valuation and uses Privy for seamless cross-platform authentication.

## 🛠️ Technology Stack
This project is built using modern web development tools and Web3 protocols:
- **Framework**: [Next.js (App Router)](https://nextjs.org/) (v16) for server-side rendering and routing.
- **Language**: TypeScript for static type checking.
- **Styling**: Tailwind CSS & Vanilla CSS (with responsive utilities).
- **Authentication**: [@privy-io/react-auth](https://privy.io/) for Web3 and traditional social logins, along with `next-auth`.
- **Blockchain**: Solana (`@solana/web3.js`, `@solana-program/system`, etc.) for managing Creator Coins, wallets, and transparent growth metrics.
- **CMS/Backend**: Strapi (`@strapi/client`) for headless content management (e.g., retrieving quests, merchandise, or FAQ).
- **Forms & Validation**: Formik and Yup for form state management and input validation.
- **Data Fetching**: Axios and SWR for efficient API requests and caching.

## 📂 Repository Structure
The repository is organized following Next.js App Router conventions:

- **/app**
  - Contains the core Next.js routing application.
  - `page.tsx`: The main landing page showcasing the Value Proposition, Empowering Creators details, Featured Talents (e.g., Ryuumei Nymphaea), Featured Quests, Merchandise, FAQ, and a comprehensive Creator Application form.
  - `layout.tsx`: Root layout defining metadata, global fonts, and wrapping the app with necessary providers.
  - `/api`: Next.js Serverless API routes (e.g., `creator-applications/create` for the creator application form).
  - `/auth`: Related to internal NextAuth interactions.
  - `/about-us`: Routes representing the "Learn More / About Us" pages.

- **/components**
  - Reusable React components that make up the UI elements across the site.
  - Includes `Navbar`, `Footer`, `QuestCard`, `MerchandiseCard`, `EmpowerCreatorsCard`, `DetailTalentCard`, `AvatarUpload`, `CreatorModal`, `WalletTooltip`, and more.
  - `/ui`: Smaller, generalized UI elements (e.g., buttons, inputs).

- **/hooks**
  - Custom React hooks for business logic and data fetching.
  - E.g., `use-account.ts` for managing Web3 wallet and auth connections.

- **/providers**
  - Context wrapper components for global state management.
  - Includes `account-provider.tsx` to handle authentication contexts natively across pages, and `sonner.tsx` for toast notifications.

- **/utils**
  - Helper functions and constants used throughout the application.
  - `validationSchema.ts` & `formik.ts`: Handles validation schemas (using Yup) and form initializers for the "Join as Creator" application.
  - `strapi.ts`: Utilities and configuration for connecting to the Strapi backend.

- **/server**
  - Backend/server-side utilities, possibly interfacing with Prisma or directly calling internal APIs/Strapi instances.

- **/public**
  - Static assets, including images (`/images`), icons, and fonts used prominently in the main landing page UI (like `talent.svg`, `claim-now.svg`, etc).

## 🚀 Key Features and Processes
1. **Fan Engagement Quests**: Users can explore active quests to complete and support their favorite creators.
2. **Web3 Creator Valuation**: AlterFUN provides Creator Coins backed by Web3 smart contracts to assess and prove creator valuation transparently.
3. **Merchandise Exchange**: Users can spend earned creator coins on physical or digital merchandise displayed on the platform.
4. **Creator Onboarding Flow**: A multi-step application form natively in the landing page allows new creators to quickly join the ecosystem by providing contact info, social channels, and profile category.

## 💻 Running the App Locally

First, ensure you have the required `.env` configurations (e.g., Privy App ID, Strapi URL, NextAuth secrets). Then, start the development server:

```bash
npm run dev
# or
yarn dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser to interact with the application.
