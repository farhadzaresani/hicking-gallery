# Hicking Gallery — Next.js App

A small Next.js (App Router) application showcasing a gallery with URL‑driven modal routing, smooth transitions, and client‑side theme persistence.

## Project setup

- **Requirements**:
  - Node 18+ (recommended LTS) and npm
- **Install**:
  ```bash
  npm install
  ```
- **Develop**:
  ```bash
  npm run dev
  # open http://localhost:3000
  ```
- **Build / Start**:
  ```bash
  npm run build
  npm start
  ```
- **Lint**:
  ```bash
  npm run lint
  ```

No environment variables are required. All assets are local in `public/assets/images`.

## Key architectural decisions

- **App Router with client islands**: Uses Next.js App Router. Pages are server components by default; interactive parts (e.g., `GalleryModal`, `ThemeToggle`) are client components via `"use client"`.
- **URL as state for modals**: The gallery uses the query string (`?id=...`) to represent the open image. This makes modals shareable and preserves state on refresh and back/forward navigation.
- **Accessible, animated modal**: The modal renders at the document root with backdrop and panel transitions. Close is deferred until the exit animation ends for smooth UX.
- **Theme persistence**: Theme is applied as a `data-theme` attribute on `<html>` and saved to `localStorage`. A tiny inline script runs in `<head>` to avoid a flash of incorrect theme during hydration.
- **Tailwind CSS v4**: Utility‑first styling with inline theme tokens (`--background`, `--foreground`) mapped via `@theme inline`. Minimal custom components (`Button`, `IconButton`) provide consistent look and feel.
- **Static gallery data**: Images and metadata live in `src/app/gallery/mockData.ts`, served from `public/assets/images` for simplicity and zero network dependencies.

## Modal routing and state persistence

The gallery page (`src/app/gallery/page.tsx`) encodes the selected image in the URL’s query string and derives UI state from it.

- **Open modal**: push `?id=<imageId>` without scrolling the page
  ```ts
  const url = `${pathname}?id=${encodeURIComponent(id)}`;
  router.push(url, { scroll: false });
  ```
- **Close modal**: navigate back to the base pathname (removes `id`)
  ```ts
  router.push(pathname, { scroll: false });
  ```
- **Derive selection from URL**:
  ```ts
  const selectedId = searchParams.get("id") ?? undefined;
  const selectedImage = selectedId
    ? mockImages.find((img) => img.id === selectedId)
    : undefined;
  ```

This approach provides:

- **Deep-linking**: URLs like `/gallery?id=14` open the modal directly.
- **Navigation parity**: Back/forward close/reopen the modal naturally.
- **Refresh safety**: Reloading preserves the open image.

### Modal behavior and transitions

The modal component (`src/components/GalleryModal.tsx`) handles mount/exit animations and only calls `onClose` after the exit transition completes:

```ts
const [isVisible, setIsVisible] = useState(false);
useEffect(() => {
  const id = requestAnimationFrame(() => setIsVisible(true));
  return () => cancelAnimationFrame(id);
}, []);

const startClose = () => setIsVisible(false);
const handlePanelTransitionEnd = () => {
  if (!isVisible) onClose();
};
```

### Theme persistence

- Inline script in `src/app/layout.tsx` sets `data-theme` before hydration, reading `localStorage` and system preference.
- `src/components/ThemeToggle.tsx` syncs the `data-theme` attribute and saves updates to `localStorage` when users toggle.

## Notable files

- `src/app/gallery/page.tsx`: Masonry‑style gallery grid, modal routing via search params.
- `src/components/GalleryModal.tsx`: Accessible modal with animated enter/exit.
- `src/components/ThemeToggle.tsx`: Client theme toggle with persistence.
- `src/app/globals.css`: Tailwind v4 setup and CSS custom properties for theming.
- `src/app/layout.tsx`: App shell, early theme application script, and `ThemeToggle` mount.

## Scripts

- `dev`: start the dev server
- `build`: production build
- `start`: start production server
- `lint`: run ESLint

## License

MIT
