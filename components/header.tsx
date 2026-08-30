import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          我的博客
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
            文章
          </Link>
          <Link href="/write" className={cn(buttonVariants({ variant: "default", size: "sm" }))}>
            写文章
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
