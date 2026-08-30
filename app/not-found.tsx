import Link from "next/link";
import { Header } from "@/components/header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="mt-3 text-muted-foreground">找不到该页面或文章。</p>
        <Link href="/" className={cn(buttonVariants(), "mt-6")}>
          返回首页
        </Link>
      </main>
    </>
  );
}
