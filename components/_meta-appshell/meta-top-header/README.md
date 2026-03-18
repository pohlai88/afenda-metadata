# Meta top header

Sticky bar (tailkit **meta-top-header** pattern): menu · breadcrumb · centered search · theme · user menu.

- **`sticky top-0`** — sits above scrolling `<main>`; use inside a column with `min-h-0` + `main` `overflow-auto`.
- No HeadlessUI — user menu is click-outside to close.
- Pass **`onSearchClick`** and listen for **`⌘K` / `Ctrl+K`** in the parent to open a command palette.

```tsx
<MetaTopHeader
  pathname={pathname}
  workspaceTitle="Metadata Catalog"
  workspaceHref="/demo"
  userLabel="Jane"
  profileHref="/demo/profile"
  onSignOut={signOut}
  onMobileMenuClick={() => setNavOpen((v) => !v)}
  mobileMenuOpen={navOpen}
  onDesktopNavToggle={setWideOpen}
  desktopNavOpen={wideOpen}
  onSearchClick={() => setPaletteOpen(true)}
/>
```
