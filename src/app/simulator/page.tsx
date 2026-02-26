"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import StatusChip from "@/components/ui/StatusChip";
import MapPlaceholder from "@/components/ui/MapPlaceholder";
import { ORDER_STATUS_LABELS, type OrderStatus } from "@/lib/types";

const STATUS_FLOW: OrderStatus[] = ["awaiting_dispatch", "assigned", "en_route", "arrived", "delivered"];

export default function SimulatorPage() {
  const { state, dispatch } = useApp();
  const [autoSim, setAutoSim] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto-simulation: move en_route orders
  useEffect(() => {
    if (autoSim) {
      intervalRef.current = setInterval(() => {
        state.orders
          .filter((o) => o.status === "en_route")
          .forEach((o) => {
            dispatch({ type: "SIMULATE_MOVEMENT", payload: { orderId: o.id } });
          });
      }, 2000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [autoSim, state.orders, dispatch]);

  const activeOrders = state.orders.filter((o) => o.status !== "delivered");

  const handleStepForward = (orderId: string) => {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order) return;
    const currentIdx = STATUS_FLOW.indexOf(order.status);
    if (currentIdx < STATUS_FLOW.length - 1) {
      const nextStatus = STATUS_FLOW[currentIdx + 1];
      if (nextStatus === "assigned") {
        // Need to auto-assign
        const available = state.couriers.find((c) => c.available);
        if (available) {
          dispatch({ type: "ASSIGN_ORDER", payload: { orderId, courierId: available.id } });
        }
      } else {
        dispatch({ type: "UPDATE_ORDER_STATUS", payload: { orderId, status: nextStatus } });
      }
    }
  };

  const handleSimulateMovement = (orderId: string) => {
    dispatch({ type: "SIMULATE_MOVEMENT", payload: { orderId } });
  };

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "6px" }}>
            Courier Simulator
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
            Control panel for simulating courier movements and status updates
          </p>
        </div>
        <button
          className={autoSim ? "btn-danger" : "btn-mint"}
          onClick={() => setAutoSim(!autoSim)}
        >
          {autoSim ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
              Stop Simulation
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 3l14 9-14 9V3z" />
              </svg>
              Auto Simulate
            </>
          )}
        </button>
      </div>

      {/* Auto-sim indicator */}
      {autoSim && (
        <div
          style={{
            padding: "12px 20px",
            borderRadius: "12px",
            background: "rgba(41, 244, 193, 0.08)",
            border: "1px solid rgba(41, 244, 193, 0.2)",
            marginBottom: "24px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "13px",
            color: "var(--electric-mint)",
          }}
        >
          <div className="animate-pulse-slow" style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--electric-mint)" }} />
          Auto-simulation active — couriers moving every 2 seconds
        </div>
      )}

      {/* Live Map */}
      <div style={{ marginBottom: "24px" }}>
        <MapPlaceholder
          height="280px"
          orders={state.orders.filter((o) => o.status !== "delivered")}
          couriers={state.couriers}
        />
      </div>

      {/* Order Controls */}
      <h2 style={{ fontSize: "18px", fontWeight: 600, marginBottom: "16px" }}>
        Active Orders ({activeOrders.length})
      </h2>

      {activeOrders.length === 0 ? (
        <div className="card" style={{ padding: "48px", textAlign: "center", color: "var(--text-muted)", fontSize: "14px" }}>
          No active orders to simulate. Create an order from the Client Portal.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {activeOrders.map((order) => {
            const courier = order.assignedCourierId
              ? state.couriers.find((c) => c.id === order.assignedCourierId)
              : null;
            const currentIdx = STATUS_FLOW.indexOf(order.status);
            const canStep = currentIdx < STATUS_FLOW.length - 1;
            const nextLabel = canStep ? ORDER_STATUS_LABELS[STATUS_FLOW[currentIdx + 1]] : null;

            return (
              <div key={order.id} className="card" style={{ padding: "20px 24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  {/* Order Info */}
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                        <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--zelos-blue)", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
                          {order.id}
                        </span>
                        <StatusChip status={order.status} />
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
                        {order.pickupAddress.split(",")[0]} → {order.dropoffAddress.split(",")[0]}
                        {courier && (
                          <span style={{ marginLeft: "8px", color: "var(--text-muted)" }}>
                            · {courier.name}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Controls */}
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    {/* Status progress bar */}
                    <div style={{ display: "flex", gap: "4px", marginRight: "8px" }}>
                      {STATUS_FLOW.map((s, i) => (
                        <div
                          key={s}
                          style={{
                            width: "32px",
                            height: "4px",
                            borderRadius: "2px",
                            background: i <= currentIdx ? "var(--zelos-blue)" : "var(--border)",
                            transition: "background 0.3s ease",
                          }}
                        />
                      ))}
                    </div>

                    {order.status === "en_route" && (
                      <button
                        className="btn-secondary btn-sm"
                        onClick={() => handleSimulateMovement(order.id)}
                      >
                        Move
                      </button>
                    )}

                    {canStep && (
                      <button
                        className="btn-primary btn-sm"
                        onClick={() => handleStepForward(order.id)}
                      >
                        → {nextLabel}
                      </button>
                    )}
                  </div>
                </div>

                {/* Coordinates display for en_route */}
                {order.status === "en_route" && order.currentCoords && (
                  <div
                    style={{
                      marginTop: "10px",
                      padding: "8px 12px",
                      borderRadius: "8px",
                      background: "var(--surface-hover)",
                      fontSize: "11px",
                      fontFamily: "monospace",
                      color: "var(--text-muted)",
                    }}
                  >
                    Current: [{order.currentCoords[0].toFixed(4)}, {order.currentCoords[1].toFixed(4)}]
                    {" → "}
                    Target: [{order.dropoffCoords[0].toFixed(4)}, {order.dropoffCoords[1].toFixed(4)}]
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
