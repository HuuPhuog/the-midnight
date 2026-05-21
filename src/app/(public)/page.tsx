"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Coffee, Calendar, BookOpen, Clock, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Visual background atmospheric lights */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[150px]" />

      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Midnight Brew Japanese Night Cafe"
            fill
            className="object-cover opacity-35 filter brightness-[0.4] contrast-[1.1]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs text-primary backdrop-blur-md mb-6"
          >
            <Sparkles className="h-3 w-3" />
            <span>Chuyện của đêm, hương vị của ban mai</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl font-light tracking-wide text-foreground sm:text-6xl md:text-7xl leading-tight"
          >
            Nơi cà phê giao hòa <br />
            <span className="font-sans font-semibold text-primary bg-clip-text">
              cùng sự tĩnh lặng của đêm
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground/90 sm:text-lg font-light leading-relaxed"
          >
            Nằm ẩn mình trong góc nhỏ tĩnh lặng, Midnight Brew mang đến trải nghiệm cà phê phong cách tối giản Nhật Bản. Nơi bạn tìm thấy sự bình yên, tiếng mưa nhẹ nhàng và ly Espresso ấm áp.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Link href="/reservation">
              <Button size="lg" className="rounded-full bg-primary px-8 text-primary-foreground font-medium shadow-xl shadow-primary/20 transition-all hover:scale-105">
                <Calendar className="mr-2 h-4 w-4" /> Đặt Bàn Ngay
              </Button>
            </Link>
            <Link href="/menu">
              <Button size="lg" variant="outline" className="rounded-full border-foreground/20 hover:border-primary/40 hover:bg-primary/5 px-8 font-medium transition-all hover:scale-105">
                <Coffee className="mr-2 h-4 w-4" /> Khám Phá Thực Đơn
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Info Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 border-t border-border/10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Clock className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl font-medium mt-2">Giờ Hoạt Động</h3>
            <p className="text-sm text-muted-foreground/80 font-light">
              Mở cửa mỗi tối từ 18:00 đến 02:00 sáng hôm sau. Không gian lý tưởng cho những tâm hồn cú đêm.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl font-medium mt-2">Vị Trí Của Quán</h3>
            <p className="text-sm text-muted-foreground/80 font-light">
              12 Ngõ Hẻm Yên Tĩnh, Quận Hoàn Kiếm, Hà Nội. Một không gian tách biệt khỏi tiếng ồn phố thị.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Coffee className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl font-medium mt-2">Hạt Cà Phê Tuyển Chọn</h3>
            <p className="text-sm text-muted-foreground/80 font-light">
              Sử dụng hạt Robusta và Arabica chất lượng cao từ các nông hộ bền vững tại Đà Lạt và Kyoto, rang mộc thủ công.
            </p>
          </div>
        </div>
      </section>

      {/* Specials Teaser Section */}
      <section className="bg-card/30 border-y border-border/10 py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl font-light tracking-wide sm:text-4xl">Thức Uống Đặc Biệt</h2>
            <p className="text-muted-foreground font-light mt-4">Những ly cà phê được pha chế tỉ mỉ bởi các barista chuyên nghiệp, mang hương vị đặc trưng riêng của Midnight Brew.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Special Item 1 */}
            <div className="group overflow-hidden rounded-2xl border border-border/20 bg-background/50 backdrop-blur-sm p-6 hover:border-primary/30 transition-all duration-300">
              <div className="relative h-48 w-full overflow-hidden rounded-xl mb-4 bg-primary/5 flex items-center justify-center">
                <Coffee className="h-12 w-12 text-primary/30 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 className="font-serif text-lg font-medium">Kyoto Cold Brew</h4>
              <p className="text-xs text-muted-foreground mt-2 font-light line-clamp-2">
                Cà phê nhỏ giọt chậm suốt 12 tiếng qua bình thủy tinh kiểu Nhật, mang hương vị trong trẻo, thoảng hương hoa quả.
              </p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-primary font-serif font-medium">65.000 đ</span>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground border border-border/30 px-2 py-0.5 rounded-full">Signature</span>
              </div>
            </div>

            {/* Special Item 2 */}
            <div className="group overflow-hidden rounded-2xl border border-border/20 bg-background/50 backdrop-blur-sm p-6 hover:border-primary/30 transition-all duration-300">
              <div className="relative h-48 w-full overflow-hidden rounded-xl mb-4 bg-primary/5 flex items-center justify-center">
                <Coffee className="h-12 w-12 text-primary/30 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 className="font-serif text-lg font-medium">Tokyo Latte (Oat Milk)</h4>
              <p className="text-xs text-muted-foreground mt-2 font-light line-clamp-2">
                Double shot Espresso kết hợp sữa yến mạch béo ngậy và xi-rô phong tự nhiên. Phù hợp cho đêm dịu ngọt.
              </p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-primary font-serif font-medium">70.000 đ</span>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground border border-border/30 px-2 py-0.5 rounded-full">Popular</span>
              </div>
            </div>

            {/* Special Item 3 */}
            <div className="group overflow-hidden rounded-2xl border border-border/20 bg-background/50 backdrop-blur-sm p-6 hover:border-primary/30 transition-all duration-300">
              <div className="relative h-48 w-full overflow-hidden rounded-xl mb-4 bg-primary/5 flex items-center justify-center">
                <Coffee className="h-12 w-12 text-primary/30 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 className="font-serif text-lg font-medium">Smoky Mocha</h4>
              <p className="text-xs text-muted-foreground mt-2 font-light line-clamp-2">
                Sự hòa quyện giữa espresso, chocolate đen nguyên chất và một chút hương khói nhẹ từ gỗ thông đỏ.
              </p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-primary font-serif font-medium">75.000 đ</span>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground border border-border/30 px-2 py-0.5 rounded-full">Unique</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
