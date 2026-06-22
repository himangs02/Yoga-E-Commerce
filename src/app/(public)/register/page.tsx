import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account | YogaFlow",
  description:
    "Create your YogaFlow account and start your yoga learning journey today.",
};

export default function RegisterPage() {
  return (
    <section className="min-h-[calc(100vh-73px)] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center">Create Your Account</h1>
        <p className="mt-2 text-center text-muted-foreground">
          Start your free trial — no credit card required
        </p>

        {/* Registration form will be implemented with NextAuth */}
        <div className="mt-8 border rounded-2xl p-8 text-center text-muted-foreground">
          Register form — NextAuth integration pending
        </div>
      </div>
    </section>
  );
}
