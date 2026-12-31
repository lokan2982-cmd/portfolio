import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  return (
    <main className="flex min-h-[75vh] flex-col items-center justify-center bg-transparent px-4 pt-24 text-center">
      <p className="font-stats text-6xl font-extrabold text-corporate dark:text-gold">404</p>
      <h1 className="mt-3 font-heading text-2xl font-extrabold text-navy-900 dark:text-white sm:text-3xl">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slatecorp dark:text-slate-400">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-corporate px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-corporate-hover"
      >
        <ArrowLeft className="h-4 w-4" />
        Return Home
      </Link>
    </main>
  );
}
