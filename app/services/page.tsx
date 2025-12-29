import { PageHeader } from "@/components/page-header";
import { DATA } from "@/data";

export default function ServicesPage() {
  const services = (DATA as any).servicesList ?? DATA.footer.services.map((s) => ({ name: s, image: null }));

  return (
    <section className="py-20 px-6 md:px-12 max-w-5xl mx-auto text-foreground">
      <PageHeader texts={["Services"]} />

      <p className="mt-4 text-foreground-600">We offer the following services:</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {services.map((s: any, i: number) => (
          <div key={i} className="p-0 bg-surface rounded-md overflow-hidden shadow-md">
            {s.image ? (
              <img src={s.image} alt={`${s.name} image`} className="w-full h-40 object-cover" />
            ) : (
              <div className="w-full h-40 bg-muted flex items-center justify-center">No image</div>
            )}
            <div className="p-4">
              <h3 className="font-semibold">{s.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
