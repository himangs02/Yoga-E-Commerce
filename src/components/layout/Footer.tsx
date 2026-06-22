import Link from "next/link";

const footerLinks = {
  Platform: [
    { href: "/programs", label: "All Programs" },
    { href: "/instructors", label: "Instructors" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" },
  ],
  Programs: [
    { href: "/programs?type=beginner", label: "Beginner Yoga" },
    { href: "/programs?type=weight-loss", label: "Weight Loss" },
    { href: "/programs?type=flexibility", label: "Flexibility" },
    { href: "/programs?type=meditation", label: "Meditation" },
  ],
  Support: [
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact Us" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              Yoga<span className="text-primary">Flow</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Transform your body and mind with expert-led yoga programs,
              personalized learning paths, and a supportive community.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} YogaFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-muted-foreground">
              Built with ❤️ for wellness
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
