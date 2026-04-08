import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";

export function HeroArticle({ article }: { article: Article }) {
  return (
    <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
      <Link href={`/article/${article.slug}`} className="group relative block overflow-hidden rounded-[2.5rem] bg-white shadow-editorial">
        <div className="relative aspect-[4/3] min-h-[340px] w-full">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-[1.02]"
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
          />
        </div>
      </Link>
      <div className="px-1 pb-2">
        <div className="eyebrow">{article.category} · Featured</div>
        <Link href={`/article/${article.slug}`}>
          <h1 className="mt-3 font-serif text-5xl leading-[0.95] tracking-editorial sm:text-6xl">
            {article.title}
          </h1>
        </Link>
        <p className="mt-5 max-w-xl text-lg leading-8 text-neutral-700">{article.subtitle}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-neutral-500">
          <span>{article.author}</span>
          <span>{article.date}</span>
        </div>
      </div>
    </section>
  );
}
