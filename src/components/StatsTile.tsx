"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, Award, Target } from "lucide-react";

const stats = [
  {
    id: "hours",
    icon: Clock,
    value: "128",
    unit: "hrs",
    label: "Time Learned",
    trend: "+12%",
    color: "var(--accent-primary)",
    bg: "rgba(99,102,241,0.1)",
    border: "rgba(99,102,241,0.2)",
  },
  {
    id: "certificates",
    icon: Award,
    value: "4",
    unit: "",
    label: "Certificates",
    trend: "+2 this month",
    color: "var(--accent-amber)",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.2)",
  },
  {
    id: "xp",
    icon: Target,
    value: "2.4K",
    unit: "XP",
    label: "Total XP",
    trend: "+248 this week",
    color: "var(--accent-emerald)",
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.2)",
  },
  {
    id: "rank",
    icon: TrendingUp,
    value: "#12",
    unit: "",
    label: "Global Rank",
    trend: "↑ 5 places",
    color: "var(--accent-sky)",
    bg: "rgba(14,165,233,0.1)",
    border: "rgba(14,165,233,0.2)",
  },
];

export default function StatsTile() {
  return (
    <article className="bento-tile tile-stats" style={{ position: "relative", overflow: "hidden" }}>
      <h2
        style={{
          fontSize: 16,
          fontWeight: 700,
          color: "var(--text-primary)",
          marginBottom: 20,
        }}
      >
        My Stats
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {stats.map((stat, i) => (
          <motion.div
            key={stat.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 14px",
              background: stat.bg,
              border: `1px solid ${stat.border}`,
              borderRadius: 12,
            }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 300, damping: 20 }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(255,255,255,0.06)",
                flexShrink: 0,
              }}
            >
              <stat.icon size={16} color={stat.color} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 1 }}>
                {stat.label}
              </p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: stat.color }}>
                  {stat.value}
                </span>
                {stat.unit && (
                  <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{stat.unit}</span>
                )}
              </div>
            </div>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: stat.color,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {stat.trend}
            </span>
          </motion.div>
        ))}
      </div>
    </article>
  );
}
