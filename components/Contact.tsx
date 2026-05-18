export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 px-6"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div
          className="rounded-3xl p-10 md:p-16 text-center"
          style={{ backgroundColor: "var(--green-deep)" }}
        >
          <span
            className="block text-xs font-bold tracking-[0.2em] uppercase mb-6"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            함께하기
          </span>
          <h2
            className="text-3xl md:text-5xl font-black leading-tight mb-6"
            style={{ color: "white" }}
          >
            동네를 바꾸는 실험에
            <br />
            함께하실 분을 찾습니다
          </h2>
          <p
            className="text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            커뮤니티 활동가, 로컬 파트너, 연구자, 투자자 — 어떤 형태로든
            커먼즈웍스의 비전에 공감하신다면 연락주세요.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@commonsworks.kr"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                backgroundColor: "white",
                color: "var(--green-deep)",
              }}
            >
              이메일 보내기 →
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                border: "1px solid rgba(255,255,255,0.3)",
                color: "rgba(255,255,255,0.8)",
              }}
            >
              소개서 받기
            </a>
          </div>
        </div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          {[
            {
              icon: "🏘️",
              title: "커뮤니티 파트너",
              desc: "이미 운영 중인 로컬 커뮤니티와 함께 생태계를 만들어갑니다.",
            },
            {
              icon: "🤝",
              title: "활동가·기획자",
              desc: "동네 공동체에 관심 있는 분들과 함께 일합니다.",
            },
            {
              icon: "💡",
              title: "기관·투자자",
              desc: "사회적 인프라 구축에 함께 투자하고 성장할 파트너를 찾습니다.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="p-6 rounded-xl"
              style={{
                backgroundColor: "white",
                border: "1px solid var(--border)",
              }}
            >
              <span className="text-2xl block mb-3">{c.icon}</span>
              <h3
                className="text-sm font-bold mb-1"
                style={{ color: "var(--text-primary)" }}
              >
                {c.title}
              </h3>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
