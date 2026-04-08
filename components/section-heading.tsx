export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8">
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="mt-2 font-serif text-4xl tracking-editorial">{title}</h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-700">{description}</p>
      ) : null}
    </div>
  );
}
