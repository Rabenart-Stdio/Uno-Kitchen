"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";

export default function Toast() {
  const { toasts, removeToast } = useCart();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast ${toast.type || "success"}`}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {toast.type === "info" && <Info size={18} color="#3B82F6" />}
            {toast.type === "warning" && <AlertCircle size={18} color="#F59E0B" />}
            {(!toast.type || toast.type === "success") && (
              <CheckCircle2 size={18} color="#25D366" />
            )}
            <span>{toast.text}</span>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            style={{ color: "#A39E99", display: "flex", alignItems: "center" }}
            aria-label="Tutup notifikasi"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

