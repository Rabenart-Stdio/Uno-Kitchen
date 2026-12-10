"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import BreadcrumbSteps from "@/components/BreadcrumbSteps";
import { SITE_CONFIG } from "@/config/site";
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Clock,
  FileText,
  Truck,
  Store,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    checkoutData,
    updateCheckoutData,
    subtotal,
    deliveryFee,
    discount,
    grandTotal,
    voucherCode,
  } = useCart();

  const [formData, setFormData] = useState({
    fullName: checkoutData.fullName || "",
    whatsappNumber: checkoutData.whatsappNumber || "",
    email: checkoutData.email || "",
    deliveryMethod: checkoutData.deliveryMethod || "delivery",
    address: checkoutData.address || "",
    cityPostalCode: checkoutData.cityPostalCode || "Surabaya, Jawa Timur",
    preferredDate: checkoutData.preferredDate || "",
    preferredTime: checkoutData.preferredTime || "11:00 - 13:00",
    additionalNotes: checkoutData.additionalNotes || "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Set default date to today or tomorrow if not set
  useEffect(() => {
    if (!formData.preferredDate) {
      const today = new Date().toISOString().split("T")[0];
      setFormData((prev) => ({ ...prev, preferredDate: today }));
    }
  }, [formData.preferredDate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    updateCheckoutData({ [name]: value });
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleDeliveryMethodChange = (method: "delivery" | "pickup") => {
    setFormData((prev) => ({ ...prev, deliveryMethod: method }));
    updateCheckoutData({ deliveryMethod: method });
    if (method === "pickup" && errors.address) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.address;
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Nama lengkap wajib diisi.";
    }

    const cleanPhone = formData.whatsappNumber.replace(/[^0-9]/g, "");
    if (!formData.whatsappNumber.trim()) {
      newErrors.whatsappNumber = "Nomor WhatsApp wajib diisi.";
    } else if (cleanPhone.length < 9) {
      newErrors.whatsappNumber = "Nomor WhatsApp minimal 9 digit.";
    }

    if (formData.deliveryMethod === "delivery") {
      if (!formData.address.trim()) {
        newErrors.address = "Alamat lengkap pengiriman wajib diisi untuk delivery.";
      }
      if (!formData.cityPostalCode.trim()) {
        newErrors.cityPostalCode = "Kota dan kode pos wajib diisi.";
      }
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = "Pilih tanggal pengiriman/pengambilan.";
    }

    if (!formData.preferredTime) {
      newErrors.preferredTime = "Pilih estimasi waktu pengiriman/pengambilan.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      // Scroll to top of form or first error
      window.scrollTo({ top: 150, behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);
    updateCheckoutData(formData);

    // Navigate to preview page
    router.push("/order-preview");
  };

  if (cart.length === 0) {
    return (
      <div style={{ padding: "60px 0 100px" }}>
        <div className="container">
          <BreadcrumbSteps currentStep={2} />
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
              Keranjang Anda masih kosong. Silakan pilih menu terlebih dahulu.
            </p>
            <Link href="/menu" className="btn btn-primary">
              Lihat Menu
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Minimum date for picker is today
  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div style={{ padding: "40px 0 90px" }}>
      <div className="container">
        {/* Step Breadcrumbs */}
        <BreadcrumbSteps currentStep={2} />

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
            Almost ready to share something delicious.
          </h1>
          <p style={{ color: "var(--color-muted)", fontSize: 15 }}>
            Lengkapi data pemesanan di bawah ini untuk verifikasi dapur dan pengiriman.
          </p>
        </div>

        {/* Checkout Grid: Form & Order Summary */}
        <div className="order-layout-grid">
          {/* Left Column: Form */}
          <div>
            <form onSubmit={handleSubmit}>
              {/* SECTION 1: Customer Information */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "var(--radius-lg)",
                  padding: "28px",
                  border: "1px solid var(--color-border)",
                  boxShadow: "var(--shadow-card)",
                  marginBottom: 24,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      backgroundColor: "var(--color-primary-light)",
                      color: "var(--color-primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    1
                  </div>
                  <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--color-dark)" }}>
                    Customer Information
                  </h2>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="fullName">
                    Full Name <span className="required">*</span>
                  </label>
                  <div style={{ position: "relative" }}>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="Contoh: Nadia Putri"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={`form-input ${errors.fullName ? "error" : ""}`}
                    />
                  </div>
                  {errors.fullName && <span className="error-hint">{errors.fullName}</span>}
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: 16,
                  }}
                >
                  <div className="form-group">
                    <label className="form-label" htmlFor="whatsappNumber">
                      WhatsApp Number <span className="required">*</span>
                    </label>
                    <input
                      id="whatsappNumber"
                      name="whatsappNumber"
                      type="tel"
                      placeholder="Contoh: 081234567890"
                      value={formData.whatsappNumber}
                      onChange={handleChange}
                      className={`form-input ${errors.whatsappNumber ? "error" : ""}`}
                    />
                    <span style={{ fontSize: 11.5, color: "var(--color-muted)", marginTop: 4, display: "block" }}>
                      Nomor yang aktif untuk menerima konfirmasi pesanan via WhatsApp.
                    </span>
                    {errors.whatsappNumber && (
                      <span className="error-hint">{errors.whatsappNumber}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">
                      Email Address <span style={{ color: "var(--color-muted)", fontWeight: 400 }}>(Optional)</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="nama@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: Delivery Details */}
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "var(--radius-lg)",
                  padding: "28px",
                  border: "1px solid var(--color-border)",
                  boxShadow: "var(--shadow-card)",
                  marginBottom: 28,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      backgroundColor: "var(--color-primary-light)",
                      color: "var(--color-primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    2
                  </div>
                  <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--color-dark)" }}>
                    Delivery Details
                  </h2>
                </div>

                {/* Delivery Method Toggle from Figma */}
                <div className="form-group">
                  <label className="form-label">Metode Pengiriman</label>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 12,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleDeliveryMethodChange("delivery")}
                      style={{
                        padding: "14px 16px",
                        borderRadius: "var(--radius-md)",
                        border: `2px solid ${
                          formData.deliveryMethod === "delivery"
                            ? "var(--color-primary)"
                            : "var(--color-border)"
                        }`,
                        backgroundColor:
                          formData.deliveryMethod === "delivery"
                            ? "var(--color-primary-light)"
                            : "#FFFFFF",
                        color:
                          formData.deliveryMethod === "delivery"
                            ? "var(--color-primary)"
                            : "var(--color-dark)",
                        fontWeight: 700,
                        fontSize: 14,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        transition: "all 0.2s ease",
                      }}
                    >
                      <Truck size={18} />
                      <span>Delivery (Diantar)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeliveryMethodChange("pickup")}
                      style={{
                        padding: "14px 16px",
                        borderRadius: "var(--radius-md)",
                        border: `2px solid ${
                          formData.deliveryMethod === "pickup"
                            ? "var(--color-primary)"
                            : "var(--color-border)"
                        }`,
                        backgroundColor:
                          formData.deliveryMethod === "pickup"
                            ? "var(--color-primary-light)"
                            : "#FFFFFF",
                        color:
                          formData.deliveryMethod === "pickup"
                            ? "var(--color-primary)"
                            : "var(--color-dark)",
                        fontWeight: 700,
                        fontSize: 14,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        transition: "all 0.2s ease",
                      }}
                    >
                      <Store size={18} />
                      <span>Self Pickup (Ambil)</span>
                    </button>
                  </div>
                </div>

                {/* Conditional Address Fields */}
                {formData.deliveryMethod === "delivery" ? (
                  <>
                    <div className="form-group">
                      <label className="form-label" htmlFor="address">
                        Complete Delivery Address <span className="required">*</span>
                      </label>
                      <textarea
                        id="address"
                        name="address"
                        rows={3}
                        placeholder="Nama jalan, nomor rumah, RT/RW, patokan atau nama gedung..."
                        value={formData.address}
                        onChange={handleChange}
                        className={`form-textarea ${errors.address ? "error" : ""}`}
                      />
                      {errors.address && <span className="error-hint">{errors.address}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="cityPostalCode">
                        Kota & Kode Pos <span className="required">*</span>
                      </label>
                      <input
                        id="cityPostalCode"
                        name="cityPostalCode"
                        type="text"
                        placeholder="Contoh: Surabaya Selatan, 60241"
                        value={formData.cityPostalCode}
                        onChange={handleChange}
                        className={`form-input ${errors.cityPostalCode ? "error" : ""}`}
                      />
                      {errors.cityPostalCode && (
                        <span className="error-hint">{errors.cityPostalCode}</span>
                      )}
                    </div>
                  </>
                ) : (
                  <div
                    style={{
                      backgroundColor: "#F5EFE6",
                      borderRadius: "var(--radius-md)",
                      padding: "16px",
                      marginBottom: 20,
                      border: "1px solid #E8DECF",
                      fontSize: 13.5,
                      color: "var(--color-dark)",
                    }}
                  >
                    <strong>Lokasi Pengambilan Sendiri:</strong>
                    <p style={{ color: "var(--color-muted)", marginTop: 4 }}>
                      Dapur Uno Kitchen — {SITE_CONFIG.address}.<br />
                      Silakan datang sesuai tanggal & jam yang Anda tentukan di bawah.
                    </p>
                  </div>
                )}

                {/* Date & Time Pickers */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: 16,
                  }}
                >
                  <div className="form-group">
                    <label className="form-label" htmlFor="preferredDate">
                      Preferred Date <span className="required">*</span>
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      min={todayStr}
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className={`form-input ${errors.preferredDate ? "error" : ""}`}
                    />
                    {errors.preferredDate && (
                      <span className="error-hint">{errors.preferredDate}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="preferredTime">
                      Preferred Time Slot <span className="required">*</span>
                    </label>
                    <select
                      id="preferredTime"
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className={`form-select ${errors.preferredTime ? "error" : ""}`}
                    >
                      <option value="09:00 - 11:00">Pagi (09:00 - 11:00 WIB)</option>
                      <option value="11:00 - 13:00">Siang (11:00 - 13:00 WIB)</option>
                      <option value="13:00 - 15:00">Siang-Sore (13:00 - 15:00 WIB)</option>
                      <option value="15:00 - 17:00">Sore (15:00 - 17:00 WIB)</option>
                      <option value="17:00 - 19:00">Malam (17:00 - 19:00 WIB)</option>
                    </select>
                    {errors.preferredTime && (
                      <span className="error-hint">{errors.preferredTime}</span>
                    )}
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="additionalNotes">
                    Additional Notes <span style={{ color: "var(--color-muted)", fontWeight: 400 }}>(Optional)</span>
                  </label>
                  <textarea
                    id="additionalNotes"
                    name="additionalNotes"
                    rows={2}
                    placeholder="Contoh: Tolong sambal dipisah, pita hampers warna maroon, atau request ucapan kartu..."
                    value={formData.additionalNotes}
                    onChange={handleChange}
                    className="form-textarea"
                  />
                </div>
              </div>

              {/* Navigation buttons */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 16,
                }}
              >
                <Link
                  href="/cart"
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
                  <span>Back to basket</span>
                </Link>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={isSubmitting}
                >
                  <span>Lihat Preview WhatsApp</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Order Summary & What Happens Next */}
          <div>
            <div className="order-summary-card">
              <h2 className="summary-title">Your order</h2>

              {/* Product thumbnails list */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
                {cart.map((ci) => (
                  <div
                    key={ci.item.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={ci.item.image}
                        alt={ci.item.name}
                        style={{ width: 44, height: 44, borderRadius: 8, objectFit: "cover" }}
                      />
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--color-dark)" }}>
                          {ci.item.name}
                        </div>
                        <div style={{ fontSize: 12, color: "var(--color-muted)" }}>
                          {ci.quantity}x @ Rp {ci.item.price.toLocaleString("id-ID")}
                        </div>
                      </div>
                    </div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--color-dark)" }}>
                      Rp {(ci.item.price * ci.quantity).toLocaleString("id-ID")}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  borderTop: "1.5px dashed #DCCABE",
                  paddingTop: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div className="summary-row" style={{ marginBottom: 0 }}>
                  <span>Product subtotal</span>
                  <span style={{ fontWeight: 600, color: "var(--color-dark)" }}>
                    Rp {subtotal.toLocaleString("id-ID")}
                  </span>
                </div>

                <div className="summary-row" style={{ marginBottom: 0 }}>
                  <span>Delivery fee</span>
                  <span style={{ fontWeight: 600, color: "var(--color-dark)" }}>
                    {formData.deliveryMethod === "pickup"
                      ? "Rp 0 (Pickup)"
                      : deliveryFee === 0 && subtotal >= SITE_CONFIG.freeDeliveryThreshold
                      ? "Gratis Ongkir"
                      : `Rp ${deliveryFee.toLocaleString("id-ID")}`}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="summary-row" style={{ marginBottom: 0, color: "#10B981" }}>
                    <span>Diskon Voucher ({voucherCode})</span>
                    <span style={{ fontWeight: 600 }}>
                      -Rp {discount.toLocaleString("id-ID")}
                    </span>
                  </div>
                )}

                <div className="summary-row total-row" style={{ marginTop: 8 }}>
                  <span>Grand total</span>
                  <span className="total-amount">
                    Rp {grandTotal.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>

              {/* What Happens Next Guide from Figma */}
              <div
                style={{
                  marginTop: 28,
                  paddingTop: 20,
                  borderTop: "1px solid #E8DECF",
                }}
              >
                <h4 style={{ fontSize: 13.5, fontWeight: 700, color: "var(--color-dark)", marginBottom: 12 }}>
                  What happens next?
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 12.5, color: "var(--color-muted)" }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{ color: "var(--color-primary)", fontWeight: 800 }}>01</span>
                    <span>Review your order draft message on the next preview screen.</span>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{ color: "var(--color-primary)", fontWeight: 800 }}>02</span>
                    <span>Click WhatsApp Checkout to open WhatsApp with your message pre-filled.</span>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{ color: "var(--color-primary)", fontWeight: 800 }}>03</span>
                    <span>Kitchen verifies availability and sends payment instructions.</span>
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

