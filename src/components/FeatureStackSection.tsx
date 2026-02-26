import React, { useEffect, useRef } from "react";
import Feature1 from "@/assets/Feature_1.png";
import Feature2 from "@/assets/Feature_2.jpg";
import Feature3 from "@/assets/Feature_3.png";
import Feature4 from "@/assets/Feature_4.png";
import Feature5 from "@/assets/Feature_5.png";

const cards = [
  {
    heading: "Network creation and visualization",
    text: "Design bus routes visually on a map; define terminals, add stops, and save routes as reusable digital assets that power scheduling, monitoring, and intelligent transit operations.",
    image: Feature1,
  },
  {
    heading: "Route frequency setting",
    text: "Generate bus frequencies for new routes, compare initial and optimized plans, adjust manually, and instantly understand fleet needs and operating costs before deployment.",
    image: Feature2,
  },
  {
    heading: "Schedule Generation",
    text: "Turn frequency plans into detailed, conflict-free schedules for buses, trips, and crews, giving operators a single, reliable view of daily operations across the entire route.",
    image: Feature3,
  },
  {
    heading: "Crew Rostering",
    text: "Automatically and manually assign drivers and conductors to every scheduled bus using real-time availability, duty rules, and crew databases; eliminating manual planning and ensuring conflict-free, ready-to-dispatch operations.",
    image: Feature4,
  },
  {
    heading: "Live Monitoring and Control System",
    text: "Track every bus live on an interactive map with route highlights, trip-wise and bus-wise views, real-time ETA comparison, delay alerts, and smart rescheduling options when disruptions occur.",
    image: Feature5,
  },
];

const MARGIN_Y = 48; // px each stacked card peeks above the next
const HEADER_HEIGHT = 80; // fixed header height in px
const shadow = "0px 4px 53.8px 0px rgba(0,0,0,0.10)";

const FeatureStackSection = () => {
  const containerRef = useRef<HTMLUListElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const headingEl = headingRef.current;
    if (!container || !headingEl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    // Compute sticky top: just below fixed header + sticky heading block
    const headingHeight = headingEl.getBoundingClientRect().height;
    const stickyTop = HEADER_HEIGHT + headingHeight + 8;

    const items = Array.from(
      container.querySelectorAll<HTMLElement>(".stack-card-item")
    );
    if (!items.length) return;

    // Apply sticky top to every card
    items.forEach((item, i) => {
      item.style.top = `${stickyTop}px`;
      item.style.transform = `translateY(${MARGIN_Y * i}px) scale(1)`;
    });

    let ticking = false;

    const animate = () => {
      const containerTop = container.getBoundingClientRect().top;
      const cardHeight = items[0].getBoundingClientRect().height;

      items.forEach((item, i) => {
        // How many px has this card scrolled past its sticky point?
        const scrolled = stickyTop - containerTop - i * (cardHeight + MARGIN_Y);
        if (scrolled > 0) {
          const scale = Math.max(
            (cardHeight - scrolled * 0.05) / cardHeight,
            0.85
          );
          item.style.transform = `translateY(${MARGIN_Y * i}px) scale(${scale})`;
        } else {
          item.style.transform = `translateY(${MARGIN_Y * i}px) scale(1)`;
        }
      });

      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(animate);
    };

    let scrollListener: (() => void) | null = null;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (scrollListener) return;
        scrollListener = onScroll;
        window.addEventListener("scroll", scrollListener, { passive: true });
        animate(); // seed initial state
      } else {
        if (!scrollListener) return;
        window.removeEventListener("scroll", scrollListener);
        scrollListener = null;
      }
    });

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (scrollListener) window.removeEventListener("scroll", scrollListener);
    };
  }, []);

  return (
    <section className="w-full bg-white py-12 md:py-20">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-[12%]">
        {/* Sticky heading — sits just below the fixed header */}
        <div
          ref={headingRef}
          style={{
            position: "sticky",
            top: HEADER_HEIGHT,
            zIndex: 20,
            background: "#fff",
            paddingTop: 12,
            paddingBottom: 12,
          }}
        >
          <h2 className="text-center text-[22px] md:text-[26px] font-semibold text-[#202020] leading-snug">
            Comprehensive suite of features designed for modern bus transit operations
          </h2>
        </div>

        {/* Stack cards container */}
        <ul ref={containerRef} style={{ listStyle: "none", padding: 0, margin: 0, paddingBottom: cards.length * MARGIN_Y }}>
          {cards.map((card, idx) => (
            <li
              key={card.heading}
              className="stack-card-item"
              style={{
                position: "sticky",
                top: 160, // overridden by JS after heading height is measured
                zIndex: idx + 1,
                transformOrigin: "center top",
                transform: `translateY(${MARGIN_Y * idx}px) scale(1)`,
                willChange: "transform",
              }}
            >
              <div
                className="flex flex-col md:flex-row md:items-center md:justify-between"
                style={{
                  borderRadius: 24,
                  padding: 24,
                  background: "#fff",
                  boxShadow: shadow,
                  gap: 32,
                }}
              >
                <div style={{ maxWidth: 550, textAlign: "left", flex: 1 }}>
                  <h3
                    className="text-[22px]"
                    style={{
                      fontWeight: 500,
                      color: "#202020",
                      marginBottom: 16,
                    }}
                  >
                    {card.heading}
                  </h3>
                  <p
                    className="text-[18px]"
                    style={{
                      fontWeight: 400,
                      color: "#202020",
                      lineHeight: 1.6,
                    }}
                  >
                    {card.text}
                  </p>
                </div>
                <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
                  <img
                    src={card.image}
                    alt={card.heading}
                    style={{
                      borderRadius: 16,
                      objectFit: "contain",
                      maxWidth: "100%",
                      height: "auto",
                    }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FeatureStackSection;
