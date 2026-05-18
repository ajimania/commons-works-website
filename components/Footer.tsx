export default function Footer() {
  return (
    <footer
      className="py-12 px-6"
      style={{ backgroundColor: "var(--bg-dark)", borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex flex-col leading-tight mb-2">
            <span className="text-white font-black text-base tracking-tight">Commons</span>
            <span
              className="text-xs font-light tracking-[0.2em] uppercase"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Works
            </span>
          </div>
          <p
            className="text-xs"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            동네가 움직여, 지역이 스스로 작동하도록.
          </p>
        </div>

        <div className="flex gap-8">
          {[
            ["#approach", "접근방식"],
            ["#ecosystem", "생태계"],
            ["#pillars", "사업구조"],
            ["#prototype", "프로토타입"],
            ["#contact", "함께하기"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-xs transition-colors"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      <div
        className="max-w-6xl mx-auto mt-8 pt-6 text-xs"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          color: "rgba(255,255,255,0.2)",
        }}
      >
        © 2025 Commons Works. All rights reserved.
      </div>
    </footer>
  );
}
