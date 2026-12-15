import type { ServiceFaqItem } from "@/lib/data/services";

export function ServiceFaqAccordion({ items }: { items: readonly ServiceFaqItem[] }) {
  return (
    <div className="questions">
      {items.map((item, i) => (
        <details key={item.question} open={i === 0}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
