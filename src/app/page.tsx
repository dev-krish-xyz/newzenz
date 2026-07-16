import { getProducts } from "@/lib/products";
import Nav from "@/components/Nav";
import HeroCarousel from "@/components/HeroCarousel";
import FeatureBar from "@/components/FeatureBar";
import ProductGrid from "@/components/ProductGrid";
import WhatsAppButton from "@/components/WhatsAppButton";
import CustomOrderButton from "@/components/CustomOrderButton";

export default function Home() {
  const products = getProducts().filter((p) => p.available);
  const carouselProducts = products.slice(0, 6);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAFAF8" }}>
      <Nav />

      {/* ── Hero ── */}
      <section
        className="hero-pad"
        style={{
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#FAFAF8",
        }}
      >
        {/* Warm peach glow — same large soft bloom from reference */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-25%",
            right: "-6%",
            width: "72%",
            height: "150%",
            background:
              "radial-gradient(ellipse at 58% 48%, rgba(255,175,100,0.38) 0%, rgba(255,200,140,0.18) 36%, transparent 66%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Concentric ring pattern (very subtle) */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          <svg width="760" height="760" viewBox="0 0 760 760" fill="none" opacity="0.055">
            {[80, 140, 200, 260, 320, 380, 440, 500].map((r) => (
              <circle key={r} cx="380" cy="380" r={r} stroke="#7A6040" strokeWidth="1" />
            ))}
          </svg>
        </div>

        {/* ✦ sparkle accent top-right */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "3.5%",
            top: "20%",
            pointerEvents: "none",
            zIndex: 2,
            color: "#E85D26",
            fontSize: "20px",
            opacity: 0.6,
            lineHeight: 1,
          }}
        >
          ✦
        </div>

        {/* Main content */}
        <div className="hero-inner">
          {/* Left: text */}
          <div className="hero-text">
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                border: "1.5px solid #E85D26",
                borderRadius: "100px",
                padding: "6px 16px",
                marginBottom: "28px",
              }}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M5 1L6 3.8L9 5L6 6.2L5 9L4 6.2L1 5L4 3.8L5 1Z" fill="#E85D26" />
              </svg>
              <span
                style={{
                  color: "#E85D26",
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Premium 3D Printing
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(44px, 5.5vw, 72px)",
                lineHeight: 1.05,
                color: "#111111",
                letterSpacing: "-0.03em",
                marginBottom: "24px",
              }}
            >
              From Ideas
              <br />
              to{" "}
              <span style={{ color: "#E85D26" }}>Reality.</span>
            </h1>

            {/* Subtext */}
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "17px",
                color: "#666666",
                lineHeight: 1.75,
                marginBottom: "36px",
                maxWidth: "440px",
              }}
            >
              High-quality 3D printed objects, custom creations, and unique designs — crafted with{" "}
              <strong style={{ color: "#111111", fontWeight: 600 }}>precision</strong> and{" "}
              <strong style={{ color: "#111111", fontWeight: 600 }}>delivered</strong> to your
              doorstep.
            </p>

            {/* CTAs */}
            <div
              style={{
                display: "flex",
                gap: "14px",
                alignItems: "center",
                marginBottom: "40px",
                flexWrap: "wrap",
              }}
            >
              <a
                href="#products"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "#E85D26",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  fontWeight: 600,
                  padding: "14px 28px",
                  borderRadius: "8px",
                  textDecoration: "none",
                }}
              >
                Explore Creations →
              </a>
              <CustomOrderButton />
            </div>

            {/* Social proof */}
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              {/* Avatar cluster */}
              <div style={{ display: "flex" }}>
                {[
                  { bg: "#7BB5E8", initials: "K" },
                  { bg: "#E8A87B", initials: "A" },
                  { bg: "#8BE8B5", initials: "R" },
                ].map((a, i) => (
                  <div
                    key={i}
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "50%",
                      backgroundColor: a.bg,
                      border: "2.5px solid #FAFAF8",
                      marginLeft: i === 0 ? 0 : "-12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "var(--font-display)",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    {a.initials}
                  </div>
                ))}
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    color: "#111111",
                    margin: 0,
                    lineHeight: 1.3,
                  }}
                >
                  Trusted by <strong>500+</strong> happy customers
                </p>
                <div style={{ display: "flex", gap: "1px", marginTop: "4px" }}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} style={{ color: "#E85D26", fontSize: "15px", lineHeight: 1 }}>
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: product carousel */}
          <div className="hero-carousel">
            <HeroCarousel products={carouselProducts} />
          </div>
        </div>
      </section>

      {/* ── Feature bar ── */}
      <FeatureBar />

      {/* ── Products ── */}
      <section
        id="products"
        className="products-section"
      >
        <div style={{ marginBottom: "56px" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "rgba(232,93,38,0.08)",
              color: "#E85D26",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "5px 12px",
              borderRadius: "100px",
              marginBottom: "16px",
            }}
          >
            Portfolio
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 3vw, 40px)",
              fontWeight: 700,
              color: "#111111",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              maxWidth: "480px",
            }}
          >
            Our Portfolio of{" "}
            <span style={{ color: "#E85D26" }}>3D Prints.</span>
          </h2>
        </div>

        <ProductGrid products={products} />
      </section>

      {/* ── How It Works ── */}
      <section
        id="how-it-works"
        className="hiw-section"
        style={{ backgroundColor: "#111111" }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "clamp(36px, 5vw, 64px)" }}>
            <span
              style={{
                display: "inline-block",
                backgroundColor: "rgba(232,93,38,0.15)",
                color: "#E85D26",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "5px 14px",
                borderRadius: "100px",
                marginBottom: "16px",
              }}
            >
              Process
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(28px, 3vw, 40px)",
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              How It Works
            </h2>
          </div>

          <div className="hiw-grid">
            {[
              {
                step: "01",
                title: "Browse & Choose",
                desc: "Pick from our ready-to-print catalog or bring your own design.",
              },
              {
                step: "02",
                title: "Customize",
                desc: "Select material, color, and quantity. We'll advise on the best options.",
              },
              {
                step: "03",
                title: "Order on WhatsApp",
                desc: "Confirm via WhatsApp — no accounts needed. We'll send a quote instantly.",
              },
              {
                step: "04",
                title: "Receive It",
                desc: "Your print ships within 3–5 days, packaged to arrive in perfect shape.",
              },
            ].map((item) => (
              <div key={item.step}>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "36px",
                    fontWeight: 700,
                    color: "rgba(232,93,38,0.25)",
                    lineHeight: 1,
                    marginBottom: "16px",
                  }}
                >
                  {item.step}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    fontSize: "18px",
                    color: "#FFFFFF",
                    marginBottom: "10px",
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    color: "rgba(255,255,255,0.5)",
                    lineHeight: 1.65,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Custom Order CTA ── */}
      <section
        id="contact"
        className="cta-section"
        style={{
          background: "linear-gradient(135deg, #FFF5F0 0%, #FAFAF8 100%)",
          borderTop: "1px solid #E8E5E0",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "48px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ maxWidth: "560px" }}>
            <span
              style={{
                display: "inline-block",
                backgroundColor: "rgba(232,93,38,0.1)",
                color: "#E85D26",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "5px 12px",
                borderRadius: "100px",
                marginBottom: "20px",
              }}
            >
              Custom Orders
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(30px, 3.5vw, 48px)",
                color: "#111111",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                marginBottom: "20px",
              }}
            >
              Have something{" "}
              <span style={{ color: "#E85D26" }}>unique</span>
              {" "}in mind?
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "17px",
                color: "#666666",
                lineHeight: 1.7,
                maxWidth: "440px",
              }}
            >
              Send us dimensions, a sketch, or even a rough idea. We&apos;ll quote within 24 hours
              and have it printed to spec.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <CustomOrderButton label="Start Custom Order →" variant="filled" />
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "13px",
                color: "#999999",
                textAlign: "center",
              }}
            >
              Reply guaranteed within 24 hours
            </p>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="footer-outer"
        style={{ backgroundColor: "#0D0D0D" }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: "40px",
              paddingBottom: "40px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {/* Brand */}
            <div style={{ maxWidth: "280px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <svg width="26" height="26" viewBox="0 0 30 30" fill="none" aria-hidden="true">
                  <path d="M15 3L27 9.5L15 16L3 9.5L15 3Z" fill="#FF7B4B" />
                  <path d="M27 9.5V20.5L15 27V16L27 9.5Z" fill="#E85D26" />
                  <path d="M3 9.5L15 16V27L3 20.5V9.5Z" fill="#C24412" />
                </svg>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "18px",
                    color: "#FFFFFF",
                  }}
                >
                  Newzenz
                </span>
              </div>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.4)",
                  lineHeight: 1.6,
                }}
              >
                Precision 3D printing for everyone. Custom parts, desk accessories, and home
                objects — order via WhatsApp.
              </p>
            </div>

            {/* Links */}
            <div style={{ display: "flex", gap: "64px", flexWrap: "wrap" }}>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.35)",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: "14px",
                  }}
                >
                  Products
                </p>
                {["Organization", "Desk", "Home", "Custom"].map((l) => (
                  <a
                    key={l}
                    href="#products"
                    style={{
                      display: "block",
                      fontFamily: "var(--font-body)",
                      fontSize: "14px",
                      color: "rgba(255,255,255,0.45)",
                      textDecoration: "none",
                      marginBottom: "10px",
                    }}
                  >
                    {l}
                  </a>
                ))}
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.35)",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: "14px",
                  }}
                >
                  Company
                </p>
                {["About", "How It Works", "Materials", "Contact"].map((l) => (
                  <a
                    key={l}
                    href="#"
                    style={{
                      display: "block",
                      fontFamily: "var(--font-body)",
                      fontSize: "14px",
                      color: "rgba(255,255,255,0.45)",
                      textDecoration: "none",
                      marginBottom: "10px",
                    }}
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              paddingTop: "28px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "rgba(255,255,255,0.25)",
              }}
            >
              © {new Date().getFullYear()} Newzenz. All rights reserved.
            </p>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "12px",
                color: "rgba(255,255,255,0.25)",
              }}
            >
              FDM · PETG · PLA+ · ASA
            </p>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
