"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex h-[60vh] flex-col items-center justify-center gap-6 text-center px-4">
      <div className="h-14 w-14 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center">
        <AlertTriangle className="h-6 w-6 text-destructive" />
      </div>

      <div className="space-y-2 max-w-sm">
        <h2 className="font-serif text-lg font-medium text-foreground">
          Đã xảy ra lỗi
        </h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {error.message || "Không thể tải dữ liệu. Vui lòng thử lại."}
        </p>
        {error.digest && (
          <p className="text-[10px] text-muted-foreground/50 font-mono">
            Error ID: {error.digest}
          </p>
        )}
      </div>

      <Button
        onClick={reset}
        variant="outline"
        className="rounded-xl gap-2 text-xs"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        Thử lại
      </Button>
    </div>
  );
}
