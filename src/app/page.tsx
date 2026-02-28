"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import type { Role } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const { dispatch } = useApp();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("client");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    // Simulate magic link — auto-login after delay
    setTimeout(() => {
      dispatch({ type: "SET_ROLE", payload: { role, email } });
      router.push(role === "dispatcher" ? "/dispatcher/console" : "/client/dashboard");
    }, 1200);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--deep-navy)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(31,77,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(31,77,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div
        className="animate-fadeIn"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "420px",
          textAlign: "center",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "48px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "var(--zelos-blue)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "white",
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
            }}
          >
            Z
          </div>
          <div style={{ textAlign: "left" }}>
            <div
              style={{
                fontSize: "24px",
                fontWeight: 700,
                color: "white",
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              Zelos Tech
            </div>
            <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>
              Autonomous-ready enterprise delivery
            </div>
          </div>
        </div>

        {/* Login Card */}
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px",
            padding: "36px 32px",
            backdropFilter: "blur(10px)",
          }}
        >
          {!sent ? (
            <form onSubmit={handleSubmit}>
              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "white",
                  marginBottom: "8px",
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                }}
              >
                Sign in to your account
              </h2>
              <p
                style={{
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.4)",
                  marginBottom: "28px",
                }}
              >
                Enter your work email to receive a magic link
              </p>

              {/* Role Toggle */}
              <div
                style={{
                  display: "flex",
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: "12px",
                  padding: "4px",
                  marginBottom: "20px",
                }}
              >
                {([
                  { value: "client", label: "Client Portal" },
                  { value: "dispatcher", label: "Dispatch Console" },
                ] as const).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setRole(opt.value)}
                    style={{
                      flex: 1,
                      padding: "10px",
                      borderRadius: "8px",
                      border: "none",
                      fontSize: "13px",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      background:
                        role === opt.value
                          ? "var(--zelos-blue)"
                          : "transparent",
                      color:
                        role === opt.value
                          ? "white"
                          : "rgba(255,255,255,0.5)",
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Email Input */}
              <div style={{ marginBottom: "20px" }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  required
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    borderRadius: "12px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    background: "rgba(255,255,255,0.06)",
                    color: "white",
                    fontSize: "14px",
                    outline: "none",
                    transition: "border-color 0.2s",
                  }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{
                  width: "100%",
                  padding: "12px 24px",
                  borderRadius: "9999px",
                  border: "none",
                  background: "var(--zelos-blue)",
                  color: "white",
                  fontSize: "15px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                Send Magic Link
              </button>

              {/* Demo hint */}
              <p
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.3)",
                  marginTop: "16px",
                }}
              >
                Demo mode — any email will work
              </p>
            </form>
          ) : (
            <div className="animate-fadeIn">
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: "rgba(41, 244, 193, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#29F4C1"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <h2
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "white",
                  marginBottom: "8px",
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                }}
              >
                Signing you in...
              </h2>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>
                Redirecting to{" "}
                {role === "dispatcher" ? "Dispatch Console" : "Client Portal"}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <p
          style={{
            fontSize: "12px",
            color: "rgba(255,255,255,0.2)",
            marginTop: "32px",
          }}
        >
          Zelos Tech Pte Ltd · Singapore
        </p>
      </div>
    </div>
  );
}
