"use client";

import { OrderStatus, ORDER_STATUS_LABELS } from "@/lib/types";

export default function StatusChip({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`status-${status}`}
      style={{
        display: "inline-block",
        padding: "4px 12px",
        borderRadius: "9999px",
        fontSize: "12px",
        fontWeight: 600,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
      }}
    >
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
