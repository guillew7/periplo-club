import Link from "next/link";

const nav = [
  { href: "/category/cronicas", label: "Crónicas" },
  { href: "/category/notas", label: "Notas" },
  { href: "/category/entrevistas", label: "Entrevistas" },
  { href: "/category/archivo", label: "Archivo" },
  { href: "/about", label: "Club" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-black/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5 md:px-10">
        <Link href="/" className="group inline-flex items-center gap-3">
          <div className="h-8 w-8 rounded-full border border-black/20" />
          <div>
            <div className="font-serif text-2xl tracking-editorial">Periplo Club</div>
            <div className="text-[10px] uppercase tracking-[0.24em] text-neutral-500">Revista digital de música</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-neutral-700 transition hover:text-black"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
