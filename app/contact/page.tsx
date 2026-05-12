"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", company: "", phone: "", email: "",
    product: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactInfo = [
    {
      Icon: Phone,
      title: "电话咨询",
      lines: ["+855 12 345 678", "+855 23 456 789"],
    },
    {
      Icon: Mail,
      title: "邮件联系",
      lines: ["info@crown-kh.com", "sales@crown-kh.com"],
    },
    {
      Icon: MapPin,
      title: "公司地址",
      lines: ["Street 123, Phnom Penh", "Cambodia 12000"],
    },
    {
      Icon: Clock,
      title: "工作时间",
      lines: ["周一 – 周六: 08:00–18:00", "周日: 预约服务"],
    },
  ];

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
        <div className="container-xl" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <h1 style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 800, color: "white", marginBottom: 16,
          }}>
            联系我们
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", maxWidth: 500, margin: "0 auto" }}>
            告诉我们您的需求，我们的专业团队将在1个工作日内回复您
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding" style={{ background: "#f8fafc" }}>
        <div className="container-xl">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 48 }}>
            {/* Left: Contact Info */}
            <div>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1a2b5e", marginBottom: 32 }}>
                联系方式
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {contactInfo.map(({ Icon, title, lines }) => (
                  <div key={title} style={{
                    display: "flex", gap: 16,
                    padding: "20px 20px",
                    background: "white",
                    borderRadius: 12,
                    border: "1px solid #e2e8f0",
                  }}>
                    <div style={{
                      width: 44, height: 44,
                      background: "linear-gradient(135deg, #1a2b5e, #2a3f8f)",
                      borderRadius: 10,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, color: "white",
                    }}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#1a2b5e", marginBottom: 6 }}>{title}</div>
                      {lines.map((line) => (
                        <div key={line} style={{ fontSize: 13, color: "#64748b" }}>{line}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div style={{
                marginTop: 24,
                background: "linear-gradient(135deg, #1a2b5e, #1e40af)",
                borderRadius: 16, padding: "24px",
                color: "white",
              }}>
                <MapPin size={24} style={{ marginBottom: 12 }} />
                <h4 style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>我们在金边</h4>
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>
                  我们的展厅及办公室位于金边市中心，欢迎您预约到访，亲身体验我们的产品与样板间。
                </p>
              </div>
            </div>

            {/* Right: Form */}
            <div style={{
              background: "white",
              borderRadius: 20,
              padding: "40px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 24px rgba(26,43,94,0.06)",
            }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <CheckCircle size={56} style={{ color: "#22c55e", margin: "0 auto 20px" }} />
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#1a2b5e", marginBottom: 12 }}>
                    提交成功！
                  </h3>
                  <p style={{ color: "#64748b", fontSize: 15 }}>
                    感谢您的留言，我们将在1个工作日内与您联系。
                  </p>
                </div>
              ) : (
                <>
                  <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1a2b5e", marginBottom: 8 }}>
                    发送询价 / 留言
                  </h2>
                  <p style={{ fontSize: 14, color: "#94a3b8", marginBottom: 32 }}>
                    填写以下表单，我们会尽快回复您
                  </p>
                  <form onSubmit={handleSubmit}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                      {[
                        { key: "name", label: "您的姓名 *", placeholder: "请输入姓名", required: true },
                        { key: "company", label: "公司名称", placeholder: "请输入公司名称", required: false },
                      ].map(({ key, label, placeholder, required }) => (
                        <div key={key}>
                          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>
                            {label}
                          </label>
                          <input
                            type="text"
                            placeholder={placeholder}
                            required={required}
                            value={form[key as keyof typeof form]}
                            onChange={e => setForm({ ...form, [key]: e.target.value })}
                            style={{
                              width: "100%", padding: "11px 14px",
                              border: "1.5px solid #e2e8f0",
                              borderRadius: 8, fontSize: 14, color: "#374151",
                              outline: "none", transition: "border-color 0.2s",
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                      {[
                        { key: "phone", label: "联系电话 *", placeholder: "+855 / +86...", type: "tel", required: true },
                        { key: "email", label: "电子邮件 *", placeholder: "example@email.com", type: "email", required: true },
                      ].map(({ key, label, placeholder, type, required }) => (
                        <div key={key}>
                          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>
                            {label}
                          </label>
                          <input
                            type={type}
                            placeholder={placeholder}
                            required={required}
                            value={form[key as keyof typeof form]}
                            onChange={e => setForm({ ...form, [key]: e.target.value })}
                            style={{
                              width: "100%", padding: "11px 14px",
                              border: "1.5px solid #e2e8f0",
                              borderRadius: 8, fontSize: 14, color: "#374151",
                              outline: "none",
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    <div style={{ marginBottom: 20 }}>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>
                        感兴趣的产品
                      </label>
                      <select
                        value={form.product}
                        onChange={e => setForm({ ...form, product: e.target.value })}
                        style={{
                          width: "100%", padding: "11px 14px",
                          border: "1.5px solid #e2e8f0",
                          borderRadius: 8, fontSize: 14, color: "#374151",
                          background: "white", outline: "none",
                        }}
                      >
                        <option value="">-- 请选择产品 --</option>
                        <option>自动门系统</option>
                        <option>洁净室工程</option>
                        <option>HVAC暖通系统</option>
                        <option>玻璃工程</option>
                        <option>智能门锁系统</option>
                        <option>综合解决方案</option>
                      </select>
                    </div>
                    <div style={{ marginBottom: 28 }}>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>
                        项目描述 / 留言
                      </label>
                      <textarea
                        rows={4}
                        placeholder="请描述您的项目需求、面积、用途等信息，我们将为您提供更精准的方案报价"
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        style={{
                          width: "100%", padding: "11px 14px",
                          border: "1.5px solid #e2e8f0",
                          borderRadius: 8, fontSize: 14, color: "#374151",
                          outline: "none", resize: "vertical",
                          fontFamily: "inherit",
                        }}
                      />
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                      <Send size={16} />
                      提交询价
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
