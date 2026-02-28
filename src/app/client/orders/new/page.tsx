"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import type { PackageType } from "@/lib/types";

const PACKAGE_TYPES: { value: PackageType; label: string; icon: string }[] = [
  { value: "documents", label: "Documents", icon: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8" },
  { value: "electronics", label: "Electronics", icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" },
  { value: "special", label: "Special Handling", icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
];

const WEIGHT_OPTIONS = ["< 1 kg", "1-2 kg", "2-5 kg", "5-10 kg", "10+ kg"];

// Singapore address presets for demo
const ADDRESS_PRESETS = [
  "1 Raffles Place, Singapore 048616",
  "80 Airport Boulevard, Changi, Singapore 819642",
  "2 Jurong East Central 1, Singapore 609731",
  "10 Bayfront Avenue, Marina Bay, Singapore 018956",
  "290 Orchard Road, Singapore 238859",
  "101 Thomson Road, Singapore 307591",
  "263 Tanjong Pagar Road, Singapore 088541",
  "30 Woodlands Avenue 2, Singapore 738343",
];

// Simple coords mapping
const COORDS_MAP: Record<string, [number, number]> = {
  "1 Raffles Place": [103.8519, 1.2840],
  "80 Airport Boulevard": [103.9893, 1.3644],
  "2 Jurong East": [103.7436, 1.3329],
  "10 Bayfront Avenue": [103.8610, 1.2834],
  "290 Orchard Road": [103.8360, 1.3048],
  "101 Thomson Road": [103.8438, 1.3204],
  "263 Tanjong Pagar": [103.8434, 1.2769],
  "30 Woodlands Avenue": [103.7893, 1.4382],
};

function getCoords(address: string): [number, number] {
  for (const [key, coords] of Object.entries(COORDS_MAP)) {
    if (address.includes(key)) return coords;
  }
  return [103.8198, 1.3521]; // Default: Singapore center
}

export default function CreateOrderPage() {
  const router = useRouter();
  const { state, dispatch } = useApp();
  const [step, setStep] = useState(0);

  const [form, setForm] = useState({
    packageType: "documents" as PackageType,
    weight: "< 1 kg",
    notes: "",
    pickupAddress: "",
    pickupContact: "",
    pickupWindow: "09:00 - 10:00",
    dropoffAddress: "",
    dropoffRecipient: "",
    dropoffInstructions: "",
  });

  const steps = ["Package", "Pickup", "Dropoff", "Review"];

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const canNext = () => {
    switch (step) {
      case 0: return form.packageType && form.weight;
      case 1: return form.pickupAddress && form.pickupContact;
      case 2: return form.dropoffAddress && form.dropoffRecipient;
      default: return true;
    }
  };

  const handleSubmit = () => {
    dispatch({
      type: "CREATE_ORDER",
      payload: {
        clientName: state.userEmail.split("@")[0],
        clientEmail: state.userEmail,
        packageType: form.packageType,
        weight: form.weight,
        notes: form.notes,
        pickupAddress: form.pickupAddress,
        pickupContact: form.pickupContact,
        pickupWindow: form.pickupWindow,
        dropoffAddress: form.dropoffAddress,
        dropoffRecipient: form.dropoffRecipient,
        dropoffInstructions: form.dropoffInstructions,
        pickupCoords: getCoords(form.pickupAddress),
        dropoffCoords: getCoords(form.dropoffAddress),
      },
    });
    router.push("/client/dashboard");
  };

  const quote = 35;

  return (
    <div className="animate-fadeIn" style={{ maxWidth: "720px" }}>
      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "6px" }}>
          Schedule Dispatch
        </h1>
        <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
          Create a new delivery order
        </p>
      </div>

      {/* Progress */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "32px" }}>
        {steps.map((s, i) => (
          <div
            key={s}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background:
                  i <= step ? "var(--zelos-blue)" : "var(--border)",
                color: i <= step ? "white" : "var(--text-muted)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              {i < step ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              ) : (
                i + 1
              )}
            </div>
            <span
              style={{
                fontSize: "13px",
                fontWeight: i === step ? 600 : 400,
                color: i <= step ? "var(--text-primary)" : "var(--text-muted)",
              }}
            >
              {s}
            </span>
            {i < steps.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: "2px",
                  background:
                    i < step ? "var(--zelos-blue)" : "var(--border)",
                  marginLeft: "8px",
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form Card */}
      <div className="card" style={{ padding: "32px" }}>
        {/* Step 0: Package Details */}
        {step === 0 && (
          <div className="animate-fadeIn">
            <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "20px" }}>
              Package Details
            </h3>

            <label className="label">Item Type</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "20px" }}>
              {PACKAGE_TYPES.map((pt) => (
                <button
                  key={pt.value}
                  type="button"
                  onClick={() => update("packageType", pt.value)}
                  style={{
                    padding: "16px",
                    borderRadius: "12px",
                    border: `2px solid ${form.packageType === pt.value ? "var(--zelos-blue)" : "var(--border)"}`,
                    background: form.packageType === pt.value ? "rgba(31,77,255,0.04)" : "var(--surface)",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.15s ease",
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={form.packageType === pt.value ? "var(--zelos-blue)" : "var(--text-muted)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: "8px" }}>
                    <path d={pt.icon} />
                  </svg>
                  <div style={{ fontSize: "13px", fontWeight: 500, color: form.packageType === pt.value ? "var(--zelos-blue)" : "var(--text-primary)" }}>
                    {pt.label}
                  </div>
                </button>
              ))}
            </div>

            <label className="label">Weight Band</label>
            <select
              className="select"
              value={form.weight}
              onChange={(e) => update("weight", e.target.value)}
              style={{ marginBottom: "20px" }}
            >
              {WEIGHT_OPTIONS.map((w) => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>

            <label className="label">Notes (optional)</label>
            <textarea
              className="input"
              rows={3}
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Special handling instructions..."
              style={{ resize: "vertical" }}
            />
          </div>
        )}

        {/* Step 1: Pickup */}
        {step === 1 && (
          <div className="animate-fadeIn">
            <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "20px" }}>
              Pickup Details
            </h3>

            <label className="label">Pickup Address</label>
            <select
              className="select"
              value={form.pickupAddress}
              onChange={(e) => update("pickupAddress", e.target.value)}
              style={{ marginBottom: "20px" }}
            >
              <option value="">Select an address...</option>
              {ADDRESS_PRESETS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>

            <label className="label">Contact Person</label>
            <input
              className="input"
              value={form.pickupContact}
              onChange={(e) => update("pickupContact", e.target.value)}
              placeholder="Name of person at pickup"
              style={{ marginBottom: "20px" }}
            />

            <label className="label">Pickup Window</label>
            <select
              className="select"
              value={form.pickupWindow}
              onChange={(e) => update("pickupWindow", e.target.value)}
            >
              {["09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00", "13:00 - 14:00", "14:00 - 15:00", "15:00 - 16:00", "16:00 - 17:00"].map((w) => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>
          </div>
        )}

        {/* Step 2: Dropoff */}
        {step === 2 && (
          <div className="animate-fadeIn">
            <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "20px" }}>
              Dropoff Details
            </h3>

            <label className="label">Dropoff Address</label>
            <select
              className="select"
              value={form.dropoffAddress}
              onChange={(e) => update("dropoffAddress", e.target.value)}
              style={{ marginBottom: "20px" }}
            >
              <option value="">Select an address...</option>
              {ADDRESS_PRESETS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>

            <label className="label">Recipient</label>
            <input
              className="input"
              value={form.dropoffRecipient}
              onChange={(e) => update("dropoffRecipient", e.target.value)}
              placeholder="Name of recipient"
              style={{ marginBottom: "20px" }}
            />

            <label className="label">Service Instructions (optional)</label>
            <textarea
              className="input"
              rows={3}
              value={form.dropoffInstructions}
              onChange={(e) => update("dropoffInstructions", e.target.value)}
              placeholder="Leave at reception, call upon arrival, etc."
              style={{ resize: "vertical" }}
            />
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div className="animate-fadeIn">
            <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "20px" }}>
              Review & Confirm
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>
              <div>
                <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Package</div>
                <div style={{ fontSize: "14px", fontWeight: 500 }}>{form.packageType} · {form.weight}</div>
                {form.notes && <div style={{ fontSize: "12px", color: "var(--text-secondary)", marginTop: "2px" }}>{form.notes}</div>}
              </div>
              <div>
                <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Pickup Window</div>
                <div style={{ fontSize: "14px", fontWeight: 500 }}>{form.pickupWindow}</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>
              <div>
                <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Pickup</div>
                <div style={{ fontSize: "14px", fontWeight: 500 }}>{form.pickupAddress.split(",")[0]}</div>
                <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{form.pickupContact}</div>
              </div>
              <div>
                <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Dropoff</div>
                <div style={{ fontSize: "14px", fontWeight: 500 }}>{form.dropoffAddress.split(",")[0]}</div>
                <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{form.dropoffRecipient}</div>
              </div>
            </div>

            {/* Quote */}
            <div
              style={{
                padding: "20px",
                borderRadius: "12px",
                background: "rgba(31,77,255,0.04)",
                border: "1px solid rgba(31,77,255,0.12)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Estimated Quote</div>
                <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Same-day delivery SLA</div>
              </div>
              <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--zelos-blue)", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
                SGD {quote}
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "28px", paddingTop: "20px", borderTop: "1px solid var(--border)" }}>
          <button
            className="btn-secondary"
            onClick={() => step > 0 ? setStep(step - 1) : router.push("/client/dashboard")}
          >
            {step > 0 ? "Back" : "Cancel"}
          </button>
          {step < 3 ? (
            <button
              className="btn-primary"
              onClick={() => setStep(step + 1)}
              disabled={!canNext()}
            >
              Continue
            </button>
          ) : (
            <button className="btn-mint" onClick={handleSubmit}>
              Confirm Dispatch
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
