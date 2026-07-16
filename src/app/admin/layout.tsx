import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — Newzenz",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#F8F8F8", fontFamily: "system-ui, sans-serif" }}>
      <header
        style={{
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #E5E5E5",
          padding: "0 24px",
          height: "52px",
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <span style={{ fontWeight: 600, fontSize: "15px", color: "#16161A" }}>Newzenz Admin</span>
        <span style={{ color: "#DAD7CF" }}>|</span>
        <a href="/" style={{ fontSize: "13px", color: "#6B6B68" }}>
          ← Back to site
        </a>
      </header>
      <main style={{ padding: "32px 24px", maxWidth: "1100px", margin: "0 auto" }}>
        {children}
      </main>
    </div>
  );
}
