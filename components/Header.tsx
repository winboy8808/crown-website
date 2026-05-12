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
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(255,255,255,0.97)"
          : "transparent",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.1)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="container-xl" style={{ display: "flex", alignItems: "center", height: 72, justifyContent: "space-between" }}>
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
              transition: "filter 0.3s ease",
            }}
          />
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 4 }} className="hidden-mobile">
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
                  padding: "8px 14px",
                  background: "none", border: "none", cursor: "pointer",
                  color: scrolled ? "#1e293b" : "white",
                  fontWeight: 500, fontSize: 15,
                  borderRadius: 6,
                  transition: "background 0.2s",
                }}>
                  {item.label}
                  <ChevronDown size={14} />
                </button>
                {dropdownOpen && (
                  <div style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    left: 0,
                    background: "white",
                    borderRadius: 12,
                    boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
                    padding: "12px 0",
                    minWidth: 240,
                    zIndex: 100,
                    border: "1px solid #e2e8f0",
                  }}>
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} style={{
                        display: "block",
                        padding: "12px 20px",
                        textDecoration: "none",
                        transition: "background 0.2s",
                      }}
                        onMouseEnter={e => (e.currentTarget.style.background = "#f8fafc")}
                        onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                      >
                        <div style={{ fontWeight: 600, fontSize: 14, color: "#1a2b5e" }}>{child.label}</div>
                        <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{child.desc}</div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href} style={{
                padding: "8px 14px",
                textDecoration: "none",
                color: scrolled ? "#1e293b" : "white",
                fontWeight: 500,
                fontSize: 15,
                borderRadius: 6,
              }}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* CTA */}
        <a href="tel:+85512345678" style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "10px 20px",
          background: "#1a2b5e",
          color: "white", borderRadius: 8,
          textDecoration: "none", fontWeight: 600, fontSize: 14,
          transition: "background 0.2s",
        }}
          className="hidden-mobile"
        >
          <Phone size={15} />
          联系我们
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: "none",
            background: "none", border: "none", cursor: "pointer",
            color: scrolled ? "#1a2b5e" : "white",
            padding: 8,
          }}
          className="show-mobile"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{
          background: "white",
          borderTop: "1px solid #e2e8f0",
          padding: "16px 0",
        }}>
          <div className="container-xl">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link href={item.href || "#"} style={{
                  display: "block", padding: "12px 0",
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
                    display: "block", padding: "10px 20px",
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
          .show-mobile { display: block !important; }
        }
      `}</style>
    </header>
  );
}
