import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | YogaFlow",
};

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-2 text-muted-foreground">
        Welcome back! Here&apos;s an overview of your learning journey.
      </p>

      {/* Stats Cards */}
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="border rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Enrolled Programs</p>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>
        <div className="border rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Lessons Completed</p>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>
        <div className="border rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Certificates Earned</p>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>
      </div>

      {/* Continue Learning */}
      <div className="mt-12">
        <h2 className="text-xl font-bold mb-4">Continue Learning</h2>
        <div className="border rounded-xl p-8 text-center text-muted-foreground">
          No active programs yet. Browse programs to get started!
        </div>
      </div>
    </div>
  );
}
