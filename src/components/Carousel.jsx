import React, { useEffect, useMemo, useState } from "react";


export default function Carousel({
  slides = [],
  autoPlay = true,
  interval = 3500,
  loop = true,
  showDots = true,
  showArrows = true,
  height = 360,
}) {
  const [i, setI] = useState(0);
  const total = slides.length;

  const safeIndex = (n) => {
    if (total === 0) return 0;
    if (!loop) return Math.max(0, Math.min(total - 1, n));
    return (n + total) % total;
  };

  const go = (n) => setI(safeIndex(n));
  const next = () => go(i + 1);
  const prev = () => go(i - 1);

  // autoplay
  useEffect(() => {
    if (!autoPlay || total <= 1) return;
    const t = setInterval(() => {
      setI((cur) => safeIndex(cur + 1));
    }, interval);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, interval, total, loop]);

  // keyboard arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const trackStyle = useMemo(
    () => ({
      display: "flex",
      width: `${total * 100}%`,
      transform: `translateX(-${(i * 100) / total}%)`,
      transition: "transform 450ms ease",
      height,
    }),
    [i, total, height]
  );

  if (!slides?.length) return null;

  return (
    <div style={{ width: "100%", maxWidth: 980, margin: "0 auto" }}>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 16,
          background: "#0b1220",
          height,
        }}
        onMouseEnter={() => autoPlay && null}
      >
        <div style={trackStyle}>
          {slides.map((s, idx) => (
            <div key={idx} style={{ width: `${100 / total}%`, height }}>
              <Slide slide={s} />
            </div>
          ))}
        </div>

        {showArrows && total > 1 && (
          <>
            <Arrow onClick={prev} side="left" />
            <Arrow onClick={next} side="right" />
          </>
        )}
      </div>

      {showDots && total > 1 && (
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 10 }}>
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => go(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                border: "none",
                cursor: "pointer",
                opacity: i === idx ? 1 : 0.35,
                background: "#111827",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Slide({ slide }) {
  // slide can be image or custom content
  if (slide?.render) return slide.render();

  return (
    <div style={{ position: "relative", height: "200%" }}>
      <img
        src={slide.image}
        alt={slide.alt || "slide"}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        loading="lazy"
      />
      {(slide.title || slide.subtitle) && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "end",
            padding: 18,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.55), rgba(0,0,0,0.0) 60%)",
            color: "white",
          }}
        >
          {/* <div>
            {slide.title && <div style={{ fontSize: 22, fontWeight: 700 }}>{slide.title}</div>}
            {slide.subtitle && <div style={{ fontSize: 14, opacity: 0.9 }}>{slide.subtitle}</div>}
          </div> */}
        </div>
      )}
    </div>
  );
}

function Arrow({ onClick, side }) {
  return (
    <button
      onClick={onClick}
      aria-label={side === "left" ? "Previous slide" : "Next slide"}
      style={{
        position: "absolute",
        top: "50%",
        transform: "translateY(-50%)",
        [side]: 10,
        width: 42,
        height: 42,
        borderRadius: 999,
        border: "1px solid rgba(255,255,255,0.25)",
        background: "rgba(0,0,0,0.35)",
        color: "white",
        cursor: "pointer",
        backdropFilter: "blur(6px)",
      }}
    >
      {side === "left" ? "‹" : "›"}
    </button>
  );
}
