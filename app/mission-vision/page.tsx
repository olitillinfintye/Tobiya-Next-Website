import { PageHeader } from "@/components/page-header";
import { DATA } from "@/data";

export default function MissionVisionPage() {
  const mv = DATA.missionVision;

  return (
    <section className="py-20 px-6 md:px-12 max-w-5xl mx-auto text-foreground">
      <PageHeader texts={["Mission & Vision"]} />

      <div className="mt-6 space-y-6">
        <div>
          <h3 className="font-semibold text-lg">Mission</h3>
          <p className="text-foreground-600 mt-2">{mv.mission}</p>
        </div>
        <div>
          <h3 className="font-semibold text-lg">Vision</h3>
          <p className="text-foreground-600 mt-2">{mv.vision}</p>
        </div>
      </div>
    </section>
  );
}
