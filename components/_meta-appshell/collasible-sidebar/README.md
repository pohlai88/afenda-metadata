# Collapsible sidebar (wide nav)

Tailkit-inspired: **meta-wide-nav** (collapsible groups) + **a-l-various-01**-style chrome (**brand** title top, **footer** user row). No `@headlessui/react`. **Typography:** brand = `font-serif` (Playfair); all nav = `font-sans` `text-sm` / `font-medium`; section headings = 11px uppercase overline.

## Usage

```tsx
import {
  CollapsibleSidebarNav,
  type CollapsibleSidebarLayout,
} from "@/components/_meta-appshell/collasible-sidebar";

const layout: CollapsibleSidebarLayout = {
  brand: { homeHref: "/Metadata", title: "Metadata Catalog" },
  footer: { userConfig: { href: "/profile/user-config", title: "User config" } },
  primary: [
    { kind: "link", href: "/app", title: "Dashboard", icon: "dashboard", match: "exact" },
    {
      kind: "group",
      id: "catalog",
      title: "Catalog",
      links: [
        { href: "/app/glossary", title: "Glossary" },
        { href: "/app/entities", title: "Entities" },
      ],
    },
  ],
  sections: [
    { heading: "Site", links: [{ href: "/", title: "Marketing home", icon: "external" }] },
  ],
};

<CollapsibleSidebarNav pathname={pathname} layout={layout} onNavigate={closeMobile} />;
```

Omit **`brand`** / **`footer`** for nav-only. Preview **`/demo`**.
