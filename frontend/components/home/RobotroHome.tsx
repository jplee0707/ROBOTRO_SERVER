import Image from "next/image";
import Link from "next/link";
import { type CSSProperties } from "react";
import { getResources } from "@/lib/api";
import { dataCards, homeImages, products, timeline, whyRows } from "@/lib/home-content";
import { DataArrow, HeroCarousel, HomeScrollEffects, LearnMore, NewsList } from "./HomeInteractive";
import { HomeProductMenu } from "./HomeProductMenu";
import styles from "./home.module.css";

const secondaryNav = [
  ["#why-robotro", "비전"],
  ["#news", "소식"],
  ["/support", "고객지원"],
  ["/inquiry", "문의"],
];
const footerMenu = [
  { title: "Menu", links: [["/products", "Product"], ["/applications", "Solutions"], ["/inquiry", "Pricing"]] },
  { title: "About", links: [["/company", "Robotro"], ["/resources", "Resources"]] },
];

function HomeHeader() {
  return (
    <header className={styles.header} data-home-header>
      <div className={styles.headerInner}>
        <nav aria-label="회사와 제품">
          <Link href="/company">회사소개</Link>
          <HomeProductMenu />
          <Link href="/products/software-firmware">소프트웨어</Link>
        </nav>
        <Link href="/" aria-label="ROBOTRO 홈" className={styles.headerBrand}>
          <Image src={homeImages + "header-logo.svg"} alt="" width={176} height={20} priority />
        </Link>
        <nav aria-label="회사 소식과 지원">{secondaryNav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <div className={styles.heroFrame}>
        <div className={styles.heroBackground} aria-hidden="true" />
        <div className={styles.heroHeading}>
          <p>Your Vision, engineered into precise Motion.</p>
          <h1 id="home-hero-title">GO&nbsp; BEYOND THE&nbsp; ROBOT</h1>
        </div>
        <div className={styles.heroIntro}>
          <p>로보트로는 고객의 아이디어를 실제로 움직이는 솔루션으로 구현하는 기술 파트너입니다. 고객이 해결하고자 하는 과제를 이해하고, 목적과 현장 요구에 맞는 정밀 구동 제어 시스템을 설계합니다.</p>
          <p>15년 이상의 기술 개발 경험을 담은 JUNISERVO &amp; DRIVER는 초소형 크기에 고속 처리 성능을 집약한 시스템입니다. 고객의 비전이 현장에서 가치를 만들 수 있도록, 로보트로가 함께하겠습니다.</p>
          <div className={styles.heroActions}>
            <LearnMore href="#products" />
            <LearnMore href="/inquiry" solid>견적 요청</LearnMore>
          </div>
        </div>
        <HeroCarousel />
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className={styles.products} data-home-products aria-label="주요 제품">
      <div className={styles.productPin} data-home-product-stage>
        <div className={styles.productGlow} aria-hidden="true" />
        <div className={styles.productRail}>
          {products.map((product, index) => (
            <article key={product.model} className={styles.product} data-product={index}>
              <h2>{product.title}<span>{product.model}</span></h2>
              <div className={styles.productImage}>
                <Image src={homeImages + product.image} alt="" fill sizes="(max-width: 760px) 80vw, 840px" unoptimized />
              </div>
              <div className={styles.productCopy}>
                <h3>{product.summary}</h3>
                <p>{product.description}</p>
                <LearnMore href={product.href} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Heritage() {
  return (
    <section className={styles.heritage} id="heritage" aria-labelledby="heritage-title">
      <div className={styles.heritageFrame}>
        <div className={styles.heritageGlows} aria-hidden="true" />
        <div className={styles.heritageWireLeft} aria-hidden="true" />
        <div className={styles.heritageWireRight} aria-hidden="true" />
        <div className={styles.heritageCopy}>
          <p>ROBOTRO MOTION TECHNOLOGY</p>
          <h2 id="heritage-title">THE POSSIBILITIES ARE ENDLESS</h2>
          <p>From proven motion to new possibilities.</p>
        </div>
        <div className={styles.heritageRobot} role="img" aria-label="로보트로 델타 로봇" />
      </div>
    </section>
  );
}

function WhyRobotro() {
  return (
    <section className={styles.why} id="why-robotro" aria-labelledby="why-title" data-home-why>
      <div className={styles.whyFrame}>
        <h2 className={styles.heading} id="why-title">Why ROBOTRO</h2>
        <ol className={styles.whyRows} data-home-why-list>
          {whyRows.map((row, index) => (
            <li className={styles.whyRow} data-home-why-row key={row.title}>
              <h3><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{row.title}</h3>
              <p>{row.detail.map((line) => <span key={line}>{line}</span>)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function OurStory() {
  return (
    <section className={styles.story} id="our-story" aria-labelledby="story-title">
      <div className={styles.storyBrand} data-story-brand aria-hidden="true">
        <Image src={homeImages + "story-wordmark.svg"} alt="" width={1298} height={150} />
      </div>
      <div className={styles.storyCover} data-story-cover>
        <div className={styles.storyMask} aria-hidden="true" />
        <div className={styles.storyPaper}>
          <div className={styles.storyFrame}>
            <h2 className={styles.heading} id="story-title">Our Story</h2>
            <div className={styles.storyIntro}>
              <p><strong>ROBOTRO</strong>가 걸어온 길을 소개합니다.</p>
              <p>고객으로부터 믿을 수 있는 글로벌 전문 기업으로 성장해 나가겠습니다.</p>
            </div>
            <ol className={styles.timeline}>
              {timeline.map(({ year, offset, entries }) => (
                <li key={year} className={styles.storyYear} data-home-year
                  style={{ "--year-offset": `${offset - timeline[0].offset}px` } as CSSProperties}>
                  <h3>{year}</h3>
                  <span aria-hidden="true" className={styles.storyDot} />
                  <ul>
                    {entries.map(([month, text]) => (
                      <li key={text}><time dateTime={`${year}-${month}`}>{month}</time><span>{text}</span></li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function News() {
  return (
    <section className={styles.news} id="news" aria-labelledby="news-title">
      <div className={styles.editorialFrame}>
        <h2 className={styles.heading} id="news-title">News &amp; Events</h2>
        <Link className={styles.seeAll} href="#news-items">전체보기</Link>
        <NewsList />
        <div className={styles.newsMore}><LearnMore href="#news-items" /></div>
      </div>
    </section>
  );
}

async function Data() {
  const resources = await getResources();
  return (
    <section className={styles.data} id="data" aria-labelledby="data-title">
      <div className={styles.editorialFrame}>
        <h2 className={styles.heading} id="data-title">Data</h2>
        <Link className={styles.seeAll} href="/resources">전체보기</Link>
        <div className={styles.dataGrid}>
          {dataCards.map((card) => {
            const resource = resources.find((item) => item.product === card.title);
            const file = resource?.file || resource?.external_url;
            return (
              <article className={styles.dataCard} key={card.title}>
                <div className={styles.dataCopy}>
                  <time dateTime="2022-07-05">2022.07.05</time>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <div className={styles.fileRow}>
                    <span>datafile</span><DataArrow href={file || "/resources"} title={card.title} download={Boolean(file)} />
                  </div>
                  <div className={styles.dataIcons} aria-hidden="true">
                    {["view", "comments", "like"].map((icon) => (
                      <Image key={icon} src={`${homeImages}${icon}.svg`} width={24} height={24} alt="" />
                    ))}
                  </div>
                </div>
                <div className={styles.dataImage}>
                  <Image src={homeImages + card.image} alt={card.title} fill sizes="(max-width: 760px) 50vw, 334px" unoptimized />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <h2 id="contact-title">연구실·기업 고객의 제품 적용, 구매와 기술 상담 유도</h2>
      <p>연구실과 기업의 제품 적용, 구매 및 기술 상담을 지원합니다.</p>
      <Link href="/inquiry" className={styles.contactBar}>
        <span>연구실·기업 고객의 제품 적용, 구매와 기술 상담을 도와드립니다.</span>
        <span>문의하기</span>
      </Link>
    </section>
  );
}

function HomeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerFrame}>
        <div className={styles.footerColumns}>
          <Link href="/" aria-label="ROBOTRO 홈" className={styles.footerBrand}>
            {[7, 6, 5, 4, 3, 2, 1].map((index) => <Image key={index} src={`${homeImages}footer-icon-${index}.svg`}
              alt="" width={[23, 20, 19, 23, 19, 23, 20][index - 1]} height={18} />)}
          </Link>
          <div className={styles.footerIntro}>
            <p>로보트로는 고객의 아이디어를 실제로 움직이는 솔루션으로 구현하는<br />기술 파트너입니다.</p>
            <LearnMore href="/inquiry" solid>견적 요청</LearnMore>
          </div>
          {footerMenu.map((group) => (
            <div key={group.title} className={styles.footerMenu}>
              <h2>{group.title}</h2>
              {group.links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
            </div>
          ))}
          <address className={styles.footerMenu}>
            <h2>Contact</h2>
            <a href="mailto:admin@robotro.com">admin@robotro.com</a>
            <a href="tel:+827082244100">070-8224-4100</a>
            <p>경기도 부천시 평천로 655<br />부천테크노파크 402-1203<br />BUCHEON / KOREA</p>
          </address>
        </div>
        <div className={styles.footerLegal}>
          <p>Copyright © 2026 ROBOTRO. All rights reserved.</p>
          <div><span>개인정보 처리방침</span><span>이용약관</span></div>
        </div>
        <div className={styles.footerWordmark}>
          <Image src={homeImages + "footer-wordmark.svg"} alt="" width={1298} height={150} />
        </div>
      </div>
    </footer>
  );
}

export function RobotroHome() {
  return (
    <HomeScrollEffects>
      <HomeHeader />
      <Hero />
      <Products />
      <Heritage />
      <WhyRobotro />
      <OurStory />
      <News />
      <Data />
      <Contact />
      <HomeFooter />
    </HomeScrollEffects>
  );
}
