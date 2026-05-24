export default function CourseCardSkeleton() {
  return (
    <div className="bento-tile tile-course" style={{ position: "relative", overflow: "hidden" }}>
      <div className="skeleton-pulse" style={{ width: 48, height: 48, borderRadius: 14, marginBottom: 16 }} />
      <div className="skeleton-pulse" style={{ height: 18, width: "80%", marginBottom: 8 }} />
      <div className="skeleton-pulse" style={{ height: 14, width: "50%", marginBottom: 20 }} />
      <div className="skeleton-pulse" style={{ height: 6, width: "100%", borderRadius: 100, marginBottom: 12 }} />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div className="skeleton-pulse" style={{ height: 12, width: "35%" }} />
        <div className="skeleton-pulse" style={{ height: 24, width: "30%", borderRadius: 8 }} />
      </div>
    </div>
  );
}
