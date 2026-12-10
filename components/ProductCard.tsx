"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MenuItem } from "@/types";
import { useCart } from "@/context/CartContext";
import { Plus, Check } from "lucide-react";

interface ProductCardProps {
  item: MenuItem;
}

export default function ProductCard({ item }: ProductCardProps) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToCart(item, 1);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1200);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        {/* We use standard img or Next Image. Using standard img with proper loading attribute ensures Unsplash images load without domain whitelist issues */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.name}
          className="product-image"
          loading="lazy"
        />
        {item.badge && <span className="product-badge-overlay">{item.badge}</span>}
      </div>

      <div className="product-body">
        <h3 className="product-name">{item.name}</h3>
        {item.portionNote && (
          <span
            style={{
              fontSize: 11.5,
              color: "var(--color-primary)",
              fontWeight: 600,
              marginBottom: 4,
            }}
          >
            {item.portionNote}
          </span>
        )}
        <p className="product-desc">{item.description}</p>

        <div className="product-footer">
          <div>
            <span style={{ fontSize: 11, color: "var(--color-muted)", display: "block" }}>
              Harga
            </span>
            <span className="product-price">
              Rp {item.price.toLocaleString("id-ID")}
            </span>
          </div>

          <button
            onClick={handleAdd}
            className={`btn btn-sm ${justAdded ? "btn-outline" : "btn-primary"}`}
            style={{
              padding: "8px 14px",
              borderRadius: "var(--radius-pill)",
              transition: "all 0.2s ease",
            }}
            aria-label={`Tambah ${item.name} ke keranjang`}
          >
            {justAdded ? (
              <>
                <Check size={14} color="var(--color-primary)" />
                <span style={{ color: "var(--color-primary)" }}>Ditambah</span>
              </>
            ) : (
              <>
                <Plus size={14} />
                <span>+ Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

