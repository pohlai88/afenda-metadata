"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  CollapsibleSidebarNav,
  type CollapsibleSidebarLayout,
} from "@/components/_meta-appshell/collasible-sidebar";
import { MetaTopHeader } from "@/components/_meta-appshell/meta-top-header";
import { MiniSidebar, type RailLayout } from "@/components/_meta-appshell/mini-sidebar";
import { MetaBreadcrumb, MetaCommandPalette } from "@/components/_meta-appshell/tailkit";

const miniLayout: RailLayout = {
  header: { homeHref: "/demo", ariaLabel: "Demo home" },
  bodies: [
    {
      label: "Preview",
      links: [
        {
          id: "dashboard",
          href: "/demo",
          title: "Dashboard",
          icon: "dashboard",
          match: "exact",
        },
        {
          id: "glossary",
          href: "/demo/glossary",
          title: "Glossary",
          icon: "glossary",
        },
        {
          id: "entities",
          href: "/demo/entities",
          title: "Entities",
          icon: "entities",
        },
        {
          id: "slices",
          href: "/demo/slices",
          title: "Slices",
          icon: "slices",
        },
      ],
    },
  ],
  footer: { logout: true, logoutTitle: "Log out (preview)" },
};

const collapsibleLayout: CollapsibleSidebarLayout = {
  brand: {
    homeHref: "/demo",
    title: "Metadata Catalog",
  },
  footer: {
    userConfig: { href: "/demo/profile", title: "User config" },
  },
  primary: [
    {
      kind: "link",
      href: "/demo",
      title: "Dashboard",
      icon: "dashboard",
      match: "exact",
    },
    {
      kind: "group",
      id: "catalog",
      title: "Catalog",
      links: [
        { href: "/demo/glossary", title: "Glossary" },
        { href: "/demo/entities", title: "Entities" },
        { href: "/demo/slices", title: "Slices" },
      ],
    },
  ],
  sections: [
    {
      heading: "Site",
      links: [
        { href: "/", title: "Marketing home", icon: "external", match: "exact" },
      ],
    },
  ],
};

export function DemoAppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const [mobileNavOpen, setMobileNavOpen] = useState(true);
  const [wideNavOpen, setWideNavOpen] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);

  const onSearch = useCallback(() => setCommandOpen(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onSearch]);

  return (
    <div className="appshell-workspace flex min-h-[100dvh] text-foreground">
      <MiniSidebar
        pathname={pathname}
        layout={miniLayout}
        onSignOut={() => {
          console.info("[demo] sign out clicked");
        }}
      />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <MetaTopHeader
          pathname={pathname}
          workspaceTitle="Metadata Catalog"
          workspaceHref="/demo"
          userLabel="Demo user"
          profileHref="/demo/profile"
          onSignOut={() => console.info("[demo] header sign out")}
          onMobileMenuClick={() => setMobileNavOpen((v) => !v)}
          mobileMenuOpen={mobileNavOpen}
          onDesktopNavToggle={setWideNavOpen}
          desktopNavOpen={wideNavOpen}
          showDesktopNavToggle
          onSearchClick={onSearch}
          breadcrumb={
            <MetaBreadcrumb
              pathname={pathname}
              homeHref="/demo"
              homeLabel="Catalog"
              stripPrefixSegments={1}
            />
          }
        />

        <MetaCommandPalette open={commandOpen} onOpenChange={setCommandOpen} />

        {mobileNavOpen ? (
          <div className="border-b border-border/80 shadow-sm backdrop-blur-sm lg:hidden dark:border-mck-800/70">
            <CollapsibleSidebarNav
              pathname={pathname}
              layout={collapsibleLayout}
              className="max-w-none border-0"
              ariaLabel="Workspace (mobile)"
            />
          </div>
        ) : null}

        <div className="flex min-h-0 min-w-0 flex-1">
          <aside
            className={`hidden shrink-0 border-r border-border sm:block dark:border-mck-800 ${
              wideNavOpen ? "lg:block" : "lg:hidden"
            }`}
          >
            <CollapsibleSidebarNav
              pathname={pathname}
              layout={collapsibleLayout}
              className="h-full min-h-0 border-0 shadow-none lg:min-h-[calc(100dvh-4rem)]"
            />
          </aside>
          <main className="appshell-main-well min-h-0 min-w-0 flex-1 overflow-auto rounded-tl-xl p-6 md:rounded-tl-2xl md:p-8 lg:rounded-tl-3xl">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
