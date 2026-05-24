import { Suspense } from "react";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import HeroTile from "@/components/HeroTile";
import StreakTile from "@/components/StreakTile";
import ActivityTile from "@/components/ActivityTile";
import StatsTile from "@/components/StatsTile";
import CourseGrid from "@/components/CourseGrid";
import CourseCardSkeleton from "@/components/CourseCardSkeleton";
import PageHeader from "@/components/PageHeader";

export default function DashboardPage() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <BottomNav />

      <main className="main-content" id="main-content" aria-label="Dashboard main content">
        <PageHeader />

        <section className="bento-grid" aria-label="Dashboard tiles">
          <HeroTile />
          <StreakTile />

          <Suspense
            fallback={
              <>
                {[0, 1, 2, 3].map((i) => (
                  <CourseCardSkeleton key={i} />
                ))}
              </>
            }
          >
            <CourseGrid />
          </Suspense>

          <ActivityTile />
          <StatsTile />
        </section>
      </main>
    </div>
  );
}
