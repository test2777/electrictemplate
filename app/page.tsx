"use client";

import { useEffect, useMemo, useState } from "react";

type NavItem = {
  id: string;
  label: string;
};

const navItems: NavItem[] = [
  { id: "hero", label: "Start" },
  { id: "uslugi", label: "Usługi" },
  { id: "jak-pracujemy", label: "Jak pracujemy" },
  { id: "dlaczego-my", label: "Dlaczego my" },
  { id: "opinie", label: "Opinie" },
  { id: "wycena", label: "Wycena" },
  { id: "kontakt", label: "Kontakt" },
];

const serviceCards = [
  {
    title: "Instalacje elektryczne",
    description:
      "Nowe instalacje w domu i mieszkaniu, modernizacje oraz przeróbki.",
  },
  {
    title: "Awaryjne naprawy",
    description: "Szybka diagnoza i usuwanie usterek, zwarć oraz przepięć.",
  },
  {
    title: "Oświetlenie i osprzęt",
    description:
      "Montaż lamp, gniazdek, włączników oraz oświetlenia LED wewnątrz i na zewnątrz.",
  },
  {
    title: "Rozdzielnie i zabezpieczenia",
    description:
      "Wymiana i rozbudowa rozdzielni, montaż zabezpieczeń i różnicówek.",
  },
];

const processSteps = [
  "Kontakt i krótki opis problemu",
  "Diagnoza + wycena przed rozpoczęciem",
  "Wykonanie + testy + gwarancja",
];

const benefits = [
  "Terminowość i porządek po pracy",
  "Bezpieczeństwo i zgodność z zasadami sztuki",
  "Uczciwa, jasna wycena (bez naciągania)",
  "Szybki dojazd: [OBSZAR]",
];

const testimonials = [
  "⭐⭐⭐⭐⭐ „Szybko zdiagnozowana usterka, wszystko działa jak trzeba.” – Anna, [MIASTO]",
  "⭐⭐⭐⭐⭐ „Konkretnie, punktualnie i z wyceną przed pracą.” – Michał, [MIASTO]",
  "⭐⭐⭐⭐⭐ „Montaż oświetlenia i rozdzielni zrobiony bardzo równo.” – Karolina, [MIASTO]",
];

const faqs = [
  {
    question: "Czy robicie awarie?",
    answer: "Tak, realizuję szybką diagnozę i naprawę usterek elektrycznych.",
  },
  {
    question: "Ile kosztuje usługa?",
    answer:
      "Cena zależy od zakresu zlecenia. Wyślij opis, a oddzwonię z konkretną wyceną.",
  },
  {
    question: "Jaki obszar obsługujecie?",
    answer: "[OBSZAR].",
  },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const activeLabel = useMemo(
    () => navItems.find((item) => item.id === activeSection)?.label ?? "Start",
    [activeSection],
  );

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
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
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
            [FIRMA]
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
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] ${
              activeSection === "hero"
                ? "bg-white/15 text-white"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {activeLabel}
          </span>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 py-8 md:gap-24 md:px-8">
        <section
          id="hero"
          className="grid min-h-[82vh] items-center gap-10 rounded-[2rem] bg-slate-950 px-6 py-12 text-white shadow-[0_35px_70px_-45px_rgba(2,6,23,0.9)] md:grid-cols-[1.2fr_0.8fr] md:px-10"
        >
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.12em] text-slate-200">
              Elektryk [MIASTO] i okolice
            </p>
            <h1 className="font-[family-name:var(--font-oswald)] text-4xl leading-tight tracking-tight md:text-6xl">
              Elektryk [MIASTO] - szybkie terminy, bezpieczne wykonanie
            </h1>
            <p className="max-w-2xl text-lg text-slate-200">
              Instalacje • Naprawy • Oświetlenie • Rozdzielnie <br />
              Dojazd w 24h • Darmowa wycena • Gwarancja na usługę
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#kontakt"
                className="rounded-full bg-[var(--brand)] px-6 py-3 text-center text-sm font-bold uppercase tracking-[0.07em] text-slate-950 transition hover:brightness-105"
              >
                Zadzwoń: [TELEFON]
              </a>
              <a
                href="#wycena"
                className="rounded-full border border-white/30 px-6 py-3 text-center text-sm font-bold uppercase tracking-[0.07em] transition hover:bg-white/10"
              >
                Poproś o wycenę
              </a>
            </div>
          </div>

          <ul className="grid gap-4 rounded-3xl border border-white/20 bg-white/5 p-6">
            <li className="rounded-2xl border border-white/15 bg-slate-900/50 p-4 text-slate-100">
              Uprawnienia i doświadczenie
            </li>
            <li className="rounded-2xl border border-white/15 bg-slate-900/50 p-4 text-slate-100">
              Bezpieczna diagnostyka
            </li>
            <li className="rounded-2xl border border-white/15 bg-slate-900/50 p-4 text-slate-100">
              Jasna wycena przed pracą
            </li>
          </ul>
        </section>

        <section id="uslugi" className="scroll-mt-28 space-y-8">
          <h2 className="section-title">
            Usługi elektryczne w [MIASTO] i okolicach
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {serviceCards.map((card) => (
              <article
                key={card.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-[family-name:var(--font-oswald)] text-2xl text-slate-900">
                  {card.title}
                </h3>
                <p className="mt-3 text-slate-600">{card.description}</p>
              </article>
            ))}
          </div>
          <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-slate-700">
            Nie widzisz swojej usługi? Napisz - doradzę i wycenię.
          </p>
        </section>

        <section id="jak-pracujemy" className="scroll-mt-28 space-y-8">
          <h2 className="section-title">Prosto i bez niespodzianek</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {processSteps.map((step, index) => (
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
          <h2 className="section-title">Dlaczego klienci wybierają [FIRMA]</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="font-semibold text-slate-900">{benefit}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="opinie" className="scroll-mt-28 space-y-8">
          <h2 className="section-title">Opinie klientów</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial}
                className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm"
              >
                {testimonial}
              </blockquote>
            ))}
          </div>
        </section>

        <section id="wycena" className="scroll-mt-28 space-y-8">
          <h2 className="section-title">
            Darmowa wycena - oddzwonię tego samego dnia
          </h2>
          <form className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Imię i nazwisko / Firma
              <input
                type="text"
                className="rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-[var(--accent)]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Telefon (wymagane)
              <input
                type="tel"
                required
                className="rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-[var(--accent)]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
              Opis zlecenia (wymagane)
              <textarea
                required
                rows={5}
                className="rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-[var(--accent)]"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700 md:col-span-2">
              Adres/okolica (opcjonalnie)
              <input
                type="text"
                className="rounded-xl border border-slate-300 px-4 py-3 text-base font-normal outline-none transition focus:border-[var(--accent)]"
              />
            </label>
            <label className="md:col-span-2 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <input type="checkbox" className="mt-0.5 h-4 w-4" required />
              <span>
                Wyrażam zgodę na kontakt w celu odpowiedzi na zapytanie.
              </span>
            </label>
            <button
              type="submit"
              className="md:col-span-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold uppercase tracking-[0.07em] text-white transition hover:bg-slate-800"
            >
              Wyślij zapytanie
            </button>
          </form>
        </section>

        <section id="faq" className="space-y-8">
          <h2 className="section-title">FAQ</h2>
          <div className="grid gap-4">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-slate-900">{faq.question}</h3>
                <p className="mt-2 text-slate-600">{faq.answer}</p>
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
              Kontakt
            </h2>
            <p>
              Telefon: <strong>[TELEFON]</strong>
            </p>
            <p>
              Email: <strong>[EMAIL]</strong>
            </p>
            <p>
              Obszar: <strong>[OBSZAR]</strong>
            </p>
            <p>
              Godziny: <strong>Pon-Sob 8:00-18:00</strong>
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-slate-800">
            <iframe
              title="Mapa"
              src="https://www.google.com/maps?q=%5BMIASTO%5D&output=embed"
              width="100%"
              height="320"
              loading="lazy"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
