import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-black/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-2 md:px-10">
        <div className="max-w-md">
          <h2 className="font-serif text-2xl tracking-editorial">Periplo Club</h2>
          <p className="mt-3 text-sm leading-7 text-neutral-700">
            Prototipo activo y en formación de revista digital. Un club para hablar de música.
          </p>
          <p className="mt-4 text-sm text-neutral-700">✉ periploclub@gmail.com</p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <div className="eyebrow mb-3">Secciones</div>
            <div className="space-y-2 text-neutral-700">
              <Link href="/category/cronicas" className="block hover:text-black">Crónicas</Link>
              <Link href="/category/notas" className="block hover:text-black">Notas</Link>
              <Link href="/category/entrevistas" className="block hover:text-black">Entrevistas</Link>
              <Link href="/category/archivo" className="block hover:text-black">Archivo</Link>
            </div>
          </div>
          <div>
            <div className="eyebrow mb-3">Periplo</div>
            <div className="space-y-2 text-neutral-700">
              <Link href="/about" className="block hover:text-black">Club</Link>
              <Link href="/" className="block hover:text-black">Últimas publicaciones</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
