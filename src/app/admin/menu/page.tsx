"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Check, X, Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MenuItem {
  id: string;
  title: string;
  description: string;
  price: number;
  category: "ESPRESSO" | "COLD_BREW" | "PASTRIES";
  tag: string;
  image: string;
  isAvailable: boolean;
}

const CATEGORY_LABELS = {
  ESPRESSO: "Espresso",
  COLD_BREW: "Cold Brew",
  PASTRIES: "Bánh ngọt",
};

const CATEGORY_API_VALUES = {
  ESPRESSO: "espresso",
  COLD_BREW: "cold-brew",
  PASTRIES: "pastries",
};

export default function AdminMenuPage() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  // Modal State
  const [isOpen, setIsOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "ESPRESSO",
    tag: "",
    image: "",
    isAvailable: true,
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchMenu = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch("/api/menu");
      const json = await res.json();
      if (json.success) {
        setMenu(json.data);
      } else {
        setError(json.error || "Không thể tải thực đơn");
      }
    } catch (err) {
      console.error(err);
      setError("Lỗi kết nối máy chủ");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleOpenAdd = () => {
    setEditItem(null);
    setFormData({
      title: "",
      description: "",
      price: "",
      category: "ESPRESSO",
      tag: "",
      image: "",
      isAvailable: true,
    });
    setIsOpen(true);
  };

  const handleOpenEdit = (item: MenuItem) => {
    setEditItem(item);
    setFormData({
      title: item.title,
      description: item.description,
      price: String(item.price),
      category: item.category,
      tag: item.tag || "",
      image: item.image || "",
      isAvailable: item.isAvailable,
    });
    setIsOpen(true);
  };

  const toggleAvailability = async (item: MenuItem) => {
    try {
      const res = await fetch(`/api/menu/${item.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          isAvailable: !item.isAvailable,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setMenu((prev) =>
          prev.map((m) => (m.id === item.id ? { ...m, isAvailable: !item.isAvailable } : m))
        );
      } else {
        alert(json.error || "Không thể cập nhật trạng thái");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa món này khỏi thực đơn không?")) return;

    try {
      const res = await fetch(`/api/menu/${id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (json.success) {
        setMenu((prev) => prev.filter((m) => m.id !== id));
      } else {
        alert(json.error || "Xóa thất bại");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối");
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const apiCategory = CATEGORY_API_VALUES[formData.category as keyof typeof CATEGORY_API_VALUES];
    const payload = {
      ...formData,
      category: apiCategory,
      price: Number(formData.price),
    };

    try {
      let res;
      if (editItem) {
        res = await fetch(`/api/menu/${editItem.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch("/api/menu", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const json = await res.json();
      if (json.success) {
        setIsOpen(false);
        fetchMenu();
      } else {
        alert(json.error || "Thao tác thất bại");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối hệ thống");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredMenu = menu.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const formatPrice = (price: number) => {
    return price.toLocaleString("vi-VN") + " đ";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-light">Quản Lý Thực Đơn</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Thêm mới, cập nhật giá hoặc trạng thái sẵn có của đồ uống và bánh ngọt.
          </p>
        </div>
        <Button
          onClick={handleOpenAdd}
          className="rounded-xl bg-primary text-primary-foreground text-xs font-semibold gap-1.5 self-start"
        >
          <Plus className="h-4 w-4" /> Thêm Món Mới
        </Button>
      </div>

      <div className="flex items-center gap-3 bg-card border border-border/20 px-4 py-2 rounded-xl max-w-md shadow-sm">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Tìm kiếm tên món..."
          className="bg-transparent border-none outline-none text-xs w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-card border border-border/20 rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex justify-center items-center py-20 gap-2">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span className="text-xs text-muted-foreground">Đang tải danh sách thực đơn...</span>
          </div>
        ) : filteredMenu.length === 0 ? (
          <div className="py-20 text-center text-xs text-muted-foreground">
            Không tìm thấy món ăn nào.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/10 text-[10px] uppercase text-muted-foreground tracking-wider bg-background/30">
                  <th className="px-6 py-3.5 font-semibold">Tên Món</th>
                  <th className="px-6 py-3.5 font-semibold">Phân Loại</th>
                  <th className="px-6 py-3.5 font-semibold">Giá Bán</th>
                  <th className="px-6 py-3.5 font-semibold">Trạng Thái</th>
                  <th className="px-6 py-3.5 font-semibold text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/10 text-xs">
                {filteredMenu.map((item) => (
                  <tr key={item.id} className="hover:bg-primary/5 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-foreground/90">{item.title}</p>
                        {item.description && (
                          <p className="text-[10px] text-muted-foreground font-light line-clamp-1 mt-0.5 max-w-sm">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {CATEGORY_LABELS[item.category] || item.category}
                    </td>
                    <td className="px-6 py-4 font-semibold text-primary">
                      {formatPrice(item.price)}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleAvailability(item)}
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                          item.isAvailable
                            ? "bg-green-500/10 text-green-500 border-green-500/20"
                            : "bg-destructive/10 text-destructive border-destructive/20"
                        }`}
                      >
                        {item.isAvailable ? (
                          <>
                            <Check className="h-3 w-3" /> Đang bán
                          </>
                        ) : (
                          <>
                            <X className="h-3 w-3" /> Hết hàng
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenEdit(item)}
                          className="h-7 w-7 rounded-lg text-foreground/75 hover:bg-primary/10 hover:text-primary"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(item.id)}
                          className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-card border border-border/30 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-5 border-b border-border/10 flex justify-between items-center">
              <h3 className="font-serif text-lg font-medium text-foreground">
                {editItem ? "Cập Nhật Món Thực Đơn" : "Thêm Món Mới"}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Tên Món <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Giá Bán (VND) <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Phân Loại <span className="text-destructive">*</span>
                  </label>
                  <select
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="ESPRESSO">Espresso</option>
                    <option value="COLD_BREW">Cold Brew</option>
                    <option value="PASTRIES">Bánh ngọt</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Tag (e.g. Popular, New)
                  </label>
                  <input
                    type="text"
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors"
                    value={formData.tag}
                    onChange={(e) => setFormData({ ...formData, tag: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Hình ảnh (URL)
                  </label>
                  <input
                    type="text"
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  />
                </div>

                <div className="col-span-2 space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Mô Tả Ngắn <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="col-span-2 flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="isAvailable"
                    className="h-4 w-4 rounded border-border/20 bg-background accent-primary"
                    checked={formData.isAvailable}
                    onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                  />
                  <label htmlFor="isAvailable" className="text-xs text-foreground/80 cursor-pointer">
                    Mở bán ngay lập tức
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border/10">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs"
                >
                  Hủy
                </Button>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl px-4 py-2 text-xs bg-primary text-primary-foreground font-semibold gap-1.5"
                >
                  {submitting && <Loader2 className="h-3 w-3 animate-spin" />}
                  {editItem ? "Cập Nhật" : "Thêm Mới"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
