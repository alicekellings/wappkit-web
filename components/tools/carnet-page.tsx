import Link from "next/link";

import { CarnetTool } from "@/components/tools/carnet-tool";
import type { CarnetCopy } from "@/lib/carnet-copy";
import type { PhotoSpec } from "@/lib/photo-specs";

export function CarnetPage({ spec, copy }: { spec: PhotoSpec; copy: CarnetCopy }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "es-ES",
    mainEntity: copy.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Recorte de foto carnet 26 × 32 mm",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (browser)",
    inLanguage: "es-ES",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    description: copy.metaDescription,
  };

  return (
    <div className="relative isolate overflow-hidden">
      <script
        type="application/ld+json"
        // Static export: the payload is serialised at build time.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />

      <div className="container max-w-6xl py-12 md:py-16">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Wappkit
          </Link>
          <span>/</span>
          <Link href="/es/tamano-foto-carnet" className="hover:text-foreground">
            Foto carnet
          </Link>
          <span>/</span>
          <span className="text-foreground">{copy.h1.split(":")[0]}</span>
        </nav>

        <header className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">
              Gratis · sin subir la foto
            </span>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              Revisado {spec.source.consulted}
            </span>
          </div>
          <h1 className="mt-5 font-heading text-3xl leading-tight text-foreground md:text-5xl">
            {copy.h1}
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">{copy.intro}</p>
        </header>

        {copy.tool ? (
          <div className="mt-8">
            <CarnetTool spec={spec} />
          </div>
        ) : (
          <div className="mt-8 rounded-[1.6rem] border bg-card p-6 md:p-8">
            <p className="text-sm text-muted-foreground">
              El recorte a 26 × 32 mm con comprobación de fondo está en la herramienta principal.
            </p>
            <Link
              href="/es/tamano-foto-carnet"
              className="mt-3 inline-flex items-center gap-1 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
            >
              Abrir el recorte de foto carnet
            </Link>
          </div>
        )}

        {copy.specTable ? (
          <section className="mt-12">
            <div className="rounded-[1.6rem] border bg-card p-6 md:p-8">
              <h2 className="font-heading text-2xl text-foreground">
                Medidas de la foto del DNI
              </h2>
              <dl className="mt-5 divide-y divide-border/60 text-sm">
                {copy.specTable.map((row) => (
                  <div key={row.k} className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">{row.k}</dt>
                    <dd className="text-right font-medium text-foreground">{row.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-5 text-muted-foreground">
                Fuente: {spec.source.label}. Última comprobación: {spec.source.consulted}.
              </p>
            </div>
          </section>
        ) : null}

        <article className="mt-12 max-w-3xl">
          {copy.sections.map((section) => (
            <section key={section.h2} className="mt-10 first:mt-0">
              <h2 className="font-heading text-2xl text-foreground">{section.h2}</h2>

              {section.quote ? (
                <blockquote className="mt-4 border-l-4 border-orange-300 bg-orange-50/60 px-5 py-4 text-[15px] leading-7 text-foreground">
                  {section.quote}
                </blockquote>
              ) : null}

              {section.paras?.map((para) => (
                <p key={para.slice(0, 40)} className="mt-4 text-[15px] leading-7 text-muted-foreground">
                  {para}
                </p>
              ))}

              {section.list ? (
                <ul className="mt-4 space-y-2.5">
                  {section.list.map((item) => (
                    <li
                      key={item.slice(0, 40)}
                      className="relative pl-5 text-[15px] leading-7 text-muted-foreground before:absolute before:left-0 before:top-2.5 before:h-1.5 before:w-1.5 before:rounded-full before:bg-orange-400"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}

              {section.note ? (
                <p className="mt-4 rounded-xl bg-muted/60 px-4 py-3 text-sm leading-6 text-muted-foreground">
                  {section.note}
                </p>
              ) : null}
            </section>
          ))}
        </article>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-heading text-2xl text-foreground">Preguntas frecuentes</h2>
          <div className="mt-5 divide-y divide-border/60">
            {copy.faq.map((item) => (
              <div key={item.question} className="py-4 first:pt-0">
                <h3 className="text-[15px] font-semibold text-foreground">{item.question}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <nav className="mt-12 flex flex-wrap gap-3" aria-label="Otras guías de foto carnet">
          {copy.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              {link.text}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
