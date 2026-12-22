"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export function AdminLogout() {
  const router = useRouter();
  async function logout() {
    const response = await fetch("/api/admin/logout", { method: "POST" });
    if (response.ok) {
      router.replace("/admin/login");
      router.refresh();
    }
  }
  return <button type="button" onClick={logout} aria-label="退出登录" title="退出登录" className="cursor-pointer rounded-lg border border-white/25 p-2 hover:bg-white/10"><LogOut size={16} /></button>;
}
