"use client";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(22, 26, 20, 0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex flex-col leading-tight">
          <span className="text-white font-black text-lg tracking-tight">Commons</span>
          <span
            className="text-sm font-light tracking-[0.2em] uppercase"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Works
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {[
            ["#approach", "접근방식"],
            ["#ecosystem", "생태계"],
            ["#pillars", "사업구조"],
            ["#prototype", "프로토타입"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-sm transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.6)" }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.95)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "rgba(255,255,255,0.6)")
              }
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="text-sm font-medium px-4 py-2 rounded-full transition-all duration-200"
          style={{
            backgroundColor: "rgba(61, 122, 90, 0.8)",
            color: "white",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.backgroundColor = "#3D7A5A")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.backgroundColor =
              "rgba(61, 122, 90, 0.8)")
          }
        >
          함께하기
        </a>
      </div>
    </nav>
  );
}
