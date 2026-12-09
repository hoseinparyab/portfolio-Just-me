import type { Metadata } from "next";
import { AdminPage } from "@/components/pages/AdminPage";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "پنل مدیریت — حسین پاریاب",
  robots: { index: false, follow: false },
};

export default async function FaAdminRoute() {
  const authed = await isAdminAuthenticated();
  return <AdminPage locale="fa" initialAuthenticated={authed} />;
}
