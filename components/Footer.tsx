"use client";
import Link from "next/link";
import { Phone, Mail, MapPin, Globe, Share2, MessageCircle, ArrowRight } from "lucide-react";

const products = [
  { label: "自动门系统", href: "/products/automatic-doors" },
  { label: "洁净室工程", href: "/products/clean-room" },
  { label: "HVAC暖通系统", href: "/products/hvac" },
  { label: "玻璃工程", href: "/products/glass" },
  { label: "智能门锁", href: "/products/door-locks" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#0d1836", color: "white" }}>
      {/* Decorative top border */}
      <div style={{
        height: 3,
        background: "linear-gradient(90deg, #1a2b5e, #60a5fa, #1a2b5e, #c8a96e, #1a2b5e)",
        backgroundSize: "300% 100%",
        animation: "gradient-slide 8s linear infinite",
      }} />
      <style jsx>{`
        @keyframes gradient-slide {
          0% { background-position: 0%; }
          100% { background-position: 300%; }
        }
      `}</style>

      {/* Main Footer */}
      <div className="container-xl" style={{ padding: "72px 24px 56px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 56,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <img
                src="/logo.png"
                alt="CROWN 皇冠"
                style={{
                  height: 42,
                  width: "auto",
                  display: "block",
                  filter: "brightness(0) invert(1)",
                }}
              />
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.85, marginBottom: 28 }}>
              专业提供自动门、洁净室、智能门控系统及玻璃工程整体解决方案，服务东南亚地区，品质卓越，信赖之选。
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {[Globe, Share2, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 38, height: 38,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 10,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "rgba(255,255,255,0.7)",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(59,130,246,0.3)"; e.currentTarget.style.borderColor = "rgba(59,130,246,0.5)"; e.currentTarget.style.color = "white"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 15, marginBottom: 24, color: "white", letterSpacing: "0.02em" }}>
              <span style={{ display: "inline-block", width: 3, height: 14, background: "#60a5fa", borderRadius: 2, marginRight: 10, verticalAlign: "middle" }} />
              产品中心
            </h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {products.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} style={{
                    display: "flex", alignItems: "center", gap: 8,
                    color: "rgba(255,255,255,0.55)",
                    textDecoration: "none", fontSize: 14,
                    transition: "all 0.25s ease",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.color = "white"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.55)"; }}
                  >
                    <ArrowRight size={12} style={{ flexShrink: 0, transition: "transform 0.25s" }} />
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 15, marginBottom: 24, color: "white", letterSpacing: "0.02em" }}>
              <span style={{ display: "inline-block", width: 3, height: 14, background: "#60a5fa", borderRadius: 2, marginRight: 10, verticalAlign: "middle" }} />
              公司信息
            </h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "关于我们", href: "/about" },
                { label: "工程案例", href: "/projects" },
                { label: "新闻动态", href: "/news" },
                { label: "联系我们", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} style={{
                    display: "flex", alignItems: "center", gap: 8,
                    color: "rgba(255,255,255,0.55)",
                    textDecoration: "none", fontSize: 14,
                    transition: "all 0.25s ease",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.color = "white"; }}
                    onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.55)"; }}
                  >
                    <ArrowRight size={12} style={{ flexShrink: 0, transition: "transform 0.25s" }} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 15, marginBottom: 24, color: "white", letterSpacing: "0.02em" }}>
              <span style={{ display: "inline-block", width: 3, height: 14, background: "#60a5fa", borderRadius: 2, marginRight: 10, verticalAlign: "middle" }} />
              联系方式
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                { Icon: Phone, text: "+855 12 345 678", sub: "工作日 8:00–18:00" },
                { Icon: Mail, text: "info@crown-kh.com", sub: "邮件咨询" },
                { Icon: MapPin, text: "Phnom Penh, Cambodia", sub: "金边，柬埔寨" },
              ].map(({ Icon, text, sub }) => (
                <div key={text} style={{ display: "flex", gap: 14 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: "rgba(59, 130, 246, 0.15)",
                    border: "1px solid rgba(59, 130, 246, 0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, color: "#60a5fa",
                    transition: "all 0.3s ease",
                  }}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, color: "rgba(255,255,255,0.9)", fontWeight: 500 }}>{text}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 3 }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "22px 0",
      }}>
        <div className="container-xl" style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>
            © 2026 CROWN 皇冠 冠能智能门&洁净室 · 专业 · 信赖 · 卓越
          </p>
          <div style={{ display: "flex", gap: 24 }}>
            {["隐私政策", "服务条款"].map((t) => (
              <Link key={t} href="#" style={{
                fontSize: 13, color: "rgba(255,255,255,0.35)", textDecoration: "none",
                transition: "color 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.35)"; }}
              >{t}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
