"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

export default function StreakTile() {
  const streakCount = 7;

  return (
    <article className="bento-tile tile-streak" style={{ position: "relative", overflow: "hidden" }}>
      <div
        className="tile-glow"
        style={{
          width: 200,
          height: 200,
          background: "var(--accent-amber)",
          bottom: -80,
          right: -60,
          opacity: 0.12,
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="streak-badge">
          <Flame size={14} />
          Current Streak
        </div>

        <motion.div
          className="streak-number"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        >
          {streakCount}
        </motion.div>
        <p className="streak-label">days in a row</p>

        <div style={{ marginTop: 24 }}>
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10 }}>
            THIS WEEK
          </p>
          <div className="streak-days">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
              <motion.div
                key={i}
                className={`streak-day ${i < 6 ? "done" : "today"}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 300, damping: 20 }}
                title={day}
              >
                {i < 6 ? "✓" : "•"}
              </motion.div>
            ))}
          </div>
        </div>

        <div
          style={{
            marginTop: 24,
            padding: "12px",
            background: "rgba(245,158,11,0.06)",
            borderRadius: 12,
            border: "1px solid rgba(245,158,11,0.12)",
          }}
        >
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 2 }}>
            Longest streak
          </p>
          <p style={{ fontSize: 20, fontWeight: 700, color: "var(--accent-amber)" }}>
            21 days
          </p>
        </div>
      </div>
    </article>
  );
}
