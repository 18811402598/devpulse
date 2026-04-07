import Link from "next/link";

const POPULAR_TAGS = [
  "React", "TypeScript", "Next.js", "JavaScript",
  "CSS", "Node.js", "前端开发", "性能优化"
] as const;

export default function Sidebar() {
  return (
    <aside className="space-y-6">
      {/* 关于作者 */}
      <div className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          关于 DevPulse
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          DevPulse 是一个专注于技术分享的博客平台，旨在帮助开发者们分享知识、交流经验。
        </p>
      </div>

      {/* 标签云 */}
      <div className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          热门标签
        </h3>
        <div className="flex flex-wrap gap-2" aria-label="热门标签">
          {POPULAR_TAGS.map((tag) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}`}
              className="px-3 py-1 rounded-full bg-gray-100 text-gray-800 text-sm hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>

      {/* 最新评论 */}
      <div className="rounded-lg border border-gray-200 p-6 dark:border-gray-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          最新评论
        </h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <Link href="/articles/1" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                React 19 的新特性解析
              </Link>
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              评论: 很详细的文章！学到了很多。
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <Link href="/articles/2" className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                TypeScript 5.0 最佳实践
              </Link>
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              评论: 实用性很强，感谢分享！
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}