import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

const products = [
  {
    id: "automatic-doors",
    title: "自动门系统",
    subtitle: "Automatic Door Systems",
    desc: "感应平移门、旋转门、弧形门，符合欧盟 EN16005 安全标准，适用于商业、医疗、工业各类场所。",
    icon: "🚪",
    color: "#1a2b5e",
    features: ["感应开关", "防夹保护", "超静音", "多种模式"],
    href: "/products/automatic-doors",
  },
  {
    id: "clean-room",
    title: "洁净室工程",
    subtitle: "Clean Room Engineering",
    desc: "ISO Class 5–8 洁净室交钥匙工程，通过 GMP 认证，服务制药、半导体、医疗器械行业。",
    icon: "🏭",
    color: "#0d47a1",
    features: ["GMP认证", "ISO等级", "交钥匙工程", "全流程服务"],
    href: "/products/clean-room",
  },
  {
    id: "hvac",
    title: "HVAC暖通系统",
    subtitle: "HVAC Systems",
    desc: "净化空调与通风系统，精确控制温湿度，为洁净区域提供稳定受控环境。",
    icon: "❄️",
    color: "#1565c0",
    features: ["温湿控制", "高效过滤", "节能设计", "智能联控"],
    href: "/products/hvac",
  },
  {
    id: "glass",
    title: "玻璃工程",
    subtitle: "Glass Engineering",
    desc: "铝合金幕墙、玻璃隔断、铝门窗定制，结合现代设计美学与建筑功能性。",
    icon: "🪟",
    color: "#1976d2",
    features: ["断桥铝型材", "Low-E玻璃", "隔热隔声", "定制设计"],
    href: "/products/glass",
  },
  {
    id: "door-locks",
    title: "智能门锁系统",
    subtitle: "Smart Lock Systems",
    desc: "人脸识别、指纹、IC卡、密码多模式认证，云端管理平台，适用于企业与住宅。",
    icon: "🔐",
    color: "#283593",
    features: ["人脸识别", "多模认证", "云端管理", "访问日志"],
    href: "/products/door-locks",
  },
];

export default function ProductsPage() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg, #0a1628 0%, #1a2b5e 50%, #1e3a8a 100%)",
        paddingTop: 100, paddingBottom: 60,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px", pointerEvents: "none",
        }} />
        <div className="container-xl" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: 14 }}>首页</Link>
            <ChevronRight size={14} style={{ color: "rgba(255,255,255,0.4)" }} />
            <span style={{ color: "white", fontSize: 14 }}>产品中心</span>
          </div>
          <h1 style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 800, color: "white", marginBottom: 16,
          }}>产品中心</h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", maxWidth: 500 }}>
            五大产品线，全面覆盖智能门控与洁净环境工程需求
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding" style={{ background: "#f8fafc" }}>
        <div className="container-xl">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: 28,
          }}>
            {products.map((p) => (
              <Link key={p.id} href={p.href} style={{ textDecoration: "none" }}>
                <div className="card-hover" style={{
                  background: "white",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  height: "100%",
                }}>
                  <div style={{
                    background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)`,
                    padding: "40px 32px 32px",
                    position: "relative",
                  }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>{p.icon}</div>
                    <h3 style={{ fontWeight: 800, fontSize: 20, color: "white", marginBottom: 6 }}>{p.title}</h3>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>{p.subtitle}</p>
                    <div style={{
                      position: "absolute", bottom: 20, right: 24,
                      background: "rgba(255,255,255,0.2)",
                      borderRadius: 8,
                      padding: "6px 12px",
                      display: "flex", alignItems: "center", gap: 6,
                      color: "white", fontSize: 13, fontWeight: 600,
                    }}>
                      查看详情
                      <ArrowRight size={14} />
                    </div>
                  </div>
                  <div style={{ padding: "28px 32px" }}>
                    <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.7, marginBottom: 20 }}>{p.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {p.features.map((f) => (
                        <span key={f} style={{
                          padding: "4px 12px",
                          background: "rgba(26, 43, 94, 0.07)",
                          color: "#1a2b5e",
                          borderRadius: 100,
                          fontSize: 12, fontWeight: 600,
                        }}>{f}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "linear-gradient(135deg, #1a2b5e, #1e40af)", padding: "56px 0" }}>
        <div className="container-xl" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "white", marginBottom: 16 }}>
            找不到合适的产品？
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: 32 }}>
            我们提供定制化解决方案，联系我们的顾问了解更多
          </p>
          <Link href="/contact" className="btn-primary" style={{ background: "white", color: "#1a2b5e" }}>
            联系顾问
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
