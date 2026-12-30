import ServiceCard from "./ServiceCard";

export default function ServiceGrid({
  services = [],
  subtitle,
  title,
  description,
}) {
  return (
    <section className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        {(subtitle || title || description) && (
          <div className="mx-auto mb-10 max-w-3xl text-center">
            {subtitle && (
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#0B3D91]">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-3xl font-extrabold tracking-tight text-[#071b38] sm:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-7 text-slate-600">
                {description}
              </p>
            )}
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id || service.slug}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
