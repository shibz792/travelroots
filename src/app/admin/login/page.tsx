import Image from "next/image";
import { Lock } from "lucide-react";
import { loginAction } from "@/app/admin/actions";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-teal-light/40 px-6 dark:bg-background">
      <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-8 shadow-brand">
        <div className="flex flex-col items-center text-center">
          <Image
            src={siteConfig.logo}
            alt={`${siteConfig.name} logo`}
            width={160}
            height={40}
            className="h-9 w-auto"
          />
          <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-teal-light">
            <Lock className="h-5 w-5 text-brand-teal-dark" />
          </div>
          <h1 className="mt-4 font-heading text-xl font-bold text-foreground">Admin Login</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Enter the admin password to manage tours, blog posts and site content.
          </p>
        </div>

        <form action={loginAction} className="mt-6 space-y-4">
          <div>
            <label htmlFor="password" className="text-sm font-semibold text-foreground">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoFocus
              className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
            />
          </div>

          {params.error ? (
            <p className="text-sm font-medium text-destructive">
              Incorrect password. Please try again.
            </p>
          ) : null}

          <button
            type="submit"
            className="w-full rounded-full bg-brand-coral px-6 py-2.5 text-sm font-bold text-white shadow-brand transition-colors hover:bg-brand-coral-dark"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}
