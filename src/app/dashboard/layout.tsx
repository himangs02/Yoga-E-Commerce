import Link from "next/link";
import { BookOpen, BarChart3, Award, User } from "lucide-react";

const sidebarLinks = [
  { href: "/dashboard", label: "Overview", icon: BarChart3 },
  { href: "/dashboard/programs", label: "My Programs", icon: BookOpen },
  { href: "/dashboard/progress", label: "Progress", icon: BarChart3 },
  { href: "/dashboard/certificates", label: "Certificates", icon: Award },
  { href: "/dashboard/profile", label: "Profile", icon: User },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Add session check — redirect to /login if unauthenticated
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r bg-muted/30 p-6">
        <Link href="/" className="text-xl font-bold tracking-tight mb-10">
          Yoga<span className="text-primary">Flow</span>
        </Link>

        <nav className="flex-1 space-y-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">{children}</main>
    </div>
  );
}
