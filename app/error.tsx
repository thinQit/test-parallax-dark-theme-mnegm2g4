"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-4 px-6">
      <h2 className="text-3xl">Something went wrong.</h2>
      <p className="text-muted-foreground">{error.message}</p>
      <button onClick={reset} className="rounded-lg border border-border px-6 py-3 hover:border-primary transition-all duration-200 hover:scale-105">
        Try again
      </button>
    </div>
  );
}
