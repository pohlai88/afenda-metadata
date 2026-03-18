import { DemoAppShell } from "./demo-app-shell";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <DemoAppShell>{children}</DemoAppShell>;
}
