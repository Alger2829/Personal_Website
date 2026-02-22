# Alger Portfolio (Next.js) - Dark Minimal v2

This is a minimal dark portfolio layout for Alger Da Costa, built with the Next.js App Router.
This version avoids passing event handlers through Server Components by:
- Marking the main page and NavBar as client components.
- Using anchor links with CSS smooth scrolling instead of JS scroll handlers.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

You can customise copy, projects, and styling in:
- `app/page.js` for the main layout and content.
- `app/globals.css` for colors, typography, and spacing.
- `components/NavBar.js` for navigation.
