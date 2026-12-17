"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShellProvider } from "../components/shell.tsx";
import images from "../lib/images.json" with { type: "json" };
export function Providers({ children }: { children: React.ReactNode }) {
  return <ShellProvider value={{ Link, path: usePathname(), offline: false, images: images as Record<string, string> }}>{children}</ShellProvider>;
}
