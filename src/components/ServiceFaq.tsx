import { StoryCard } from "@/components/journey/StoryUI";

export function ServiceFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <StoryCard>
      <h2 className="font-display text-3xl font-bold tracking-tight">Common questions</h2>
      <dl className="mt-5 space-y-5">
        {faqs.map((f) => (
          <div key={f.q}>
            <dt className="font-bold">{f.q}</dt>
            <dd className="mt-1 leading-relaxed text-slate-600">{f.a}</dd>
          </div>
        ))}
      </dl>
    </StoryCard>
  );
}
