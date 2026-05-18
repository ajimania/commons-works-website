const services = [
  {
    category: "Retail",
    emoji: "☕",
    title: "커뮤니티 카페",
    desc: "커피 중심 식음매장, 시즌 로컬 메뉴",
    color: "#2A5C3F",
  },
  {
    category: "Retail",
    emoji: "♻️",
    title: "리필스테이션",
    desc: "샴푸·세제 등 리필 구매, 환경과 절약",
    color: "#3D7A5A",
  },
  {
    category: "Retail",
    emoji: "🛒",
    title: "그로서리 편집샵",
    desc: "트렌디한 로컬 상품, 식음료 큐레이션",
    color: "#3D7A5A",
  },
  {
    category: "Service",
    emoji: "🍱",
    title: "반찬 구독",
    desc: "주 2회 사전신청 기반 구독형 주문",
    color: "#4E9B72",
  },
  {
    category: "Service",
    emoji: "📦",
    title: "식자재 공동구매",
    desc: "대량구매 소분판매로 가정경제 절약",
    color: "#4E9B72",
  },
  {
    category: "Service",
    emoji: "🏕️",
    title: "공유창고",
    desc: "1년에 한 번 쓰는 물건 함께 공유",
    color: "#4E9B72",
  },
  {
    category: "Community",
    emoji: "🎓",
    title: "강좌·커뮤니티",
    desc: "니치한 욕구를 반영한 특색 강좌 운영",
    color: "#C4622A",
  },
  {
    category: "Community",
    emoji: "🎭",
    title: "대관·공동체 탐방",
    desc: "외부기관·주민 대상 공간 대관과 강연",
    color: "#C4622A",
  },
  {
    category: "Community",
    emoji: "🚶",
    title: "로컬 이벤트",
    desc: "플리마켓, 공연 등 동네 행사 운영",
    color: "#C4622A",
  },
];

const categoryColors: Record<string, string> = {
  Retail: "var(--green-deep)",
  Service: "var(--green-mid)",
  Community: "var(--terracotta)",
};

export default function Services() {
  return (
    <section
      className="py-28 px-6"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="section-label block mb-4">커먼즈타운에서는</span>
          <h2
            className="text-3xl md:text-4xl font-black leading-tight mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            동네 생활을 채우는
            <br />
            9가지 프로그램
          </h2>
          <p
            className="text-base"
            style={{ color: "var(--text-muted)" }}
          >
            소비, 서비스, 커뮤니티 — 일상의 필요를 동네에서 함께 해결합니다.
          </p>
        </div>

        {/* Category legend */}
        <div className="flex gap-4 mb-8 flex-wrap">
          {Object.entries(categoryColors).map(([cat, color]) => (
            <div key={cat} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span
                className="text-xs font-semibold"
                style={{ color: "var(--text-muted)" }}
              >
                {cat}
              </span>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <div
              key={i}
              className="p-5 rounded-xl flex items-start gap-4 transition-all duration-200 hover:shadow-md"
              style={{ backgroundColor: "white", border: "1px solid var(--border)" }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                style={{ backgroundColor: s.color + "15" }}
              >
                {s.emoji}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: categoryColors[s.category] + "15",
                      color: categoryColors[s.category],
                    }}
                  >
                    {s.category}
                  </span>
                </div>
                <h3
                  className="text-sm font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {s.title}
                </h3>
                <p
                  className="text-xs mt-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
