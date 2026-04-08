export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12 md:px-10">
      <section className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="eyebrow">Club</div>
          <h1 className="mt-3 font-serif text-5xl leading-[0.95] tracking-editorial sm:text-6xl">
            Un club para hablar de música
          </h1>
        </div>
        <div className="max-w-2xl space-y-6 text-base leading-8 text-neutral-800">
          <p>
            Periplo Club se presenta como un prototipo activo y en formación de revista digital dedicada a la música.
          </p>
          <p>
            Su material actual combina notas, crónicas de shows y piezas de lectura cultural centradas en artistas, escenas y experiencias de escucha.
          </p>
          <p>
            Esta versión del sitio reorganiza ese contenido en un formato más editorial, con mejor jerarquía visual, más aire y una lectura más contemporánea.
          </p>
        </div>
      </section>

      <section className="mt-20 grid gap-8 md:grid-cols-3">
        <div className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-editorial">
          <div className="eyebrow">Enfoque</div>
          <h2 className="mt-3 font-serif text-3xl tracking-editorial">Crónicas y notas</h2>
          <p className="mt-3 text-sm leading-7 text-neutral-700">
            Escritura cercana a la experiencia del vivo, la escena y el pulso cultural de cada proyecto.
          </p>
        </div>
        <div className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-editorial">
          <div className="eyebrow">Identidad</div>
          <h2 className="mt-3 font-serif text-3xl tracking-editorial">Independiente y sensible</h2>
          <p className="mt-3 text-sm leading-7 text-neutral-700">
            Una revista con tono propio, menos plantilla y más gesto editorial.
          </p>
        </div>
        <div className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-editorial">
          <div className="eyebrow">Contacto</div>
          <h2 className="mt-3 font-serif text-3xl tracking-editorial">Periplo Club</h2>
          <p className="mt-3 text-sm leading-7 text-neutral-700">
            periploclub@gmail.com
          </p>
        </div>
      </section>
    </main>
  );
}
