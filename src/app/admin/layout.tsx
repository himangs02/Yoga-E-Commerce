import Link from "next/link";
import {
  BookOpen,
  Video,
  Users,
  UserCheck,
  CreditCard,
  BarChart3,
} from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Overview", icon: BarChart3 },
  { href: "/admin/programs", label: "Programs", icon: BookOpen },
  { href: "/admin/lessons", label: "Lessons", icon: Video },
  { href: "/admin/instructors", label: "Instructors", icon: UserCheck },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/payments", label: "Payments", icon: CreditCard },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Add admin role check — redirect non-admins
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r bg-foreground text-background p-6">
        <Link href="/admin" className="text-xl font-bold tracking-tight mb-10">
          YogaFlow <span className="text-xs font-normal opacity-60">Admin</span>
        </Link>

        <nav className="flex-1 space-y-1">
          {adminLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium opacity-70 hover:opacity-100 hover:bg-white/10 transition-all"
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
