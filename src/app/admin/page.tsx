import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";

export default async function AdminIndexPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin/articles");
  }
  redirect("/admin/login");
}
