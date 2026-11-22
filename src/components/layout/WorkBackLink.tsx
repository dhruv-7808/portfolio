import Link from "next/link";

export function WorkBackLink() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-8">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        ← Back to work
      </Link>
    </div>
  );
}
