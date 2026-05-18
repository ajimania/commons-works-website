export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(42, 92, 63, 0.35) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(61, 122, 90, 0.2) 0%, transparent 50%)`,
        }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-32">
        <div className="max-w-3xl">
          {/* Kicker */}
          <div className="flex items-center gap-3 mb-10">
            <div
              className="w-8 h-px"
              style={{ backgroundColor: "var(--green-mid)" }}
            />
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: "var(--green-mid)" }}
            >
              Commons Works
            </span>
          </div>

          {/* Main headline */}
          <h1
            className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight mb-8"
            style={{ color: "white" }}
          >
            동네가 움직여,
            <br />
            <span style={{ color: "rgba(255,255,255,0.45)" }}>
              지역이 스스로
            </span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #4CAF7D 0%, #3D7A5A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              작동하도록.
            </span>
          </h1>

          {/* Sub copy */}
          <p
            className="text-lg md:text-xl leading-relaxed mb-12 max-w-xl font-light"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            커먼즈웍스는 동네 기반 하이퍼로컬 공동체와
            전국의 로컬 생태계를 연결합니다.
            <br />
            각자의 커뮤니티가 상생하고 함께 성장하는 구조를 설계합니다.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#ecosystem"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                backgroundColor: "var(--green-mid)",
                color: "white",
              }}
            >
              생태계 비전 보기
              <span>↓</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                border: "1px solid rgba(255,255,255,0.2)",
                color: "rgba(255,255,255,0.75)",
              }}
            >
              함께하기
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div
          className="w-px h-12 animate-pulse"
          style={{
            background:
              "linear-gradient(to bottom, transparent, rgba(255,255,255,0.3))",
          }}
        />
      </div>
    </section>
  );
}
