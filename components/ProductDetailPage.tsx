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
        paddingTop: 90, paddingBottom: 60,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", top: -200, right: -100,
          width: 500, height: 500,
          background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }} />
        <div className="container-xl" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: 14 }}>首页</Link>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>/</span>
            <Link href="/products" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: 14 }}>产品中心</Link>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>/</span>
            <span style={{ color: "white", fontSize: 14 }}>{title}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 40, alignItems: "center" }}>
            <div>
              <div style={{
                display: "inline-block",
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: 100, padding: "6px 16px",
                fontSize: 12, color: "rgba(255,255,255,0.9)",
                fontWeight: 600, letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: 20,
              }}>
                {badge}
              </div>
              <h1 style={{
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                fontWeight: 800, color: "white", lineHeight: 1.15, marginBottom: 12,
              }}>
                {title}
              </h1>
              <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", marginBottom: 20 }}>{subtitle}</p>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.8, maxWidth: 560 }}>
                {description}
              </p>
              <div style={{ display: "flex", gap: 16, marginTop: 32, flexWrap: "wrap" }}>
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
              width: 160, height: 160,
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 24,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 80, flexShrink: 0,
            }}>
              {icon}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding" style={{ background: "white" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="tag-label">产品特点</span>
            <h2 className="section-title">核心优势特性</h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 24,
          }}>
            {features.map((f, i) => (
              <div key={i} style={{
                padding: "28px 24px",
                background: "#f8fafc",
                borderRadius: 16,
                border: "1px solid #e2e8f0",
                borderTop: "3px solid #1a2b5e",
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: "linear-gradient(135deg, #1a2b5e, #2a3f8f)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "white", fontWeight: 800, fontSize: 14,
                  marginBottom: 16,
                }}>
                  {i + 1}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: 16, color: "#1a2b5e", marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "#64748b", lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs + Applications */}
      <section className="section-padding" style={{ background: "#f8fafc" }}>
        <div className="container-xl">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
            {/* Specs */}
            <div>
              <span className="tag-label">技术规格</span>
              <h2 className="section-title" style={{ fontSize: "1.75rem", marginBottom: 28 }}>产品规格参数</h2>
              <div style={{
                background: "white",
                borderRadius: 16,
                border: "1px solid #e2e8f0",
                overflow: "hidden",
              }}>
                {specs.map((s, i) => (
                  <div key={i} style={{
                    display: "flex",
                    borderBottom: i < specs.length - 1 ? "1px solid #e2e8f0" : "none",
                  }}>
                    <div style={{
                      padding: "14px 20px",
                      background: "#f0f4ff",
                      width: 140, flexShrink: 0,
                      fontWeight: 600, fontSize: 13,
                      color: "#1a2b5e",
                    }}>{s.label}</div>
                    <div style={{
                      padding: "14px 20px",
                      fontSize: 13, color: "#374151",
                    }}>{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications + Benefits */}
            <div>
              <div style={{ marginBottom: 36 }}>
                <span className="tag-label">应用场景</span>
                <h2 className="section-title" style={{ fontSize: "1.75rem", marginBottom: 24 }}>适用行业</h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {applications.map((a) => (
                    <span key={a} style={{
                      padding: "8px 16px",
                      background: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: 100,
                      fontSize: 13, fontWeight: 600, color: "#1a2b5e",
                    }}>{a}</span>
                  ))}
                </div>
              </div>

              <div>
                <h3 style={{ fontWeight: 700, fontSize: 17, color: "#1a2b5e", marginBottom: 20 }}>客户受益</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {benefits.map((b) => (
                    <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <CheckCircle size={17} style={{ color: "#22c55e", flexShrink: 0, marginTop: 1 }} />
                      <span style={{ fontSize: 14, color: "#374151" }}>{b}</span>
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
        padding: "56px 0",
      }}>
        <div className="container-xl" style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "white", marginBottom: 16 }}>
            需要定制化方案？
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: 32, fontSize: 15 }}>
            我们的专业工程师团队将根据您的具体需求，提供最优化的解决方案与报价
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            <a href="tel:+85512345678" className="btn-primary" style={{ background: "white", color: "#1a2b5e" }}>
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
