import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, Award, Users, Globe, CheckCircle } from "lucide-react";

const milestones = [
  { year: "2009", title: "公司成立", desc: "在柬埔寨金边成立，专注自动门与铝合金门窗业务" },
  { year: "2013", title: "业务拓展", desc: "引入洁净室工程业务，承接首个制药厂洁净室项目" },
  { year: "2016", title: "认证获得", desc: "取得 ISO 9001 质量管理体系认证，产品线全面升级" },
  { year: "2019", title: "智能化升级", desc: "推出智能门禁与门锁系统，完成数字化转型" },
  { year: "2022", title: "区域扩张", desc: "服务范围扩展至东南亚 12 个国家和地区" },
  { year: "2026", title: "持续领先", desc: "累计完成 500+ 项目，成为东南亚领先的门控系统服务商" },
];

const team = [
  { name: "张国强", role: "创始人 & CEO", desc: "15年自动门行业经验，主导公司战略发展" },
  { name: "陈明辉", role: "技术总监", desc: "洁净室工程专家，主导 GMP 项目交付" },
  { name: "李春丽", role: "工程总监", desc: "主管项目工程施工，确保品质交付" },
  { name: "Sok Vannak", role: "销售总监", desc: "深耕东南亚市场，客户关系管理专家" },
];

export default function AboutPage() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg, #0a1628 0%, #1a2b5e 50%, #1e3a8a 100%)",
        minHeight: "50vh", display: "flex", alignItems: "center",
        paddingTop: 90, paddingBottom: 60,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }} />
        <div className="container-xl" style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 100, padding: "6px 16px",
            fontSize: 12, color: "rgba(255,255,255,0.85)",
            fontWeight: 600, marginBottom: 20,
          }}>关于我们</div>
          <h1 style={{
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            fontWeight: 800, color: "white", lineHeight: 1.15, marginBottom: 20,
            maxWidth: 700,
          }}>
            15年专注，打造东南亚<br />
            <span style={{ color: "#60a5fa" }}>领先门控与洁净室品牌</span>
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", lineHeight: 1.8, maxWidth: 560 }}>
            CROWN 皇冠成立于2009年，15年来始终专注于智能门控与洁净环境工程领域，
            用品质与服务赢得客户信赖，服务足迹遍及东南亚12个国家。
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding" style={{ background: "white" }}>
        <div className="container-xl">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <span className="tag-label">我们的使命</span>
              <h2 className="section-title" style={{ marginBottom: 20 }}>以品质为本，以服务赢心</h2>
              <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.8, marginBottom: 24 }}>
                我们相信，每一个建筑空间都值得拥有安全、高效、美观的出入系统和受控的洁净环境。
                CROWN 皇冠的使命是通过专业的产品与服务，帮助客户实现更安全、更智能、更高效的运营。
              </p>
              <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.8, marginBottom: 32 }}>
                我们不仅仅是产品供应商，更是客户长期可信赖的解决方案伙伴，
                从方案规划到交付验收，再到后期维保，全程陪伴每一个项目。
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {[
                  { Icon: Award, title: "品质卓越", desc: "ISO 9001 认证，100% 出厂检测" },
                  { Icon: Users, title: "专业团队", desc: "50+ 专业工程师与技术顾问" },
                  { Icon: Globe, title: "区域覆盖", desc: "服务东南亚 12 个国家" },
                  { Icon: CheckCircle, title: "客户优先", desc: "98% 客户满意度，终身维保" },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} style={{
                    padding: "20px",
                    background: "#f0f4ff",
                    borderRadius: 12,
                  }}>
                    <Icon size={22} style={{ color: "#1a2b5e", marginBottom: 8 }} />
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#1a2b5e", marginBottom: 4 }}>{title}</div>
                    <div style={{ fontSize: 13, color: "#64748b" }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{
                background: "linear-gradient(135deg, #1a2b5e, #1e40af)",
                borderRadius: 24, padding: "48px 40px", color: "white",
              }}>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: 32 }}>企业数据</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                  {[
                    { num: "2009", label: "成立年份" },
                    { num: "50+", label: "专业员工" },
                    { num: "500+", label: "完成项目" },
                    { num: "12", label: "服务国家" },
                  ].map((s) => (
                    <div key={s.label} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "2.2rem", fontWeight: 800, color: "#60a5fa" }}>{s.num}</div>
                      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding" style={{ background: "#f8fafc" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="tag-label">发展历程</span>
            <h2 className="section-title">15年成长之路</h2>
          </div>
          <div style={{ position: "relative", maxWidth: 800, margin: "0 auto" }}>
            <div style={{
              position: "absolute", left: "50%", top: 0, bottom: 0,
              width: 2, background: "#e2e8f0",
              transform: "translateX(-50%)",
            }} />
            {milestones.map((m, i) => (
              <div key={m.year} style={{
                display: "flex",
                justifyContent: i % 2 === 0 ? "flex-start" : "flex-end",
                marginBottom: 40, position: "relative",
              }}>
                <div style={{
                  position: "absolute", left: "50%",
                  transform: "translate(-50%, 6px)",
                  width: 14, height: 14,
                  background: "#1a2b5e",
                  borderRadius: "50%",
                  border: "3px solid #f8fafc",
                  zIndex: 1,
                }} />
                <div style={{
                  width: "45%",
                  background: "white",
                  borderRadius: 12,
                  padding: "20px 24px",
                  border: "1px solid #e2e8f0",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                }}>
                  <div style={{
                    display: "inline-block",
                    background: "#1a2b5e",
                    color: "white",
                    borderRadius: 6, padding: "3px 10px",
                    fontSize: 13, fontWeight: 700,
                    marginBottom: 8,
                  }}>{m.year}</div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#1a2b5e", marginBottom: 6 }}>{m.title}</div>
                  <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding" style={{ background: "white" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="tag-label">核心团队</span>
            <h2 className="section-title">专业的管理团队</h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 24,
          }}>
            {team.map((member) => (
              <div key={member.name} style={{
                background: "#f8fafc",
                borderRadius: 16,
                padding: "32px 24px",
                textAlign: "center",
                border: "1px solid #e2e8f0",
              }}>
                <div style={{
                  width: 72, height: 72,
                  background: "linear-gradient(135deg, #1a2b5e, #2a3f8f)",
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 16px",
                  color: "white", fontWeight: 800, fontSize: 22,
                }}>
                  {member.name[0]}
                </div>
                <div style={{ fontWeight: 700, fontSize: 16, color: "#1a2b5e", marginBottom: 4 }}>{member.name}</div>
                <div style={{
                  fontSize: 12, color: "#3b82f6", fontWeight: 600,
                  marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.05em",
                }}>{member.role}</div>
                <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>{member.desc}</div>
              </div>
            ))}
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
            成为我们的合作伙伴
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: 32 }}>
            我们期待与更多优质客户建立长期合作关系
          </p>
          <Link href="/contact" className="btn-primary" style={{ background: "white", color: "#1a2b5e" }}>
            立即联系我们
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
