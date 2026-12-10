"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, ShoppingCart, Menu as MenuIcon, X, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function Navbar() {
  const pathname = usePathname();
  const { totalItemsCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerClass = !isHome || isScrolled ? "site-header-sticky" : "site-header-overlay";
  const linkClass = !isHome || isScrolled ? "nav-link-dark" : "nav-link-white";

  return (
    <header className={headerClass}>
      <div className="container">
        <div className="nav-figma-grid">
          {/* Left Links (Figma Layout) */}
          <nav className="nav-figma-left" aria-label="Left Navigation">
            <Link href="/#about" className={linkClass}>
              About Us
            </Link>
            <Link href="/menu" className={linkClass}>
              Our Menu
            </Link>
          </nav>

          {/* Center: Uno Kitchen Logo (Figma) */}
          <div className="nav-figma-center">
            <Link href="/" style={{ display: "flex", alignItems: "center" }} aria-label="Uno Kitchen Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-transparent.png"
                alt="Uno Kitchen"
                className="brand-logo-transparent"
              />
            </Link>
          </div>

          {/* Right Links & Action Buttons (Figma Layout) */}
          <div className="nav-figma-right">
            <Link href="/#contact" className={linkClass} style={{ display: "inline-block" }}>
              Contact
            </Link>

            <a
              href={`https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=${encodeURIComponent(
                "Halo Uno Kitchen! Saya ingin memesan makanan."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              style={{
                gap: 6,
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: 0.8,
                padding: "8px 18px",
              }}
            >
              <ShoppingCart size={14} />
              <span>ORDER NOW</span>
              <ArrowRight size={14} />
            </a>

            <Link
              href="/cart"
              className={`cart-button-pill ${pathname === "/cart" ? "active" : ""}`}
              aria-label={`Keranjang: ${totalItemsCount} produk`}
            >
              <ShoppingBag size={15} color="var(--color-primary)" />
              <span className="cart-badge">{totalItemsCount}</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-toggle"
              style={{ color: !isHome || isScrolled ? "var(--color-dark)" : "#FFFFFF" }}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer animate-fade-in">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            style={{ fontSize: 15, fontWeight: 700, padding: "8px 0" }}
          >
            HOME
          </Link>
          <Link
            href="/#about"
            onClick={() => setMobileMenuOpen(false)}
            style={{ fontSize: 15, fontWeight: 700, padding: "8px 0" }}
          >
            ABOUT US
          </Link>
          <Link
            href="/menu"
            onClick={() => setMobileMenuOpen(false)}
            style={{ fontSize: 15, fontWeight: 700, padding: "8px 0" }}
          >
            OUR MENU
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            style={{ fontSize: 15, fontWeight: 700, padding: "8px 0" }}
          >
            CONTACT
          </Link>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
            <a
              href={`https://wa.me/${SITE_CONFIG.adminWhatsApp}?text=${encodeURIComponent(
                "Halo Uno Kitchen! Saya ingin memesan makanan."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-primary btn-full"
            >
              <ShoppingCart size={16} />
              <span>ORDER NOW</span>
            </a>
            <Link
              href="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-outline btn-full"
            >
              <ShoppingBag size={16} />
              <span>Lihat Keranjang ({totalItemsCount})</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
