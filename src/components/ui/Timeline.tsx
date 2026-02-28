"use client";

import { OrderEvent, ORDER_STATUS_LABELS } from "@/lib/types";

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-SG", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-SG", {
    day: "numeric",
    month: "short",
  });
}

export default function Timeline({ events }: { events: OrderEvent[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      {events.map((event, i) => {
        const isLast = i === events.length - 1;
        const label =
          event.status === "created"
            ? "Order Created"
            : ORDER_STATUS_LABELS[event.status];

        return (
          <div
            key={i}
            style={{
              display: "flex",
              gap: "12px",
              position: "relative",
              paddingBottom: isLast ? 0 : "24px",
            }}
          >
            {/* Line & dot */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "20px",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: isLast ? "12px" : "10px",
                  height: isLast ? "12px" : "10px",
                  borderRadius: "50%",
                  background: isLast ? "var(--zelos-blue)" : "var(--border)",
                  border: isLast
                    ? "3px solid var(--zelos-blue-light)"
                    : "2px solid var(--text-muted)",
                  flexShrink: 0,
                  marginTop: "4px",
                }}
              />
              {!isLast && (
                <div
                  style={{
                    width: "2px",
                    flex: 1,
                    background: "var(--border)",
                    marginTop: "4px",
                  }}
                />
              )}
            </div>

            {/* Content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: isLast ? 600 : 400,
                  color: isLast
                    ? "var(--text-primary)"
                    : "var(--text-secondary)",
                }}
              >
                {label}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--text-muted)",
                  marginTop: "2px",
                }}
              >
                {formatDate(event.timestamp)} {formatTime(event.timestamp)}
                {event.note && (
                  <span style={{ marginLeft: "8px", fontStyle: "italic" }}>
                    — {event.note}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
