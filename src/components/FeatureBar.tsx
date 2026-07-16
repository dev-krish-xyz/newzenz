const features = [
  {
    title: "Precision Printing",
    sub: "High detail & accuracy",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3L20.5 7.5V16.5L12 21L3.5 16.5V7.5L12 3Z" stroke="#E85D26" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 3L20.5 7.5L12 12L3.5 7.5L12 3Z" stroke="#E85D26" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="12" y1="12" x2="12" y2="21" stroke="#E85D26" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Premium Materials",
    sub: "Strong, durable & safe",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2L21 6.5V17.5L12 22L3 17.5V6.5L12 2Z" stroke="#E85D26" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 7L16.5 9.5V14.5L12 17L7.5 14.5V9.5L12 7Z" stroke="#E85D26" strokeWidth="1.25" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Custom Made",
    sub: "Your idea, we print it",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M16 3L21 8L8 21H3V16L16 3Z" stroke="#E85D26" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M14 5L19 10" stroke="#E85D26" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Fast Turnaround",
    sub: "Quick production & delivery",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2L6 14H13L11 22L20 9H13L15 2H13Z" stroke="#E85D26" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function FeatureBar() {
  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        borderTop: "1px solid #E8E5E0",
        borderBottom: "1px solid #E8E5E0",
      }}
    >
      <div className="feature-bar-inner">
        {features.map((f, i) => (
          <div key={i} className="feature-item">
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: "rgba(232,93,38,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {f.icon}
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: "14px",
                  color: "#111111",
                  margin: 0,
                  lineHeight: 1.3,
                }}
              >
                {f.title}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "13px",
                  color: "#888888",
                  margin: 0,
                  lineHeight: 1.4,
                }}
              >
                {f.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
