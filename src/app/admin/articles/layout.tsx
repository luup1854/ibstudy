import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import { siteConfig } from "@/config/site.config";
import { AdminLogout } from "@/components/admin/AdminLogout";

export default async function ArticlesLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  return (
    <>
      <header className="bg-[#102744] text-white">
        <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-12">
          <Link href="/admin/articles" className="flex items-center gap-3 font-semibold">
            <Image src={siteConfig.brand.logo} alt="" width={40} height={40} className="size-10 rounded-lg bg-white object-contain p-1" />
            <span className="text-lg">{siteConfig.brand.shortName}</span>
            <span className="hidden border-l border-white/25 pl-3 text-sm text-slate-200 sm:inline">IB 内容管理</span>
          </Link>
          <div className="flex items-center gap-4 text-sm sm:gap-6">
            <Link href="/" target="_blank" className="inline-flex items-center gap-1.5 hover:underline">
              前台首页 <ExternalLink size={15} />
            </Link>
            <span className="hidden text-slate-300 md:inline">{session?.email}</span>
            <AdminLogout />
          </div>
        </div>
      </header>
      {children}
    </>
  );
}
