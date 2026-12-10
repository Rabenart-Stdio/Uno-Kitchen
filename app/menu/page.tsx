"use client";

import React, { useState, useMemo } from "react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { CategoryType } from "@/types";
import ProductCard from "@/components/ProductCard";
import { Search, Sparkles } from "lucide-react";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | "All">("Snack");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const categoryDescriptions: Record<CategoryType, string> = {
    Snack: "Kreasi camilan gurih istimewa seperti Siomay Dimsum Tower Cake untuk perayaan spesial dan kumpul bersama.",
    "Side Dish": "Sajian tumpeng tampah kuning komplit, tumpeng mini bento, dan aneka paket rice box catering lezat.",
    Hampers: "Hantaran toples kue kering butter premium Idul Fitri dan aneka pudding gift box hias berpita elegan.",
    Cake: "Aneka kreasi kue ulang tahun custom tema, tart cantik, dan Big Fruit Salad kaya keju melimpah.",
  };

  return (
    <div style={{ padding: "40px 0 80px" }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 36px" }}>
          <div className="badge badge-maroon" style={{ marginBottom: 12 }}>
            <Sparkles size={13} />
            <span>Koleksi Hidangan Spesial</span>
          </div>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 42,
              marginBottom: 12,
              color: "var(--color-dark)",
            }}
          >
            Our Menu
          </h1>
          <p style={{ color: "var(--color-muted)", fontSize: 16, lineHeight: 1.6 }}>
            Discover our delicious selection, thoughtfully made for every occasion.
            Pilih hidangan favorit Anda dan pesan dengan mudah via WhatsApp.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            marginBottom: 36,
          }}
        >
          {/* Search Box */}
          <div style={{ maxWidth: 460, margin: "0 auto", width: "100%", position: "relative" }}>
            <Search
              size={18}
              color="var(--color-muted)"
              style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)" }}
            />
            <input
              type="text"
              placeholder="Cari Risol Mayo, Tumpeng Mini, Cookies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input"
              style={{ paddingLeft: 46, borderRadius: "var(--radius-pill)" }}
            />
          </div>

          {/* Category Tabs (Without page reload) */}
          <div className="category-tabs-wrapper" style={{ justifyContent: "center" }}>
            <button
              onClick={() => setSelectedCategory("All")}
              className={`category-tab-btn ${selectedCategory === "All" ? "active" : ""}`}
            >
              Semua Menu
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`category-tab-btn ${selectedCategory === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Active Category Header Banner */}
        {selectedCategory !== "All" && (
          <div
            style={{
              backgroundColor: "#FAF4EB",
              borderRadius: "var(--radius-lg)",
              padding: "24px 28px",
              marginBottom: 32,
              border: "1px solid #EADDCE",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 24,
                  color: "var(--color-dark)",
                  marginBottom: 4,
                }}
              >
                {selectedCategory}
              </h2>
              <p style={{ color: "var(--color-muted)", fontSize: 13.5, maxWidth: 640 }}>
                {categoryDescriptions[selectedCategory]}
              </p>
            </div>
            <span className="badge badge-maroon">
              {filteredItems.length} Pilihan Menu
            </span>
          </div>
        )}

        {/* Products Grid */}
        {filteredItems.length > 0 ? (
          <div className="products-grid">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              backgroundColor: "#FFFFFF",
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--color-border)",
            }}
          >
            <p style={{ fontSize: 16, color: "var(--color-muted)", marginBottom: 16 }}>
              Tidak ditemukan menu dengan kata kunci &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="btn btn-primary btn-sm"
            >
              Reset Pencarian
            </button>
          </div>
        )}

        {/* Bottom Notice Banner as seen in Figma */}
        <div
          style={{
            marginTop: 60,
            textAlign: "center",
            padding: "24px 20px",
            borderTop: "1px solid var(--color-border)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 18,
              color: "var(--color-dark)",
              marginBottom: 6,
            }}
          >
            Good food, made for your moments.
          </p>
          <p style={{ color: "var(--color-muted)", fontSize: 13 }}>
            Made with passion. Shared with love. Hubungi WhatsApp dapur kami untuk pesanan khusus katering dalam jumlah besar.
          </p>
        </div>
      </div>
    </div>
  );
}

