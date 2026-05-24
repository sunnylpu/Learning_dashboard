"use client";

import { motion } from "framer-motion";
import { Flame, CalendarDays } from "lucide-react";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const STREAK_DATA = [
  { day: "M", status: "done" },
  { day: "T", status: "done" },
  { day: "W", status: "done" },
  { day: "T", status: "done" },
  { day: "F", status: "done" },
  { day: "S", status: "done" },
  { day: "S", status: "today" },
];

export default function HeroTile() {
  const now = new Date();
  const hours = now.getHours();
  const greeting =
    hours < 12 ? "Good morning" : hours < 17 ? "Good afternoon" : "Good evening";

  return (
    <article className="bento-tile tile-hero" style={{ position: "relative", overflow: "hidden" }}>
      <div
        className="tile-glow"
        style={{
          width: 300,
          height: 300,
          background: "var(--accent-primary)",
          top: -100,
          right: -50,
          opacity: 0.08,
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
          <span className="hero-greeting">{greeting}</span>
        </div>

        <h1 className="hero-name">Welcome back, Alex! 👋</h1>

        <p className="hero-subtitle">
          You&apos;ve completed{" "}
          <strong style={{ color: "var(--text-primary)" }}>3 lessons</strong> today. Keep the
          momentum going — you&apos;re on a roll!
        </p>

        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 28,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.2)",
              borderRadius: 12,
              padding: "10px 16px",
            }}
          >
            <CalendarDays size={16} color="var(--accent-primary)" />
            <span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent-primary)" }}>
              12 courses enrolled
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(16,185,129,0.1)",
              border: "1px solid rgba(16,185,129,0.2)",
              borderRadius: 12,
              padding: "10px 16px",
            }}
          >
            <Flame size={16} color="var(--accent-emerald)" />
            <span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent-emerald)" }}>
              248 XP this week
            </span>
          </div>
        </div>

        <div style={{ marginTop: 32 }}>
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 12 }}>
            WEEKLY PROGRESS
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            {STREAK_DATA.map((d, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <motion.div
                  className={`streak-day ${d.status}`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 20 }}
                >
                  {d.status === "done" && "✓"}
                  {d.status === "today" && "•"}
                  {d.status === "missed" && ""}
                </motion.div>
                <p
                  style={{
                    fontSize: 10,
                    color: "var(--text-muted)",
                    marginTop: 4,
                    fontWeight: 500,
                  }}
                >
                  {d.day}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
