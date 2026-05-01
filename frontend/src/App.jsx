import { useState, useEffect } from "react";

const navItems = [
  { icon: "⬡", label: "Dashboard", active: true },
  { icon: "◈", label: "Agents", active: false },
  { icon: "◎", label: "Analytics", active: false },
];

const MetricCard = ({ label, value, delta, color }) => (
  <div style={{
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "16px",
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    flex: 1,
    minWidth: "140px",
    position: "relative",
    overflow: "hidden",
  }}>
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, height: "2px",
      background: color,
    }} />
    <span style={{ fontSize: "11px", letterSpacing: "0.12em", color: "#6b7280", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>{label}</span>
    <span style={{ fontSize: "26px", fontWeight: "700", color: "#f9fafb", fontFamily: "'Syne', sans-serif" }}>{value}</span>
    <span style={{ fontSize: "12px", color: delta > 0 ? "#34d399" : "#f87171", fontFamily: "'DM Mono', monospace" }}>
      {delta > 0 ? "▲" : "▼"} {Math.abs(delta)}% vs yesterday
    </span>
  </div>
);

const InsightRow = ({ icon, text, type, delay }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  const colors = {
    warning: { bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.2)", dot: "#fbbf24" },
    insight: { bg: "rgba(129,140,248,0.08)", border: "rgba(129,140,248,0.2)", dot: "#818cf8" },
    action: { bg: "rgba(52,211,153,0.08)", border: "rgba(52,211,153,0.2)", dot: "#34d399" },
    success: { bg: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.35)", dot: "#34d399" },
  };
  const c = colors[type] || colors.insight;

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "14px",
      background: c.bg, border: `1px solid ${c.border}`,
      borderRadius: "12px", padding: "14px 18px",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(10px)",
      transition: "all 0.5s cubic-bezier(0.22,1,0.36,1)",
    }}>
      <div style={{
        width: "8px", height: "8px", borderRadius: "50%",
        background: c.dot, flexShrink: 0,
        boxShadow: `0 0 8px ${c.dot}`,
      }} />
      <span style={{ fontSize: "13px", color: "#e2e8f0", fontFamily: "'DM Sans', sans-serif", lineHeight: 1.5 }}>
        <span style={{ marginRight: "8px" }}>{icon}</span>{text}
      </span>
    </div>
  );
};

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [pulse, setPulse] = useState(false);

  const runSystem = async () => {
    try {
      setLoading(true);
      setData(null);
      const res = await fetch("http://127.0.0.1:8000/run-ai");
      const result = await res.json();
      setData(result);
      setPulse(true);
      setTimeout(() => setPulse(false), 1000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080b12; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(99,102,241,0.3); }
          50% { box-shadow: 0 0 40px rgba(99,102,241,0.6); }
        }
        .run-btn {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border: none;
          color: white;
          padding: 11px 24px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          letter-spacing: 0.04em;
          transition: all 0.2s;
          position: relative;
          overflow: hidden;
        }
        .run-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(99,102,241,0.4);
        }
        .run-btn:active { transform: translateY(0); }
        .run-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
        .nav-item {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 14px; border-radius: 10px;
          cursor: pointer; transition: all 0.2s;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 500;
          color: #6b7280;
        }
        .nav-item:hover { color: #e2e8f0; background: rgba(255,255,255,0.04); }
        .nav-item.active {
          color: #e2e8f0;
          background: rgba(99,102,241,0.12);
          border: 1px solid rgba(99,102,241,0.2);
        }
      `}</style>

      <div style={{
        display: "flex", minHeight: "100vh",
        background: "#080b12", color: "white",
        fontFamily: "'DM Sans', sans-serif",
      }}>

        {/* ── Sidebar ── */}
        <div style={{
          width: "220px", flexShrink: 0,
          background: "rgba(255,255,255,0.02)",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          padding: "28px 16px",
          display: "flex", flexDirection: "column", gap: "32px",
        }}>
          {/* Logo */}
          <div style={{ padding: "0 8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
              <div style={{
                width: "32px", height: "32px", borderRadius: "8px",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "16px",
              }}>🤖</div>
              <span style={{ fontSize: "16px", fontWeight: "800", fontFamily: "'Syne', sans-serif", letterSpacing: "0.01em" }}>
                AI Growth
              </span>
            </div>
            <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", marginTop: "20px" }} />
          </div>

          {/* Nav */}
          <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <span style={{ fontSize: "10px", letterSpacing: "0.12em", color: "#4b5563", marginBottom: "6px", paddingLeft: "14px", fontFamily: "'DM Mono', monospace" }}>MENU</span>
            {navItems.map(item => (
              <div
                key={item.label}
                className={`nav-item${activeNav === item.label ? " active" : ""}`}
                onClick={() => setActiveNav(item.label)}
              >
                <span style={{ fontSize: "15px" }}>{item.icon}</span>
                {item.label}
              </div>
            ))}
          </nav>

          {/* Status dot */}
          <div style={{ marginTop: "auto", padding: "0 8px" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: "8px",
              background: "rgba(52,211,153,0.06)", border: "1px solid rgba(52,211,153,0.15)",
              borderRadius: "8px", padding: "10px 12px",
            }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d399", boxShadow: "0 0 6px #34d399" }} />
              <span style={{ fontSize: "11px", color: "#34d399", fontFamily: "'DM Mono', monospace" }}>System Online</span>
            </div>
          </div>
        </div>

        {/* ── Main Content ── */}
        <div style={{ flex: 1, padding: "36px 40px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "28px" }}>

          {/* Header */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <h2 style={{ fontSize: "26px", fontWeight: "800", fontFamily: "'Syne', sans-serif", letterSpacing: "-0.02em", marginBottom: "4px" }}>
                Business Dashboard
              </h2>
              <p style={{ fontSize: "13px", color: "#6b7280" }}>
                AI-powered insights for your growth engine
              </p>
            </div>
            <button className="run-btn" onClick={runSystem} disabled={loading}>
              {loading ? "⟳ Running..." : "▶ Run AI System"}
            </button>
          </div>

          {/* Metric Cards */}
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <MetricCard label="Revenue" value="₹2.4L" delta={-3.2} color="linear-gradient(90deg,#f87171,#fb923c)" />
            <MetricCard label="Orders" value="1,847" delta={-5.1} color="linear-gradient(90deg,#facc15,#fb923c)" />
            <MetricCard label="Conversion" value="3.8%" delta={1.2} color="linear-gradient(90deg,#34d399,#059669)" />
            <MetricCard label="Avg. Basket" value="₹1,280" delta={-1.5} color="linear-gradient(90deg,#818cf8,#6366f1)" />
          </div>

          {/* Insight Panel */}
          <div style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "20px",
            padding: "28px",
            animation: pulse ? "glow 1s ease" : "none",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "10px",
                  background: "linear-gradient(135deg,rgba(99,102,241,0.2),rgba(139,92,246,0.2))",
                  border: "1px solid rgba(99,102,241,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
                }}>◈</div>
                <div>
                  <h3 style={{ fontSize: "15px", fontWeight: "700", fontFamily: "'Syne', sans-serif" }}>AI Insight</h3>
                  <span style={{ fontSize: "11px", color: "#4b5563", fontFamily: "'DM Mono', monospace" }}>LIVE ANALYSIS</span>
                </div>
              </div>
              {data && (
                <span style={{
                  fontSize: "11px", padding: "4px 10px", borderRadius: "20px",
                  background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)",
                  color: "#34d399", fontFamily: "'DM Mono', monospace",
                }}>● COMPLETED</span>
              )}
            </div>

            {loading ? (
              <div style={{ display: "flex", alignItems: "center", gap: "14px", padding: "20px 0" }}>
                <div style={{
                  width: "18px", height: "18px", border: "2px solid rgba(99,102,241,0.3)",
                  borderTopColor: "#6366f1", borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }} />
                <span style={{ color: "#6b7280", fontSize: "13px" }}>Analyzing your business data...</span>
              </div>
            ) : data ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <InsightRow icon="⚠️" text={data.problem} type="warning" delay={0} />
                <InsightRow icon="💡" text={data.insight} type="insight" delay={120} />
                <InsightRow icon="📊" text={data.decision} type="action" delay={240} />
                <InsightRow icon="✅" text={data.action} type="success" delay={360} />
              </div>
            ) : (
              <div style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                padding: "36px 0", gap: "12px", color: "#374151",
              }}>
                <div style={{ fontSize: "36px", opacity: 0.4 }}>◎</div>
                <p style={{ fontSize: "13px" }}>Press <strong style={{ color: "#6366f1" }}>Run AI System</strong> to generate live insights</p>
              </div>
            )}
          </div>

          {/* Footer bar */}
          <div style={{ display: "flex", gap: "10px", alignItems: "center", marginTop: "auto" }}>
            {["GPT-4o", "Analyst Agent", "Campaign Agent"].map((tag) => (
              <span key={tag} style={{
                fontSize: "11px", padding: "4px 10px", borderRadius: "20px",
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                color: "#4b5563", fontFamily: "'DM Mono', monospace",
              }}>{tag}</span>
            ))}
            <span style={{ marginLeft: "auto", fontSize: "11px", color: "#1f2937", fontFamily: "'DM Mono', monospace" }}>
              v2.1.0 • AI Growth Platform
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
