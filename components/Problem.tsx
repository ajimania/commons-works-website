const problems = [
  {
    number: "01",
    title: "마주침이 없는 장소",
    subtitle: "관계 단절의 구조화",
    description:
      "아파트 복도, 엘리베이터, 주차장 — 도시의 공간은 스쳐 지나가도록 설계되어 있습니다. 멈춤이 없는 곳에 관계는 생기지 않습니다.",
  },
  {
    number: "02",
    title: "이야기가 없는 관계",
    subtitle: "약한 유대의 소멸",
    description:
      "동네 슈퍼, 골목가게, 반상회 — 이웃 사이에 이야기가 쌓일 기회는 사라지고, 이웃은 '모르는 사람'이 되었습니다.",
  },
  {
    number: "03",
    title: "일상이 된 각자도생",
    subtitle: "소비사회의 이면",
    description:
      "아이를 맡길 곳, 함께할 사람이 없는 사회. 삶의 문제가 개인의 책임이 된 사회에서 더 많은 행정·복지 비용과 사회적 비효율이 쌓입니다.",
  },
];

export default function Problem() {
  return (
    <section
      className="py-28 px-6"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Opening quote */}
        <div className="mb-20 max-w-2xl">
          <p
            className="text-2xl md:text-3xl font-light leading-relaxed mb-6"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            "우리는 묻습니다.
            <br />
            도시에서, 이웃이란 누구인가."
          </p>
          <p
            className="text-base leading-relaxed font-light"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            이름을 모르는 옆집, 문을 잠근 채 지나치는 복도,
            반찬 한 그릇을 나누고 싶어도 문을 두드릴 수 없는 도시.
            <br />
            우리는 그 구조를 바꾸려 합니다.
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid md:grid-cols-3 gap-px" style={{ backgroundColor: "rgba(255,255,255,0.06)" }}>
          {problems.map((p) => (
            <div
              key={p.number}
              className="p-8"
              style={{ backgroundColor: "var(--bg-dark)" }}
            >
              <span
                className="block text-xs font-bold tracking-[0.15em] mb-4"
                style={{ color: "var(--green-mid)" }}
              >
                {p.number}
              </span>
              <h3
                className="text-lg font-bold mb-1"
                style={{ color: "rgba(255,255,255,0.9)" }}
              >
                {p.title}
              </h3>
              <p
                className="text-sm mb-4"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                {p.subtitle}
              </p>
              <p
                className="text-sm leading-relaxed font-light"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                {p.description}
              </p>
            </div>
          ))}
        </div>

        {/* Conclusion */}
        <div
          className="mt-12 pt-8 border-t"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <p
            className="text-base md:text-lg font-medium"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            문제는 사람이 아니라{" "}
            <span style={{ color: "var(--green-mid)" }}>구조</span>입니다.
          </p>
          <p
            className="text-sm mt-2 font-light"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            서울 시민 중 '이웃을 신뢰한다'는 응답은 10점 만점에 4.64점.
            '서로 도울 수 있다'는 응답은 3.74점에 불과합니다. — 서울서베이 2025
          </p>
        </div>
      </div>
    </section>
  );
}
