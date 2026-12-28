import Link from "next/link";

export default function NotFound() {
  return (
    <div data-one-screen className="flex h-[100svh] flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="ink page-name">Page not found</h1>
      <p className="mb-4 text-lg text-foreground/80">This one isn&apos;t on the line. The rest of my work is.</p>
      <Link href="/" className="gouache-button">
        Back to my work
      </Link>
    </div>
  );
}
