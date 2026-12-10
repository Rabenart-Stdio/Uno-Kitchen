"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import BreadcrumbSteps from "@/components/BreadcrumbSteps";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Tag,
  Check,
  Info,
} from "lucide-react";

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    deliveryFee,
    discount,
    voucherCode,
    applyVoucher,
    removeVoucher,
    grandTotal,
    totalItemsCount,
  } = useCart();

  const [inputVoucher, setInputVoucher] = useState("");
  const [voucherError, setVoucherError] = useState("");

  const handleApplyVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    setVoucherError("");
    if (!inputVoucher.trim()) return;

    const result = applyVoucher(inputVoucher);
    if (!result.success) {
      setVoucherError(result.message);
    } else {
      setInputVoucher("");
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ padding: "60px 0 100px" }}>
        <div className="container">
          <BreadcrumbSteps currentStep={1} />

          <div
            style={{
              maxWidth: 520,
              margin: "40px auto 0",
              textAlign: "center",
              backgroundColor: "#FFFFFF",
              borderRadius: "var(--radius-xl)",
              padding: "50px 32px",
              boxShadow: "var(--shadow-card)",
              border: "1px solid var(--color-border)",
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                backgroundColor: "var(--color-primary-light)",
                color: "var(--color-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
              }}
            >
              <ShoppingBag size={32} />
            </div>

            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: 28,
                marginBottom: 10,
                color: "var(--color-dark)",
              }}
            >
              Keranjang Anda Masih Kosong
            </h2>
            <p
              style={{
                color: "var(--color-muted)",
                fontSize: 14.5,
                lineHeight: 1.6,
                marginBottom: 28,
              }}
            >
              Belum ada hidangan lezat yang ditambahkan. Yuk, jelajahi pilihan risol mayo,
              kue, tumpeng mini, atau hampers istimewa dari dapur kami!
            </p>

            <Link href="/menu" className="btn btn-primary btn-lg">
              <span>Mulai Belanja</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px 0 90px" }}>
      <div className="container">
        {/* Step Breadcrumbs */}
        <BreadcrumbSteps currentStep={1} />

        {/* Page Title & Subtitle from Figma */}
        <div style={{ marginBottom: 28 }}>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 36,
              color: "var(--color-dark)",
              marginBottom: 6,
            }}
          >
            Your good-food basket
          </h1>
          <p style={{ color: "var(--color-muted)", fontSize: 15 }}>
            A little joy, ready to be shared. ({totalItemsCount} produk dalam keranjang)
          </p>
        </div>

        {/* Notice alert banner from Figma */}
        <div className="order-notice-box">
          <Info size={20} style={{ flexShrink: 0 }} />
          <span>
            <strong>Freshly made, thoughtfully packed.</strong> Pesanan Anda dipersiapkan
            fresh dan akan segera diverifikasi oleh tim dapur Uno Kitchen via WhatsApp.
          </span>
        </div>

        {/* Two-Column Grid: Items & Order Summary */}
        <div className="order-layout-grid">
          {/* Left Column: Items Table */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--color-dark)" }}>
                Pilihan Menu Anda
              </h2>
              <span style={{ fontSize: 13, color: "var(--color-muted)" }}>
                {cart.length} jenis item
              </span>
            </div>

            <div className="cart-items-table">
              {cart.map((ci) => {
                const itemTotal = ci.item.price * ci.quantity;

                return (
                  <div key={ci.item.id} className="cart-item-row">
                    {/* Thumbnail */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ci.item.image}
                      alt={ci.item.name}
                      className="cart-thumb"
                    />

                    {/* Info */}
                    <div className="cart-item-info">
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          textTransform: "uppercase",
                          color: "var(--color-primary)",
                          letterSpacing: 0.5,
                        }}
                      >
                        {ci.item.category}
                      </span>
                      <h3 className="cart-item-title">{ci.item.name}</h3>
                      <div className="cart-item-price">
                        Rp {ci.item.price.toLocaleString("id-ID")}
                        {ci.item.portionNote && (
                          <span style={{ color: "var(--color-muted)", fontWeight: 400, marginLeft: 6, fontSize: 12 }}>
                            ({ci.item.portionNote})
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Stepper, Subtotal, Delete */}
                    <div className="cart-item-controls">
                      <div className="quantity-stepper">
                        <button
                          onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)}
                          className="stepper-btn"
                          aria-label="Kurangi jumlah"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="stepper-value">{ci.quantity}</span>
                        <button
                          onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)}
                          className="stepper-btn"
                          aria-label="Tambah jumlah"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div
                        style={{
                          minWidth: 90,
                          textAlign: "right",
                          fontWeight: 700,
                          fontSize: 14,
                          color: "var(--color-dark)",
                        }}
                      >
                        Rp {itemTotal.toLocaleString("id-ID")}
                      </div>

                      <button
                        onClick={() => removeFromCart(ci.item.id)}
                        className="item-delete-btn"
                        title="Hapus dari keranjang"
                        aria-label={`Hapus ${ci.item.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 24,
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <Link
                href="/menu"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--color-muted)",
                }}
              >
                <ArrowLeft size={16} />
                <span>Continue shopping</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div>
            <div className="order-summary-card">
              <h2 className="summary-title">Order summary</h2>

              <div className="summary-row">
                <span>Product subtotal</span>
                <span style={{ fontWeight: 600, color: "var(--color-dark)" }}>
                  Rp {subtotal.toLocaleString("id-ID")}
                </span>
              </div>

              <div className="summary-row">
                <span>Delivery fee</span>
                <span style={{ color: "var(--color-muted)", fontSize: 13 }}>
                  Dihitung di checkout
                </span>
              </div>

              {discount > 0 && (
                <div className="summary-row" style={{ color: "#10B981" }}>
                  <span>Diskon Voucher ({voucherCode})</span>
                  <span style={{ fontWeight: 600 }}>
                    -Rp {discount.toLocaleString("id-ID")}
                  </span>
                </div>
              )}

              {/* Voucher Code Form */}
              <div style={{ margin: "16px 0", paddingTop: 16, borderTop: "1px dashed #E0D3C5" }}>
                {voucherCode ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      backgroundColor: "#E8F5E9",
                      padding: "10px 14px",
                      borderRadius: "var(--radius-md)",
                      fontSize: 13,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#2E7D32" }}>
                      <Check size={16} />
                      <span>Voucher <strong>{voucherCode}</strong> aktif</span>
                    </div>
                    <button
                      onClick={removeVoucher}
                      style={{ color: "#D32F2F", fontSize: 12, fontWeight: 700 }}
                    >
                      Hapus
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyVoucher}>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input
                        type="text"
                        placeholder="Kode voucher (contoh: MNOHEMAT)"
                        value={inputVoucher}
                        onChange={(e) => setInputVoucher(e.target.value)}
                        className="form-input"
                        style={{ padding: "10px 14px", fontSize: 13 }}
                      />
                      <button
                        type="submit"
                        className="btn btn-outline btn-sm"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        Terapkan
                      </button>
                    </div>
                    {voucherError && (
                      <span className="error-hint" style={{ marginTop: 6 }}>
                        {voucherError}
                      </span>
                    )}
                  </form>
                )}
              </div>

              <div className="summary-row total-row">
                <span>Grand total</span>
                <span className="total-amount">
                  Rp {grandTotal.toLocaleString("id-ID")}
                </span>
              </div>

              <div style={{ marginTop: 24 }}>
                <Link
                  href="/checkout"
                  className="btn btn-primary btn-full btn-lg"
                  style={{ gap: 8 }}
                >
                  <span>Proceed to checkout</span>
                  <ArrowRight size={18} />
                </Link>
              </div>

              <p
                style={{
                  fontSize: 12,
                  color: "var(--color-muted)",
                  textAlign: "center",
                  marginTop: 14,
                  lineHeight: 1.5,
                }}
              >
                Pilihan alamat dan jadwal pengiriman diisi pada tahap berikutnya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

