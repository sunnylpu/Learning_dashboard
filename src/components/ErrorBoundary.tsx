"use client";

import { Component, type ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div
            className="bento-tile tile-course"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              textAlign: "center",
              padding: 32,
            }}
          >
            <AlertTriangle size={32} color="var(--accent-rose)" />
            <p style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
              Failed to load courses
            </p>
            <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
              Please check your Supabase connection and try again.
            </p>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
