import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import ServiceCTA from "../../Component/tech-services/ServiceCTA";
import fallbackImage from "../../assets/optimized/hero1.webp";
import { getIndustryImage, getServiceBySlug } from "./serviceData";

const handleImageError = (event, serviceFallback) => {
  const image = event.currentTarget;

  if (
    image.dataset.serviceFallback !== "used" &&
    serviceFallback &&
    image.src !== serviceFallback
  ) {
    image.dataset.serviceFallback = "used";
    image.src = serviceFallback;
    return;
  }

  if (image.dataset.localFallback !== "used") {
    image.dataset.localFallback = "used";
    image.src = fallbackImage;
  }
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-[#f6f8fc] px-5 py-16">
        <div className="max-w-lg text-center">
          <h1 className="text-3xl font-black text-[#071b38]">
            Service not found
          </h1>
          <p className="mt-3 text-slate-600">
            This service may have moved. Browse our current digital services.
          </p>
          <Link
            to="/tech-service"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B3D91] px-5 py-3 font-bold text-white"
          >
            <ArrowLeft size={17} /> Browse services
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="overflow-hidden bg-white">
      <section className="relative isolate overflow-hidden bg-[#071b38]">
        <img
          src={service.heroImage || service.image}
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60"
          fetchPriority="high"
          onError={(event) => handleImageError(event, service.image)}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#071b38]/95 via-[#071b38]/75 to-[#071b38]/35" />

        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-8">
          <Link
            to="/tech-service"
            className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-blue-100 transition hover:text-white"
          >
            <ArrowLeft size={17} /> All services
          </Link>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
            {service.category}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            {service.tagline || service.description}
          </p>
          <a
            href="#service-options"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#4DA3FF] px-6 py-3.5 font-bold text-[#071b38] transition hover:bg-white"
          >
            Explore this service <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-8 pt-12 sm:px-8 lg:grid-cols-[1fr_0.8fr] lg:gap-12 lg:px-8 lg:pb-10 lg:pt-14">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0B3D91]">
            Overview
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#071b38]">
            A solution shaped around your business
          </h2>
          <p className="mt-5 leading-8 text-slate-600">{service.description}</p>
        </div>

        {service.features?.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#071b38]">
              What’s included
            </h2>
            <ul className="mt-5 space-y-4">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                >
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-[#0B3D91]"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {service.types?.length > 0 && (
        <section
          id="service-options"
          className="scroll-mt-24 bg-[#f6f8fc] px-5 pb-14 pt-8 sm:px-8 lg:px-8 lg:pb-16 lg:pt-10"
        >
          <div className="mx-auto max-w-[1440px]">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0B3D91]">
              Service options
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#071b38]">
              Explore {service.shortTitle || service.title}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.types.map((type) => (
                <article
                  key={type.name}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  {type.image && (
                    <img
                      src={type.image}
                      alt=""
                      loading="lazy"
                      className="h-48 w-full object-cover"
                      onError={(event) => handleImageError(event, service.image)}
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#071b38]">
                      {type.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {type.description}
                    </p>
                    {type.features?.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {type.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-slate-600"
                          >
                            <CheckCircle2
                              size={16}
                              className="mt-0.5 shrink-0 text-[#0B3D91]"
                            />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.industries?.length > 0 && (
        <section className="bg-[#f6f8fc] px-5 py-12 sm:px-8 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-[1440px]">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0B3D91]">
              Made for your audience
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#071b38]">
              Who we support
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              We shape {service.title.toLowerCase()} around the goals and
              audiences that matter to your organization.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.industries.map((industry) => (
                <article
                  key={industry}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="-mx-6 -mt-6 mb-5 h-44 overflow-hidden rounded-t-2xl">
                    <img
                      src={
                        service.industryImages?.[industry] ??
                        getIndustryImage(industry)
                      }
                      alt={industry}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      onError={(event) => handleImageError(event, service.image)}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-[#071b38]">{industry}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {service.industryDescriptions?.[industry] ??
                      `We tailor ${service.title.toLowerCase()} to help ${industry.toLowerCase()} communicate clearly, connect with relevant audiences and support their goals.`}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceCTA
        title={`Let's plan your ${service.title.toLowerCase()} around your goals.`}
        description={`Tell us what you want to achieve with ${service.title.toLowerCase()}. We'll recommend the right scope of support and prepare a customised quote based on your requirements, deliverables and timeline.`}
        serviceName={service.title}
      />
    </main>
  );
}