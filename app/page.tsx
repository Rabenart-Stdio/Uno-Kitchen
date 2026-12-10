"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { PROMO_CARDS } from "@/data/promos";
import { RATING_STATS_FIGMA, CUSTOMER_REVIEWS_FIGMA } from "@/data/reviews";
import { Star, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export default function HomePage() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const reviews = CUSTOMER_REVIEWS_FIGMA;

  const goNext = useCallback(() => {
    setReviewIndex((i) => (i + 1) % reviews.length);
  }, [reviews.length]);

  const goPrev = () => {
    setReviewIndex((i) => (i - 1 + reviews.length) % reviews.length);
  };

  // Auto-rotate every 4 seconds
  useEffect(() => {
    const timer = setInterval(goNext, 4000);
    return () => clearInterval(timer);
  }, [goNext]);

  return (
    <div>
      {/* =========================================
          A. NAVBAR & HERO SECTION (FULL-WIDTH TANPA BORDER)
          ========================================= */}
      <section className="hero-fullwidth-section">
        <div className="container">
          <div className="hero-fullwidth-content">
            <span className="hero-eyebrow-text">
              DARI DAPUR KAMI, UNTUK MOMEN ANDA
            </span>

            <h1 className="hero-title-headline">
              Rasa rumahan.<br />
              Momen istimewa.
            </h1>

            <p className="hero-subheadline">
              Dari sajian sehari-hari hingga perayaan penuh arti. Uno Kitchen
              menghadirkan kehangatan di setiap hidangan.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================
          B. VALUE PROPOSITION (FLOATING CARD MENIMPA HERO)
          ========================================= */}
      <section className="floating-value-wrapper">
        <div className="container">
          <div className="floating-value-card">
            <div className="value-col">
              <span className="value-num">01</span>
              <div>
                <h4 className="value-title">Dimasak dengan hati</h4>
                <p className="value-desc">
                  Kreasi rumahan untuk rasa yang selalu dirindukan.
                </p>
              </div>
            </div>

            <div className="value-col">
              <span className="value-num">02</span>
              <div>
                <h4 className="value-title">Untuk setiap momen</h4>
                <p className="value-desc">
                  Dari makan bersama hingga perayaan, sajian hangat menyatukan cerita.
                </p>
              </div>
            </div>

            <div className="value-col">
              <span className="value-num">03</span>
              <div>
                <h4 className="value-title">Sesuai kebutuhan Anda</h4>
                <p className="value-desc">
                  Pilihan menu dan porsi yang fleksibel, kami siapkan khusus untuk acara Anda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          C. ABOUT US SECTION (FIGMA TWO COLUMNS)
          ========================================= */}
      <section id="about" className="about-figma-section">
        <div className="container">
          <div className="about-figma-card">
            {/* Kiri: Foto produk hampers, kue, dan makanan */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/cookies-lebaran-figma.png"
              alt="Hampers dan aneka produk Uno Kitchen"
              className="about-figma-image"
            />

            {/* Kanan: Heading dan Deskripsi */}
            <div className="about-figma-content">
              <h2>More Than Just Food, It&apos;s Our Passion.</h2>

              <p className="about-figma-p">
                Selamat datang di platform kuliner kami, tempat di mana tradisi rasa
                Nusantara berpadu dengan sentuhan modern yang penuh kehangatan. Kami
                percaya bahwa makanan yang lezat bukan hanya tentang cita rasa di lidah,
                tetapi juga tentang cerita di balik setiap sajian mulai dari pemilihan
                bahan-bahan segar berkualitas tinggi hingga proses pengolahan yang
                dilakukan dengan ketulusan dan dedikasi penuh.
              </p>

              <p className="about-figma-p">
                Didirikan dengan kecintaan mendalam pada kelezatan kuliner lokal, kami
                berkomitmen untuk menghadirkan pengalaman bersantap yang tak terlupakan
                bagi Anda dan keluarga.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          D. PROMOTIONAL CARDS (GRID 2x2)
          ========================================= */}
      <section className="promo-grid-section">
        <div className="container">
          <div className="promo-grid-2col">
            {PROMO_CARDS.map((card) => (
              <div key={card.id} className="promo-card-item">
                <div className="promo-card-textside">
                  <div>
                    <span className="promo-label-eyebrow">{card.label}</span>
                    <h3 className="promo-title-bold">{card.title}</h3>
                    <p className="promo-description-text">{card.description}</p>
                  </div>

                  {card.isExternal ? (
                    <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="promo-btn-burgundy"
                    >
                      <span>{card.buttonText}</span>
                      <ArrowRight size={14} />
                    </a>
                  ) : (
                    <Link href={card.link} className="promo-btn-burgundy">
                      <span>{card.buttonText}</span>
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>

                {/* Background image on the right */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="promo-card-imgside"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          E. CUSTOMER REVIEWS SECTION
          ========================================= */}
      {/* Horizontal Red Banner */}
      <section className="maroon-banner-full">
        <div className="container">
          <p className="banner-quote">
            Taste the Tradition, Feel the Warmth in Every Bite.
          </p>
        </div>
      </section>

      {/* Reviews Content */}
      <section className="reviews-section-figma">
        <div className="container">
          <span className="reviews-eyebrow">CERITA DARI MEJA PELANGGAN</span>
          <h2 className="reviews-title-h2">Rasa yang selalu dirindukan.</h2>

          {/* Rating Summary Card */}
          <div className="rating-summary-box">
            <div className="rating-summary-left">
              <div className="rating-score-row">
                <span className="rating-big-num">{RATING_STATS_FIGMA.score}</span>
                <span className="rating-denom">/ {RATING_STATS_FIGMA.maxScore}</span>
              </div>
              <div className="stars-five-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>
              <span className="rating-caption-bold">{RATING_STATS_FIGMA.subtext}</span>
              <span className="rating-caption-count">
                Dari {RATING_STATS_FIGMA.totalReviews} ulasan pelanggan
              </span>
            </div>

            {/* Distribusi rating */}
            <div className="distribusi-col">
              <div className="distribusi-header">Distribusi rating</div>
              <div className="distribusi-bars-list">
                {RATING_STATS_FIGMA.distribution.map((bar) => (
                  <div key={bar.stars} className="distribusi-bar-row">
                    <span className="star-label">{bar.stars} ★</span>
                    <div className="bar-track-line">
                      <div
                        className="bar-fill-burgundy"
                        style={{ width: `${bar.percentage}%` }}
                      />
                    </div>
                    <span className="star-count-label">{bar.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Review Carousel — 1 card at a time, auto-rotating */}
          <div className="review-carousel-wrapper">
            <div
              className="review-carousel-track"
              style={{ transform: `translateX(-${reviewIndex * 100}%)` }}
            >
              {reviews.map((item) => (
                <div key={item.id} className="review-carousel-slide">
                  <div className="review-card-figma">
                    <div>
                      <div className="reviewer-header">
                        <div className="reviewer-avatar-init">{item.initials}</div>
                        <div className="reviewer-meta">
                          <span className="reviewer-name">{item.name}</span>
                          <span className="reviewer-date">{item.date}</span>
                        </div>
                      </div>

                      <div className="reviewer-stars">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} size={13} fill="#F59E0B" color="#F59E0B" />
                        ))}
                      </div>

                      <h3 className="review-headline">{item.title}</h3>
                      <p className="review-text-body">&ldquo;{item.comment}&rdquo;</p>
                    </div>

                    <div className="review-tag-strip">
                      {item.tags.map((tag) => (
                        <span key={tag} className="review-pill-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nav dots + arrow buttons */}
          <div className="review-carousel-nav">
            <button className="review-nav-btn" onClick={goPrev} aria-label="Ulasan sebelumnya">
              <ChevronLeft size={16} />
            </button>

            <div className="review-carousel-dots">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  className={`review-dot ${i === reviewIndex ? "active" : ""}`}
                  onClick={() => setReviewIndex(i)}
                  aria-label={`Ulasan ${i + 1}`}
                />
              ))}
            </div>

            <button className="review-nav-btn" onClick={goNext} aria-label="Ulasan berikutnya">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
