"use client";

import { use } from "react";
import Link from "next/link";
import { useApp } from "@/lib/store";
import StatusChip from "@/components/ui/StatusChip";
import Timeline from "@/components/ui/Timeline";
import MapPlaceholder from "@/components/ui/MapPlaceholder";

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { state } = useApp();

  const order = state.orders.find((o) => o.id === id);
  const courier = order?.assignedCourierId
    ? state.couriers.find((c) => c.id === order.assignedCourierId)
    : null;

  if (!order) {
    return (
      <div className="animate-fadeIn" style={{ textAlign: "center", padding: "80px 20px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: 600, marginBottom: "8px" }}>Order not found</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>The order ID &quot;{id}&quot; does not exist.</p>
        <Link href="/client/dashboard" className="btn-primary" style={{ textDecoration: "none" }}>
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
        <div>
          <Link
            href="/client/dashboard"
            style={{ fontSize: "13px", color: "var(--text-muted)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px", marginBottom: "8px" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <h1 style={{ fontSize: "28px", fontWeight: 700, fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
              {order.id}
            </h1>
            <StatusChip status={order.status} />
          </div>
        </div>
        <div style={{ fontSize: "24px", fontWeight: 700, color: "var(--zelos-blue)", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
          SGD {order.quote}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "24px" }}>
        {/* Left: Map + Route */}
        <div>
          <MapPlaceholder
            pickupCoords={order.pickupCoords}
            dropoffCoords={order.dropoffCoords}
            currentCoords={order.currentCoords}
            height="360px"
          />

          {/* Route Details */}
          <div className="card" style={{ padding: "24px", marginTop: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--beacon-amber)" }} />
                  <span style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Pickup</span>
                </div>
                <div style={{ fontSize: "14px", fontWeight: 500, marginBottom: "4px" }}>{order.pickupAddress}</div>
                <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Contact: {order.pickupContact}</div>
                <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Window: {order.pickupWindow}</div>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--electric-mint)" }} />
                  <span style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Dropoff</span>
                </div>
                <div style={{ fontSize: "14px", fontWeight: 500, marginBottom: "4px" }}>{order.dropoffAddress}</div>
                <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Recipient: {order.dropoffRecipient}</div>
                {order.dropoffInstructions && (
                  <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{order.dropoffInstructions}</div>
                )}
              </div>
            </div>
          </div>

          {/* Package Info */}
          <div className="card" style={{ padding: "24px", marginTop: "16px" }}>
            <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "12px" }}>Package Info</h3>
            <div style={{ display: "flex", gap: "24px" }}>
              <div>
                <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Type</div>
                <div style={{ fontSize: "14px", fontWeight: 500, textTransform: "capitalize" }}>{order.packageType}</div>
              </div>
              <div>
                <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Weight</div>
                <div style={{ fontSize: "14px", fontWeight: 500 }}>{order.weight}</div>
              </div>
              {order.notes && (
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Notes</div>
                  <div style={{ fontSize: "14px" }}>{order.notes}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Timeline + Courier */}
        <div>
          {/* Courier Card */}
          {courier && (
            <div className="card" style={{ padding: "20px", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "12px" }}>Assigned Courier</h3>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "var(--zelos-blue)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontWeight: 700,
                    fontSize: "14px",
                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  }}
                >
                  {courier.name.split(" ").pop()?.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 500 }}>{courier.name}</div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "capitalize" }}>
                    {courier.vehicleType} · {courier.region} Region
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Activity Timeline */}
          <div className="card" style={{ padding: "20px" }}>
            <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "16px" }}>Activity Log</h3>
            <Timeline events={order.events} />
          </div>
        </div>
      </div>
    </div>
  );
}
