"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";
import StatusChip from "@/components/ui/StatusChip";

export default function ClientDashboard() {
  const { state } = useApp();

  const activeOrders = state.orders.filter(
    (o) => o.status !== "delivered"
  );
  const completedOrders = state.orders.filter(
    (o) => o.status === "delivered"
  );

  const stats = [
    {
      label: "Active Deliveries",
      value: activeOrders.length,
      color: "var(--zelos-blue)",
    },
    {
      label: "Completed Today",
      value: completedOrders.length,
      color: "var(--electric-mint)",
    },
    {
      label: "Total Orders",
      value: state.orders.length,
      color: "var(--text-secondary)",
    },
  ];

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "32px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "28px",
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: "6px",
            }}
          >
            Dashboard
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
            Track and manage your deliveries
          </p>
        </div>
        <Link href="/client/orders/new" className="btn-primary" style={{ textDecoration: "none" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Schedule Dispatch
        </Link>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="card" style={{ padding: "20px 24px" }}>
            <div
              style={{
                fontSize: "13px",
                color: "var(--text-muted)",
                marginBottom: "8px",
              }}
            >
              {stat.label}
            </div>
            <div
              style={{
                fontSize: "32px",
                fontWeight: 700,
                color: stat.color,
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
              }}
            >
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Active Orders */}
      <div style={{ marginBottom: "32px" }}>
        <h2
          style={{
            fontSize: "18px",
            fontWeight: 600,
            color: "var(--text-primary)",
            marginBottom: "16px",
          }}
        >
          Active Deliveries
        </h2>
        {activeOrders.length === 0 ? (
          <div
            className="card"
            style={{
              padding: "48px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "16px" }}>
              Zelos pods rest until your next mission. Schedule one now.
            </div>
            <Link href="/client/orders/new" className="btn-primary" style={{ textDecoration: "none" }}>
              Create your first delivery
            </Link>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {activeOrders.map((order, i) => (
              <Link
                key={order.id}
                href={`/client/orders/${order.id}`}
                className="card card-interactive animate-slideIn"
                style={{
                  padding: "20px 24px",
                  textDecoration: "none",
                  color: "inherit",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: "16px",
                  alignItems: "center",
                  animationDelay: `${i * 0.05}s`,
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "var(--zelos-blue)",
                        fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      }}
                    >
                      {order.id}
                    </span>
                    <StatusChip status={order.status} />
                  </div>
                  <div style={{ fontSize: "14px", color: "var(--text-primary)", marginBottom: "4px" }}>
                    {order.pickupAddress.split(",")[0]} → {order.dropoffAddress.split(",")[0]}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    {order.packageType} · {order.weight} · Pickup: {order.pickupWindow}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontSize: "18px",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                      fontFamily: "'Space Grotesk', system-ui, sans-serif",
                    }}
                  >
                    SGD {order.quote}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    {new Date(order.createdAt).toLocaleTimeString("en-SG", { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Completed Orders */}
      {completedOrders.length > 0 && (
        <div>
          <h2
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "var(--text-primary)",
              marginBottom: "16px",
            }}
          >
            Completed
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {completedOrders.map((order) => (
              <Link
                key={order.id}
                href={`/client/orders/${order.id}`}
                className="card"
                style={{
                  padding: "16px 24px",
                  textDecoration: "none",
                  color: "inherit",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: "16px",
                  alignItems: "center",
                  opacity: 0.7,
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
                    <span style={{ fontSize: "14px", fontWeight: 600, fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
                      {order.id}
                    </span>
                    <StatusChip status={order.status} />
                  </div>
                  <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                    {order.pickupAddress.split(",")[0]} → {order.dropoffAddress.split(",")[0]}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  }}
                >
                  SGD {order.quote}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
