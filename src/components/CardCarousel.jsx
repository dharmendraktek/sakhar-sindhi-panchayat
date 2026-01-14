import React, { useRef } from "react";

export function CardCarousel({ children }) {
  const ref = useRef(null);

  const scrollBy = (dir) => {
    const el = ref.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <div style={{ position: "relative" }}>
      <div
        ref={ref}
        style={{
          display: "flex",
          gap: 14,
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          padding: "8px 6px",
        }}
      >
        {React.Children.map(children, (child, idx) => (
          <div
            key={idx}
            style={{
              minWidth: 280,
              flex: "0 0 auto",
              scrollSnapAlign: "start",
            }}
          >
            {child}
          </div>
        ))}
      </div>

      <button onClick={() => scrollBy(-1)} style={navBtnStyle("left")}>‹</button>
      <button onClick={() => scrollBy(1)} style={navBtnStyle("right")}>›</button>
    </div>
  );
}

const navBtnStyle = (side) => ({
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  [side]: 0,
  width: 40,
  height: 40,
  borderRadius: 999,
  border: "1px solid #e5e7eb",
  background: "white",
  cursor: "pointer",
});
