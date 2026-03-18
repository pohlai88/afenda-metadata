export default function DemoWideHomePage() {
  return (
    <div className="space-y-2">
      <h1 className="font-serif text-2xl font-semibold tracking-tight">/demo/wide</h1>
      <p className="text-sm text-muted-foreground">
        Uses the same shell as <a href="/demo" className="text-accent underline-offset-2 hover:underline">/demo</a>{" "}
        (mini rail + collapsible nav). Prefer <code className="rounded bg-muted px-1">/demo</code> for the main
        preview.
      </p>
    </div>
  );
}
