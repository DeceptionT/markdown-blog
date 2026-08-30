"use client";

import { useMemo, useState } from "react";
import { MarkdownRenderer } from "@/components/markdown-renderer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

const DEFAULT_TEMPLATE = `在这里写下正文。支持 **粗体**、*斜体*、列表、代码块等 Markdown 语法。

## 小节标题

\`\`\`typescript
const greeting = "Hello, Markdown!";
console.log(greeting);
\`\`\`

> 引用也可以正常使用。
`;

function buildMarkdownFile(title: string, tags: string, body: string): string {
  const today = new Date().toISOString().slice(0, 10);
  const tagList = tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const frontmatter = [
    "---",
    `title: "${title.replace(/"/g, '\\"')}"`,
    `date: "${today}"`,
    `description: "在这里填写文章摘要"`,
    tagList.length > 0 ? `tags: [${tagList.map((t) => `"${t}"`).join(", ")}]` : "tags: []",
    "---",
    "",
  ].join("\n");

  return frontmatter + body;
}

export function MarkdownEditor() {
  const [title, setTitle] = useState("我的新文章");
  const [tags, setTags] = useState("Markdown, 博客");
  const [body, setBody] = useState(DEFAULT_TEMPLATE);
  const [copied, setCopied] = useState(false);

  const previewContent = useMemo(
    () => buildMarkdownFile(title, tags, body),
    [title, tags, body]
  );

  const bodyOnly = body;

  async function handleCopy() {
    await navigator.clipboard.writeText(previewContent);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    const slug = title
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w\u4e00-\u9fff-]/g, "");
    const filename = `${slug || "new-post"}.md`;
    const blob = new Blob([previewContent], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    setTitle("我的新文章");
    setTags("Markdown, 博客");
    setBody(DEFAULT_TEMPLATE);
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="title" className="text-sm font-medium">
            标题
          </label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="文章标题"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="tags" className="text-sm font-medium">
            标签（逗号分隔）
          </label>
          <Input
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="Next.js, Markdown"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={handleDownload}>
          下载 Markdown 文件
        </Button>
        <Button type="button" variant="outline" onClick={handleCopy}>
          {copied ? "已复制" : "复制完整内容"}
        </Button>
        <Button type="button" variant="ghost" onClick={handleReset}>
          重置模板
        </Button>
      </div>

      <Separator />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-muted-foreground">编辑</h2>
          <Textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="min-h-[420px] font-mono text-sm leading-relaxed"
            placeholder="在此输入 Markdown 正文..."
          />
        </div>
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-muted-foreground">预览</h2>
          <div className="min-h-[420px] rounded-lg border bg-card p-4 sm:p-6">
            <h1 className="mb-4 text-2xl font-bold">{title || "未命名文章"}</h1>
            <MarkdownRenderer content={bodyOnly} />
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        下载或复制生成的 Markdown 文件后，将其放入{" "}
        <code className="rounded bg-muted px-1.5 py-0.5">content/posts/</code>{" "}
        目录并提交到 Git，重新部署后即可在博客中展示。
      </p>
    </div>
  );
}
