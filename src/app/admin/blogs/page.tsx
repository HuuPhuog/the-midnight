"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Check, X, Search, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  published: boolean;
  createdAt: string;
  author?: { name: string };
}

export default function AdminBlogsPage() {
  const { data: session } = useSession();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Modal state
  const [isOpen, setIsOpen] = useState(false);
  const [editBlog, setEditBlog] = useState<Blog | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    image: "",
    published: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/blogs");
      const json = await res.json();
      if (json.success) {
        setBlogs(json.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

  const handleOpenAdd = () => {
    setEditBlog(null);
    setFormData({ title: "", slug: "", excerpt: "", content: "", category: "", image: "", published: false });
    setFormError("");
    setIsOpen(true);
  };

  const handleOpenEdit = (blog: Blog) => {
    setEditBlog(blog);
    setFormData({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      category: blog.category,
      image: blog.image,
      published: blog.published,
    });
    setFormError("");
    setIsOpen(true);
  };

  const handleTitleChange = (title: string) => {
    setFormData((prev) => ({
      ...prev,
      title,
      slug: editBlog ? prev.slug : generateSlug(title),
    }));
  };

  const togglePublish = async (blog: Blog) => {
    try {
      const res = await fetch(`/api/blogs/${blog.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !blog.published }),
      });
      const json = await res.json();
      if (json.success) {
        setBlogs((prev) =>
          prev.map((b) => (b.id === blog.id ? { ...b, published: !blog.published } : b))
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
    if (!confirm("Bạn có chắc chắn muốn xóa bài viết này không?")) return;
    try {
      const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        setBlogs((prev) => prev.filter((b) => b.id !== id));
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
    setFormError("");

    // For new blogs, we need authorId from the session
    const payload: Record<string, unknown> = { ...formData };
    if (!editBlog && session?.user?.id) {
      payload.authorId = session.user.id;
    }

    try {
      let res;
      if (editBlog) {
        res = await fetch(`/api/blogs/${editBlog.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch("/api/blogs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      const json = await res.json();
      if (json.success) {
        setIsOpen(false);
        fetchBlogs();
      } else {
        setFormError(json.error || "Thao tác thất bại");
      }
    } catch (err) {
      console.error(err);
      setFormError("Lỗi kết nối hệ thống");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  return (
    <div className="space-y-6">
      {/* Title + Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-light">Quản Lý Bài Đăng</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Viết bài viết mới, chia sẻ kinh nghiệm pha chế hoặc tin tức thương hiệu.
          </p>
        </div>
        <Button
          onClick={handleOpenAdd}
          className="rounded-xl bg-primary text-primary-foreground text-xs font-semibold gap-1.5 self-start"
        >
          <Plus className="h-4 w-4" /> Viết Bài Mới
        </Button>
      </div>

      {/* Filter / Search bar */}
      <div className="flex items-center gap-3 bg-card border border-border/20 px-4 py-2 rounded-xl max-w-md shadow-sm">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Tìm kiếm tên bài đăng..."
          className="bg-transparent border-none outline-none text-xs w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-card border border-border/20 rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex justify-center items-center py-20 gap-2">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span className="text-xs text-muted-foreground">Đang tải danh sách bài viết...</span>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="py-20 text-center text-xs text-muted-foreground">
            Chưa có bài viết nào.{" "}
            <button onClick={handleOpenAdd} className="text-primary underline underline-offset-2">
              Viết bài đầu tiên
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/10 text-[10px] uppercase text-muted-foreground tracking-wider bg-background/30">
                  <th className="px-6 py-3.5 font-semibold">Tên Bài Viết</th>
                  <th className="px-6 py-3.5 font-semibold">Chuyên Mục</th>
                  <th className="px-6 py-3.5 font-semibold">Ngày Đăng</th>
                  <th className="px-6 py-3.5 font-semibold">Trạng Thái</th>
                  <th className="px-6 py-3.5 font-semibold text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/10 text-xs">
                {filteredBlogs.map((blog) => (
                  <tr key={blog.id} className="hover:bg-primary/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-primary shrink-0" />
                        <div>
                          <p className="font-semibold text-foreground/90 line-clamp-1">{blog.title}</p>
                          {blog.excerpt && (
                            <p className="text-[10px] text-muted-foreground font-light line-clamp-1 mt-0.5 max-w-xs">
                              {blog.excerpt}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{blog.category}</td>
                    <td className="px-6 py-4 text-muted-foreground">{formatDate(blog.createdAt)}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => togglePublish(blog)}
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                          blog.published
                            ? "bg-green-500/10 text-green-500 border-green-500/20"
                            : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                        }`}
                      >
                        {blog.published ? (
                          <>
                            <Check className="h-3 w-3" /> Đã xuất bản
                          </>
                        ) : (
                          <>
                            <X className="h-3 w-3" /> Bản nháp
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenEdit(blog)}
                          className="h-7 w-7 rounded-lg text-foreground/75 hover:bg-primary/10 hover:text-primary"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(blog.id)}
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

      {/* Add/Edit Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-card border border-border/30 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-5 border-b border-border/10 flex justify-between items-center sticky top-0 bg-card z-10">
              <h3 className="font-serif text-lg font-medium text-foreground">
                {editBlog ? "Chỉnh Sửa Bài Viết" : "Viết Bài Mới"}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              {formError && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive text-xs rounded-xl px-4 py-3">
                  {formError}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  Tiêu Đề <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  required
                  className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors"
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Slug (URL) <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors font-mono"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Chuyên Mục <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="VD: Brewing Guide, Lifestyle..."
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  Ảnh Bìa (URL)
                </label>
                <input
                  type="text"
                  placeholder="https://..."
                  className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  Tóm Tắt
                </label>
                <textarea
                  rows={2}
                  placeholder="Mô tả ngắn gọn về bài viết..."
                  className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors resize-none"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  Nội Dung <span className="text-destructive">*</span>
                </label>
                <textarea
                  required
                  rows={10}
                  placeholder="Nội dung bài viết... (Dùng dòng trống để phân đoạn)"
                  className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-primary/50 transition-colors resize-none font-mono leading-relaxed"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="published"
                  className="h-4 w-4 rounded border-border/20 bg-background accent-primary"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                />
                <label htmlFor="published" className="text-xs text-foreground/80 cursor-pointer">
                  Xuất bản ngay lập tức (bỏ tick = lưu bản nháp)
                </label>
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
                  {editBlog ? "Lưu Thay Đổi" : "Đăng Bài"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
