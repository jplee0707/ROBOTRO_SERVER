"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { homeImages, news, slides } from "@/lib/home-content";
import { carouselIndex, HOME_MOTION_SCALE, scrollProgress, storyYearOpacity, whyRowProgress } from "@/lib/home-motion";
import styles from "./home.module.css";

const whyBaseScrollDistance = 640;
const motionStyles = {
  "--motion-scale": HOME_MOTION_SCALE,
  "--why-extra-scroll": `${whyBaseScrollDistance * (HOME_MOTION_SCALE - 1)}px`,
} as CSSProperties;

export function LearnMore({ href, children = "Learn More", solid = false }: {
  href: string;
  children?: ReactNode;
  solid?: boolean;
}) {
  return (
    <Link href={href} className={solid ? styles.quoteButton : styles.learnButton}>
      <span>{children}</span>
      <Image src={homeImages + "learn-arrow.svg"} width={24} height={24} alt="" />
    </Link>
  );
}

export function HeroCarousel() {
  const [carousel, setCarousel] = useState({ active: 0, previous: -1, cycle: 0 });
  const [paused, setPaused] = useState(false);

  function select(index?: number) {
    setCarousel(({ active, cycle }) => {
      const next = index ?? carouselIndex(active, 1, slides.length);
      return { active: next, previous: next === active ? -1 : active, cycle: cycle + 1 };
    });
  }

  useEffect(() => {
    const onVisibility = () => {
      document.documentElement.style.setProperty("--home-carousel-visibility", document.hidden ? "paused" : "running");
    };
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.documentElement.style.removeProperty("--home-carousel-visibility");
    };
  }, []);

  return (
    <div className={styles.carousel} aria-roledescription="캐러셀" aria-label="로보트로 기술 소개">
      {slides.map((slide, index) => {
        const active = index === carousel.active;
        const outgoing = index === carousel.previous;
        return (
          <div
            key={slide.title}
            className={styles.slide}
            data-state={active ? (carousel.previous >= 0 ? "entering" : "active") : outgoing ? "leaving" : "hidden"}
            aria-hidden={!active}
          >
            <div className={styles.slideImage} data-slide={index}>
              <Image src={homeImages + slide.image} alt="" fill sizes="(max-width: 760px) 100vw, 66vw" unoptimized priority={index < 2} />
            </div>
            <div className={styles.slideCopy}>
              <p>{slide.title}</p>
              <p>{slide.caption}</p>
            </div>
          </div>
        );
      })}
      <div className={styles.markers} data-paused={paused}>
        {slides.map((slide, index) => (
          <button type="button" key={slide.title} aria-label={slide.title}
            aria-current={index === carousel.active ? "true" : undefined} onClick={() => select(index)}>
            <span className={styles.markerTrack} aria-hidden="true">
              {index === carousel.active && (
                <span
                  key={carousel.cycle}
                  className={styles.markerFill}
                  onAnimationEnd={() => select()}
                  data-figma-layer="Rectangle 240652496"
                />
              )}
            </span>
          </button>
        ))}
        <button
          className={styles.pause}
          type="button"
          aria-label={paused ? "슬라이드 자동 재생" : "슬라이드 일시 정지"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
      </div>
    </div>
  );
}

export function HomeScrollEffects({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const home = root.current;
    if (!home) return;

    const header = home.querySelector<HTMLElement>("[data-home-header]");
    const products = home.querySelector<HTMLElement>("[data-home-products]");
    const productStage = home.querySelector<HTMLElement>("[data-home-product-stage]");
    const why = home.querySelector<HTMLElement>("[data-home-why]");
    const whyTitle = why?.querySelector<HTMLElement>("h2");
    const whyList = why?.querySelector<HTMLElement>("[data-home-why-list]");
    const whyRows = [...home.querySelectorAll<HTMLElement>("[data-home-why-row]")];
    const story = home.querySelector<HTMLElement>("#our-story");
    const storyBrand = story?.querySelector<HTMLElement>("[data-story-brand]");
    const storyCover = story?.querySelector<HTMLElement>("[data-story-cover]");
    const storyPaper = storyCover?.querySelector<HTMLElement>(`.${styles.storyPaper}`);
    const years = [...home.querySelectorAll<HTMLElement>("[data-home-year]")];
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 760px)");
    let frame = 0;
    let previousCoverOffset = 0;

    function productScrollRange(section: HTMLElement, stage: HTMLElement) {
      const top = Number.parseFloat(getComputedStyle(stage).top);
      const padding = Number.parseFloat(getComputedStyle(section).paddingBottom);
      return {
        position: top - section.getBoundingClientRect().top,
        distance: Math.max(1, section.clientHeight - stage.offsetHeight - padding),
      };
    }

    function update() {
      frame = 0;
      const viewport = window.innerHeight;
      const pageScroll = window.scrollY;
      const shouldAnimate = !motion.matches && !narrow.matches;

      let cardProgress = 0;
      if (products && productStage && shouldAnimate) {
        const { position, distance } = productScrollRange(products, productStage);
        cardProgress = scrollProgress(position, 0, distance);
      }

      let whyProgress = 0;
      if (whyTitle && whyList && shouldAnimate) {
        const listStyle = getComputedStyle(whyList);
        const listStart = whyTitle.getBoundingClientRect().bottom + Number.parseFloat(listStyle.marginTop);
        const collapseStart = Number.parseFloat(listStyle.top) + 24;
        whyProgress = scrollProgress(collapseStart - listStart, 0, whyBaseScrollDistance * HOME_MOTION_SCALE);
      }

      let coverOffset = 0;
      let storyExtraScroll = 0;
      if (story && storyBrand && storyCover && storyPaper && shouldAnimate) {
        const stickyTop = Number.parseFloat(getComputedStyle(storyBrand).top);
        const travel = storyCover.offsetTop + storyPaper.offsetTop;
        const progress = scrollProgress(stickyTop - story.getBoundingClientRect().top, 0, travel * HOME_MOTION_SCALE);
        storyExtraScroll = travel * (HOME_MOTION_SCALE - 1);
        coverOffset = storyExtraScroll * progress;
      }
      const offsetChange = coverOffset - previousCoverOffset;
      const yearOpacity = years.map((year) => motion.matches ? 1 :
        storyYearOpacity(viewport - year.getBoundingClientRect().top - offsetChange, viewport));

      header?.toggleAttribute("data-scrolled", pageScroll > 16);
      products?.style.setProperty("--product-progress", String(cardProgress));
      whyRows.forEach((row, index) => row.style.setProperty("--row-progress", String(whyRowProgress(whyProgress, index))));
      story?.style.setProperty("--story-extra-scroll", `${storyExtraScroll}px`);
      storyCover?.style.setProperty("--story-cover-offset", `${coverOffset}px`);
      previousCoverOffset = coverOffset;
      years.forEach((year, index) => year.style.setProperty("--year-opacity", String(yearOpacity[index])));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function revealFocusedProduct(event: FocusEvent) {
      if (!products || !productStage || motion.matches || narrow.matches || !(event.target instanceof HTMLElement)) return;
      const card = event.target.closest<HTMLElement>("[data-product]");
      if (!card || !event.target.matches(":focus-visible")) return;
      const bounds = card.getBoundingClientRect();
      if (bounds.left >= 0 && bounds.right <= window.innerWidth) return;

      const { position, distance } = productScrollRange(products, productStage);
      const index = Number(card.dataset.product);
      window.scrollTo({ top: window.scrollY - position + index * distance, behavior: "instant" });
    }

    update();
    products?.addEventListener("focusin", revealFocusedProduct);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    narrow.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(frame);
      products?.removeEventListener("focusin", revealFocusedProduct);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      narrow.removeEventListener("change", schedule);
    };
  }, []);

  return <div className={styles.home} data-robotro-home ref={root} style={motionStyles}>{children}</div>;
}

export function NewsList() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const article = news[selected];

  function openArticle(index: number) {
    setSelected(index);
    dialog.current?.showModal();
  }

  return (
    <>
      <div id="news-items">
        {news.map((item, index) => (
          <article className={styles.newsItem} key={item.title}>
            <div className={styles.newsImage}>
              <Image src={homeImages + item.image} alt={item.alt} fill sizes="(max-width: 760px) 90vw, 437px" unoptimized />
            </div>
            <div className={styles.newsCopy}>
              <time dateTime={item.date}>{item.date.replaceAll("-", ".")}</time>
              <h3>{item.title}</h3>
              <p>{item.summary.map((line) => <span key={line}>{line}</span>)}</p>
            </div>
            <button type="button" className={styles.newsArrow} onClick={() => openArticle(index)}
              aria-label={`${item.title} 자세히 보기`}>
              <Image src={homeImages + (index % 2 ? "news-arrow-reverse.svg" : "news-arrow.svg")} alt="" width={43} height={43} />
            </button>
          </article>
        ))}
      </div>
      <dialog className={styles.newsDialog} ref={dialog} aria-labelledby="active-news-title">
        <form method="dialog"><button type="submit" aria-label="닫기">×</button></form>
        <time dateTime={article.date}>{article.date.replaceAll("-", ".")}</time>
        <h3 id="active-news-title">{article.title}</h3>
        {article.summary.map((line) => <p key={line}>{line}</p>)}
      </dialog>
    </>
  );
}

export function DataArrow({ href, title, download }: { href: string; title: string; download: boolean }) {
  return (
    <Link href={href} className={styles.dataArrow} aria-label={`${title} 자료 ${download ? "다운로드" : "보기"}`}>
      <Image src={homeImages + "download.svg"} alt="" width={24} height={24} />
    </Link>
  );
}
