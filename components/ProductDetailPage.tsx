"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, CheckCircle, Phone, Mail } from "lucide-react";

interface Feature {
  title: string;
  desc: string;
}

interface Spec {
  label: string;
  value: string;
}

interface ProductDetailPageProps {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  heroColor: string;
  icon: string;
  features: Feature[];
  specs: Spec[];
  applications: string[];
  benefits: string[];
}

export default function ProductDetailPage({
  badge,
  title,
  subtitle,
  description,
  heroColor,
  icon,
  features,
  specs,
  applications,
  benefits,
}: ProductDetailPageProps) {
  return (
    <>
      <Header />

      {/* Hero */}
      <section style={{
        background: heroColor,
        minHeight: "55vh",
        display: "flex", alignItems: "center",
        paddingTop: 90, paddingBottom: 64,
        position: "relative", overflow: "hidden",
      }}>
        {/* Grid pattern */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }} />
        {/* Decorative orbs */}
        <div style={{
          position: "absolute", top: -200, right: -100,
          width: 500, height: 500,
          background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: -100, left: "10%",
          width: 300, height: 300,
          background: "radial-gradient(circle, rgba(96,165,250,0.06) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }} />
        <div className="container-xl" style={{ position: "relative", zIndex: 1 }}>
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
            <Link href="/" style={{
              color: "rgba(255,255,255,0.55)",
              textDecoration: "none", fontSize: 14,
              transition: "color 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.color = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.55)"; }}
            >首页</Link>
            <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>/</span>
            <Link href="/products" style={{
              color: "rgba(255,255,255,0.55)",
              textDecoration: "none", fontSize: 14,
              transition: "color 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.color = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.55)"; }}
            >产品中心</Link>
            <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>/</span>
            <span style={{ color: "white", fontSize: 14 }}>{title}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 48, alignItems: "center" }}>
            <div>
              <div style={{
                display: "inline-flex", alignItems: "center",
                background: "rgba(96,165,250,0.15)",
                border: "1px solid rgba(96,165,250,0.3)",
                borderRadius: 100, padding: "6px 18px",
                fontSize: 12, color: "#93c5fd",
                fontWeight: 700, letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 22,
              }}>
                <span style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: "#60a5fa",
                  marginRight: 8,
                  boxShadow: "0 0 8px rgba(96,165,250,0.8)",
                }} />
                {badge}
              </div>
              <h1 style={{
                fontSize: "clamp(1.9rem, 4vw, 3rem)",
                fontWeight: 800, color: "white",
                lineHeight: 1.12, marginBottom: 14,
              }}>
                {title}
              </h1>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", marginBottom: 20 }}>{subtitle}</p>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", lineHeight: 1.8, maxWidth: 560 }}>
                {description}
              </p>
              <div style={{ display: "flex", gap: 16, marginTop: 36, flexWrap: "wrap" }}>
                <a href="tel:+85512345678" className="btn-primary">
                  <Phone size={16} />
                  立即咨询
                </a>
                <a href="mailto:info@crown-kh.com" className="btn-outline">
                  <Mail size={16} />
                  获取方案
                </a>
              </div>
            </div>
            <div style={{
              width: 180, height: 180,
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 28,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 88, flexShrink: 0,
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
            }}>
              {icon}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding" style={{ background: "white" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <span className="tag-label">产品特点</span>
            <h2 className="section-title">核心优势特性</h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 24,
          }}>
            {features.map((f, i) => (
              <div key={i} className="gradient-border-card" style={{
                padding: "30px 26px",
                background: "#f8fafc",
              }}>
                <div style={{
                  display: "flex", alignItems: "center", gap: 14,
                  marginBottom: 16,
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: "linear-gradient(135deg, #1a2b5e, #2a3f8f)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "white", fontWeight: 800, fontSize: 14,
                    boxShadow: "0 4px 14px rgba(26,43,94,0.2)",
                    flexShrink: 0,
                  }}>
                    {i + 1}
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: 16, color: "#1a2b5e" }}>{f.title}</h3>
                </div>
                <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.75 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs + Applications */}
      <section className="section-padding" style={{ background: "#f8fafc" }}>
        <div className="container-xl">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, alignItems: "start" }}>
            {/* Specs */}
            <div>
              <span className="tag-label">技术规格</span>
              <h2 className="section-title" style={{ fontSize: "1.8rem", marginBottom: 28 }}>产品规格参数</h2>
              <div style={{
                background: "white",
                borderRadius: 20,
                border: "1px solid #e2e8f0",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(26,43,94,0.04)",
              }}>
                {specs.map((s, i) => (
                  <div key={i} style={{
                    display: "flex",
                    borderBottom: i < specs.length - 1 ? "1px solid #f1f5f9" : "none",
                    transition: "background 0.2s",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = "#f8faff"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                  >
                    <div style={{
                      padding: "15px 22px",
                      background: "linear-gradient(135deg, #f0f4ff, #e8f0ff)",
                      width: 150, flexShrink: 0,
                      fontWeight: 600, fontSize: 13,
                      color: "#1a2b5e",
                      borderRight: "1px solid #e2e8f0",
                    }}>{s.label}</div>
                    <div style={{
                      padding: "15px 22px",
                      fontSize: 13, color: "#374151",
                    }}>{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications + Benefits */}
            <div>
              <div style={{ marginBottom: 40 }}>
                <span className="tag-label">应用场景</span>
                <h2 className="section-title" style={{ fontSize: "1.8rem", marginBottom: 24 }}>适用行业</h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {applications.map((a) => (
                    <span key={a} style={{
                      padding: "8px 18px",
                      background: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: 100,
                      fontSize: 13, fontWeight: 600, color: "#1a2b5e",
                      transition: "all 0.25s ease",
                      cursor: "default",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background = "#1a2b5e"; e.currentTarget.style.color = "white"; e.currentTarget.style.borderColor = "#1a2b5e"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "#1a2b5e"; e.currentTarget.style.borderColor = "#e2e8f0"; }}
                    >{a}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 style={{ fontWeight: 700, fontSize: 18, color: "#1a2b5e", marginBottom: 20 }}>客户受益</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {benefits.map((b) => (
                    <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <CheckCircle size={18} style={{ color: "#22c55e", flexShrink: 0, marginTop: 1 }} />
                      <span style={{ fontSize: 14, color: "#374151", lineHeight: 1.6 }}>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: "linear-gradient(135deg, #1a2b5e, #1e40af)",
        padding: "64px 0",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -80, right: -80,
          width: 350, height: 350,
          background: "radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
        }} />
        <div className="container-xl" style={{ textAlign: "center", position: "relative" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "white", marginBottom: 16 }}>
            需要定制化方案？
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: 36, fontSize: 15 }}>
            我们的专业工程师团队将根据您的具体需求，提供最优化的解决方案与报价
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            <a href="tel:+85512345678" className="btn-primary" style={{
              background: "white", color: "#1a2b5e",
              padding: "15px 34px",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <Phone size={16} />
              +855 12 345 678
            </a>
            <Link href="/contact" className="btn-outline">
              在线留言
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
