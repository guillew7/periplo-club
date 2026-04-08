export function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-12 border-l border-black/20 pl-6">
      <p className="font-serif text-3xl leading-tight tracking-editorial text-ink md:text-4xl">
        “{children}”
      </p>
    </blockquote>
  );
}
