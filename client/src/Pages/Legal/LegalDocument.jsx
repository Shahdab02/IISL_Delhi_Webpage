const LegalDocument = ({ title, intro, sections }) => (
  <div className="bg-slate-50 text-slate-900">
    <section className="bg-[#071b38] px-5 py-12 text-white sm:px-8 sm:py-16">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#8fc8ff]">
          IISL Legal Information
        </p>
        <h1 className="mt-3 text-3xl font-black sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl leading-7 text-white/75">{intro}</p>
        <p className="mt-5 text-sm text-white/60">
          Last updated: December 29, 2026
        </p>
      </div>
    </section>

    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="space-y-8">
        {sections.map((section) => (
          <section
            key={section.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <h2 className="text-xl font-bold text-[#071b38]">
              {section.title}
            </h2>
            {section.paragraphs?.map((paragraph, index) => (
              <p
                key={`${section.title}-paragraph-${index}`}
                className="mt-3 leading-7 text-slate-600"
              >
                {paragraph}
              </p>
            ))}
            {section.items?.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-slate-600 marker:text-[#0B3D91]">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <p className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-5 text-sm leading-6 text-slate-700">
        Questions about this page? Contact IISL at{" "}
        <a
          href="mailto:iisldelhi@gmail.com"
          className="font-semibold text-[#0B3D91] underline underline-offset-2"
        >
          iisldelhi@gmail.com
        </a>
        .
      </p>
    </div>
  </div>
);

export default LegalDocument;
