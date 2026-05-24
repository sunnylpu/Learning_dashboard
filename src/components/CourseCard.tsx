"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Brain,
  Database,
  Globe,
  Cpu,
  Palette,
  Terminal,
  Layers,
  BookOpen,
  Zap,
  Shield,
  BarChart2,
} from "lucide-react";
import type { Course } from "@/types";
import ProgressBar from "./ProgressBar";

const iconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Code2,
  Brain,
  Database,
  Globe,
  Cpu,
  Palette,
  Terminal,
  Layers,
  BookOpen,
  Zap,
  Shield,
  BarChart2,
};

const colorPalettes = [
  {
    icon: "#6366f1",
    iconBg: "rgba(99,102,241,0.15)",
    bar: "linear-gradient(90deg, #6366f1, #8b5cf6)",
    mesh: "radial-gradient(ellipse at top left, rgba(99,102,241,0.12) 0%, transparent 70%)",
    glow: "rgba(99,102,241,0.08)",
  },
  {
    icon: "#10b981",
    iconBg: "rgba(16,185,129,0.15)",
    bar: "linear-gradient(90deg, #10b981, #06d6a0)",
    mesh: "radial-gradient(ellipse at top right, rgba(16,185,129,0.12) 0%, transparent 70%)",
    glow: "rgba(16,185,129,0.08)",
  },
  {
    icon: "#f59e0b",
    iconBg: "rgba(245,158,11,0.15)",
    bar: "linear-gradient(90deg, #f59e0b, #f97316)",
    mesh: "radial-gradient(ellipse at bottom left, rgba(245,158,11,0.12) 0%, transparent 70%)",
    glow: "rgba(245,158,11,0.08)",
  },
  {
    icon: "#0ea5e9",
    iconBg: "rgba(14,165,233,0.15)",
    bar: "linear-gradient(90deg, #0ea5e9, #38bdf8)",
    mesh: "radial-gradient(ellipse at bottom right, rgba(14,165,233,0.12) 0%, transparent 70%)",
    glow: "rgba(14,165,233,0.08)",
  },
];

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const palette = colorPalettes[index % colorPalettes.length];
  const IconComponent = iconMap[course.icon_name] ?? BookOpen;

  return (
    <motion.article
      className="bento-tile tile-course"
      whileHover={{
        scale: 1.02,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div
        className="course-gradient-mesh"
        style={{ background: palette.mesh }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 20,
          opacity: 0,
          transition: "opacity 0.3s ease",
          background: palette.glow,
          pointerEvents: "none",
        }}
        className="tile-hover-glow"
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div
          className="course-icon-wrapper"
          style={{ background: palette.iconBg }}
        >
          <IconComponent size={22} color={palette.icon} />
        </div>

        <h2 className="course-title">{course.title}</h2>

        <div className="course-progress-label">
          <span className="course-progress-text">Progress</span>
          <span className="course-progress-pct">{course.progress}%</span>
        </div>

        <ProgressBar
          progress={course.progress}
          color={palette.bar}
          delay={index * 0.1}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 16,
          }}
        >
          <span
            style={{
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            {course.progress < 50
              ? "Just started"
              : course.progress < 80
              ? "In progress"
              : "Almost done!"}
          </span>
          <motion.button
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: palette.icon,
              background: palette.iconBg,
              border: "none",
              borderRadius: 8,
              padding: "5px 12px",
              cursor: "pointer",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            aria-label={`Continue ${course.title}`}
          >
            Continue →
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
