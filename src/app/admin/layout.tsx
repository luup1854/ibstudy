import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: "内容管理后台",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-workspace min-h-screen bg-[#f2f5f9] font-sans">{children}</div>;
}
