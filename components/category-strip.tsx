import Link from "next/link";

export function CategoryStrip({ categories }: { categories: readonly string[] }) {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-black/10 bg-white/70 p-4 shadow-editorial">
      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
        {categories.map((category) => (
          <Link
            key={category}
            href={`/category/${category.toLowerCase()}`}
            className="rounded-full border border-black/10 px-4 py-2 text-sm text-neutral-700 transition hover:border-black hover:text-black"
          >
            {category}
          </Link>
        ))}
      </div>
    </section>
  );
}
