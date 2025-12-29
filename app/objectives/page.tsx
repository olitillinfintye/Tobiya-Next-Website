import { PageHeader } from "@/components/page-header";
import { DATA } from "@/data";

export default function ObjectivesPage() {
  const objectives = DATA.objectives;

  return (
    <section className="py-20 px-6 md:px-12 max-w-5xl mx-auto text-foreground">
      <PageHeader texts={["Objectives"]} />

      <ul className="mt-6 space-y-3 list-disc list-inside text-foreground-600">
        {objectives.map((o, i) => (
          <li key={i}>{o}</li>
        ))}
      </ul>
    </section>
  );
}
