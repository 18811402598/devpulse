import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ArticleList, { sampleArticles } from "@/components/ArticleList";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "首页",
  description: "DevPulse 首页 - 浏览最新的技术文章和分享",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* 文章列表区域 */}
          <main className="lg:col-span-2">
            <section aria-labelledby="latest-articles-heading">
              <h2 id="latest-articles-heading" className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                最新文章
              </h2>
              <ArticleList articles={sampleArticles} />
            </section>
          </main>

          {/* 侧边栏 */}
          <aside className="lg:col-span-1" aria-label="侧边栏">
            <Sidebar />
          </aside>
        </div>
      </div>
    </div>
  );
}
