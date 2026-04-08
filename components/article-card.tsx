import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group">
      <Link href={`/article/${article.slug}`} className="block overflow-hidden rounded-[2rem] bg-white shadow-editorial">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </Link>
      <div className="mt-5">
        <div className="eyebrow">{article.category}</div>
        <Link href={`/article/${article.slug}`}>
          <h3 className="mt-2 font-serif text-2xl leading-tight tracking-editorial transition group-hover:opacity-75">
            {article.title}
          </h3>
        </Link>
        <p className="mt-3 text-sm leading-7 text-neutral-700">{article.excerpt}</p>
        <div className="mt-4 text-xs uppercase tracking-[0.18em] text-neutral-500">
          {article.author} · {article.date}
        </div>
      </div>
    </article>
  );
}
