const visions = [
  {
    icon: "🤝",
    title: "혼자 하지 않아도 되는 삶",
    description: "아이를 맡길 수 있는, 병원에 동행할 수 있는, 홀로 감당하지 않아도 되는 삶.",
  },
  {
    icon: "♻️",
    title: "공유와 나눔의 삶",
    description: "함께 모여 아끼고, 필요한 것을 나누고, 모여서 더 이익이 되는 경제.",
  },
  {
    icon: "🌱",
    title: "가치를 추구하는 삶",
    description: "환경, 먹거리, 돌봄 등 혼자 지속하기 힘든 사회적 가치를 함께 이어가는 삶.",
  },
  {
    icon: "✨",
    title: "좋아하는 마음이 연결되는 삶",
    description: "좋아하는 마음이 생기면 기여하고, 돕고, 함께하고 싶은 마음이 생기는 공동체.",
  },
];

export default function Vision() {
  return (
    <section className="py-28 px-6" style={{ backgroundColor: "var(--bg)" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-16 mb-20">
          <div>
            <span className="section-label block mb-4">우리의 답</span>
            <h2
              className="text-3xl md:text-4xl font-black leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              Commons Works는
              <br />
              <span style={{ color: "var(--green-deep)" }}>동네</span>를 주목합니다
            </h2>
          </div>
          <div className="flex items-end">
            <p
              className="text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              동네의 기반 위에 신뢰와 서사가 쌓여 공동체가 함께 쓸 수 있는
              자원이 되는 상태 — 그것이 사회적 자본입니다.
              <br />
              <br />
              내 동네에서 누릴 수 있는 삶을 설계합니다.
            </p>
          </div>
        </div>

        {/* Vision cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visions.map((v, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl"
              style={{ backgroundColor: "var(--green-light)" }}
            >
              <span className="block text-3xl mb-4">{v.icon}</span>
              <h3
                className="text-base font-bold mb-2"
                style={{ color: "var(--green-deep)" }}
              >
                {v.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {v.description}
              </p>
            </div>
          ))}
        </div>

        {/* Social capital diagram */}
        <div
          className="mt-16 p-8 rounded-2xl"
          style={{ backgroundColor: "var(--cream)" }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 text-2xl"
              style={{ backgroundColor: "var(--green-deep)", color: "white" }}
            >
              🏘️
            </div>
            <div>
              <p
                className="text-xs font-bold tracking-widest uppercase mb-2"
                style={{ color: "var(--green-mid)" }}
              >
                사회적 자본 (Social Capital)
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--text-primary)" }}
              >
                동네의 기반 위에 신뢰와 서사가 쌓여 공동체가 함께 쓸 수 있는 자원이 된 상태.
                관계가 돌봄, 교육, 비즈니스로 순환하는 마을의 힘.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
