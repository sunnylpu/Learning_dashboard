import { getCourses } from "@/lib/courses";
import CourseCard from "./CourseCard";
import { AlertTriangle } from "lucide-react";

export default async function CourseGrid() {
  let courses;

  try {
    courses = await getCourses();
  } catch {
    return (
      <div
        className="bento-tile"
        style={{
          gridColumn: "span 12",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          textAlign: "center",
          padding: 40,
          minHeight: 200,
        }}
      >
        <AlertTriangle size={32} color="var(--accent-rose)" />
        <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>
          Unable to load courses
        </p>
        <p style={{ fontSize: 13, color: "var(--text-muted)", maxWidth: 360 }}>
          Could not connect to the database. Please verify your Supabase credentials in{" "}
          <code style={{ color: "var(--accent-primary)" }}>.env.local</code> and try again.
        </p>
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div
        className="bento-tile"
        style={{
          gridColumn: "span 12",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          textAlign: "center",
          padding: 40,
          minHeight: 200,
        }}
      >
        <p style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>
          No courses yet
        </p>
        <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
          Add some rows to your Supabase <code style={{ color: "var(--accent-primary)" }}>courses</code> table to get started.
        </p>
      </div>
    );
  }

  return (
    <>
      {courses.map((course, index) => (
        <CourseCard key={course.id} course={course} index={index} />
      ))}
    </>
  );
}
