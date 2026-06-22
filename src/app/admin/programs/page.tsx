export default function AdminProgramsPage() {
  return (
    <div>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Programs</h1>
          <p className="mt-2 text-muted-foreground">
            Create, edit, and manage yoga programs.
          </p>
        </div>
        <button className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
          Add Program
        </button>
      </div>

      <div className="mt-8 border rounded-xl p-8 text-center text-muted-foreground">
        Programs table — CRUD implementation pending
      </div>
    </div>
  );
}
