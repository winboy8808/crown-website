"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Shield, Zap, Award, Users, ChevronRight,
  ArrowRight, CheckCircle, Star, Phone, Mail
} from "lucide-react";

const products = [
  {
    id: "automatic-doors",
    title: "自动门系统",
    subtitle: "Automatic Door Systems",
    desc: "感应平移门、旋转门、弧形门，适用于商业、医疗、工业等各类场所，符合欧盟 EN16005 安全标准。",
    icon: "🚪",
    color: "#1a2b5e",
    features: ["感应开关", "静音运行", "防夹保护"],
    href: "/products/automatic-doors",
  },
  {
    id: "clean-room",
    title: "洁净室工程",
    subtitle: "Clean Room Engineering",
    desc: "ISO Class 5–8 洁净室设计建造，服务制药、半导体、医疗器械、食品行业，通过 GMP 认证。",
    icon: "🏭",
    color: "#0d47a1",
    features: ["GMP认证", "ISO等级", "交钥匙工程"],
    href: "/products/clean-room",
  },
  {
    id: "hvac",
    title: "HVAC暖通系统",
    subtitle: "HVAC Systems",
    desc: "专业净化空调与通风系统，精确控制温湿度及洁净度，为洁净室提供稳定的受控环境。",
    icon: "❄️",
    color: "#1565c0",
    features: ["温湿控制", "高效过滤", "节能设计"],
    href: "/products/hvac",
  },
  {
    id: "glass",
    title: "玻璃工程",
    subtitle: "Glass Engineering",
    desc: "铝合金幕墙、玻璃隔断、铝门窗定制，结合现代设计美学与建筑功能性。",
    icon: "🪟",
    color: "#1976d2",
    features: ["隔热隔音", "节能Low-E", "定制设计"],
    href: "/products/glass",
  },
  {
    id: "door-locks",
    title: "智能门锁系统",
    subtitle: "Smart Lock Systems",
    desc: "人脸识别、指纹、IC卡、远程APP等多种开锁方式，智能门禁管理系统，安全可靠。",
    icon: "🔐",
    color: "#283593",
    features: ["人脸识别", "云端管理", "日志记录"],
    href: "/products/door-locks",
  },
];

const stats = [
  { num: "500+", label: "完成项目" },
  { num: "15+", label: "年行业经验" },
  { num: "98%", label: "客户满意度" },
  { num: "12", label: "国家服务覆盖" },
];

const whyUs = [
  {
    Icon: Shield,
    title: "品质保证",
    desc: "所有产品通过 ISO 9001 质量体系认证，原材料严格把控，出厂前100%检测。",
  },
  {
    Icon: Zap,
    title: "快速交付",
    desc: "成熟的供应链体系和丰富的项目经验，确保项目按时按质完成交付。",
  },
  {
    Icon: Award,
    title: "专业团队",
    desc: "核心团队拥有15年以上行业经验，为客户提供全程专业技术支持与售后服务。",
  },
  {
    Icon: Users,
    title: "一站式服务",
    desc: "从方案设计、产品采购到施工安装、后期维护，提供完整的一站式解决方案。",
  },
];

const testimonials = [
  {
    name: "Dr. Chan Sopheak",
    role: "院长 | Royal Phnom Penh Hospital",
    text: "CROWN 皇冠为我院手术室提供了完整的洁净室解决方案，从设计到施工都非常专业，验收一次通过，强烈推荐！",
    rating: 5,
  },
  {
    name: "Mr. Wang Haoliang",
    role: "工厂总监 | Phnom Penh Pharma Co.",
    text: "制药工厂GMP洁净室项目，交钥匙工程做得非常完善，环境检测数据优秀，合规性没有任何问题。",
    rating: 5,
  },
  {
    name: "Ms. Lee Sokha",
    role: "项目经理 | Suncity Plaza",
    text: "商业综合体自动门与玻璃幕墙工程，施工效率高，完工品质超出预期，后续维护服务也很及时。",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <>
      <Header />

      {/* ─── Hero Section ─── */}
      <section style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        {/* Background image */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }} />
        {/* Dark overlay — deep blue gradient */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(10,22,40,0.72) 0%, rgba(26,43,94,0.80) 50%, rgba(10,22,40,0.88) 100%)",
        }} />

        {/* Content */}
        <div className="container-xl" style={{
          position: "relative", zIndex: 1,
          paddingTop: 140, paddingBottom: 120,
          textAlign: "center",
          display: "flex", flexDirection: "column", alignItems: "center",
        }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(59,130,246,0.18)",
            border: "1px solid rgba(96,165,250,0.4)",
            borderRadius: 100,
            padding: "7px 20px",
            marginBottom: 32,
            backdropFilter: "blur(8px)",
          }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#60a5fa", boxShadow: "0 0 8px #60a5fa" }} />
            <span style={{ fontSize: 13, color: "#93c5fd", fontWeight: 600, letterSpacing: "0.04em" }}>
              东南亚领先智能门控服务商 · CROWN 皇冠
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
            fontWeight: 900,
            color: "white",
            lineHeight: 1.12,
            marginBottom: 28,
            textShadow: "0 2px 20px rgba(0,0,0,0.4)",
            maxWidth: 820,
          }}>
            专业智能门控 &amp; 洁净室<br />
            <span style={{
              background: "linear-gradient(90deg, #60a5fa, #93c5fd)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>一站式整体解决方案</span>
          </h1>

          <p style={{
            fontSize: "1.15rem",
            color: "rgba(255,255,255,0.75)",
            lineHeight: 1.85,
            marginBottom: 44,
            maxWidth: 620,
          }}>
            为商业、医疗、制药及工业客户提供自动门、洁净室、HVAC暖通、玻璃工程及智能门锁的专业整体方案，深耕东南亚市场15年。
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 56 }}>
            <Link href="/products" className="btn-primary" style={{ padding: "14px 32px", fontSize: 15 }}>
              探索产品方案
              <ArrowRight size={17} />
            </Link>
            <Link href="/contact" className="btn-outline" style={{ padding: "14px 32px", fontSize: 15 }}>
              免费咨询
            </Link>
          </div>

          {/* Trust badges */}
          <div style={{
            display: "flex", gap: 32, flexWrap: "wrap", justifyContent: "center",
          }}>
            {["ISO 9001 认证", "GMP 合规", "EN16005 标准", "15年行业经验"].map((badge) => (
              <div key={badge} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <CheckCircle size={15} style={{ color: "#34d399" }} />
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.72)", fontWeight: 500 }}>{badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 80,
          background: "linear-gradient(to bottom, transparent, rgba(248,250,252,0.08))",
          pointerEvents: "none",
        }} />
      </section>

      {/* ─── Stats Bar ─── */}
      <section style={{ background: "#1a2b5e", padding: "32px 0" }}>
        <div className="container-xl" style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
          textAlign: "center",
        }}>
          {stats.map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "#60a5fa" }}>{s.num}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Products Section ─── */}
      <section className="section-padding" style={{ background: "#f8fafc" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="tag-label">产品与服务</span>
            <h2 className="section-title">全系列智能门控解决方案</h2>
            <p className="section-subtitle">覆盖自动门、洁净室、暖通、玻璃及智能锁五大产品线，满足不同行业需求</p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 24,
          }}>
            {products.map((p) => (
              <Link key={p.id} href={p.href} style={{ textDecoration: "none" }}>
                <div className="card-hover" style={{
                  background: "white",
                  borderRadius: 16,
                  overflow: "hidden",
                  border: "1px solid #e2e8f0",
                  height: "100%",
                }}>
                  {/* Card Header */}
                  <div style={{
                    background: `linear-gradient(135deg, ${p.color}, ${p.color}dd)`,
                    padding: "36px 28px",
                    position: "relative",
                  }}>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>{p.icon}</div>
                    <h3 style={{ fontWeight: 700, fontSize: 18, color: "white" }}>{p.title}</h3>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginTop: 4 }}>{p.subtitle}</p>
                    <div style={{
                      position: "absolute", bottom: -1, right: 24,
                      width: 40, height: 40,
                      background: "white",
                      borderRadius: "50% 50% 0 0",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <ChevronRight size={18} style={{ color: p.color }} />
                    </div>
                  </div>
                  {/* Card Body */}
                  <div style={{ padding: "24px 28px" }}>
                    <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.7, marginBottom: 20 }}>{p.desc}</p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {p.features.map((f) => (
                        <span key={f} style={{
                          padding: "4px 12px",
                          background: "rgba(26, 43, 94, 0.07)",
                          color: "#1a2b5e",
                          borderRadius: 100,
                          fontSize: 12,
                          fontWeight: 600,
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

      {/* ─── Why Us ─── */}
      <section className="section-padding" style={{ background: "white" }}>
        <div className="container-xl">
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}>
            {/* Left */}
            <div>
              <span className="tag-label">为什么选择我们</span>
              <h2 className="section-title" style={{ marginBottom: 20 }}>
                专注品质与服务<br />赢得行业信赖
              </h2>
              <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.8, marginBottom: 36 }}>
                15年深耕东南亚市场，CROWN 皇冠拥有完整的产品体系、专业的技术团队和完善的售后服务网络，
                是您信赖的长期合作伙伴。
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {["严格的质量管控体系", "快速响应的售后团队", "灵活的定制解决方案", "具备竞争力的价格体系"].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <CheckCircle size={18} style={{ color: "#22c55e", flexShrink: 0 }} />
                    <span style={{ fontSize: 15, color: "#374151" }}>{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-primary" style={{ marginTop: 36, width: "fit-content" }}>
                了解更多
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Right: Cards */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
            }}>
              {whyUs.map(({ Icon, title, desc }) => (
                <div key={title} style={{
                  padding: "28px 24px",
                  background: "#f8fafc",
                  borderRadius: 16,
                  border: "1px solid #e2e8f0",
                }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12,
                    background: "linear-gradient(135deg, #1a2b5e, #2a3f8f)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 16, color: "white",
                  }}>
                    <Icon size={22} />
                  </div>
                  <h4 style={{ fontWeight: 700, fontSize: 15, color: "#1a2b5e", marginBottom: 8 }}>{title}</h4>
                  <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="section-padding" style={{ background: "#f0f4ff" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="tag-label">客户评价</span>
            <h2 className="section-title">合作伙伴的真实反馈</h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 24,
          }}>
            {testimonials.map((t) => (
              <div key={t.name} style={{
                background: "white",
                borderRadius: 16,
                padding: "28px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 20px rgba(26,43,94,0.06)",
              }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#f59e0b" stroke="none" />
                  ))}
                </div>
                <p style={{ fontSize: 14, color: "#374151", lineHeight: 1.7, marginBottom: 20 }}>"{t.text}"</p>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#1a2b5e" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section style={{
        background: "linear-gradient(135deg, #1a2b5e 0%, #1e40af 100%)",
        padding: "64px 0",
      }}>
        <div className="container-xl" style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          alignItems: "center",
          gap: 40,
        }}>
          <div>
            <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "white", marginBottom: 12 }}>
              立即获取免费项目方案
            </h2>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15 }}>
              联系我们的专业顾问，获取针对您项目的定制化解决方案与报价
            </p>
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="tel:+85512345678" style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "14px 28px",
              background: "white",
              color: "#1a2b5e",
              borderRadius: 8, fontWeight: 700, fontSize: 15,
              textDecoration: "none",
            }}>
              <Phone size={18} />
              电话咨询
            </a>
            <a href="mailto:info@crown-kh.com" style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "14px 28px",
              background: "rgba(255,255,255,0.15)",
              border: "2px solid rgba(255,255,255,0.4)",
              color: "white",
              borderRadius: 8, fontWeight: 700, fontSize: 15,
              textDecoration: "none",
            }}>
              <Mail size={18} />
              邮件咨询
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
