import { Header } from "@/components/header";
import { PostCard } from "@/components/post-card";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        <section className="mb-10 space-y-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            记录与分享
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            支持 Markdown 写作与展示的个人博客。在写文章页面生成内容，或将 Markdown
            文件放入仓库后部署到 Vercel。
          </p>
        </section>

        {posts.length === 0 ? (
          <div className="rounded-lg border border-dashed p-10 text-center">
            <p className="text-muted-foreground">还没有文章。</p>
            <p className="mt-2 text-sm text-muted-foreground">
              前往写文章页面创建你的第一篇文章。
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
