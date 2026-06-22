export default function AdminInstructorsPage() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Instructors</h1>
          <p className="mt-2 text-muted-foreground">
            Manage yoga instructors and their profiles.
          </p>
        </div>
        <button className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
          Add Instructor
        </button>
      </div>

      <div className="mt-8 border rounded-xl p-8 text-center text-muted-foreground">
        Instructors table — CRUD implementation pending
      </div>
    </div>
  );
}
