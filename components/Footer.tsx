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
      {/* Main Footer */}
      <div className="container-xl" style={{ padding: "64px 24px 48px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 48,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 40, height: 40,
                background: "linear-gradient(135deg, #2a3f8f, #3b82f6)",
                borderRadius: 10,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ color: "white", fontWeight: 800, fontSize: 18 }}>C</span>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: "0.03em" }}>CROWN 皇冠</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: "0.08em" }}>SMARTDOOR & CLEANROOM</div>
              </div>
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.8, marginBottom: 24 }}>
              专业提供自动门、洁净室、智能门控系统及玻璃工程解决方案，服务东南亚地区，品质卓越，信赖之选。
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {[Globe, Share2, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 36, height: 36,
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: 8,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "white", transition: "background 0.2s",
                  textDecoration: "none",
                }}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 15, marginBottom: 20, color: "white" }}>产品中心</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {products.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} style={{
                    display: "flex", alignItems: "center", gap: 8,
                    color: "rgba(255,255,255,0.6)",
                    textDecoration: "none", fontSize: 14,
                    transition: "color 0.2s",
                  }}>
                    <ArrowRight size={13} style={{ flexShrink: 0 }} />
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 15, marginBottom: 20, color: "white" }}>公司信息</h4>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "关于我们", href: "/about" },
                { label: "工程案例", href: "/projects" },
                { label: "新闻动态", href: "/news" },
                { label: "联系我们", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} style={{
                    display: "flex", alignItems: "center", gap: 8,
                    color: "rgba(255,255,255,0.6)",
                    textDecoration: "none", fontSize: 14,
                  }}>
                    <ArrowRight size={13} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 15, marginBottom: 20, color: "white" }}>联系方式</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { Icon: Phone, text: "+855 12 345 678", sub: "工作日 8:00–18:00" },
                { Icon: Mail, text: "info@crown-kh.com", sub: "邮件咨询" },
                { Icon: MapPin, text: "Phnom Penh, Cambodia", sub: "金边，柬埔寨" },
              ].map(({ Icon, text, sub }) => (
                <div key={text} style={{ display: "flex", gap: 12 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: "rgba(59, 130, 246, 0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, color: "#60a5fa",
                  }}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, color: "rgba(255,255,255,0.9)" }}>{text}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "20px 0",
      }}>
        <div className="container-xl" style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
            © 2026 CROWN 皇冠 冠能智能门&洁净室. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {["隐私政策", "服务条款"].map((t) => (
              <Link key={t} href="#" style={{
                fontSize: 13, color: "rgba(255,255,255,0.4)", textDecoration: "none",
              }}>{t}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
