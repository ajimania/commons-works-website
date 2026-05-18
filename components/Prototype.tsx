const timeline = [
  { year: "2013", name: "하심재", desc: "12가구 공동체주택 1호" },
  { year: "2016", name: "하의재", desc: "8가구 협동조합 소유" },
  { year: "2021", name: "하담재", desc: "5가구 서울형공동체주택" },
  { year: "2025", name: "커먼즈타운", desc: "남가좌동 프로토타입 시작", current: true },
];

const stats = [
  { value: "150명", label: "하.나.의. 공동체 멤버" },
  { value: "10년+", label: "마을공동체 운영 경험" },
  { value: "3개", label: "직접 건축한 공동체 주택" },
  { value: "다수", label: "공동육아·식사·돌봄 활동" },
];

export default function Prototype() {
  return (
    <section
      id="prototype"
      className="py-28 px-6"
      style={{ backgroundColor: "var(--bg-section)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <span className="section-label block mb-4">프로토타입</span>
            <h2
              className="text-3xl md:text-4xl font-black leading-tight mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              남가좌
              <br />
              커먼즈타운
            </h2>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "var(--text-muted)" }}
            >
              마을공동체 <strong>하.나.의.</strong> 10년의 실험이 쌓인 곳 —
              이미 증명된 동네에서 새로운 실험을 시작합니다.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl"
                  style={{ backgroundColor: "white" }}
                >
                  <p
                    className="text-2xl font-black mb-1"
                    style={{ color: "var(--green-deep)" }}
                  >
                    {s.value}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <p
              className="text-sm leading-relaxed p-4 rounded-xl"
              style={{
                backgroundColor: "rgba(42,92,63,0.08)",
                color: "var(--text-muted)",
                borderLeft: "3px solid var(--green-mid)",
              }}
            >
              왜 남가좌동일까요? 자생적으로 형성된 10년의 공동체 자산이
              있기 때문입니다. 모든 것이 잘된 것은 아니지만, 그 경험과 실패가
              더 나은 모델의 재료가 됩니다.
            </p>
          </div>

          {/* Right: timeline */}
          <div>
            <p
              className="text-sm font-bold mb-6"
              style={{ color: "var(--text-muted)" }}
            >
              하.나.의. 공동체의 10년 여정
            </p>
            <div className="relative pl-6">
              {/* Timeline line */}
              <div
                className="absolute left-2 top-3 bottom-3 w-px"
                style={{ backgroundColor: "var(--border)" }}
              />

              <div className="space-y-6">
                {timeline.map((item, i) => (
                  <div key={i} className="relative">
                    {/* Dot */}
                    <div
                      className="absolute -left-6 top-1.5 w-3 h-3 rounded-full border-2"
                      style={{
                        backgroundColor: item.current
                          ? "var(--green-deep)"
                          : "white",
                        borderColor: item.current
                          ? "var(--green-deep)"
                          : "var(--border)",
                      }}
                    />
                    <div
                      className="p-4 rounded-xl"
                      style={{
                        backgroundColor: item.current
                          ? "var(--green-deep)"
                          : "white",
                      }}
                    >
                      <p
                        className="text-xs font-bold mb-1"
                        style={{
                          color: item.current
                            ? "rgba(255,255,255,0.6)"
                            : "var(--text-light)",
                        }}
                      >
                        {item.year}
                      </p>
                      <p
                        className="text-base font-bold"
                        style={{
                          color: item.current ? "white" : "var(--text-primary)",
                        }}
                      >
                        {item.name}
                      </p>
                      <p
                        className="text-sm"
                        style={{
                          color: item.current
                            ? "rgba(255,255,255,0.65)"
                            : "var(--text-muted)",
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
