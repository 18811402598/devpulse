import Link from "next/link";

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: number;
  author: string;
  tags: string[];
}

export default function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <div className="space-y-6">
      {articles.map((article) => (
        <article key={article.id} className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            <Link href={`/articles/${article.id}`} className="hover:text-blue-600 dark:hover:text-blue-400">
              {article.title}
            </Link>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {article.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <time dateTime={article.date}>{article.date}</time>
            <span aria-hidden="true">•</span>
            <span>{article.readTime} 分钟阅读</span>
            <span aria-hidden="true">•</span>
            <span>作者: {article.author}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="文章标签">
            {article.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className="px-2 py-1 rounded-full bg-blue-100 text-blue-800 text-xs hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800"
              >
                {tag}
              </Link>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

// 示例数据
export const sampleArticles: Article[] = [
  {
    id: "1",
    title: "React 19 的新特性解析",
    excerpt: "深入探讨 React 19 带来的重大改进，包括并发特性、自动批处理和新的 Hooks API。",
    date: "2024-01-15",
    readTime: 8,
    author: "张三",
    tags: ["React", "JavaScript", "前端开发"]
  },
  {
    id: "2",
    title: "TypeScript 5.0 最佳实践",
    excerpt: "了解 TypeScript 5.0 的新功能和如何在实际项目中应用这些新特性。",
    date: "2024-01-10",
    readTime: 6,
    author: "李四",
    tags: ["TypeScript", "JavaScript", "开发工具"]
  },
  {
    id: "3",
    title: "Next.js 14 性能优化指南",
    excerpt: "通过多个实际案例，展示如何在 Next.js 14 项目中实现最佳性能。",
    date: "2024-01-05",
    readTime: 10,
    author: "王五",
    tags: ["Next.js", "性能优化", "React"]
  }
];
