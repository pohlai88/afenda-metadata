export default function DemoHomePage() {
  return (
    <div className="space-y-2">
      <h1 className="font-serif text-2xl font-semibold tracking-tight text-foreground">
        Demo · Mini rail + collapsible nav
      </h1>
      <p className="max-w-prose text-sm text-muted-foreground">
        <strong>Left:</strong> icon rail. <strong>Next:</strong> wide nav with collapsible{" "}
        <strong>Catalog</strong>. Active state follows the route under{" "}
        <code className="rounded bg-muted px-1 py-0.5 text-xs">/demo</code>.
      </p>
      <p className="text-sm text-muted-foreground">
        On small screens the wide nav stacks above the content; the icon rail stays on the
        left.
      </p>
    </div>
  );
}
