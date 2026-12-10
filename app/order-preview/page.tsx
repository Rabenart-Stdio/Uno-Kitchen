"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import BreadcrumbSteps from "@/components/BreadcrumbSteps";
import { SITE_CONFIG } from "@/config/site";
import {
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCheck,
  Copy,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Info,
} from "lucide-react";

export default function OrderPreviewPage() {
  const router = useRouter();
  const {
    cart,
    checkoutData,
    generateWhatsAppMessage,
    generateWhatsAppUrl,
    subtotal,
    deliveryFee,
    discount,
    grandTotal,
    showToast,
  } = useCart();

  const [copied, setCopied] = useState(false);
  const messageText = generateWhatsAppMessage();
  const whatsappUrl = generateWhatsAppUrl();

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(messageText);
    setCopied(true);
    showToast("Pesan WhatsApp berhasil disalin ke clipboard!", "info");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCheckoutWhatsApp = () => {
    // Open WhatsApp Click to Chat URL in new window/tab
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    showToast(
      "Membuka WhatsApp... Silakan tekan kirim di WhatsApp untuk menyelesaikan pesanan Anda!",
      "success"
    );
  };

  if (cart.length === 0) {
    return (
      <div style={{ padding: "60px 0 100px" }}>
        <div className="container">
          <BreadcrumbSteps currentStep={3} />
          <div
            style={{
              maxWidth: 500,
              margin: "40px auto",
              textAlign: "center",
              backgroundColor: "#FFFFFF",
              borderRadius: "var(--radius-xl)",
              padding: "40px 30px",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <p style={{ fontSize: 16, color: "var(--color-muted)", marginBottom: 20 }}>
              Keranjang kosong. Silakan pilih menu terlebih dahulu.
            </p>
            <Link href="/menu" className="btn btn-primary">
              Lihat Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Current time for WhatsApp chat bubble timestamp
  const now = new Date();
  const timeString = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div style={{ padding: "40px 0 90px" }}>
      <div className="container">
        {/* Step Breadcrumbs */}
        <BreadcrumbSteps currentStep={3} />

        {/* Page Title & Subtitle from Figma */}
        <div style={{ marginBottom: 32 }}>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 36,
              color: "var(--color-dark)",
              marginBottom: 6,
            }}
          >
            Your order, ready for WhatsApp.
          </h1>
          <p style={{ color: "var(--color-muted)", fontSize: 15 }}>
            One clear message, a personal confirmation from our kitchen.
          </p>
        </div>

        {/* Two-Column Layout from Figma */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 36,
            alignItems: "flex-start",
          }}
          className="preview-grid"
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: 36,
            }}
          >
            <style jsx>{`
              @media (min-width: 992px) {
                .preview-columns {
                  display: grid !important;
                  grid-template-columns: 1.15fr 0.85fr !important;
                  gap: 40px !important;
                }
              }
            `}</style>

            <div className="preview-columns" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {/* Left Column: WhatsApp Chat Preview Frame */}
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 12,
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--color-dark)" }}>
                    Preview Tampilan Chat WhatsApp
                  </span>
                  <button
                    onClick={handleCopyMessage}
                    className="btn btn-outline btn-sm"
                    style={{ padding: "5px 12px", fontSize: 12 }}
                  >
                    {copied ? (
                      <>
                        <Check size={14} color="#10B981" />
                        <span style={{ color: "#10B981" }}>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Salin Pesan</span>
                      </>
                    )}
                  </button>
                </div>

                {/* WhatsApp Smartphone Frame Mockup */}
                <div className="whatsapp-chat-device">
                  {/* WhatsApp Top Header */}
                  <div className="whatsapp-header-bar">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/logo.jpg"
                      alt="Uno Kitchen Admin"
                      className="whatsapp-avatar"
                    />
                    <div className="whatsapp-header-info">
                      <span className="whatsapp-name">Uno Kitchen</span>
                      <span className="whatsapp-status">
                        Online • WhatsApp Official Kitchen ({SITE_CONFIG.formattedWhatsApp})
                      </span>
                    </div>
                  </div>

                  {/* WhatsApp Chat Body */}
                  <div className="whatsapp-chat-body">
                    {/* WhatsApp Outgoing Message Bubble */}
                    <div className="whatsapp-bubble">
                      {messageText}
                      <div className="whatsapp-timestamp">
                        <span>{timeString}</span>
                        <CheckCheck size={14} color="#53BDEB" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Important notice about click to chat */}
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "var(--radius-md)",
                    padding: "16px 18px",
                    marginTop: 16,
                    border: "1px solid var(--color-border)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    fontSize: 12.5,
                    color: "var(--color-muted)",
                  }}
                >
                  <Info size={18} color="#3B82F6" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <strong style={{ color: "var(--color-dark)" }}>Catatan Pengiriman:</strong>
                    <p style={{ marginTop: 2 }}>
                      Menekan tombol <em>Checkout via WhatsApp</em> akan membuka aplikasi WhatsApp Anda
                      dengan draf pesanan yang sudah terisi rapi. Silakan tekan tombol <strong>Kirim (Send)</strong> di WhatsApp untuk menyelesaikan pemesanan Anda ke admin kami.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Step Guide & Action Panel */}
              <div>
                <div
                  style={{
                    backgroundColor: "#FAF4EB",
                    borderRadius: "var(--radius-xl)",
                    padding: "32px 28px",
                    border: "1px solid #EADDCE",
                    boxShadow: "var(--shadow-card)",
                  }}
                >
                  <div style={{ marginBottom: 24 }}>
                    <span className="section-eyebrow">Langkah Terakhir</span>
                    <h2
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: 24,
                        color: "var(--color-dark)",
                        marginBottom: 10,
                      }}
                    >
                      A personal touch, to the very last step.
                    </h2>
                    <p style={{ color: "var(--color-muted)", fontSize: 13.5, lineHeight: 1.6 }}>
                      Pesanan Anda akan langsung diproses oleh admin dapur Uno Kitchen dengan
                      layanan ramah dan personal.
                    </p>
                  </div>

                  {/* 3 Steps explanation from Figma */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                      marginBottom: 28,
                      backgroundColor: "#FFFFFF",
                      padding: "20px",
                      borderRadius: "var(--radius-md)",
                      border: "1px solid #ECE3D7",
                    }}
                  >
                    <div style={{ display: "flex", gap: 12 }}>
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: 13,
                          color: "var(--color-primary)",
                          width: 24,
                          flexShrink: 0,
                        }}
                      >
                        01
                      </span>
                      <div>
                        <strong style={{ fontSize: 13.5, color: "var(--color-dark)" }}>
                          Review your message
                        </strong>
                        <p style={{ fontSize: 12, color: "var(--color-muted)", marginTop: 2 }}>
                          Periksa kembali rincian menu, jumlah, alamat pengiriman, dan tanggal pesanan di layar preview.
                        </p>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 12 }}>
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: 13,
                          color: "var(--color-primary)",
                          width: 24,
                          flexShrink: 0,
                        }}
                      >
                        02
                      </span>
                      <div>
                        <strong style={{ fontSize: 13.5, color: "var(--color-dark)" }}>
                          Chat with our kitchen
                        </strong>
                        <p style={{ fontSize: 12, color: "var(--color-muted)", marginTop: 2 }}>
                          Klik tombol di bawah untuk membuka WhatsApp dengan pesan yang sudah siap dikirim.
                        </p>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 12 }}>
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: 13,
                          color: "var(--color-primary)",
                          width: 24,
                          flexShrink: 0,
                        }}
                      >
                        03
                      </span>
                      <div>
                        <strong style={{ fontSize: 13.5, color: "var(--color-dark)" }}>
                          Receive confirmation
                        </strong>
                        <p style={{ fontSize: 12, color: "var(--color-muted)", marginTop: 2 }}>
                          Admin dapur akan segera mengonfirmasi ketersediaan slot memasak & detail pembayaran transfer.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Estimated Total Highlight Box from Figma */}
                  <div
                    style={{
                      backgroundColor: "#E8F5E9",
                      border: "1px solid #C8E6C9",
                      borderRadius: "var(--radius-md)",
                      padding: "16px 20px",
                      marginBottom: 24,
                      textAlign: "center",
                    }}
                  >
                    <span style={{ fontSize: 12, color: "#2E7D32", fontWeight: 600, display: "block" }}>
                      ESTIMATED TOTAL PEMBAYARAN
                    </span>
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: 28,
                        fontWeight: 700,
                        color: "#1B5E20",
                        margin: "4px 0",
                      }}
                    >
                      Rp {grandTotal.toLocaleString("id-ID")}
                    </div>
                    <span style={{ fontSize: 11.5, color: "#388E3C" }}>
                      (Detail nomor rekening / QRIS pembayaran akan dikirim via chat WhatsApp)
                    </span>
                  </div>

                  {/* Primary WhatsApp Action Button */}
                  <button
                    onClick={handleCheckoutWhatsApp}
                    className="btn btn-whatsapp btn-full btn-lg"
                    style={{
                      padding: "16px 24px",
                      fontSize: 16,
                      boxShadow: "0 6px 20px rgba(37, 211, 102, 0.4)",
                      marginBottom: 14,
                    }}
                  >
                    <MessageCircle size={22} fill="#FFFFFF" color="#FFFFFF" />
                    <span>Checkout via WhatsApp</span>
                  </button>

                  {/* Secondary buttons */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, textAlign: "center" }}>
                    <Link
                      href="/checkout"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                        fontSize: 13.5,
                        fontWeight: 600,
                        color: "var(--color-primary)",
                        padding: "8px 0",
                      }}
                    >
                      <ArrowLeft size={14} />
                      <span>Edit Customer & Delivery Details</span>
                    </Link>

                    <Link
                      href="/menu"
                      style={{
                        fontSize: 13,
                        color: "var(--color-muted)",
                        padding: "4px 0",
                      }}
                    >
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

