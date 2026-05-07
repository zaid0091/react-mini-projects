# React Mini Projects

A collection of small, focused React applications built with Vite. Each project demonstrates a specific concept or UI pattern in isolation.

## Projects

| # | Project | Description |
|---|---------|-------------|
| 1 | [Countdown Timer](./countdown-timer) | 60-second countdown with Start, Pause, and Reset controls |
| 2 | [Drag & Drop](./drag-n-drop) | Sortable list using `@dnd-kit` for reordering items via drag and drop |
| 3 | [Form Builder](./form-builder) | Dynamic form that lets users add, edit, and remove text/email/password fields |
| 4 | [Modal System](./modal-system) | Popup modal with overlay backdrop, close button, and Escape key support |
| 5 | [Progress Bar](./progress-bar) | Visual progress bar (0–100%) controlled by a range slider with color thresholds |
| 6 | [Search + Debounce](./search-debounce) | Product search filter with 500ms input debounce |
| 7 | [Star Rating](./star-rating) | 5-star interactive rating with hover preview and click-to-rate |
| 8 | [Theme Toggle](./theme-toggle) | Dark/Light theme switcher with `localStorage` persistence |

---

### 1. Countdown Timer
- Counts down from 60 seconds
- Start, Pause, and Reset buttons
- Auto-stops at 0
- Uses `useEffect` with `setInterval`

### 2. Drag & Drop
- Vertically sortable list
- Closest-center collision detection
- Powered by `@dnd-kit/core` and `@dnd-kit/sortable`

### 3. Form Builder
- Add Text, Email, or Password fields dynamically
- Edit field values inline
- Delete individual fields

### 4. Modal System
- Open/close toggle
- Close via overlay click, X button, or Escape key
- `stopPropagation` prevents content clicks from closing

### 5. Progress Bar
- Range slider (0–100) controls bar width
- Color thresholds: red (<30%), orange (30–69%), green (≥70%)
- Smooth CSS transition on width changes

### 6. Search + Debounce
- Text input filters a static product list
- 500ms debounce before filtering
- Case-insensitive client-side search

### 7. Star Rating
- 5 interactive stars
- Hover preview before clicking
- Gold highlight with glow effect
- Reset button to clear rating

### 8. Theme Toggle
- Toggle button switches dark/light mode
- Persists preference in `localStorage`
- Toggles `dark` class on `<body>`

---

## Tech Stack

All projects share a common stack:

- **React 19.2** with JSX
- **Vite 7.2** (`@vitejs/plugin-react`)
- **ESLint** (react-hooks, react-refresh)

Only `drag-n-drop` has additional runtime dependencies (`@dnd-kit` packages).

---

## Getting Started

Each project is self-contained. To run a project:

```bash
cd <project-folder>
npm install
npm run dev
```

For example, to run the star rating project:

```bash
cd star-rating
npm install
npm run dev
```

---

## License

MIT
