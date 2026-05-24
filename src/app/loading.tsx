import CourseCardSkeleton from "@/components/CourseCardSkeleton";

export default function Loading() {
  return (
    <div style={{ gridColumn: "span 12", display: "contents" }}>
      {[0, 1, 2, 3].map((i) => (
        <CourseCardSkeleton key={i} />
      ))}
    </div>
  );
}
