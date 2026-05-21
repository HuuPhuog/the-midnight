import { Loader2 } from "lucide-react";

export default function AdminLoading() {
  return (
    <div className="flex h-[60vh] flex-col items-center justify-center gap-3">
      <div className="relative">
        <div className="h-12 w-12 rounded-full border border-primary/20 bg-primary/5 flex items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
        </div>
        <div className="absolute inset-0 rounded-full border border-primary/10 animate-ping" />
      </div>
      <p className="text-xs text-muted-foreground tracking-wider">Đang tải dữ liệu...</p>
    </div>
  );
}
