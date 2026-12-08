import type { ReactNode } from "react";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import { RootShell } from "@/components/RootShell";

export default function EnLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
