// Server Component — không có "use client"
// Fetch dữ liệu trực tiếp từ Prisma, không qua API route
// ISR: tự động revalidate sau mỗi 60 giây

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Góc Suy Tưởng — Midnight Brew Blog",
  description:
    "Nơi chia sẻ những câu chuyện về phong cách sống, kỹ thuật pha chế cà phê và triết lý tối giản Nhật Bản.",
  openGraph: {
    title: "Góc Suy Tưởng — Midnight Brew",
    description: "Câu chuyện về phong cách sống và nghệ thuật pha chế cà phê.",
  },
};

// ISR: revalidate mỗi 60 giây — không cần rebuild khi có bài mới
export const revalidate = 60;

function formatDate(dateString: string) {
  const d = new Date(dateString);
  return `${d.getDate()} Tháng ${d.getMonth() + 1}, ${d.getFullYear()}`;
}

function getReadTime(content: string) {
  const words = content.trim().split(/\s+/).length;
  return `${Math.ceil(words / 200)} phút đọc`;
}

export default async function BlogPage() {
  // Fetch trực tiếp từ Prisma — zero network overhead, SEO-friendly
  const posts = await prisma.blog.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      content: true,
      category: true,
      image: true,
      createdAt: true,
    },
  });

  const hasPosts = posts.length > 0;
  const featuredPost = hasPosts ? posts[0] : null;
  const remainingPosts = hasPosts ? posts.slice(1) : [];

  return (
    <div className="relative min-h-screen px-4 py-20 sm:px-6 lg:px-8">
      {/* Background glow spots */}
      <div className="absolute top-1/3 left-10 -z-10 h-80 w-80 rounded-full bg-primary/5 blur-[100px]" />
      <div className="absolute bottom-10 right-10 -z-10 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />

      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="font-serif text-4xl font-light tracking-wide sm:text-5xl">
            Góc Suy Tưởng
          </h1>
          <p className="text-muted-foreground font-light mt-4">
            Nơi chia sẻ những câu chuyện về phong cách sống, kỹ thuật pha chế cà phê và triết lý
            tối giản của Nhật Bản.
          </p>
        </div>

        {!hasPosts ? (
          <div className="text-center py-20 border border-dashed border-border/20 rounded-3xl bg-card">
            <p className="text-muted-foreground">Hiện chưa có bài viết nào được đăng tải.</p>
          </div>
        ) : (
          <>
            {/* Featured Post */}
            {featuredPost && (
              <div className="group relative overflow-hidden rounded-3xl border border-border/20 bg-card hover:border-primary/30 transition-all duration-300 mb-12">
                <div className="relative h-64 w-full overflow-hidden rounded-t-3xl bg-muted">
                  {featuredPost.image ? (
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                      Chưa có ảnh bìa
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                    Bài viết nổi bật
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(featuredPost.createdAt.toISOString())}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {getReadTime(featuredPost.content)}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-wide group-hover:text-primary transition-colors mb-4">
                    {featuredPost.title}
                  </h2>

                  <p className="text-sm text-muted-foreground font-light mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <Link href={`/blog/${featuredPost.slug}`}>
                    <Button className="rounded-full bg-primary text-primary-foreground font-medium flex items-center gap-2">
                      Đọc tiếp <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* Blog Post Grid */}
            {remainingPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {remainingPosts.map((post) => (
                  <div
                    key={post.id}
                    className="group overflow-hidden rounded-2xl border border-border/20 bg-card hover:border-primary/30 transition-all duration-300 flex flex-col"
                  >
                    <div className="relative h-44 w-full overflow-hidden rounded-t-2xl bg-muted">
                      {post.image ? (
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                          Chưa có ảnh bìa
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                          <span className="text-primary font-medium">{post.category}</span>
                          <span>•</span>
                          <span>{formatDate(post.createdAt.toISOString())}</span>
                        </div>

                        <h3 className="font-serif text-xl font-medium tracking-wide group-hover:text-primary transition-colors leading-snug">
                          {post.title}
                        </h3>

                        <p className="text-xs text-muted-foreground font-light mt-3 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-border/10">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform"
                        >
                          Đọc bài viết <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
