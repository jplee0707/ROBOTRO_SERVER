"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { homeImages } from "@/lib/home-content";
import styles from "./home.module.css";

const catalog = {
  driver: { label: "Motor Driver", models: ["JSD-B7"] },
  servo: { label: "Servo Motor", models: ["JS-R7", "JS-R7S", "JS-R8", "JS-R8B"] },
};
const families = ["driver", "servo"] as const;
type ProductFamily = (typeof families)[number];

export function HomeProductMenu() {
  const [family, setFamily] = useState<ProductFamily | null>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  function openMenu() {
    clearTimeout(closeTimer.current);
    setFamily((current) => current ?? "driver");
  }

  function closeMenu() {
    clearTimeout(closeTimer.current);
    setFamily(null);
  }

  return (
    <div
      className={styles.productMenu}
      onPointerEnter={(event) => { if (event.pointerType !== "touch") openMenu(); }}
      onPointerLeave={(event) => {
        const focused = document.activeElement;
        if (focused?.matches(":focus-visible") && event.currentTarget.contains(focused)) return;
        closeTimer.current = setTimeout(closeMenu, 90);
      }}
      onFocus={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) openMenu(); }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) closeMenu(); }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || family === null) return;
        trigger.current?.focus();
        closeMenu();
      }}
    >
      <Link href="/products" ref={trigger} aria-expanded={family !== null} aria-controls="home-product-catalog">제품</Link>
      {family !== null && (
        <div className={styles.productCatalog} id="home-product-catalog" aria-label="제품 목록">
          <div className={styles.catalogFamilies} role="group" aria-label="제품군">
            {families.map((category) => (
              <button type="button" key={category} aria-pressed={category === family}
                onPointerEnter={(event) => { if (event.pointerType !== "touch") setFamily(category); }}
                onFocus={() => setFamily(category)} onClick={() => setFamily(category)}>
                {catalog[category].label}
              </button>
            ))}
          </div>
          <ul className={styles.catalogItems} aria-label={`${catalog[family].label} 제품`}>
            {catalog[family].models.map((model) => (
              <li key={model}>
                <div className={styles.catalogPicture}>
                  <div>
                    <Image src={homeImages + "motor-driver.png"} alt="" fill sizes="355px" unoptimized />
                  </div>
                </div>
                <p>{model}</p>
                <span>설명</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
