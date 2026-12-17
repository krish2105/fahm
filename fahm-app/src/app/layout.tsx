import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers.tsx";
export const metadata: Metadata = { title: { default: "Fahm: understand your tenancy contract before you sign", template: "%s | Fahm" }, description: "A student prototype that helps young renters in Dubai understand a tenancy contract before they sign it. Information, not legal advice.", robots: { index: false, follow: false } };
export const viewport: Viewport = { themeColor: "#f4f7f9", colorScheme: "light" };
export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body><Providers>{children}</Providers></body></html>; }
