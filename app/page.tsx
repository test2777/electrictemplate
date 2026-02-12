"use client";

import { useEffect, useMemo, useState } from "react";
import content from "./content/landing.json";

type NavItem = {
  id: string;
  label: string;
};

type TokenMap = Record<string, string>;

const navItems = content.navItems as NavItem[];

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("hero");

  // useMemo zapamietuje wynik i przelicza go tylko, gdy zmieniaja sie zaleznosci.
  // useMemo is a React Hook that lets you cache the result of a calculation between re-renders.
  const baseTokens = useMemo<TokenMap>(
    () => ({
      name: content.business.name,
      city: content.business.city,
      centerCity: content.business.centerCity,
      radiusKm: content.business.radiusKm,
      phone: content.business.phone,
      email: content.business.email,
      hours: content.business.hours,
      mapQuery: content.business.mapQuery,
      ratingValue: content.business.ratingValue,
      ratingCount: content.business.ratingCount,
      yearsExperience: content.business.yearsExperience,
      projectCount: content.business.projectCount,
      experience: content.business.experience,
      insurance: content.business.insurance,
      invoice: content.business.invoice,
      license: content.business.license,
    }),
    [],
  );

  const areaText = useMemo(
    () =>
      content.business.areaTemplate.replace(
        /\{(\w+)\}/g,
        (_, key: string) => baseTokens[key] ?? "",
      ),
    [baseTokens],
  );

  const tokens = useMemo<TokenMap>(
    () => ({
      ...baseTokens,
      area: areaText,
    }),
    [baseTokens, areaText],
  );

  const applyTokens = (value: string) =>
    value.replace(/\{(\w+)\}/g, (_, key: string) => tokens[key] ?? "");

  const phoneHref = `tel:${content.business.phone.replace(/[^\d+]/g, "")}`;
  const smsHref = `sms:${content.business.smsPhone.replace(/[^\d+]/g, "")}`;
  const mailHref = `mailto:${content.business.email}`;
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    applyTokens(content.business.mapQuery),
  )}&output=embed`;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Electrician",
    name: content.business.name,
    areaServed: areaText,
    telephone: content.business.phone,
    email: content.business.email,
    openingHours: content.business.hours,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: content.business.ratingValue,
      reviewCount: content.business.ratingCount,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer ? item.answer : applyTokens(item.answerTemplate ?? ""),
      },
    })),
  };

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.2, 0.5, 0.8],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] pb-20 text-[var(--text)] md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="electric-backdrop" aria-hidden />
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          activeSection === "hero"
            ? "border-white/20 bg-slate-950/75"
            : "border-slate-200 bg-white/90 shadow-sm backdrop-blur-lg"
        }`}
      >
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <a
            href="#hero"
            className={`font-[family-name:var(--font-oswald)] text-lg uppercase tracking-[0.08em] ${
              activeSection === "hero" ? "text-white" : "text-slate-900"
            }`}
          >
            {content.business.name}
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                  activeSection === item.id
                    ? "bg-[var(--brand)] text-slate-950"
                    : activeSection === "hero"
                      ? "text-slate-100 hover:bg-white/15"
                      : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 pb-8 md:gap-24 md:px-8">
        <section
          id="hero"
          className="relative left-1/2 right-1/2 -mx-[50vw] flex min-h-screen w-screen items-center bg-slate-950 px-4 py-12 text-white md:px-8"
        >
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
            <p className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.12em] text-slate-200">
              {applyTokens(content.hero.eyebrowTemplate)}
            </p>
            <h1 className="font-[family-name:var(--font-oswald)] text-4xl leading-tight tracking-tight md:text-6xl">
              {applyTokens(content.hero.titleTemplate)}
            </h1>
            <p className="max-w-2xl text-lg text-slate-200">
              {content.hero.subtitle}
              <br />
              {content.hero.subline}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={phoneHref}
                className="rounded-full bg-[var(--brand)] px-7 py-3 text-center text-sm font-bold uppercase tracking-[0.07em] text-slate-950 transition hover:brightness-105"
              >
                {applyTokens(content.hero.primaryCtaTemplate)}
              </a>
              <a
                href="#wycena"
                className="text-sm font-semibold text-slate-200 underline decoration-slate-400/60 underline-offset-4 hover:text-white"
              >
                {content.hero.secondaryCta}
              </a>
            </div>
            <p className="text-sm font-semibold text-slate-300">
              {content.business.responseTime}
            </p>
            <div className="flex flex-wrap gap-2">
              {content.hero.trustBar.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold"
                >
                  {applyTokens(item)}
                </span>
              ))}
            </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-3xl border border-white/20 bg-white/5 p-5">
                <div className="flex h-44 items-center justify-center rounded-2xl border border-dashed border-white/30 bg-slate-900/40 p-4 text-center text-sm text-slate-300">
                  <div>
                    <p className="font-semibold">{content.hero.heroImage.label}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {content.hero.heroImage.hint}
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-white/20 bg-white/5 p-5">
                <h2 className="font-[family-name:var(--font-oswald)] text-2xl">
                  {content.hero.callCard.title}
                </h2>
                <div className="mt-4 space-y-2 text-sm text-slate-200">
                  <p>
                    {content.hero.callCard.responseLabel}:{" "}
                    <strong>{content.business.responseTime}</strong>
                  </p>
                  <p>
                    {content.hero.callCard.hoursLabel}:{" "}
                    <strong>{content.business.hours}</strong>
                  </p>
                  <p>
                    {content.hero.callCard.areaLabel}: <strong>{areaText}</strong>
                  </p>
                </div>
                <a
                  href={phoneHref}
                  className="mt-5 inline-flex rounded-full bg-white px-5 py-2 text-sm font-bold uppercase tracking-[0.07em] text-slate-950"
                >
                  {applyTokens(content.hero.primaryCtaTemplate)}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="uslugi" className="scroll-mt-28 space-y-8">
          <h2 className="section-title">
            {applyTokens(content.services.titleTemplate)}
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {content.services.cards.map((card) => (
              <article
                key={card.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="flex items-center gap-2 font-[family-name:var(--font-oswald)] text-2xl text-slate-900">
                  <span aria-hidden>{card.icon}</span>
                  {card.title}
                </h3>
                <p className="mt-3 text-slate-600">{card.description}</p>
              </article>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#wycena"
              className="rounded-full bg-slate-900 px-5 py-2 text-sm font-bold uppercase tracking-[0.07em] text-white"
            >
              {content.services.microCtaPrimary}
            </a>
            <a
              href={phoneHref}
              className="rounded-full border border-slate-300 px-5 py-2 text-sm font-bold uppercase tracking-[0.07em] text-slate-900"
            >
              {content.services.microCtaSecondary}
            </a>
          </div>
          <a
            href={content.services.footerLink}
            className="inline-flex rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-slate-700 underline decoration-slate-400/70 underline-offset-4"
          >
            {content.services.footerNote}
          </a>
        </section>

        <section id="jak-pracujemy" className="scroll-mt-28 space-y-8">
          <h2 className="section-title">{content.process.title}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {content.process.steps.map((step, index) => (
              <div
                key={step}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">
                  Krok {index + 1}
                </span>
                <p className="mt-3 text-lg font-semibold text-slate-900">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="dlaczego-my" className="scroll-mt-28 space-y-8">
          <h2 className="section-title">
            {applyTokens(content.benefits.titleTemplate)}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {content.benefits.items.map((benefit) => (
              <div
                key={benefit}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="font-semibold text-slate-900">
                  {applyTokens(benefit)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="opinie" className="scroll-mt-28 space-y-8">
          <h2 className="section-title">{content.testimonials.title}</h2>
          <p className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
            {applyTokens(content.testimonials.ratingSummary)}
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {content.testimonials.items.map((testimonial) => (
              <blockquote
                key={`${testimonial.author}-${testimonial.text}`}
                className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm"
              >
                <p>
                  ⭐⭐⭐⭐⭐ &quot;{testimonial.text}&quot;
                </p>
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  {testimonial.author}, {applyTokens(testimonial.locationTemplate)}
                </p>
                <p className="text-xs uppercase tracking-[0.08em] text-slate-500">
                  Zrodlo: {testimonial.source}
                </p>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="wycena" className="scroll-mt-28 space-y-8">
          <h2 className="section-title">{content.quoteForm.title}</h2>
          <form className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              {content.quoteForm.fields.phone}
              <input
                type="tel"
                required
                placeholder={content.quoteForm.placeholders.phone}
                className="rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-[var(--accent)]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
              {content.quoteForm.fields.description}
              <textarea
                required
                rows={5}
                placeholder={content.quoteForm.placeholders.description}
                className="rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-[var(--accent)]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
              {content.quoteForm.fields.address}
              <input
                type="text"
                placeholder={content.quoteForm.placeholders.address}
                className="rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-[var(--accent)]"
              />
            </label>
            <label className="md:col-span-2 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <input type="checkbox" className="mt-0.5 h-4 w-4" required />
              <span>
                {content.quoteForm.fields.consent}{" "}
                <a
                  href={content.quoteForm.privacy.url}
                  className="font-semibold underline"
                >
                  {content.quoteForm.privacy.label}
                </a>
              </span>
            </label>
            <button
              type="submit"
              className="md:col-span-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold uppercase tracking-[0.07em] text-white transition hover:bg-slate-800"
            >
              {content.quoteForm.submitLabel}
            </button>
          </form>
        </section>

        <section id="faq" className="space-y-8">
          <h2 className="section-title">{content.faq.title}</h2>
          <div className="grid gap-4">
            {content.faq.items.map((faq) => (
              <article
                key={faq.question}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-slate-900">{faq.question}</h3>
                <p className="mt-2 text-slate-600">
                  {faq.answer
                    ? faq.answer
                    : faq.answerTemplate
                      ? applyTokens(faq.answerTemplate)
                      : ""}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="kontakt"
          className="scroll-mt-28 grid gap-6 rounded-[2rem] bg-slate-900 p-6 text-white md:grid-cols-2 md:p-8"
        >
          <div className="space-y-4">
            <h2 className="font-[family-name:var(--font-oswald)] text-3xl">
              {content.contact.title}
            </h2>
            <p>
              {content.contact.phoneLabel}:{" "}
              <a href={phoneHref} className="font-bold underline">
                {content.business.phone}
              </a>
            </p>
            <p>
              {content.contact.emailLabel}:{" "}
              <a href={mailHref} className="font-bold underline">
                {content.business.email}
              </a>
            </p>
            <p>
              {content.contact.areaLabel}:{" "}
              <strong>{areaText}</strong>
            </p>
            <p>
              {content.contact.hoursLabel}:{" "}
              <strong>{content.business.hours}</strong>
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-slate-800">
            <iframe
              title="Mapa"
              src={mapUrl}
              width="100%"
              height="320"
              loading="lazy"
            />
          </div>
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
          <a
            href={phoneHref}
            className="rounded-xl bg-slate-900 px-4 py-3 text-center text-sm font-bold uppercase text-white"
          >
            {content.mobileBar.callLabel}
          </a>
          <a
            href={smsHref}
            className="rounded-xl border border-slate-300 px-4 py-3 text-center text-sm font-bold uppercase text-slate-900"
          >
            {content.mobileBar.smsLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
