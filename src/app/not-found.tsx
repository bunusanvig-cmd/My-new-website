import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <div className="text-sm uppercase tracking-[0.28em] text-cyan-300">404</div>
      <h1 className="mt-4 text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 text-slate-300">The page you’re looking for doesn’t exist or was moved.</p>
      <Link href="/" className="mt-8 rounded-full bg-cyan-400 px-5 py-3 text-sm font-medium text-slate-950">Go home</Link>
    </div>
  );
}
