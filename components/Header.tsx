"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Phone } from "lucide-react";

const navItems = [
  { label: "首页", href: "/" },
  {
    label: "产品中心",
    href: "/products",
    children: [
      { label: "自动门系统", href: "/products/automatic-doors", desc: "感应门、平移门、旋转门" },
      { label: "洁净室工程", href: "/products/clean-room", desc: "GMP洁净室、无菌室" },
      { label: "HVAC暖通", href: "/products/hvac", desc: "净化空调、通风系统" },
      { label: "玻璃工程", href: "/products/glass", desc: "幕墙、玻璃隔断" },
      { label: "智能门锁", href: "/products/door-locks", desc: "人脸识别、指纹门禁" },
    ],
  },
  { label: "关于我们", href: "/about" },
  { label: "联系我们", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        background: scrolled
          ? "rgba(255,255,255,0.95)"
          : "rgba(255,255,255,0)",
        boxShadow: scrolled ? "0 4px 24px rgba(26,43,94,0.1)" : "none",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(26,43,94,0.06)" : "1px solid transparent",
      }}
    >
      <div className="container-xl" style={{ display: "flex", alignItems: "center", height: 74, justifyContent: "space-between" }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <img
            src="/logo.png"
            alt="CROWN 皇冠"
            style={{
              height: 42,
              width: "auto",
              display: "block",
              filter: scrolled ? "none" : "brightness(0) invert(1)",
              transition: "filter 0.3s ease, transform 0.3s ease",
            }}
          />
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 2 }} className="hidden-mobile">
          {navItems.map((item) =>
            item.children ? (
              <div
                key={item.label}
                style={{ position: "relative" }}
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button style={{
                  display: "flex", alignItems: "center", gap: 4,
                  padding: "8px 16px",
                  background: "none", border: "none", cursor: "pointer",
                  color: scrolled ? "#1e293b" : "white",
                  fontWeight: 500, fontSize: 14,
                  borderRadius: 8,
                  transition: "all 0.25s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = scrolled ? "rgba(26,43,94,0.06)" : "rgba(255,255,255,0.12)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
                >
                  {item.label}
                  <ChevronDown size={14} style={{ transition: "transform 0.25s", transform: dropdownOpen ? "rotate(180deg)" : "rotate(0)" }} />
                </button>
                {dropdownOpen && (
                  <div style={{
                    position: "absolute",
                    top: "calc(100% + 10px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "white",
                    borderRadius: 16,
                    boxShadow: "0 20px 60px rgba(26,43,94,0.15)",
                    padding: "12px 0",
                    minWidth: 260,
                    zIndex: 100,
                    border: "1px solid #e2e8f0",
                    animation: "fadeInUp 0.2s ease forwards",
                  }}>
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} style={{
                        display: "block",
                        padding: "12px 20px",
                        textDecoration: "none",
                        transition: "all 0.2s ease",
                      }}
                        onMouseEnter={e => { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.paddingLeft = "28px"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.paddingLeft = "20px"; }}
                      >
                        <div style={{ fontWeight: 600, fontSize: 14, color: "#1a2b5e" }}>{child.label}</div>
                        <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{child.desc}</div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="nav-link" style={{
                padding: "8px 16px",
                textDecoration: "none",
                color: scrolled ? "#1e293b" : "white",
                fontWeight: 500,
                fontSize: 14,
                borderRadius: 8,
                transition: "all 0.25s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = scrolled ? "rgba(26,43,94,0.06)" : "rgba(255,255,255,0.12)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* CTA */}
        <a href="tel:+85512345678" style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "10px 22px",
          background: scrolled ? "linear-gradient(135deg, #1a2b5e, #2a3f8f)" : "rgba(255,255,255,0.2)",
          backdropFilter: "blur(8px)",
          color: "white", borderRadius: 10,
          textDecoration: "none", fontWeight: 600, fontSize: 14,
          transition: "all 0.3s ease",
          border: scrolled ? "none" : "1px solid rgba(255,255,255,0.35)",
        }}
          className="hidden-mobile"
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,43,94,0.3)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
        >
          <Phone size={15} />
          联系我们
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: "none",
            background: scrolled ? "rgba(26,43,94,0.06)" : "rgba(255,255,255,0.12)",
            border: "none", cursor: "pointer",
            color: scrolled ? "#1a2b5e" : "white",
            padding: 8, borderRadius: 8,
            transition: "all 0.3s ease",
          }}
          className="show-mobile"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          background: "white",
          borderTop: "1px solid #f1f5f9",
          padding: "12px 0",
          boxShadow: "0 12px 40px rgba(26,43,94,0.1)",
        }}>
          <div className="container-xl">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link href={item.href || "#"} style={{
                  display: "block", padding: "14px 0",
                  fontWeight: 600, fontSize: 15, color: "#1a2b5e",
                  textDecoration: "none",
                  borderBottom: "1px solid #f1f5f9",
                }}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && item.children.map((child) => (
                  <Link key={child.href} href={child.href} style={{
                    display: "block", padding: "10px 16px",
                    fontSize: 14, color: "#64748b",
                    textDecoration: "none",
                  }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; align-items: center; justify-content: center; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateX(-50%) translateY(-8px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </header>
  );
}
