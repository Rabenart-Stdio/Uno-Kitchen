"use client";

import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="site-footer-black">
      <div className="container">
        <div className="footer-four-cols">
          {/* Kolom 1: Brand & Social */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-transparent.png"
                alt="Uno Kitchen"
                className="brand-logo-transparent"
                style={{
                  width: 78,
                  height: 78,
                  objectFit: "contain",
                }}
              />
            </div>
            <p
              style={{
                fontSize: 13,
                color: "#9E9790",
                lineHeight: 1.7,
                maxWidth: 290,
                marginBottom: 20,
              }}
            >
              Bringing delicious flavors and memorable moments through food made with passion.
            </p>

            {/* Social media icons: Instagram, TikTok, Facebook */}
            <div className="footer-social-strip">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={SITE_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="TikTok"
              >
                <TikTokIcon size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="Facebook"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.adminWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="WhatsApp"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          {/* Kolom 2: Quick Links */}
          <div>
            <h4 className="footer-col-heading">Quick Links</h4>
            <ul className="footer-ul-links">
              <li>
                <Link href="/" className="footer-a-link">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="footer-a-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/menu" className="footer-a-link">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="footer-a-link">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Our Services */}
          <div>
            <h4 className="footer-col-heading">Our Services</h4>
            <ul className="footer-ul-links">
              <li className="footer-a-link">Food Catering</li>
              <li className="footer-a-link">Daily Meals</li>
              <li className="footer-a-link">Special Orders</li>
            </ul>
          </div>

          {/* Kolom 4: Contact Information */}
          <div>
            <h4 className="footer-col-heading">Contact Information</h4>
            <div className="footer-contact-item">
              <Phone size={15} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
              <div>
                <span style={{ display: "block", color: "#FFFFFF", fontWeight: 600 }}>WhatsApp</span>
                <a
                  href={`https://wa.me/${SITE_CONFIG.adminWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#25D366", display: "inline-flex", alignItems: "center", gap: 4 }}
                >
                  {SITE_CONFIG.formattedWhatsApp} <ExternalLink size={11} />
                </a>
              </div>
            </div>

            <div className="footer-contact-item">
              <InstagramIcon size={15} />
              <div style={{ marginLeft: 4 }}>
                <span style={{ display: "block", color: "#FFFFFF", fontWeight: 600 }}>Instagram</span>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#D6D1CC" }}
                >
                  {SITE_CONFIG.instagram}
                </a>
              </div>
            </div>

            <div className="footer-contact-item">
              <Mail size={15} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
              <div>
                <span style={{ display: "block", color: "#FFFFFF", fontWeight: 600 }}>Email</span>
                <span>{SITE_CONFIG.email}</span>
              </div>
            </div>

            <div className="footer-contact-item">
              <MapPin size={15} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: 3 }} />
              <div>
                <span style={{ display: "block", color: "#FFFFFF", fontWeight: 600 }}>Business Address</span>
                <span>{SITE_CONFIG.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bagian bawah persis deskripsi */}
        <div className="footer-bottom-copyright">
          <span>© 2026 Uno Kitchen. All Rights Reserved.</span>
          <span>Made with Passion, Served with Love.</span>
        </div>
      </div>
    </footer>
  );
}
