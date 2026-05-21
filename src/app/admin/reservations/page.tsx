"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Check, X, Search, Calendar, Loader2, Trash2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  guestCount: number;
  date: string;
  timeSlot: string;
  note: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
  createdAt: string;
}

const STATUS_LABELS: Record<string, string> = {
  ALL: "Tất cả",
  PENDING: "Chờ duyệt",
  CONFIRMED: "Đã xác nhận",
  CANCELLED: "Đã hủy",
};

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  CONFIRMED: "bg-green-500/10 text-green-500 border-green-500/20",
  CANCELLED: "bg-destructive/10 text-destructive border-destructive/20",
};

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Detail modal state
  const [selectedRes, setSelectedRes] = useState<Reservation | null>(null);

  const fetchReservations = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const url =
        statusFilter !== "ALL"
          ? `/api/reservations?status=${statusFilter}`
          : "/api/reservations";
      const res = await fetch(url);
      const json = await res.json();
      if (json.success) {
        setReservations(json.data);
      } else {
        setError(json.error || "Không thể tải danh sách đặt bàn");
      }
    } catch (err) {
      console.error(err);
      setError("Lỗi kết nối máy chủ");
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchReservations();
  }, [fetchReservations]);

  const handleUpdateStatus = async (id: string, status: "CONFIRMED" | "CANCELLED") => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/reservations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (json.success) {
        setReservations((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status } : r))
        );
        if (selectedRes?.id === id) {
          setSelectedRes((prev) => prev ? { ...prev, status } : null);
        }
      } else {
        alert(json.error || "Cập nhật thất bại");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa yêu cầu đặt bàn này không?")) return;
    try {
      const res = await fetch(`/api/reservations/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        setReservations((prev) => prev.filter((r) => r.id !== id));
        if (selectedRes?.id === id) setSelectedRes(null);
      } else {
        alert(json.error || "Xóa thất bại");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi kết nối");
    }
  };

  const filteredReservations = reservations.filter((res) => {
    const matchesSearch =
      res.name.toLowerCase().includes(search.toLowerCase()) ||
      res.phone.includes(search) ||
      res.email.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-light">Quản Lý Đặt Bàn</h1>
          <p className="text-xs text-muted-foreground mt-1">
            Theo dõi thông tin, thời gian và phê duyệt yêu cầu đặt chỗ của khách hàng.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={fetchReservations}
          className="rounded-xl text-xs gap-1.5 self-start"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Làm mới
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        {/* Search */}
        <div className="flex items-center gap-3 bg-card border border-border/20 px-4 py-2 rounded-xl w-full sm:max-w-xs shadow-sm">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Tìm theo tên, SĐT, email..."
            className="bg-transparent border-none outline-none text-xs w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {["ALL", "PENDING", "CONFIRMED", "CANCELLED"].map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              className="rounded-xl px-4 py-1 text-[10px] uppercase font-semibold tracking-wider transition-all"
              onClick={() => setStatusFilter(status)}
            >
              {STATUS_LABELS[status]}
            </Button>
          ))}
        </div>
      </div>

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive text-xs rounded-xl px-4 py-3">
          {error}
        </div>
      )}

      {/* Table List */}
      <div className="bg-card border border-border/20 rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex justify-center items-center py-20 gap-2">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span className="text-xs text-muted-foreground">Đang tải danh sách đặt bàn...</span>
          </div>
        ) : filteredReservations.length === 0 ? (
          <div className="py-20 text-center text-xs text-muted-foreground">
            Không tìm thấy yêu cầu đặt bàn nào.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/10 text-[10px] uppercase text-muted-foreground tracking-wider bg-background/30">
                  <th className="px-6 py-3.5 font-semibold">Khách Hàng</th>
                  <th className="px-6 py-3.5 font-semibold">Liên Hệ</th>
                  <th className="px-6 py-3.5 font-semibold">Số Khách</th>
                  <th className="px-6 py-3.5 font-semibold">Thời Gian</th>
                  <th className="px-6 py-3.5 font-semibold">Trạng Thái</th>
                  <th className="px-6 py-3.5 font-semibold text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/10 text-xs">
                {filteredReservations.map((res) => (
                  <tr
                    key={res.id}
                    className="hover:bg-primary/5 transition-colors cursor-pointer"
                    onClick={() => setSelectedRes(res)}
                  >
                    <td className="px-6 py-4 font-semibold text-foreground/90">{res.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">
                      <p>{res.phone}</p>
                      <p className="text-[10px] text-muted-foreground/60">{res.email}</p>
                    </td>
                    <td className="px-6 py-4 font-medium">{res.guestCount} người</td>
                    <td className="px-6 py-4 text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
                        <div>
                          <p>{res.date}</p>
                          <p className="text-[10px] text-muted-foreground/70">{res.timeSlot}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${STATUS_STYLES[res.status]}`}
                      >
                        {STATUS_LABELS[res.status] || res.status}
                      </span>
                    </td>
                    <td
                      className="px-6 py-4 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {res.status === "PENDING" ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 rounded-lg text-green-500 hover:bg-green-500/10"
                            disabled={updatingId === res.id}
                            onClick={() => handleUpdateStatus(res.id, "CONFIRMED")}
                            title="Xác nhận đặt bàn"
                          >
                            {updatingId === res.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Check className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10"
                            disabled={updatingId === res.id}
                            onClick={() => handleUpdateStatus(res.id, "CANCELLED")}
                            title="Hủy đặt bàn"
                          >
                            {updatingId === res.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <X className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-1.5">
                          <span className="text-[10px] text-muted-foreground/50 font-light italic mr-1">
                            Đã xử lý
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10"
                            onClick={() => handleDelete(res.id)}
                            title="Xóa đặt bàn"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedRes && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setSelectedRes(null)}
        >
          <div
            className="bg-card border border-border/30 rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-border/10 flex justify-between items-center">
              <h3 className="font-serif text-lg font-medium text-foreground">Chi Tiết Đặt Bàn</h3>
              <button
                onClick={() => setSelectedRes(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Tên khách", value: selectedRes.name },
                  { label: "Số điện thoại", value: selectedRes.phone },
                  { label: "Email", value: selectedRes.email },
                  { label: "Số khách", value: `${selectedRes.guestCount} người` },
                  { label: "Ngày", value: selectedRes.date },
                  { label: "Khung giờ", value: selectedRes.timeSlot },
                ].map(({ label, value }) => (
                  <div key={label} className="space-y-1">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                      {label}
                    </p>
                    <p className="text-xs text-foreground/90 font-medium">{value}</p>
                  </div>
                ))}
              </div>

              {selectedRes.note && (
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Ghi chú
                  </p>
                  <p className="text-xs text-foreground/80 bg-background/50 rounded-xl px-4 py-3 border border-border/10">
                    {selectedRes.note}
                  </p>
                </div>
              )}

              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  Trạng thái hiện tại
                </p>
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${STATUS_STYLES[selectedRes.status]}`}
                >
                  {STATUS_LABELS[selectedRes.status]}
                </span>
              </div>

              {selectedRes.status === "PENDING" && (
                <div className="flex gap-3 pt-4 border-t border-border/10">
                  <Button
                    className="flex-1 rounded-xl text-xs bg-green-500 hover:bg-green-600 text-white gap-1.5"
                    disabled={!!updatingId}
                    onClick={() => handleUpdateStatus(selectedRes.id, "CONFIRMED")}
                  >
                    {updatingId === selectedRes.id ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Check className="h-3 w-3" />
                    )}
                    Xác Nhận Đặt Bàn
                  </Button>
                  <Button
                    variant="destructive"
                    className="flex-1 rounded-xl text-xs gap-1.5"
                    disabled={!!updatingId}
                    onClick={() => handleUpdateStatus(selectedRes.id, "CANCELLED")}
                  >
                    {updatingId === selectedRes.id ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <X className="h-3 w-3" />
                    )}
                    Hủy Đặt Bàn
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
