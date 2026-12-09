import type { Metadata } from "next";
import { AdminPage } from "@/components/pages/AdminPage";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — Hosein Paryab",
  robots: { index: false, follow: false },
};

export default async function EnAdminRoute() {
  const authed = await isAdminAuthenticated();
  return <AdminPage locale="en" initialAuthenticated={authed} />;
}
