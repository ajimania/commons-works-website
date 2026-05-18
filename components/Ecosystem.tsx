const nodes = [
  { name: "남가좌\n커먼즈타운", x: 50, y: 50, size: 72, primary: true },
  { name: "마포\n로컬", x: 22, y: 28, size: 52, primary: false },
  { name: "은평\n로컬", x: 78, y: 22, size: 52, primary: false },
  { name: "서대문\n로컬", x: 15, y: 65, size: 44, primary: false },
  { name: "홍대\n로컬", x: 82, y: 60, size: 48, primary: false },
  { name: "부산\n로컬", x: 35, y: 82, size: 44, primary: false },
  { name: "전주\n로컬", x: 70, y: 83, size: 40, primary: false },
];

const connections = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
  [1, 2], [1, 3], [4, 5],
];

export default function Ecosystem() {
  return (
    <section
      id="ecosystem"
      className="py-28 px-6"
      style={{ backgroundColor: "var(--bg-dark)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <span
              className="block text-xs font-bold tracking-[0.2em] uppercase mb-4"
              style={{ color: "var(--green-mid)" }}
            >
              생태계 비전
            </span>
            <h2
              className="text-3xl md:text-4xl font-black leading-tight mb-6"
              style={{ color: "white" }}
            >
              하이퍼로컬과
              <br />
              전국 로컬이
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #4CAF7D 0%, #3D7A5A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                연결되는 생태계
              </span>
            </h2>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              각 동네의 커먼즈타운은 독립적으로 운영되지만, 서로 연결되어
              자원과 경험을 나눕니다. 하나의 성공이 다른 커뮤니티의 성장으로
              이어지는 상생의 구조를 만듭니다.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: "📍",
                  title: "하이퍼로컬",
                  desc: "동네 기반의 일상 공동체 — 걸어서 갈 수 있는 범위의 깊은 연결",
                },
                {
                  icon: "🔗",
                  title: "로컬 네트워크",
                  desc: "전국의 로컬 커뮤니티가 서로 연결되어 자원·경험·모델을 공유",
                },
                {
                  icon: "🌿",
                  title: "상생 성장",
                  desc: "각 커뮤니티의 성공이 생태계 전체를 풍요롭게 하는 선순환 구조",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
                  <div>
                    <p
                      className="text-sm font-bold mb-0.5"
                      style={{ color: "rgba(255,255,255,0.85)" }}
                    >
                      {item.title}
                    </p>
                    <p
                      className="text-sm font-light"
                      style={{ color: "rgba(255,255,255,0.45)" }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: SVG network viz */}
          <div className="relative">
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                backgroundColor: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                aspectRatio: "1",
              }}
            >
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                style={{ padding: "8%" }}
              >
                {/* Connection lines */}
                {connections.map(([a, b], i) => {
                  const na = nodes[a];
                  const nb = nodes[b];
                  return (
                    <line
                      key={i}
                      x1={na.x}
                      y1={na.y}
                      x2={nb.x}
                      y2={nb.y}
                      stroke="rgba(61,122,90,0.25)"
                      strokeWidth="0.5"
                      strokeDasharray="1.5 1"
                    />
                  );
                })}

                {/* Nodes */}
                {nodes.map((node, i) => (
                  <g
                    key={i}
                    transform={`translate(${node.x}, ${node.y})`}
                    className="node-pulse"
                  >
                    <circle
                      r={node.primary ? 7 : 5}
                      fill={node.primary ? "var(--green-mid)" : "rgba(61,122,90,0.4)"}
                      stroke={node.primary ? "#4CAF7D" : "rgba(61,122,90,0.6)"}
                      strokeWidth="0.5"
                    />
                    {node.primary && (
                      <circle
                        r={11}
                        fill="none"
                        stroke="rgba(61,122,90,0.2)"
                        strokeWidth="0.5"
                      />
                    )}
                    <text
                      textAnchor="middle"
                      dy={node.primary ? 14 : 11}
                      fontSize={node.primary ? 3.5 : 3}
                      fill="rgba(255,255,255,0.6)"
                      style={{ whiteSpace: "pre" }}
                    >
                      {node.name.split("\n").map((line, li) => (
                        <tspan key={li} x="0" dy={li === 0 ? 0 : 4}>
                          {line}
                        </tspan>
                      ))}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Legend */}
              <div
                className="absolute bottom-4 left-4 right-4 flex items-center gap-4 text-xs"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: "var(--green-mid)" }}
                  />
                  <span>커먼즈타운 (프로토타입)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-3 h-3 rounded-full opacity-50"
                    style={{ backgroundColor: "var(--green-mid)" }}
                  />
                  <span>로컬 커뮤니티</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
