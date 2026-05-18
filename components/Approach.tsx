const approaches = [
  {
    letter: "A",
    label: "Place Making",
    title: "장소 만들기",
    description:
      "관계가 시작되는 공간을 만듭니다. 카페, 마당, 공유 주방 — 일상의 동선 위에 자연스러운 접촉점을 설계합니다.",
    tags: ["동네 앵커공간 설계", "일상 접촉점 설계", "주민주도 공간 활성화"],
    color: "#2A5C3F",
  },
  {
    letter: "B",
    label: "Story Making",
    title: "서사 형성",
    description:
      "주민의 경험이 기억이 되고, 기억이 함께 나누는 이야기가 되는 경험을 설계하고 콘텐츠를 구축합니다.",
    tags: ["마을 서사 브랜딩", "로컬 콘텐츠 미디어", "지역자원 조사·연구"],
    color: "#3D7A5A",
  },
  {
    letter: "C",
    label: "Strategy Making",
    title: "전략 설계",
    description:
      "안전한 커뮤니티를 형성하고, 구성원의 기여가 선순환될 구조와 전략을 설계합니다.",
    tags: ["공유경제 모델 수립", "지속가능 운영 전략", "안전한 커뮤니티 기획"],
    color: "#4E9B72",
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="py-28 px-6"
      style={{ backgroundColor: "var(--bg-section)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="section-label block mb-4">전략적 접근</span>
          <h2
            className="text-3xl md:text-4xl font-black leading-tight mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            세 가지 방법으로
            <br />
            공동체를 설계합니다
          </h2>
          <p
            className="text-base max-w-xl leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            장소 만들기로 만남의 기반을 일구고, 이야기 만들기로 만남을 기억으로 저장하고,
            전략 세우기로 기억이 힘이 되는 구조를 만듭니다.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {approaches.map((a, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden"
              style={{ backgroundColor: "white" }}
            >
              {/* Top bar */}
              <div
                className="px-6 py-4 flex items-center gap-3"
                style={{ backgroundColor: a.color }}
              >
                <span className="text-white font-black text-2xl">{a.letter}</span>
                <div>
                  <p className="text-white text-xs font-bold tracking-widest uppercase opacity-70">
                    {a.label}
                  </p>
                  <p className="text-white text-base font-bold">{a.title}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {a.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {a.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: "var(--green-light)",
                        color: "var(--green-deep)",
                        fontWeight: 500,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div
          className="mt-10 p-6 rounded-xl text-sm leading-relaxed"
          style={{
            backgroundColor: "rgba(42,92,63,0.08)",
            color: "var(--text-muted)",
            borderLeft: "3px solid var(--green-mid)",
          }}
        >
          기존의 마을만들기는 자생적 공동체의 역량 한계가 공동체의 한계로 작용했습니다.
          커먼즈웍스는 기존에 존재하는 마을공동체의 자원과 역량을 진단하고 연결해
          <strong style={{ color: "var(--green-deep)" }}> 전략적으로 접근</strong>합니다.
        </div>
      </div>
    </section>
  );
}
