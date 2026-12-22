import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { ArticleForm } from "@/components/admin/ArticleForm";

export default async function NewArticlePage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <ArticleForm mode="create" />
    </div>
  );
}
