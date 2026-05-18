const hypotheses = [
  {
    num: "01",
    text: "도시일수록 '동네'가 중요하다",
  },
  {
    num: "02",
    text: "공동체가 싫은 것이 아니다. 안전한 공동체가 필요한 것이다.",
  },
  {
    num: "03",
    text: "모이면 좋은 활동의 장점을 활용하면 반응이 있을 것이다.",
  },
  {
    num: "04",
    text: "자생적 공동체가 중요하지만, 공동체 설계도 중요하다.",
  },
  {
    num: "05",
    text: "관계가 자원이 되는 구조를 만들면 지속가능한 공동체가 가능하다.",
  },
];

export default function Hypothesis() {
  return (
    <section
      className="py-28 px-6"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <span
              className="block text-xs font-bold tracking-[0.2em] uppercase mb-4"
              style={{ color: "var(--green-mid)" }}
            >
              우리가 증명하고 싶은 것
            </span>
            <h2
              className="text-3xl md:text-4xl font-black leading-tight"
              style={{ color: "white" }}
            >
              Commons Works가
              <br />
              증명하고 싶은
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #4CAF7D 0%, #3D7A5A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                가설들
              </span>
            </h2>
          </div>

          <div className="space-y-4">
            {hypotheses.map((h) => (
              <div
                key={h.num}
                className="flex items-start gap-5 p-5 rounded-xl"
                style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
              >
                <span
                  className="text-xs font-black tracking-wider flex-shrink-0 mt-0.5"
                  style={{ color: "var(--green-mid)" }}
                >
                  {h.num}
                </span>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  {h.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
