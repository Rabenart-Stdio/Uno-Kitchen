"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { CartItem, MenuItem, CheckoutFormData, OrderSummary } from "@/types";
import { SITE_CONFIG } from "@/config/site";

interface ToastMessage {
  id: string;
  text: string;
  type?: "success" | "info" | "warning";
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItemsCount: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  voucherCode: string;
  applyVoucher: (code: string) => { success: boolean; message: string };
  removeVoucher: () => void;
  grandTotal: number;
  checkoutData: CheckoutFormData;
  updateCheckoutData: (data: Partial<CheckoutFormData>) => void;
  generateWhatsAppUrl: () => string;
  generateWhatsAppMessage: () => string;
  getOrderSummary: () => OrderSummary;
  toasts: ToastMessage[];
  showToast: (text: string, type?: "success" | "info" | "warning") => void;
  removeToast: (id: string) => void;
}

const defaultCheckoutData: CheckoutFormData = {
  fullName: "",
  whatsappNumber: "",
  email: "",
  deliveryMethod: "delivery",
  address: "",
  cityPostalCode: "Surabaya, Jawa Timur",
  preferredDate: "",
  preferredTime: "10:00 - 12:00",
  additionalNotes: "",
  voucherCode: "",
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "uno_kitchen_cart_v1";
const CHECKOUT_STORAGE_KEY = "uno_kitchen_checkout_v1";
const VOUCHER_STORAGE_KEY = "uno_kitchen_voucher_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutData, setCheckoutData] = useState<CheckoutFormData>(defaultCheckoutData);
  const [voucherCode, setVoucherCode] = useState<string>("");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCart(parsed);
        }
      }

      const savedCheckout = localStorage.getItem(CHECKOUT_STORAGE_KEY);
      if (savedCheckout) {
        setCheckoutData(JSON.parse(savedCheckout));
      }

      const savedVoucher = localStorage.getItem(VOUCHER_STORAGE_KEY);
      if (savedVoucher) {
        setVoucherCode(savedVoucher);
      }
    } catch (e) {
      console.error("Failed to load from LocalStorage", e);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Save cart to LocalStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart to LocalStorage", e);
    }
  }, [cart, isHydrated]);

  // Save checkout data to LocalStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(checkoutData));
    } catch (e) {
      console.error("Failed to save checkout to LocalStorage", e);
    }
  }, [checkoutData, isHydrated]);

  // Save voucher to LocalStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      if (voucherCode) {
        localStorage.setItem(VOUCHER_STORAGE_KEY, voucherCode);
      } else {
        localStorage.removeItem(VOUCHER_STORAGE_KEY);
      }
    } catch (e) {
      console.error("Failed to save voucher to LocalStorage", e);
    }
  }, [voucherCode, isHydrated]);

  const showToast = (text: string, type: "success" | "info" | "warning" = "success") => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (item: MenuItem, quantity: number = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.item.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      } else {
        return [...prev, { item, quantity }];
      }
    });
    showToast(`"${item.name}" berhasil ditambahkan ke keranjang!`, "success");
  };

  const removeFromCart = (itemId: string) => {
    const itemToRemove = cart.find((c) => c.item.id === itemId);
    setCart((prev) => prev.filter((ci) => ci.item.id !== itemId));
    if (itemToRemove) {
      showToast(`"${itemToRemove.item.name}" dihapus dari keranjang.`, "info");
    }
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((ci) => (ci.item.id === itemId ? { ...ci, quantity } : ci))
    );
  };

  const clearCart = () => {
    setCart([]);
    setVoucherCode("");
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
      localStorage.removeItem(VOUCHER_STORAGE_KEY);
    } catch (e) {
      console.error(e);
    }
  };

  const updateCheckoutData = (data: Partial<CheckoutFormData>) => {
    setCheckoutData((prev) => ({ ...prev, ...data }));
  };

  // Calculations
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);

  // Delivery fee logic: 0 if self pickup, or free if above threshold, else default fee
  const deliveryFee =
    checkoutData.deliveryMethod === "pickup"
      ? 0
      : subtotal >= SITE_CONFIG.freeDeliveryThreshold || subtotal === 0
      ? 0
      : SITE_CONFIG.defaultDeliveryFee;

  // Voucher discount
  const activeVoucher = SITE_CONFIG.vouchers[voucherCode.toUpperCase()];
  const discount =
    activeVoucher && subtotal >= activeVoucher.minOrder ? activeVoucher.discount : 0;

  const grandTotal = Math.max(0, subtotal + deliveryFee - discount);

  const applyVoucher = (code: string) => {
    const clean = code.trim().toUpperCase();
    const voucher = SITE_CONFIG.vouchers[clean];
    if (!voucher) {
      return { success: false, message: "Kode voucher tidak ditemukan atau tidak valid." };
    }
    if (subtotal < voucher.minOrder) {
      return {
        success: false,
        message: `Minimal pemesanan untuk voucher ini adalah Rp ${voucher.minOrder.toLocaleString("id-ID")}`,
      };
    }
    setVoucherCode(clean);
    updateCheckoutData({ voucherCode: clean });
    showToast(`Voucher ${clean} berhasil digunakan! Hemat Rp ${voucher.discount.toLocaleString("id-ID")}`, "success");
    return { success: true, message: `Voucher hemat Rp ${voucher.discount.toLocaleString("id-ID")} berhasil dipakai!` };
  };

  const removeVoucher = () => {
    setVoucherCode("");
    updateCheckoutData({ voucherCode: "" });
    showToast("Voucher telah dihapus.", "info");
  };

  const getOrderSummary = (): OrderSummary => {
    return {
      items: cart,
      subtotal,
      deliveryFee,
      discount,
      voucherApplied: voucherCode,
      grandTotal,
      customerData: checkoutData,
    };
  };

  const generateWhatsAppMessage = (): string => {
    const formattedSubtotal = `Rp ${subtotal.toLocaleString("id-ID")}`;
    const formattedDelivery =
      checkoutData.deliveryMethod === "pickup"
        ? "Rp 0 (Self Pickup)"
        : deliveryFee === 0 && subtotal >= SITE_CONFIG.freeDeliveryThreshold
        ? "Rp 0 (Gratis Ongkir)"
        : `Rp ${deliveryFee.toLocaleString("id-ID")}`;
    const formattedDiscount = `Rp ${discount.toLocaleString("id-ID")}`;
    const formattedTotal = `Rp ${grandTotal.toLocaleString("id-ID")}`;

    const itemsText = cart
      .map((ci, index) => {
        return `${index + 1}. ${ci.item.name}\n   Jumlah: ${ci.quantity}x\n   Harga: Rp ${(
          ci.item.price * ci.quantity
        ).toLocaleString("id-ID")}`;
      })
      .join("\n\n");

    const methodText =
      checkoutData.deliveryMethod === "delivery"
        ? "🛵 Delivery (Antar ke Alamat)"
        : "🏪 Self Pickup (Ambil Sendiri di Dapur)";

    const addressText =
      checkoutData.deliveryMethod === "delivery"
        ? `${checkoutData.address || "-"}, ${checkoutData.cityPostalCode || ""}`
        : "Ambil langsung di Dapur Uno Kitchen (Surabaya Selatan)";

    const dateText = checkoutData.preferredDate || "Segera / Hari ini";
    const timeText = checkoutData.preferredTime || "10:00 - 12:00 WIB";
    const notesText = checkoutData.additionalNotes.trim()
      ? checkoutData.additionalNotes.trim()
      : "-";

    const customerLines = [
      `Nama: ${checkoutData.fullName || "-"}`,
      `WhatsApp: ${checkoutData.whatsappNumber || "-"}`,
    ];
    if (checkoutData.email?.trim()) {
      customerLines.push(`Email: ${checkoutData.email.trim()}`);
    }

    return `Halo Uno Kitchen! Saya ingin melakukan pemesanan.

*DETAIL PELANGGAN*
${customerLines.join("\n")}

*DETAIL PESANAN*
${itemsText}

*INFORMASI PENGIRIMAN*
Metode: ${methodText}
Alamat: ${addressText}
Tanggal: ${dateText}
Waktu: ${timeText}

*RINGKASAN PEMBAYARAN*
Subtotal: ${formattedSubtotal}
Delivery Fee: ${formattedDelivery}
Discount: ${formattedDiscount}
TOTAL: ${formattedTotal}

Catatan:
${notesText}

Mohon konfirmasi ketersediaan pesanan saya. Terima kasih!`;
  };

  const generateWhatsAppUrl = (): string => {
    const message = generateWhatsAppMessage();
    const encoded = encodeURIComponent(message);
    const adminPhone = SITE_CONFIG.adminWhatsApp.replace(/[^0-9]/g, "");
    return `https://wa.me/${adminPhone}?text=${encoded}`;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItemsCount,
        subtotal,
        deliveryFee,
        discount,
        voucherCode,
        applyVoucher,
        removeVoucher,
        grandTotal,
        checkoutData,
        updateCheckoutData,
        generateWhatsAppUrl,
        generateWhatsAppMessage,
        getOrderSummary,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

