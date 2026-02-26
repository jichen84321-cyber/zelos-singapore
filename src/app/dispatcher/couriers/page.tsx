"use client";

import { useApp } from "@/lib/store";

const VEHICLE_ICONS: Record<string, string> = {
  pod: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  bike: "M5.5 17a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18.5 17a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8 17h7M7.5 14.5L12 7l3 5",
  van: "M1 3h15v13H1zM16 8h4l3 4v5h-7V8z",
};

export default function CourierPoolPage() {
  const { state, dispatch } = useApp();

  const handleToggle = (courierId: string) => {
    dispatch({ type: "TOGGLE_COURIER_AVAILABILITY", payload: { courierId } });
  };

  const availableCount = state.couriers.filter((c) => c.available).length;
  const totalCapacity = state.couriers.reduce((sum, c) => sum + c.capacity, 0);
  const totalLoad = state.couriers.reduce((sum, c) => sum + c.currentLoad, 0);

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "6px" }}>
          Courier Pool
        </h1>
        <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
          Manage simulated courier fleet
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "32px" }}>
        {[
          { label: "Total Couriers", value: state.couriers.length, color: "var(--text-primary)" },
          { label: "Available", value: availableCount, color: "var(--electric-mint)" },
          { label: "Active Load", value: totalLoad, color: "var(--beacon-amber)" },
          { label: "Fleet Capacity", value: totalCapacity, color: "var(--zelos-blue)" },
        ].map((stat) => (
          <div key={stat.label} className="card" style={{ padding: "20px 24px" }}>
            <div style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "8px" }}>
              {stat.label}
            </div>
            <div style={{ fontSize: "28px", fontWeight: 700, color: stat.color, fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Courier Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
        {state.couriers.map((courier) => {
          const assignedOrders = state.orders.filter(
            (o) => o.assignedCourierId === courier.id && o.status !== "delivered"
          );

          return (
            <div key={courier.id} className="card" style={{ padding: "24px" }}>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: courier.available ? "rgba(41, 244, 193, 0.1)" : "rgba(255, 200, 87, 0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={courier.available ? "var(--electric-mint)" : "var(--beacon-amber)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d={VEHICLE_ICONS[courier.vehicleType] || VEHICLE_ICONS.pod} />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "15px", fontWeight: 600 }}>{courier.name}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "capitalize" }}>
                      {courier.vehicleType} · {courier.region}
                    </div>
                  </div>
                </div>

                {/* Toggle */}
                <button
                  onClick={() => handleToggle(courier.id)}
                  style={{
                    width: "44px",
                    height: "24px",
                    borderRadius: "12px",
                    border: "none",
                    background: courier.available ? "var(--electric-mint)" : "var(--border)",
                    cursor: "pointer",
                    position: "relative",
                    transition: "background 0.2s ease",
                  }}
                >
                  <div
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      background: "white",
                      position: "absolute",
                      top: "3px",
                      left: courier.available ? "23px" : "3px",
                      transition: "left 0.2s ease",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                    }}
                  />
                </button>
              </div>

              {/* Status */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 16px",
                  borderRadius: "10px",
                  background: "var(--surface-hover)",
                  fontSize: "13px",
                }}
              >
                <div>
                  <span style={{ color: "var(--text-muted)" }}>Status: </span>
                  <span style={{ fontWeight: 500, color: courier.available ? "#0D9668" : "var(--beacon-amber)" }}>
                    {courier.available ? "Available" : "Busy"}
                  </span>
                </div>
                <div>
                  <span style={{ color: "var(--text-muted)" }}>Load: </span>
                  <span style={{ fontWeight: 500 }}>
                    {courier.currentLoad}/{courier.capacity}
                  </span>
                </div>
              </div>

              {/* Assigned Orders */}
              {assignedOrders.length > 0 && (
                <div style={{ marginTop: "12px" }}>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "8px" }}>
                    Active Orders
                  </div>
                  {assignedOrders.map((order) => (
                    <div
                      key={order.id}
                      style={{
                        fontSize: "12px",
                        padding: "6px 10px",
                        borderRadius: "6px",
                        background: "rgba(31,77,255,0.04)",
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "4px",
                      }}
                    >
                      <span style={{ fontWeight: 600, color: "var(--zelos-blue)" }}>{order.id}</span>
                      <span style={{ color: "var(--text-muted)" }}>{order.pickupAddress.split(",")[0]} → {order.dropoffAddress.split(",")[0]}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
