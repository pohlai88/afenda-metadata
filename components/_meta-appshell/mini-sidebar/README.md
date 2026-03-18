# Mini sidebar

One module: `mini-sidebar.tsx` (types + icons + `MiniSidebar`). Dark icon rail (Tailkit **a-l-dark-sidebar-06**-style): solid slab, rounded-xl pills, accent active — **no internal borders**.

## Usage

Define a `RailLayout` in your app (layout file, route group, or config module) and pass `pathname` + `layout`:

```tsx
import { MiniSidebar, type RailLayout } from "@/components/_meta-appshell/mini-sidebar";

const layout: RailLayout = {
  header: { homeHref: "/app", ariaLabel: "Home" },
  bodies: [
    {
      label: "Main",
      links: [
        { id: "dash", href: "/app", title: "Dashboard", icon: "dashboard", match: "exact" },
        { id: "gl", href: "/app/glossary", title: "Glossary", icon: "glossary" },
      ],
    },
  ],
  footer: { logout: true, logoutTitle: "Log out" },
};

<MiniSidebar pathname={pathname} layout={layout} onSignOut={…} />
```

Icons: `dashboard` | `glossary` | `entities` | `slices` | `users` | `cog` | `chart`.  
`match` defaults to `prefix` (active on subpaths); use `exact` for a single page.

See `/demo` for a full example.
