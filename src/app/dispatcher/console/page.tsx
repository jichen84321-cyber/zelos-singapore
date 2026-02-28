"use client";

import { useState } from "react";
import { useApp } from "@/lib/store";
import StatusChip from "@/components/ui/StatusChip";
import MapPlaceholder from "@/components/ui/MapPlaceholder";
import type { OrderStatus } from "@/lib/types";

type Filter = "all" | "awaiting_dispatch" | "assigned" | "en_route" | "delivered";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All Orders" },
  { value: "awaiting_dispatch", label: "Unassigned" },
  { value: "assigned", label: "Assigned" },
  { value: "en_route", label: "In Transit" },
  { value: "delivered", label: "Completed" },
];

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  assigned: "en_route",
  en_route: "arrived",
  arrived: "delivered",
};

export default function DispatcherConsolePage() {
  const { state, dispatch } = useApp();
  const [filter, setFilter] = useState<Filter>("all");
  const [assignModal, setAssignModal] = useState<string | null>(null);

  const filteredOrders =
    filter === "all"
      ? state.orders
      : state.orders.filter((o) => o.status === filter);

  const availableCouriers = state.couriers.filter((c) => c.available);

  const handleAssign = (orderId: string, courierId: string) => {
    dispatch({ type: "ASSIGN_ORDER", payload: { orderId, courierId } });
    setAssignModal(null);
  };

  const handleStatusUpdate = (orderId: string) => {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order) return;
    const next = NEXT_STATUS[order.status];
    if (next) {
      dispatch({ type: "UPDATE_ORDER_STATUS", payload: { orderId, status: next } });
    }
  };

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "6px" }}>
          Orders Queue
        </h1>
        <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
          Manage and assign delivery orders
        </p>
      </div>

      {/* Map Overview */}
      <div style={{ marginBottom: "24px" }}>
        <MapPlaceholder
          height="240px"
          orders={state.orders.filter((o) => o.status !== "delivered")}
          couriers={state.couriers}
        />
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        {FILTERS.map((f) => {
          const count =
            f.value === "all"
              ? state.orders.length
              : state.orders.filter((o) => o.status === f.value).length;
          return (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              style={{
                padding: "8px 16px",
                borderRadius: "9999px",
                border: `1px solid ${filter === f.value ? "var(--zelos-blue)" : "var(--border)"}`,
                background: filter === f.value ? "rgba(31,77,255,0.08)" : "var(--surface)",
                color: filter === f.value ? "var(--zelos-blue)" : "var(--text-secondary)",
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {f.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="card" style={{ overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "var(--surface-hover)" }}>
              {["Order ID", "Client", "Route", "Window", "Status", "Courier", "Actions"].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "12px 16px",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--text-muted)",
                    textAlign: "left",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => {
              const courier = order.assignedCourierId
                ? state.couriers.find((c) => c.id === order.assignedCourierId)
                : null;
              const nextStatus = NEXT_STATUS[order.status];

              return (
                <tr
                  key={order.id}
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--zelos-blue)", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
                      {order.id}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ fontSize: "13px", fontWeight: 500 }}>{order.clientName}</div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{order.clientEmail}</div>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                      {order.pickupAddress.split(",")[0]}
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                      → {order.dropoffAddress.split(",")[0]}
                    </div>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: "13px", color: "var(--text-secondary)" }}>
                    {order.pickupWindow}
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <StatusChip status={order.status} />
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: "13px", color: "var(--text-secondary)" }}>
                    {courier ? courier.name : "—"}
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      {order.status === "awaiting_dispatch" && (
                        <button
                          className="btn-primary btn-sm"
                          onClick={() => setAssignModal(order.id)}
                        >
                          Assign
                        </button>
                      )}
                      {nextStatus && (
                        <button
                          className="btn-secondary btn-sm"
                          onClick={() => handleStatusUpdate(order.id)}
                        >
                          {nextStatus === "en_route" && "Mark En Route"}
                          {nextStatus === "arrived" && "Mark Arrived"}
                          {nextStatus === "delivered" && "Mark Delivered"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredOrders.length === 0 && (
          <div style={{ padding: "48px", textAlign: "center", color: "var(--text-muted)", fontSize: "14px" }}>
            No orders match this filter
          </div>
        )}
      </div>

      {/* Assign Modal */}
      {assignModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100,
          }}
          onClick={() => setAssignModal(null)}
        >
          <div
            className="card animate-fadeIn"
            style={{ width: "400px", padding: "28px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "4px" }}>
              Assign Courier
            </h3>
            <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "20px" }}>
              Select a courier for order {assignModal}
            </p>

            {availableCouriers.length === 0 ? (
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", textAlign: "center", padding: "20px" }}>
                No couriers available
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {availableCouriers.map((courier) => (
                  <button
                    key={courier.id}
                    onClick={() => handleAssign(assignModal, courier.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "12px 16px",
                      borderRadius: "12px",
                      border: "1px solid var(--border)",
                      background: "var(--surface)",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.15s ease",
                      width: "100%",
                    }}
                  >
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "8px",
                        background: "var(--electric-mint)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "12px",
                        color: "var(--deep-navy)",
                      }}
                    >
                      {courier.name.split(" ").pop()?.charAt(0)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "14px", fontWeight: 500 }}>{courier.name}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                        {courier.vehicleType} · {courier.region} · {courier.currentLoad}/{courier.capacity} loaded
                      </div>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                ))}
              </div>
            )}

            <button
              className="btn-secondary"
              onClick={() => setAssignModal(null)}
              style={{ width: "100%", marginTop: "16px", justifyContent: "center" }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
