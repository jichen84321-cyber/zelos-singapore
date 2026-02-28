"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/store";

const CLIENT_NAV = [
  { href: "/client/dashboard", label: "Dashboard", icon: "grid" },
  { href: "/client/orders/new", label: "Create Delivery", icon: "plus" },
];

const DISPATCHER_NAV = [
  { href: "/dispatcher/console", label: "Orders Queue", icon: "list" },
  { href: "/dispatcher/couriers", label: "Courier Pool", icon: "truck" },
  { href: "/simulator", label: "Simulator", icon: "play" },
];

function NavIcon({ icon }: { icon: string }) {
  const icons: Record<string, string> = {
    grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    plus: "M12 4v16M4 12h16",
    list: "M4 6h16M4 12h16M4 18h16",
    truck: "M1 3h15v13H1zM16 8h4l3 4v5h-7V8zM5.5 18a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18.5 18a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
    play: "M5 3l14 9-14 9V3z",
    logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
  };

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[icon] || icons.grid} />
    </svg>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const { state, dispatch } = useApp();
  const nav = state.role === "dispatcher" ? DISPATCHER_NAV : CLIENT_NAV;

  return (
    <aside
      style={{
        width: "240px",
        height: "100vh",
        background: "var(--deep-navy)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        left: 0,
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: "24px 20px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "10px",
              background: "var(--zelos-blue)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
              fontWeight: 700,
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
            }}
          >
            Z
          </div>
          <div>
            <div
              style={{
                fontSize: "16px",
                fontWeight: 600,
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              Zelos Tech
            </div>
            <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>
              {state.role === "dispatcher" ? "Dispatch Console" : "Client Portal"}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: "16px 12px", display: "flex", flexDirection: "column", gap: "4px" }}>
        {nav.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 12px",
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: isActive ? 500 : 400,
                color: isActive ? "white" : "rgba(255,255,255,0.5)",
                background: isActive ? "rgba(31, 77, 255, 0.2)" : "transparent",
                textDecoration: "none",
                transition: "all 0.15s ease",
              }}
            >
              <NavIcon icon={item.icon} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User info & logout */}
      <div
        style={{
          padding: "16px 12px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            fontSize: "12px",
            color: "rgba(255,255,255,0.4)",
            marginBottom: "8px",
            padding: "0 12px",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {state.userEmail}
        </div>
        <button
          onClick={() => {
            dispatch({ type: "LOGOUT" });
            window.location.href = "/";
          }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 12px",
            borderRadius: "10px",
            fontSize: "14px",
            color: "rgba(255,255,255,0.5)",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            width: "100%",
            transition: "all 0.15s ease",
          }}
        >
          <NavIcon icon="logout" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
