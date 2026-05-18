export default function Pillars() {
  return (
    <section
      id="pillars"
      className="py-28 px-6"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="section-label block mb-4">사업 구조</span>
          <h2
            className="text-3xl md:text-4xl font-black leading-tight"
            style={{ color: "var(--text-primary)" }}
          >
            두 개의 축이
            <br />
            함께 움직입니다
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Commons Town */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ backgroundColor: "var(--green-deep)" }}
          >
            <div className="p-8 pb-6">
              <div
                className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-6"
                style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.8)" }}
              >
                Commons Town
              </div>
              <h3 className="text-2xl font-black text-white mb-3">
                커먼즈타운
              </h3>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                매일매일 동네를 기반으로 연결되는 삶의 생태계 운영.
                관계가 자원이 되는 방식으로 돌봄, 교육, 비즈니스가 순환하는 마을 모델.
              </p>
              <ul className="space-y-2">
                {[
                  "동네 거점공간 조성·운영",
                  "동네 유휴공간 위탁운영",
                  "동네 비즈니스 기획",
                  "커뮤니티 모임 운영",
                  "일상의 연결망 활동",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "rgba(255,255,255,0.75)" }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: "#4CAF7D" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="px-8 py-4 text-xs"
              style={{
                backgroundColor: "rgba(0,0,0,0.2)",
                color: "rgba(255,255,255,0.4)",
              }}
            >
              현장 · 일상 · 공동체
            </div>
          </div>

          {/* Local Works */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ backgroundColor: "var(--cream)" }}
          >
            <div className="p-8 pb-6">
              <div
                className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-6"
                style={{
                  backgroundColor: "rgba(42,92,63,0.12)",
                  color: "var(--green-deep)",
                }}
              >
                Local Works
              </div>
              <h3
                className="text-2xl font-black mb-3"
                style={{ color: "var(--text-primary)" }}
              >
                로컬웍스
              </h3>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "var(--text-muted)" }}
              >
                현장이 더 잘 연결되기 위한 내용을 만드는 기획과 실행 팀.
                커먼즈타운의 모델을 운영하고 확산하기 위한 기획·실행·연구.
              </p>
              <ul className="space-y-2">
                {[
                  "안전한 커뮤니티 기획",
                  "동네 커뮤니티 활동가 육성",
                  "교육 프로그램 기획",
                  "활동 기록과 아카이브·출판",
                  "외부 파트너십 연결",
                  "연구와 콘텐츠 미디어",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: "var(--green-mid)" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className="px-8 py-4 text-xs"
              style={{
                backgroundColor: "rgba(0,0,0,0.04)",
                color: "var(--text-light)",
              }}
            >
              기획 · 확산 · 연구
            </div>
          </div>
        </div>

        {/* Connection note */}
        <div
          className="mt-8 p-6 rounded-xl text-center"
          style={{ backgroundColor: "var(--green-light)" }}
        >
          <p
            className="text-sm font-medium"
            style={{ color: "var(--green-deep)" }}
          >
            커먼즈타운 × 로컬웍스
          </p>
          <p
            className="text-sm mt-1"
            style={{ color: "var(--text-muted)" }}
          >
            현장에서 실험하고, 그 경험을 기획과 연구로 연결해 더 많은 동네로 확산합니다.
          </p>
        </div>
      </div>
    </section>
  );
}
