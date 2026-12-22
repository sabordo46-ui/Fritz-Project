# Pour n' Mix (mealkitph)

Mobile app for meal kit and mart ordering on iOS and Android. Supports customer flows (browse, cart, checkout, orders, subscription, account) and staff flows (orders, account). Built with Expo and React Native.

## Tech stack

- **Expo** ~53, **React Native** 0.79
- **Expo Router** – file-based routing in the `app/` directory
- **NativeWind** – Tailwind-style styling
- **Zustand** – global state (stores in project root `stores/`)
- **SWR** – data fetching and caching
- **Axios** – HTTP client (shared API in `src/shared/api/`)
- **Sentry** – error tracking and session replay
- **Socket.io** – real-time notifications and order updates
- **Zod** – validation (e.g. auth schemas)

The project uses a **development build** (`expo-dev-client`). Expo Go may work for some screens but has limitations (e.g. native modules).

## Prerequisites

- **Node** 18+ (LTS recommended)
- **npm** or yarn
- For native runs: Xcode (iOS) and/or Android Studio (Android), or use Expo Go for quick testing

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the dev server:

   ```bash
   npx expo start
   ```

3. Run on a device or simulator:
   - From the terminal UI: press `i` for iOS simulator, `a` for Android emulator
   - Or build and run: `npm run android` / `npm run ios`

If the app expects a backend or env vars (e.g. `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_WS_URL`), configure them in `.env` or `app.config.js` as required by your setup.

## Scripts

| Command | Description |
|--------|-------------|
| `npm start` | Start Expo dev server |
| `npm run android` | Run on Android (dev build) |
| `npm run ios` | Run on iOS (dev build) |
| `npm run web` | Start for web |
| `npm run lint` | Run ESLint |
| `npm test` | Run Jest (watch mode) |

## Project structure

- **`app/`** – Expo Router routes only. Route files are thin wrappers that render screens from feature modules.
- **`src/features/`** – Feature-based modules. Each feature can contain `screens/`, `components/`, `services/`, `hooks/`, `types/`, and `schemas/`. Example: **auth** (login, signup, verify-otp, update-password).
- **`src/shared/`** – Shared code: API client and interceptors, toast, fonts, shared UI (inputs, buttons, headers, modals), utils, constants, and shared types.
- **`stores/`** – Zustand stores at project root (see `.cursor/rules`). Used for auth, cart, checkout, orders, etc.
- **`components/`** – Remaining UI by domain (customer/mealkit, customer/cart, staff/orders, etc.). These can be migrated into `src/features/` over time.
- **`services/`** – Remaining API/service modules (products, orders, user, etc.). New shared API lives in `src/shared/api/`.
- **`types/`**, **`hooks/`**, **`constants/`** – Remaining global types, hooks, and constants. Shared equivalents live in `src/shared/`.
- **`assets/`** – Images, fonts, and other static assets.

Path aliases: `@/*` (project root), `@/features/*` → `src/features/*`, `@/shared/*` → `src/shared/*`.

## Design and conventions

- Primary actions use `bg-primary` (#D52A28); buttons use `rounded-full`.
- Typography and spacing follow the design system referenced in `.cursor/rules/timpla.mdc`.
- Project rules (state, design system, accessibility) are in `.cursor/rules/`.

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [NativeWind](https://www.nativewind.dev/)
