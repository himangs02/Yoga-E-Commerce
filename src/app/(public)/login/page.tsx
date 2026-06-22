import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log In | YogaFlow",
  description: "Log in to your YogaFlow account to access your programs.",
};

export default function LoginPage() {
  return (
    <section className="min-h-[calc(100vh-73px)] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center">Welcome Back</h1>
        <p className="mt-2 text-center text-muted-foreground">
          Log in to continue your yoga journey
        </p>

        {/* Login form will be implemented with NextAuth */}
        <div className="mt-8 border rounded-2xl p-8 text-center text-muted-foreground">
          Login form — NextAuth integration pending
        </div>
      </div>
    </section>
  );
}
