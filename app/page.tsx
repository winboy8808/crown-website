"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Shield, Zap, Award, Users, ChevronRight,
  ArrowRight, CheckCircle, Star, Phone, Mail, Clock, Users2, Trophy, Globe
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
  { num: "500+", label: "完成项目", Icon: Trophy },
  { num: "15+", label: "年行业经验", Icon: Clock },
  { num: "98%", label: "客户满意度", Icon: Star },
  { num: "12", label: "国家服务覆盖", Icon: Globe },
];

const whyUs = [
  {
    Icon: Shield,
    title: "品质保证",
    desc: "所有产品通过 ISO 9001 质量体系认证，原材料严格把控，出厂前100%检测。",
    color: "#1a2b5e",
  },
  {
    Icon: Zap,
    title: "快速交付",
    desc: "成熟的供应链体系和丰富的项目经验，确保项目按时按质完成交付。",
    color: "#f59e0b",
  },
  {
    Icon: Award,
    title: "专业团队",
    desc: "核心团队拥有15年以上行业经验，为客户提供全程专业技术支持与售后服务。",
    color: "#22c55e",
  },
  {
    Icon: Users,
    title: "一站式服务",
    desc: "从方案设计、产品采购到施工安装、后期维护，提供完整的一站式解决方案。",
    color: "#60a5fa",
  },
];

const testimonials = [
  {
    name: "Dr. Chan Sopheak",
    role: "院长 | Royal Phnom Penh Hospital",
    text: "CROWN 皇冠为我院手术室提供了完整的洁净室解决方案，从设计到施工都非常专业，验收一次通过，强烈推荐！",
    rating: 5,
    avatar: "CS",
  },
  {
    name: "Mr. Wang Haoliang",
    role: "工厂总监 | Phnom Penh Pharma Co.",
    text: "制药工厂GMP洁净室项目，交钥匙工程做得非常完善，环境检测数据优秀，合规性没有任何问题。",
    rating: 5,
    avatar: "WH",
  },
  {
    name: "Ms. Lee Sokha",
    role: "项目经理 | Suncity Plaza",
    text: "商业综合体自动门与玻璃幕墙工程，施工效率高，完工品质超出预期，后续维护服务也很及时。",
    rating: 5,
    avatar: "LS",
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
        {/* Dark overlay */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, rgba(10,22,40,0.72) 0%, rgba(26,43,94,0.80) 50%, rgba(10,22,40,0.88) 100%)",
        }} />
        {/* Decorative orbs */}
        <div style={{
          position: "absolute", top: "15%", right: "8%",
          width: 400, height: 400,
          background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "20%", left: "5%",
          width: 300, height: 300,
          background: "radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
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
            background: "rgba(59,130,246,0.15)",
            border: "1px solid rgba(96,165,250,0.35)",
            borderRadius: 100,
            padding: "8px 22px",
            marginBottom: 36,
            backdropFilter: "blur(10px)",
            animation: "fadeInUp 0.6s ease forwards",
          }}>
            <div style={{
              width: 8, height: 8, borderRadius: "50%",
              background: "#60a5fa",
              boxShadow: "0 0 10px rgba(96,165,250,0.8)",
              animation: "pulse-glow 2s ease-in-out infinite",
            }} />
            <span style={{ fontSize: 13, color: "#93c5fd", fontWeight: 600, letterSpacing: "0.04em" }}>
              东南亚领先智能门控服务商 · CROWN 皇冠
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
            fontWeight: 900,
            color: "white",
            lineHeight: 1.1,
            marginBottom: 28,
            textShadow: "0 4px 30px rgba(0,0,0,0.4)",
            maxWidth: 840,
            animation: "fadeInUp 0.8s ease 0.1s forwards",
            opacity: 0,
          }}>
            专业智能门控 &amp; 洁净室<br />
            <span style={{
              background: "linear-gradient(90deg, #60a5fa, #93c5fd, #c8a96e)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>一站式整体解决方案</span>
          </h1>

          <p style={{
            fontSize: "1.15rem",
            color: "rgba(255,255,255,0.75)",
            lineHeight: 1.85,
            marginBottom: 48,
            maxWidth: 640,
            animation: "fadeInUp 0.8s ease 0.2s forwards",
            opacity: 0,
          }}>
            为商业、医疗、制药及工业客户提供自动门、洁净室、HVAC暖通、玻璃工程及智能门锁的专业整体方案，深耕东南亚市场15年。
          </p>

          {/* CTA Buttons */}
          <div style={{
            display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center",
            marginBottom: 60,
            animation: "fadeInUp 0.8s ease 0.3s forwards",
            opacity: 0,
          }}>
            <Link href="/products" className="btn-primary" style={{ padding: "15px 36px", fontSize: 15 }}>
              探索产品方案
              <ArrowRight size={17} />
            </Link>
            <Link href="/contact" className="btn-outline" style={{ padding: "14px 34px", fontSize: 15 }}>
              免费咨询
            </Link>
          </div>

          {/* Trust badges */}
          <div style={{
            display: "flex", gap: 28, flexWrap: "wrap", justifyContent: "center",
            animation: "fadeInUp 0.8s ease 0.4s forwards",
            opacity: 0,
          }}>
            {["ISO 9001 认证", "GMP 合规", "EN16005 标准", "15年行业经验"].map((badge) => (
              <div key={badge} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <CheckCircle size={15} style={{ color: "#34d399", flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: "rgba(255,255,255,0.72)", fontWeight: 500 }}>{badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 100,
          background: "linear-gradient(to bottom, transparent, rgba(248,250,252,0.06))",
          pointerEvents: "none",
        }} />
      </section>

      {/* ─── Stats Bar ─── */}
      <section style={{
        background: "linear-gradient(135deg, #1a2b5e, #0f1836)",
        padding: "40px 0",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative elements */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0,
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(96,165,250,0.4), transparent)",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }} />
        <div className="container-xl" style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 0,
          position: "relative",
        }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{
              textAlign: "center",
              padding: "16px 24px",
              borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: "rgba(59,130,246,0.12)",
                border: "1px solid rgba(59,130,246,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 12px",
              }}>
                <s.Icon size={22} style={{ color: "#60a5fa" }} />
              </div>
              <div style={{ fontSize: "2.2rem", fontWeight: 800, color: "#ffffff", lineHeight: 1, marginBottom: 6 }}>{s.num}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: "0.05em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Products Section ─── */}
      <section className="section-padding bg-dots-pattern">
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <span className="tag-label">产品与服务</span>
            <h2 className="section-title">全系列智能门控解决方案</h2>
            <p className="section-subtitle">覆盖自动门、洁净室、暖通、玻璃及智能锁五大产品线，满足不同行业需求</p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 28,
          }}>
            {products.map((p, i) => (
              <Link key={p.id} href={p.href} style={{ textDecoration: "none" }}>
                <div className="card-hover gradient-border-card" style={{
                  background: "white",
                  height: "100%",
                  display: "flex", flexDirection: "column",
                }}>
                  {/* Card Header */}
                  <div style={{
                    background: `linear-gradient(135deg, ${p.color}, ${p.color}dd)`,
                    padding: "36px 28px 32px",
                    position: "relative",
                    flexShrink: 0,
                  }}>
                    <div style={{ fontSize: 44, marginBottom: 14, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.2))" }}>{p.icon}</div>
                    <h3 style={{ fontWeight: 700, fontSize: 19, color: "white" }}>{p.title}</h3>
                    <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginTop: 4, letterSpacing: "0.02em" }}>{p.subtitle}</p>
                    <div style={{
                      position: "absolute", bottom: -1, right: 24,
                      width: 42, height: 42,
                      background: "white",
                      borderRadius: "50% 50% 0 0",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: "0 -4px 16px rgba(0,0,0,0.1)",
                    }}>
                      <ChevronRight size={18} style={{ color: p.color }} />
                    </div>
                  </div>
                  {/* Card Body */}
                  <div style={{ padding: "26px 28px", flex: 1 }}>
                    <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.75, marginBottom: 20 }}>{p.desc}</p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {p.features.map((f) => (
                        <span key={f} style={{
                          padding: "5px 13px",
                          background: `${p.color}0f`,
                          border: `1px solid ${p.color}30`,
                          color: p.color,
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
              <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.85, marginBottom: 36 }}>
                15年深耕东南亚市场，CROWN 皇冠拥有完整的产品体系、专业的技术团队和完善的售后服务网络，
                是您信赖的长期合作伙伴。
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {["严格的质量管控体系", "快速响应的售后团队", "灵活的定制解决方案", "具备竞争力的价格体系"].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <CheckCircle size={18} style={{ color: "#22c55e", flexShrink: 0 }} />
                    <span style={{ fontSize: 15, color: "#374151" }}>{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-primary" style={{ marginTop: 40, width: "fit-content" }}>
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
              {whyUs.map(({ Icon, title, desc, color }) => (
                <div key={title} style={{
                  padding: "28px 24px",
                  background: "#f8fafc",
                  borderRadius: 16,
                  border: "1px solid #e2e8f0",
                  transition: "all 0.3s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(26,43,94,0.1)"; e.currentTarget.style.borderColor = color + "40"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#e2e8f0"; }}
                >
                  <div style={{
                    width: 50, height: 50, borderRadius: 14,
                    background: `${color}15`,
                    border: `1px solid ${color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 16,
                    transition: "all 0.3s ease",
                  }}>
                    <Icon size={22} style={{ color }} />
                  </div>
                  <h4 style={{ fontWeight: 700, fontSize: 15, color: "#1a2b5e", marginBottom: 8 }}>{title}</h4>
                  <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.65 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="section-padding" style={{ background: "#f0f4ff" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <span className="tag-label">客户评价</span>
            <h2 className="section-title">合作伙伴的真实反馈</h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: 28,
          }}>
            {testimonials.map((t) => (
              <div key={t.name} style={{
                background: "white",
                borderRadius: 20,
                padding: "32px 28px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 24px rgba(26,43,94,0.05)",
                transition: "all 0.3s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(26,43,94,0.12)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(26,43,94,0.05)"; }}
              >
                {/* Quote mark */}
                <div style={{
                  fontSize: 64, lineHeight: 1,
                  color: "rgba(26,43,94,0.08)",
                  fontFamily: "Georgia, serif",
                  marginBottom: 8,
                  fontWeight: 700,
                }}>"</div>
                <div style={{ display: "flex", gap: 4, marginBottom: 18 }}>
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#f59e0b" stroke="none" />
                  ))}
                </div>
                <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.8, marginBottom: 24 }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: "50%",
                    background: "linear-gradient(135deg, #1a2b5e, #2a3f8f)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "white", fontWeight: 700, fontSize: 14,
                    flexShrink: 0,
                  }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#1a2b5e" }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section style={{
        background: "linear-gradient(135deg, #1a2b5e 0%, #1e40af 100%)",
        padding: "72px 0",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative */}
        <div style={{
          position: "absolute", top: -100, right: -100,
          width: 400, height: 400,
          background: "radial-gradient(circle, rgba(96,165,250,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
        }} />
        <div style={{
          position: "absolute", bottom: -80, left: "20%",
          width: 300, height: 300,
          background: "radial-gradient(circle, rgba(200,169,110,0.08) 0%, transparent 70%)",
          borderRadius: "50%",
        }} />
        <div className="container-xl" style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          alignItems: "center",
          gap: 48,
          position: "relative",
        }}>
          <div>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "white", marginBottom: 14 }}>
              立即获取免费项目方案
            </h2>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, maxWidth: 480 }}>
              联系我们的专业顾问，获取针对您项目的定制化解决方案与报价
            </p>
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="tel:+85512345678" style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "15px 30px",
              background: "white",
              color: "#1a2b5e",
              borderRadius: 12, fontWeight: 700, fontSize: 15,
              textDecoration: "none",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)"; }}
            >
              <Phone size={18} />
              电话咨询
            </a>
            <a href="mailto:info@crown-kh.com" style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "15px 30px",
              background: "rgba(255,255,255,0.12)",
              border: "2px solid rgba(255,255,255,0.35)",
              color: "white",
              borderRadius: 12, fontWeight: 700, fontSize: 15,
              textDecoration: "none",
              backdropFilter: "blur(8px)",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.2)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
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
