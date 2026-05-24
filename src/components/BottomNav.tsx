"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, BookOpen, BarChart2, Settings, Zap } from "lucide-react";

const mobileNavItems = [
  { id: "dashboard", icon: LayoutDashboard, label: "Home" },
  { id: "courses", icon: BookOpen, label: "Courses" },
  { id: "achievements", icon: Zap, label: "XP" },
  { id: "analytics", icon: BarChart2, label: "Stats" },
  { id: "settings", icon: Settings, label: "Settings" },
];

export default function BottomNav() {
  const [activeItem, setActiveItem] = useState("dashboard");

  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      {mobileNavItems.map((item) => {
        const isActive = activeItem === item.id;
        return (
          <button
            key={item.id}
            id={`mobile-nav-${item.id}`}
            className={`bottom-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setActiveItem(item.id)}
            aria-current={isActive ? "page" : undefined}
          >
            <div style={{ position: "relative" }}>
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-highlight"
                  style={{
                    position: "absolute",
                    inset: -6,
                    borderRadius: 10,
                    background: "rgba(99,102,241,0.15)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}
              <item.icon size={22} style={{ position: "relative", zIndex: 1 }} />
            </div>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
