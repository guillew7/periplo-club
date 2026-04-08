import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/article-card";
import { categories, getArticlesByCategory } from "@/lib/articles";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.toLowerCase() }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const articles = getArticlesByCategory(slug);

  if (!articles.length) notFound();

  const title = categories.find((category) => category.toLowerCase() === slug) ?? slug;

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 md:px-10">
      <div className="max-w-2xl">
        <div className="eyebrow">Sección</div>
        <h1 className="mt-3 font-serif text-5xl tracking-editorial sm:text-6xl">{title}</h1>
        <p className="mt-4 text-sm leading-7 text-neutral-700">
          Una selección de textos de {title.toLowerCase()} publicados en Periplo Club.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </main>
  );
}
