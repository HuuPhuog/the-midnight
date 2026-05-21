"use client";

import React, { useState, useEffect } from "react";
import { CalendarRange, Utensils, FileText, Users, Check, X, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StatsData {
  reservationsTodayCount: number;
  pendingReservationsCount: number;
  menuItemsCount: number;
  menuItemsBreakdown: {
    espresso: number;
    coldBrew: number;
    pastries: number;
  };
  blogsCount: number;
  expectedGuests: number;
  todayStr: string;
}

interface PendingBooking {
  id: string;
  name: string;
  phone: string;
  email: string;
  guestCount: number;
  date: string;
  timeSlot: string;
  status: string;
}

export default function AdminDashboardPage() {
  const [statsData, setStatsData] = useState<StatsData | null>(null);
  const [pendingBookings, setPendingBookings] = useState<PendingBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setError("");
      // Fetch stats
      const statsRes = await fetch("/api/admin/stats");
      const statsJson = await statsRes.json();

      // Fetch pending bookings
      const bookingsRes = await fetch("/api/reservations?status=PENDING");
      const bookingsJson = await bookingsRes.json();

      if (statsJson.success && bookingsJson.success) {
        setStatsData(statsJson.data);
        setPendingBookings(bookingsJson.data);
      } else {
        setError(statsJson.error || bookingsJson.error || "Không thể tải dữ liệu.");
      }
    } catch (err: any) {
      console.error("Dashboard fetch error:", err);
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateStatus = async (id: string, status: "CONFIRMED" | "CANCELLED") => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/reservations/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const json = await res.json();
      if (json.success) {
        // Refresh stats and pending bookings
        await fetchData();
      } else {
        alert(json.error || "Cập nhật thất bại");
      }
    } catch (err) {
      console.error(err);
      alert("Đã xảy ra lỗi hệ thống");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[50vh] flex-col items-center justify-center gap-2">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-xs text-muted-foreground">Đang tải dữ liệu hệ thống...</p>
      </div>
    );
  }

  const stats = [
    {
      label: "Tổng đặt bàn hôm nay",
      value: String(statsData?.reservationsTodayCount ?? 0),
      icon: CalendarRange,
      desc: `${statsData?.pendingReservationsCount ?? 0} đặt bàn đang chờ duyệt`,
    },
    {
      label: "Món ăn trong thực đơn",
      value: String(statsData?.menuItemsCount ?? 0),
      icon: Utensils,
      desc: `${statsData?.menuItemsBreakdown?.espresso ?? 0} espresso, ${statsData?.menuItemsBreakdown?.coldBrew ?? 0} cold brew, ${statsData?.menuItemsBreakdown?.pastries ?? 0} bánh`,
    },
    {
      label: "Bài viết chia sẻ",
      value: String(statsData?.blogsCount ?? 0),
      icon: FileText,
      desc: "Tất cả bài viết đã đăng",
    },
    {
      label: "Lượng khách dự kiến",
      value: `${statsData?.expectedGuests ?? 0} người`,
      icon: Users,
      desc: `Hôm nay: ${statsData?.todayStr ?? ""}`,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div>
        <h1 className="font-serif text-2xl font-light">Chào buổi tối, Admin</h1>
        <p className="text-xs text-muted-foreground mt-1">
          Dưới đây là hoạt động đặt bàn và thống kê chung của Midnight Brew tối hôm nay.
        </p>
        {error && <p className="text-xs text-destructive mt-2">{error}</p>}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-card border border-border/20 rounded-2xl p-5 flex items-center justify-between shadow-sm">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  {stat.label}
                </p>
                <p className="text-2xl font-serif font-semibold text-primary">{stat.value}</p>
                <p className="text-[10px] text-muted-foreground font-light">{stat.desc}</p>
              </div>
              <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Pending Reservations List */}
      <div className="bg-card border border-border/20 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-border/10 flex items-center justify-between">
          <h3 className="font-serif text-lg font-medium flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" /> Yêu Cầu Đặt Bàn Chờ Duyệt
          </h3>
          <span className="text-[10px] bg-primary/15 text-primary border border-primary/20 px-2 py-0.5 rounded-full font-semibold">
            {pendingBookings.length} Đang chờ
          </span>
        </div>

        <div className="overflow-x-auto">
          {pendingBookings.length === 0 ? (
            <div className="px-6 py-10 text-center text-xs text-muted-foreground">
              Không có yêu cầu đặt bàn nào đang chờ duyệt.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border/10 text-[10px] uppercase text-muted-foreground tracking-wider bg-background/30">
                  <th className="px-6 py-3.5 font-semibold">Khách Hàng</th>
                  <th className="px-6 py-3.5 font-semibold">Liên Hệ</th>
                  <th className="px-6 py-3.5 font-semibold">Số Khách</th>
                  <th className="px-6 py-3.5 font-semibold">Thời Gian</th>
                  <th className="px-6 py-3.5 font-semibold text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/10 text-xs">
                {pendingBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-primary/5 transition-colors">
                    <td className="px-6 py-4 font-semibold text-foreground/90">{booking.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{booking.phone}</td>
                    <td className="px-6 py-4 font-medium">{booking.guestCount} người</td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {booking.date} | {booking.timeSlot}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={updatingId === booking.id}
                          className="h-7 w-7 rounded-lg text-green-500 hover:bg-green-500/10 hover:text-green-500"
                          title="Duyệt Đặt Bàn"
                          onClick={() => handleUpdateStatus(booking.id, "CONFIRMED")}
                        >
                          {updatingId === booking.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Check className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={updatingId === booking.id}
                          className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10 hover:text-destructive"
                          title="Từ Chối"
                          onClick={() => handleUpdateStatus(booking.id, "CANCELLED")}
                        >
                          {updatingId === booking.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <X className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
