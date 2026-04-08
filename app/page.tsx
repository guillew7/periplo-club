import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { CategoryStrip } from "@/components/category-strip";
import { HeroArticle } from "@/components/hero-article";
import { SectionHeading } from "@/components/section-heading";
import { articles, categories, getFeaturedArticle } from "@/lib/articles";

export default function HomePage() {
  const featured = getFeaturedArticle();
  const latest = articles.filter((article) => article.slug !== featured.slug).slice(0, 6);

  return (
    <main>
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-10 md:px-10 md:pt-14">
        <div className="mb-8 max-w-2xl">
          <div className="eyebrow">Prototipo activo y en formación</div>
          <p className="mt-3 text-sm leading-7 text-neutral-700">
            Un club para hablar de música: crónicas, reseñas, escenas y escritura cultural con una mirada independiente.
          </p>
        </div>
        <HeroArticle article={featured} />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-6 md:px-10">
        <CategoryStrip categories={categories} />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10">
        <SectionHeading
          eyebrow="Últimas"
          title="Publicaciones recientes"
          description="Una portada más editorial para ordenar mejor el material de Periplo y darle más presencia a cada nota."
        />
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {latest.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:px-10">
        <SectionHeading
          eyebrow="Secciones"
          title="Explorar el archivo"
          description="Del vivo a la crónica, de la escena al análisis: una navegación más clara para el contenido existente."
        />
        <div className="grid gap-8 md:grid-cols-2">
          {categories.map((category) => {
            const item = articles.find((article) => article.category === category);
            if (!item) return null;
            return (
              <Link
                key={category}
                href={`/category/${category.toLowerCase()}`}
                className="group rounded-[2rem] border border-black/10 bg-white p-8 shadow-editorial transition hover:-translate-y-1"
              >
                <div className="eyebrow">{category}</div>
                <h3 className="mt-3 font-serif text-3xl tracking-editorial">{item.title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-neutral-700">{item.excerpt}</p>
                <div className="mt-6 text-xs uppercase tracking-[0.18em] text-neutral-500">Abrir sección</div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
