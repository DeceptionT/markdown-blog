import { Header } from "@/components/header";
import { MarkdownEditor } from "@/components/markdown-editor";

export const metadata = {
  title: "写文章 | 我的博客",
  description: "在线编写 Markdown 文章，预览并导出文件",
};

export default function WritePage() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        <section className="mb-8 space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">写文章</h1>
          <p className="text-muted-foreground">
            在下方编辑 Markdown 内容，实时预览效果，并下载或复制完整文件。
          </p>
        </section>
        <MarkdownEditor />
      </main>
    </>
  );
}
