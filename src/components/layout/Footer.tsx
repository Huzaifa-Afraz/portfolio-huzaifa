export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <div>
          <a href="#" className="text-lg font-bold text-slate-900">
            Huzaifa<span className="text-indigo-600">.</span>
          </a>
          <p className="mt-1 text-sm text-slate-400">
            Full-Stack Engineer &middot; Islamabad, Pakistan &middot; UTC+5
          </p>
        </div>
        <p className="text-sm text-slate-400">
          &copy; {new Date().getFullYear()} Huzaifa Afraz. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
