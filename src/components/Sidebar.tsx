"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Settings,
  Users,
  Zap,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bell,
} from "lucide-react";

interface NavItem {
  id: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  section?: string;
}

const navItems: NavItem[] = [
  { id: "dashboard", icon: LayoutDashboard, label: "Dashboard", section: "MAIN" },
  { id: "courses", icon: BookOpen, label: "My Courses" },
  { id: "analytics", icon: BarChart2, label: "Analytics" },
  { id: "community", icon: Users, label: "Community", section: "EXPLORE" },
  { id: "achievements", icon: Zap, label: "Achievements" },
  { id: "notifications", icon: Bell, label: "Notifications", section: "ACCOUNT" },
  { id: "settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      className={`sidebar ${collapsed ? "collapsed" : ""}`}
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <Zap size={18} color="white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              className="sidebar-logo-text"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              LearnFlow
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navItems.map((item, index) => {
          const isActive = activeItem === item.id;
          const showSection =
            item.section &&
            (index === 0 || navItems[index - 1].section !== item.section);

          return (
            <div key={item.id}>
              {showSection && (
                <AnimatePresence>
                  {!collapsed && (
                    <motion.p
                      className="nav-section-label"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      {item.section}
                    </motion.p>
                  )}
                </AnimatePresence>
              )}
              <button
                id={`nav-${item.id}`}
                className={`nav-item ${isActive ? "active" : ""}`}
                onClick={() => setActiveItem(item.id)}
                style={{ width: "100%", textAlign: "left" }}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <motion.span
                    className="nav-item-highlight"
                    layoutId="nav-highlight"
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
                <item.icon size={20} className="nav-item-icon" />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      className="nav-item-label"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          );
        })}
      </nav>

      <footer className="sidebar-footer">
        <button
          id="sidebar-logout"
          className="sidebar-toggle"
          style={{ marginBottom: 8 }}
          aria-label="Log out"
        >
          <LogOut size={20} style={{ flexShrink: 0 }} />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                className="sidebar-toggle-label"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                Log Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        <button
          id="sidebar-toggle"
          className="sidebar-toggle"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
        >
          {collapsed ? (
            <ChevronRight size={20} style={{ flexShrink: 0 }} />
          ) : (
            <ChevronLeft size={20} style={{ flexShrink: 0 }} />
          )}
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                className="sidebar-toggle-label"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                Collapse
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </footer>
    </motion.aside>
  );
}
