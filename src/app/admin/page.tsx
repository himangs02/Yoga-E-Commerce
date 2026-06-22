export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <p className="mt-2 text-muted-foreground">
        Platform overview and key metrics.
      </p>

      <div className="mt-8 grid md:grid-cols-4 gap-6">
        <div className="border rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Total Users</p>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>
        <div className="border rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Active Programs</p>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>
        <div className="border rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Total Enrollments</p>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>
        <div className="border rounded-xl p-6">
          <p className="text-sm text-muted-foreground">Revenue (₹)</p>
          <p className="text-3xl font-bold mt-2">0</p>
        </div>
      </div>
    </div>
  );
}
