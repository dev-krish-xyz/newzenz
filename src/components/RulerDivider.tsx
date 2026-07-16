"use client";

export default function RulerDivider() {
  const ticks = Array.from({ length: 40 });
  return (
    <div className="relative w-full overflow-hidden" aria-hidden="true">
      <div className="h-px w-full" style={{ backgroundColor: "#DAD7CF" }} />
      <div className="flex items-end mt-0">
        {ticks.map((_, i) => (
          <div
            key={i}
            className="flex-1"
            style={{
              height: i % 5 === 0 ? "8px" : "4px",
              borderLeft: "1px solid #DAD7CF",
            }}
          />
        ))}
      </div>
    </div>
  );
}
