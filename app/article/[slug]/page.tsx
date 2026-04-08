import Image from "next/image";
import { notFound } from "next/navigation";
import { PullQuote } from "@/components/pull-quote";
import { articles, getArticleBySlug } from "@/lib/articles";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  return (
    <main className="mx-auto max-w-6xl px-6 py-12 md:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="eyebrow">{article.category}</div>
        <h1 className="mt-3 font-serif text-5xl leading-[0.94] tracking-editorial sm:text-6xl md:text-7xl">
          {article.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-700 md:text-xl">
          {article.subtitle}
        </p>
        <div className="mt-8 flex flex-wrap gap-4 text-xs uppercase tracking-[0.18em] text-neutral-500">
          <span>{article.author}</span>
          <span>{article.date}</span>
        </div>
      </div>

      <div className="relative mx-auto mt-12 aspect-[16/9] max-w-6xl overflow-hidden rounded-[2.5rem] shadow-editorial">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      <article className="article-prose mx-auto mt-14 max-w-prose">
        {article.content.slice(0, 2).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {article.quote ? <PullQuote>{article.quote}</PullQuote> : null}

        {article.content.slice(2).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>

      <div className="mx-auto mt-12 max-w-prose border-t border-black/10 pt-8">
        <div className="eyebrow">Tags</div>
        <div className="mt-4 flex flex-wrap gap-3">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-black/10 px-4 py-2 text-sm text-neutral-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
