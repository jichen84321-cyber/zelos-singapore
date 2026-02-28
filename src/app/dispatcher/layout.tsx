"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import Sidebar from "@/components/layout/Sidebar";

export default function DispatcherLayout({ children }: { children: React.ReactNode }) {
  const { state } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!state.role) {
      router.push("/");
    }
  }, [state.role, router]);

  if (!state.role) return null;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <main style={{ marginLeft: "240px", flex: 1, padding: "32px", background: "var(--background)" }}>
        {children}
      </main>
    </div>
  );
}
