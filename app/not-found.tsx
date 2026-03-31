import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-4 px-6">
      <h1 className="text-5xl">404</h1>
      <p className="text-muted-foreground">This page drifted out of orbit.</p>
      <Link href="/" className="rounded-lg border border-border px-6 py-3 hover:border-primary transition-all duration-200 hover:scale-105">
        Return Home
      </Link>
    </div>
  );
}
