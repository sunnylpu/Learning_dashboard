"use client";

import { motion } from "framer-motion";

type Intensity = 0 | 1 | 2 | 3 | 4;

function seededRandom(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function generateActivityData(): Intensity[] {
  const data: Intensity[] = [];
  for (let i = 0; i < 182; i++) {
    const rand = seededRandom(i * 7 + 13);
    if (rand < 0.3) data.push(0);
    else if (rand < 0.5) data.push(1);
    else if (rand < 0.7) data.push(2);
    else if (rand < 0.88) data.push(3);
    else data.push(4);
  }
  return data;
}

const activityData = generateActivityData();

const intensityColors: Record<Intensity, string> = {
  0: "rgba(255,255,255,0.04)",
  1: "rgba(99,102,241,0.2)",
  2: "rgba(99,102,241,0.4)",
  3: "rgba(99,102,241,0.65)",
  4: "rgba(99,102,241,0.9)",
};

const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export default function ActivityTile() {
  const totalSessions = activityData.filter((d) => d > 0).length;
  const maxStreak = 21;

  return (
    <article className="bento-tile tile-activity" style={{ position: "relative", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          bottom: -60,
          left: -40,
          width: 300,
          height: 300,
          background: "var(--accent-primary)",
          borderRadius: "50%",
          filter: "blur(80px)",
          opacity: 0.05,
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <h2 className="activity-title">Learning Activity</h2>
            <p className="activity-subtitle">
              {totalSessions} active days in the last 6 months
            </p>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: 22, fontWeight: 800, color: "var(--accent-primary)" }}>
                {maxStreak}
              </p>
              <p style={{ fontSize: 11, color: "var(--text-muted)" }}>max streak</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ fontSize: 22, fontWeight: 800, color: "var(--text-primary)" }}>
                {totalSessions}
              </p>
              <p style={{ fontSize: 11, color: "var(--text-muted)" }}>total sessions</p>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          {monthLabels.map((m) => (
            <span key={m} style={{ fontSize: 11, color: "var(--text-muted)", flex: 1 }}>
              {m}
            </span>
          ))}
        </div>

        <div className="contribution-grid">
          {activityData.map((intensity, i) => (
            <motion.div
              key={i}
              className="contribution-cell"
              style={{ backgroundColor: intensityColors[intensity] }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: i * 0.002,
                type: "spring",
                stiffness: 400,
                damping: 25,
              }}
              title={`${intensity > 0 ? intensity : "No"} sessions`}
            />
          ))}
        </div>

        <div className="contribution-legend">
          <span className="legend-label">Less</span>
          <div className="legend-cells">
            {([0, 1, 2, 3, 4] as Intensity[]).map((level) => (
              <div
                key={level}
                className="legend-cell"
                style={{ backgroundColor: intensityColors[level] }}
              />
            ))}
          </div>
          <span className="legend-label">More</span>
        </div>
      </div>
    </article>
  );
}
