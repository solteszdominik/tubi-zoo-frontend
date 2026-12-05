"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";

import type { Product } from "@/types/product";
import ProductCard from "@/components/common/ProductCard/ProductCard";

import styles from "./ProductCarousel.module.scss";

type ProductCarouselProps = {
  products: Product[];
  title: string;
  eyebrow: string;
  description: string;
  viewAllHref: string;
  showNewBadge?: boolean;
};

const AUTOPLAY_INTERVAL = 3000;

export default function ProductCarousel({
  products,
  title,
  eyebrow,
  description,
  viewAllHref,
  showNewBadge = false,
}: ProductCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const scrollCarousel = useCallback((direction: "left" | "right") => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const firstItem = carousel.firstElementChild as HTMLElement | null;

    if (!firstItem) return;

    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;

    const step = firstItem.getBoundingClientRect().width + gap;
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    if (maxScroll <= 2) return;

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "instant"
      : "smooth";

    if (direction === "right") {
      if (carousel.scrollLeft >= maxScroll - 2) {
        carousel.scrollTo({
          left: 0,
          behavior,
        });
      } else {
        carousel.scrollBy({
          left: step,
          behavior,
        });
      }
    } else {
      if (carousel.scrollLeft <= 2) {
        carousel.scrollTo({
          left: maxScroll,
          behavior,
        });
      } else {
        carousel.scrollBy({
          left: -step,
          behavior,
        });
      }
    }
  }, []);

  useEffect(() => {
    if (isHovered || isPaused || isFocused) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      scrollCarousel("right");
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(interval);
  }, [isHovered, isPaused, isFocused, scrollCarousel]);

  if (products.length === 0) return null;

  return (
    <section
      className={styles.section}
      aria-label={title}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) {
          setIsFocused(true);
        }
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
    >
      <div className={styles.container}>
        <div className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => scrollCarousel("left")}
              aria-label="Előző termék"
            >
              ←
            </button>

            <button
              type="button"
              className={styles.arrow}
              onClick={() => setIsPaused((previous) => !previous)}
              aria-label={
                isPaused
                  ? "Automatikus lapozás indítása"
                  : "Automatikus lapozás megállítása"
              }
            >
              {isPaused ? "▶" : "Ⅱ"}
            </button>

            <button
              type="button"
              className={styles.arrow}
              onClick={() => scrollCarousel("right")}
              aria-label="Következő termék"
            >
              →
            </button>
          </div>
        </div>

        <div ref={carouselRef} className={styles.carousel}>
          {products.map((product) => (
            <div key={product.id} className={styles.slide}>
              {showNewBadge && <span className={styles.newBadge}>Új</span>}

              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <Link href={viewAllHref} className={styles.viewAll}>
            Összes termék →
          </Link>
        </div>
      </div>
    </section>
  );
}
