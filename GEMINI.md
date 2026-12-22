# Gemini Project Context: Pour N Mix Mobile

This document provides a summary of the project's architecture, patterns, and conventions to guide development.

---

## 1. Core Technologies

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Routing**: Expo Router (file-based routing in the `app/` directory)
- **Styling**: NativeWind (Tailwind CSS), guided by `DESIGN_SYSTEM.md`.

---

## 2. State Management

The project uses a dual approach for state management:

- **Global UI State**: **Zustand** is used for managing global UI state. Stores are feature-based and located in the `stores/` directory (e.g., `useMealkitStore.ts`).
- **Server State & Data Fetching**: **SWR** is used for data fetching, caching, and server state management. Data fetching logic is encapsulated in custom hooks within the `services/` directory (e.g., `useProducts` in `products.service.ts`).

---

## 3. Project Architecture

The project follows a clean, modular, and feature-based architecture that emphasizes separation of concerns.

- **`app/`**: Contains all screens and pages, using Expo Router's file-based conventions.
- **`components/`**: Home to reusable UI components, organized by domain (`customer`, `staff`) and feature (`mealkit`, `cart`). Follows a pattern of "smart" containers and "dumb" presentational components.
- **`services/`**: Manages API interactions. It contains a central Axios client (`apiClient.ts`) and SWR hooks for data fetching.
- **`stores/`**: Contains all Zustand state management stores.
- **`hooks/`**: Holds custom React hooks that encapsulate reusable business logic (e.g., `useAddToCart`).
- **`types/`**: Centralized TypeScript type definitions for the entire application.
- **`utils/`**: Contains helper functions and utilities.

---

## 4. Key Implementation Patterns

- **Component-Driven Development**: Screens are composed of smaller, reusable components.
- **Custom Hooks for Logic**: Business logic is extracted into custom hooks to keep UI components clean and focused.
- **Centralized API Layer**: API requests are managed through a central Axios instance and exposed via SWR hooks.
- **Performance**: The app incorporates performance optimizations like collapsible headers (`Animated.ScrollView`), skeleton loaders, and efficient image loading (`expo-image`).

---
