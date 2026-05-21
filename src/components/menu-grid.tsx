"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MenuItem {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  tag: string;
  image: string;
  isAvailable: boolean;
}

const CATEGORIES = [
  { id: "all", label: "Tất cả" },
  { id: "ESPRESSO", label: "Espresso" },
  { id: "COLD_BREW", label: "Cold Brew" },
  { id: "PASTRIES", label: "Bánh ngọt" },
];

export function MenuGrid({ items }: { items: MenuItem[] }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center items-center gap-2 mb-16">
        <Filter className="h-4 w-4 text-muted-foreground mr-2" />
        {CATEGORIES.map((cat) => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? "default" : "outline"}
            className="rounded-full px-5 py-1 text-xs transition-all"
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Menu Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group relative overflow-hidden rounded-2xl border border-border/20 bg-card hover:border-primary/30 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Product Image */}
              <div className="relative h-52 w-full overflow-hidden rounded-t-2xl">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center text-xs text-muted-foreground">
                    Chưa có ảnh
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                {item.tag && (
                  <span className="absolute top-3 right-3 text-[10px] uppercase tracking-wider text-foreground bg-background/80 backdrop-blur-sm border border-border/30 px-2.5 py-0.5 rounded-full font-semibold">
                    {item.tag}
                  </span>
                )}
                {!item.isAvailable && (
                  <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider text-destructive bg-background/80 backdrop-blur-sm border border-destructive/30 px-2.5 py-0.5 rounded-full font-semibold">
                    Hết hàng
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-serif text-xl font-medium tracking-wide group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-light mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-border/10">
                  <span className="font-serif font-semibold text-primary text-lg">
                    {item.price.toLocaleString("vi-VN")} đ
                  </span>
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={!item.isAvailable}
                    className="text-xs hover:text-primary hover:bg-primary/5 rounded-full"
                  >
                    Chi tiết
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20 text-muted-foreground text-sm">
          Không có món nào trong danh mục này.
        </div>
      )}
    </>
  );
}
