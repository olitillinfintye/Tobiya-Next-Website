import { PageHeader } from "@/components/page-header";
import { DATA } from "@/data";

export default function TeamPage() {
  const team = DATA.team;

  return (
    <section className="py-20 px-6 md:px-12 max-w-5xl mx-auto text-foreground">
      <PageHeader texts={["Team"]} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
        {team.map((member, idx) => (
          <div
            key={idx}
            className="p-6 bg-surface rounded-lg flex items-center gap-4"
          >
            <img
              src={member.image}
              alt={`${member.name} avatar`}
              className="w-20 h-20 rounded-full object-cover flex-shrink-0"
            />

            <div>
              <h3 className="font-semibold text-lg">{member.name}</h3>
              <p className="text-foreground-600">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
