"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, Clock, Mail, Phone, User, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ReservationPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    timeSlot: "",
    guestCount: "2",
    note: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const timeSlots = [
    "18:00 - 19:30",
    "19:30 - 21:00",
    "21:00 - 22:30",
    "22:30 - 00:00",
    "00:00 - 01:30",
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const json = await response.json();
      if (response.ok && json.success) {
        setSubmitSuccess(true);
      } else {
        setErrorMessage(json.error || "Đã xảy ra lỗi khi gửi yêu cầu đặt bàn.");
      }
    } catch (error) {
      console.error("Failed to submit reservation:", error);
      setErrorMessage("Không thể kết nối tới máy chủ. Vui lòng kiểm tra lại mạng.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-[90vh] px-4 py-20 sm:px-6 lg:px-8 flex items-center justify-center">
      {/* Glow spots */}
      <div className="absolute top-1/3 left-10 -z-10 h-72 w-72 rounded-full bg-primary/5 blur-[120px]" />

      <div className="mx-auto w-full max-w-2xl bg-card border border-border/20 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
        {submitSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 flex flex-col items-center justify-center"
          >
            <CheckCircle2 className="h-16 w-16 text-primary mb-6 animate-bounce" />
            <h2 className="font-serif text-3xl font-light">Đặt Bàn Thành Công!</h2>
            <p className="text-muted-foreground font-light max-w-md mt-4 text-sm leading-relaxed">
              Cảm ơn bạn, <span className="font-medium text-foreground">{formData.name}</span>. Yêu cầu đặt bàn vào lúc <span className="font-medium text-foreground">{formData.timeSlot}</span> ngày <span className="font-medium text-foreground">{formData.date}</span> đã được ghi nhận. 
              <br />
              Chúng tôi đã gửi email xác nhận đặt chỗ của bạn. Hẹn sớm được đón tiếp bạn tại Midnight Brew!
            </p>
            <Button
              className="mt-8 rounded-full px-8 bg-primary"
              onClick={() => {
                setSubmitSuccess(false);
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  date: "",
                  timeSlot: "",
                  guestCount: "2",
                  note: "",
                });
              }}
            >
              Đặt thêm bàn khác
            </Button>
          </motion.div>
        ) : (
          <div>
            {/* Form Header */}
            <div className="text-center mb-10">
              <h1 className="font-serif text-3xl font-light tracking-wide sm:text-4xl">Đặt Bàn Trực Tuyến</h1>
              <p className="text-muted-foreground font-light text-xs sm:text-sm mt-3">
                Đặt trước chỗ ngồi ấm cúng của bạn để thưởng thức không gian lofi thanh cảnh buổi đêm.
              </p>
            </div>

            {/* Booking Form */}
            {errorMessage && (
              <div className="mb-6 p-4 rounded-xl border border-destructive/20 bg-destructive/10 text-destructive text-xs flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-muted-foreground" /> Họ và tên *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Nguyễn Văn A"
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-muted-foreground" /> Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="your-email@example.com"
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* Row 2: Phone and Guest Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-muted-foreground" /> Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    placeholder="09XXXXXXXX"
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="guestCount" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-muted-foreground" /> Số lượng khách
                  </label>
                  <select
                    id="guestCount"
                    name="guestCount"
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors"
                    value={formData.guestCount}
                    onChange={handleInputChange}
                  >
                    <option value="1">1 người</option>
                    <option value="2">2 người</option>
                    <option value="3">3 người</option>
                    <option value="4">4 người</option>
                    <option value="5">5+ người (Liên hệ trực tiếp)</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Date and Time slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="date" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" /> Ngày đặt *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors"
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="timeSlot" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-muted-foreground" /> Khung giờ *
                  </label>
                  <select
                    id="timeSlot"
                    name="timeSlot"
                    required
                    className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors"
                    value={formData.timeSlot}
                    onChange={handleInputChange}
                  >
                    <option value="">Chọn khung giờ</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Note */}
              <div className="space-y-2">
                <label htmlFor="note" className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
                  Ghi chú / Yêu cầu đặc biệt (tùy chọn)
                </label>
                <textarea
                  id="note"
                  name="note"
                  rows={3}
                  placeholder="Ví dụ: Vị trí ngồi cạnh cửa sổ nhìn ra ngõ, bàn gỗ trầm..."
                  className="w-full bg-background border border-border/20 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary/50 transition-colors resize-none"
                  value={formData.note}
                  onChange={handleInputChange}
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-primary text-primary-foreground py-6 text-sm font-semibold shadow-lg shadow-primary/10 hover:bg-primary/95 transition-all mt-4"
              >
                {isSubmitting ? "Đang xử lý đặt bàn..." : "Xác Nhận Đặt Bàn"}
              </Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
