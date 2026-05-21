import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar, User, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await prisma.blog.findFirst({
    where: {
      slug,
      published: true,
    },
    include: {
      author: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!post) {
    notFound();
  }

  const formatDate = (date: Date) => {
    return `${date.getDate()} Tháng ${date.getMonth() + 1}, ${date.getFullYear()}`;
  };

  const getReadTime = (content: string) => {
    const words = content.trim().split(/\s+/).length;
    const time = Math.ceil(words / 200);
    return `${time} phút đọc`;
  };

  const paragraphs = post.content.split("\n\n");

  return (
    <div className="relative min-h-screen px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Back Button */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Quay lại danh sách
        </Link>

        {/* Article Header */}
        <article className="space-y-6">
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="text-primary font-medium border border-primary/20 bg-primary/5 px-2.5 py-0.5 rounded-full">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {formatDate(post.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {getReadTime(post.content)}
            </span>
          </div>

          <h1 className="font-serif text-3xl font-light tracking-wide sm:text-5xl leading-tight text-foreground">
            {post.title}
          </h1>

          <div className="flex items-center gap-3 py-4 border-y border-border/10 text-xs text-muted-foreground">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <User className="h-4 w-4" />
            </div>
            <div>
              <p className="font-semibold text-foreground">{post.author.name}</p>
              <p className="font-light">Tác giả biên soạn</p>
            </div>
          </div>

          {/* Article Content */}
          <div className="space-y-6 text-sm sm:text-base text-foreground/80 font-light leading-relaxed pt-6">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>

        {/* CTA */}
        <div className="border border-border/20 rounded-2xl bg-card p-6 mt-16 text-center">
          <Coffee className="h-8 w-8 text-primary mx-auto mb-4" />
          <h3 className="font-serif text-lg font-medium">Bạn muốn thưởng thức hương vị này?</h3>
          <p className="text-xs text-muted-foreground font-light mt-2 max-w-sm mx-auto">
            Hãy đặt bàn trước để đảm bảo vị trí ngồi lý tưởng cho tối hôm nay tại Midnight Brew.
          </p>
          <Link href="/reservation">
            <Button size="sm" className="mt-4 rounded-full bg-primary text-primary-foreground font-medium px-6">
              Đặt bàn ngay
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
