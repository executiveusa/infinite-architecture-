"use client";

import { getImageProps } from "next/image";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MapPin } from "lucide-react";
import { useLanguage } from "@/lib/language";
import ProjectIntake from "./ProjectIntake";

const HERO_IMAGE = "/images/concepts/hero-banderas-bay.webp";
const HERO_IMAGE_MOBILE = "/images/concepts/hero-banderas-bay-mobile.webp";

const { props: desktopHeroProps } = getImageProps({
  src: HERO_IMAGE,
  alt: "AI-generated concept of a tropical off-grid property overlooking Banderas Bay",
  width: 1823,
  height: 863,
  quality: 85,
  sizes: "100vw",
});

const { props: mobileHeroProps } = getImageProps({
  src: HERO_IMAGE_MOBILE,
  alt: "",
  width: 941,
  height: 1672,
  quality: 85,
  sizes: "100vw",
});

const COPY = {
  en: {
    heroAlt:
      "AI-generated concept of a tropical off-grid property overlooking Banderas Bay",
    heroLoc: "Puerto Vallarta · Riviera Nayarit",
    heroH1: "Have land? Know what it can become before you build.",
    heroSub:
      "One coordinated direction for the stay, landscape, water, energy, sourcing, and qualified local specialists, before disconnected decisions get expensive.",
    heroCta: "Request a Site-to-Stay Scan",
    heroPrice: "From MXN $15,000",
    heroCaption:
      "AI-generated Infinite Architecture concept study. Not a built project.",
    portfolioKicker: "Interactive concept portfolio",
    portfolioH2: "See every system working together.",
    portfolioCta: "Explore three concepts",
    concepts: [
      [
        "01",
        "Casa Semilla",
        "Start small and expand after demand is proven.",
        "/portfolio/casa-semilla",
      ],
      [
        "02",
        "Agua Alta",
        "Organize a hillside stay around shade, water and slope.",
        "/portfolio/agua-alta",
      ],
      [
        "03",
        "Bosque Vivo",
        "Share infrastructure across a nature-stay cluster.",
        "/portfolio/bosque-vivo",
      ],
    ],
    uncertaintyKicker: "The expensive part is uncertainty",
    uncertaintyH2:
      "A dome is one purchase. The property has to work as a complete hospitality system.",
    uncertaintyP1:
      "Access, permits, rain, wastewater, power, heat, landscape, labor, operations, and the guest experience can change the economics long before the shell arrives.",
    uncertaintyP2:
      "Infinite Architecture helps property owners make those decisions in the right order, then coordinates the approved direction with suppliers and qualified local professionals.",
    offerKicker: "The paid first step",
    offerH2: "Site-to-Stay Opportunity Scan",
    offerSub:
      "Know the opportunity, the major risks, and the next decision before committing to a full concept or construction path.",
    deliverables: [
      "Property and hospitality opportunity review",
      "Guest concept and local comparable snapshot",
      "Food, water, energy, and shelter systems map",
      "Preliminary investment bands, sourcing paths, and major risks",
      "One visual direction and the next recommended decision",
    ],
    startingAt: "Starting at",
    requestScan: "Request the scan",
    offerDisclaimer:
      "This is an opportunity scan, not engineering, permit approval, appraisal, lender-grade feasibility, architectural certification, or construction documentation.",
    systemsKicker: "One living system",
    systemsH2: "Food. Water. Energy. Shelter.",
    systems: [
      [
        "Food",
        "Planting, edible landscape, shade, habitat, and long-term care.",
      ],
      [
        "Water",
        "Supply, capture, drainage, storage, treatment, and wastewater.",
      ],
      [
        "Energy",
        "Passive comfort, solar exposure, ventilation, and resilient power.",
      ],
      [
        "Shelter",
        "Guest experience, structure, materials, access, and specialist needs.",
      ],
    ],
    founderKicker: "Local coordination · biophilic systems",
    founderH2:
      "The goal is not to replace specialists. It is to help the right specialists work toward one property vision.",
    founderBody:
      "Infinite Architecture brings biophilic design, food-growing landscapes, water, energy, shelter, visualization, sourcing, and local project coordination into one decision path. Licensed architects, engineers, permit professionals, and regulated trades remain responsible for work requiring their credentials.",
    notesKicker: "Field notes",
    notesH2: "Research before purchase.",
    notesCta: "Read Field Notes",
    notes: [
      ["PROPERTY STRATEGY", "What can your Vallarta property actually become?"],
      ["REAL COST", "The real cost of a glamping dome is not the dome."],
      [
        "LIVING SYSTEMS",
        "Food, water, energy, and shelter belong in one plan.",
      ],
    ],
    intakeKicker: "Request a Site-to-Stay Scan",
    intakeH2: "Tell us about the property.",
    intakeChecks: [
      "Short fit review first",
      "No purchase commitment",
      "Qualified work stays with qualified professionals",
    ],
  },
  es: {
    heroAlt:
      "Concepto generado con IA de una propiedad tropical autosustentable con vista a Bahía de Banderas",
    heroLoc: "Puerto Vallarta · Riviera Nayarit",
    heroH1: "¿Tienes terreno? Descubre en qué puede convertirse antes de construir.",
    heroSub:
      "Una sola dirección coordinada para hospedaje, paisaje, agua, energía, proveeduría y especialistas locales calificados, antes de que las decisiones aisladas resulten costosas.",
    heroCta: "Solicitar Escaneo de Terreno",
    heroPrice: "Desde MXN $15,000",
    heroCaption:
      "Estudio conceptual de Infinite Architecture generado con IA. No es obra construida.",
    portfolioKicker: "Portafolio conceptual interactivo",
    portfolioH2: "Ve cada sistema trabajando en conjunto.",
    portfolioCta: "Explorar tres conceptos",
    concepts: [
      [
        "01",
        "Casa Semilla",
        "Empieza en pequeño y expande una vez comprobada la demanda.",
        "/portfolio/casa-semilla",
      ],
      [
        "02",
        "Agua Alta",
        "Organiza una estancia en ladera alrededor de sombra, agua y pendiente.",
        "/portfolio/agua-alta",
      ],
      [
        "03",
        "Bosque Vivo",
        "Comparte infraestructura entre un conjunto de estancias en naturaleza.",
        "/portfolio/bosque-vivo",
      ],
    ],
    uncertaintyKicker: "Lo caro es la incertidumbre",
    uncertaintyH2:
      "Un domo es una compra. La propiedad tiene que operar como un sistema completo de hospitalidad.",
    uncertaintyP1:
      "Accesos, permisos, lluvia, aguas residuales, energía, calor, paisaje, mano de obra, operación y experiencia del huésped cambian los números mucho antes de que llegue la estructura.",
    uncertaintyP2:
      "Infinite Architecture ayuda a propietarios a tomar esas decisiones en el orden correcto y coordina la dirección aprobada con proveedores y profesionales locales calificados.",
    offerKicker: "El primer paso pagado",
    offerH2: "Escaneo de Oportunidad del Terreno",
    offerSub:
      "Conoce la oportunidad, los riesgos principales y la siguiente decisión antes de comprometerte con un proyecto completo o con obra.",
    deliverables: [
      "Revisión de oportunidad inmobiliaria y de hospitalidad",
      "Concepto de estancia y panorama de comparables locales",
      "Mapa de sistemas de alimento, agua, energía y refugio",
      "Rangos preliminares de inversión, proveeduría y riesgos críticos",
      "Una dirección visual y la siguiente decisión recomendada",
    ],
    startingAt: "Desde",
    requestScan: "Solicitar el escaneo",
    offerDisclaimer:
      "Este es un escaneo de oportunidad; no sustituye ingeniería, trámites de permisos, avalúo, factibilidad bancaria, certificación arquitectónica ni planos constructivos.",
    systemsKicker: "Un solo sistema vivo",
    systemsH2: "Alimento. Agua. Energía. Refugio.",
    systems: [
      [
        "Alimento",
        "Siembra, paisaje comestible, sombra, hábitat y cuidado a largo plazo.",
      ],
      [
        "Agua",
        "Abasto, captación, drenaje, almacenamiento, tratamiento y aguas residuales.",
      ],
      [
        "Energía",
        "Confort pasivo, asoleamiento, ventilación y energía resiliente.",
      ],
      [
        "Refugio",
        "Experiencia del huésped, estructura, materiales, accesos y especialistas.",
      ],
    ],
    founderKicker: "Coordinación local · sistemas biofílicos",
    founderH2:
      "La meta no es reemplazar especialistas. Es lograr que los especialistas correctos trabajen bajo una sola visión.",
    founderBody:
      "Infinite Architecture reúne diseño biofílico, paisajes productivos, agua, energía, refugio, visualización, proveeduría y coordinación local en una sola ruta de decisión. Arquitectos, ingenieros, gestores y oficios regulados conservan la responsabilidad de su especialidad.",
    notesKicker: "Notas de campo",
    notesH2: "Investiga antes de comprar.",
    notesCta: "Leer Notas de Campo",
    notes: [
      [
        "ESTRATEGIA INMOBILIARIA",
        "¿En qué puede convertirse realmente tu terreno en Vallarta?",
      ],
      [
        "COSTO REAL",
        "El verdadero costo de un domo de glamping no es el domo.",
      ],
      [
        "SISTEMAS VIVOS",
        "Alimento, agua, energía y refugio pertenecen al mismo plan.",
      ],
    ],
    intakeKicker: "Solicitar Escaneo de Terreno",
    intakeH2: "Cuéntanos sobre la propiedad.",
    intakeChecks: [
      "Revisión breve de encaje primero",
      "Sin compromiso de compra",
      "El trabajo regulado permanece con profesionales acreditados",
    ],
  },
} as const;

export default function StudioHome() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <div className="ia-home overflow-hidden bg-ia-cream text-ia-ink">
      <section
        id="studio"
        className="relative min-h-[100dvh] bg-ia-cave text-ia-paper"
      >
        <picture>
          <source media="(max-width: 767px)" srcSet={mobileHeroProps.srcSet} />
          <source media="(min-width: 768px)" srcSet={desktopHeroProps.srcSet} />
          <img
            {...desktopHeroProps}
            alt={t.heroAlt}
            fetchPriority="high"
            className="ia-hero-image absolute inset-0 h-full w-full object-cover object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,8,.24)_0%,rgba(7,12,8,.14)_28%,rgba(7,12,8,.88)_100%)]" />

        <div className="relative z-10 flex min-h-[100dvh] flex-col justify-end px-5 pb-8 pt-28 sm:px-8 md:px-12 md:pb-12 lg:px-16 xl:px-24">
          <div className="mx-auto w-full max-w-[1540px]">
            <p className="mb-5 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ia-paper/80">
              {t.heroLoc}
            </p>
            <h1 className="max-w-[13ch] text-balance font-display text-[clamp(3.9rem,10vw,10rem)] font-normal uppercase leading-[0.82] tracking-[-0.055em] text-ia-paper">
              {t.heroH1}
            </h1>

            <div className="mt-7 grid gap-7 border-t border-white/30 pt-6 md:grid-cols-[minmax(0,1.35fr)_minmax(18rem,.65fr)] md:items-end">
              <p className="max-w-3xl text-pretty font-editorial text-[clamp(1.3rem,2.1vw,2.2rem)] leading-[1.1] text-ia-paper">
                {t.heroSub}
              </p>
              <div className="md:justify-self-end">
                <a
                  href="#request-scan"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-3 bg-ia-paper px-6 py-3 text-sm font-medium text-ia-ink transition-colors hover:bg-ia-mist sm:w-auto"
                >
                  {t.heroCta}
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <p className="mt-3 text-center text-xs text-ia-paper/65 sm:text-left md:text-right">
                  {t.heroPrice}
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="absolute right-5 top-24 z-10 max-w-[12rem] border-l border-white/35 pl-3 text-[0.6rem] leading-relaxed text-white/75 sm:top-28 sm:max-w-[14rem] sm:pl-4 sm:text-xs">
          {t.heroCaption}
        </p>
      </section>

      <section className="bg-ia-paper px-5 py-24 sm:px-8 md:px-12 md:py-36 lg:px-16 xl:px-24">
        <div className="mx-auto max-w-[1540px]">
          <div className="grid gap-8 border-b border-ia-line pb-8 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ia-ink/55">
              {t.portfolioKicker}
            </p>
            <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-[11ch] font-display text-[clamp(3.3rem,7vw,7.5rem)] font-normal uppercase leading-[0.85] tracking-[-0.045em]">
                {t.portfolioH2}
              </h2>
              <Link
                href="/portfolio"
                className="group inline-flex shrink-0 items-center gap-3 text-sm font-medium"
              >
                {t.portfolioCta}{" "}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {t.concepts.map(([number, title, body, href]) => (
              <Link
                key={title}
                href={href}
                className="group border-t border-ia-line py-5 md:min-h-56"
              >
                <p className="text-xs tracking-[0.16em] text-ia-ink/40">
                  {number}
                </p>
                <h3 className="mt-6 font-editorial text-[clamp(2.2rem,4vw,4.2rem)] leading-none">
                  {title}
                </h3>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-ia-ink/62">
                  {body}
                </p>
                <ArrowUpRight
                  size={18}
                  className="mt-7 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ia-paper px-5 py-24 sm:px-8 md:px-12 md:py-36 lg:px-16 xl:px-24">
        <div className="mx-auto grid max-w-[1540px] gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div className="flex items-start gap-3 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ia-ink/55">
            <span className="mt-2 h-px w-8 bg-ia-ink/35" />
            {t.uncertaintyKicker}
          </div>
          <div>
            <h2 className="max-w-[14ch] text-balance font-editorial text-[clamp(2.5rem,5.4vw,6rem)] leading-[0.95] tracking-[-0.025em]">
              {t.uncertaintyH2}
            </h2>
            <div className="mt-10 grid gap-6 border-t border-ia-line pt-8 text-sm leading-relaxed text-ia-ink/70 md:grid-cols-2">
              <p>{t.uncertaintyP1}</p>
              <p>{t.uncertaintyP2}</p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="offer"
        className="bg-ia-leaf px-5 py-24 text-ia-paper sm:px-8 md:px-12 md:py-36 lg:px-16 xl:px-24"
      >
        <div className="mx-auto grid max-w-[1540px] gap-14 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="mb-5 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ia-paper/60">
              {t.offerKicker}
            </p>
            <h2 className="max-w-[11ch] font-display text-[clamp(3.5rem,7vw,8rem)] font-normal uppercase leading-[0.84] tracking-[-0.05em]">
              {t.offerH2}
            </h2>
            <p className="mt-8 max-w-xl font-editorial text-[clamp(1.4rem,2.4vw,2.25rem)] leading-[1.12] text-ia-paper/82">
              {t.offerSub}
            </p>
          </div>

          <div className="border-t border-white/25">
            {t.deliverables.map((item, index) => (
              <div
                key={item}
                className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/20 py-5 md:py-6"
              >
                <span className="text-xs text-ia-paper/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-pretty font-editorial text-[clamp(1.5rem,2.5vw,2.5rem)] leading-[1.05]">
                  {item}
                </p>
              </div>
            ))}
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-ia-paper/55">
                  {t.startingAt}
                </p>
                <p className="mt-2 font-editorial text-5xl">MXN $15,000</p>
              </div>
              <a
                href="#request-scan"
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-ia-paper px-6 py-3 text-sm font-medium text-ia-ink transition-colors hover:bg-ia-mist"
              >
                {t.requestScan}
                <ArrowRight size={17} />
              </a>
            </div>
            <p className="mt-7 text-xs leading-relaxed text-ia-paper/55">
              {t.offerDisclaimer}
            </p>
          </div>
        </div>
      </section>

      <section
        id="systems"
        className="bg-ia-cream px-5 py-24 sm:px-8 md:px-12 md:py-36 lg:px-16 xl:px-24"
      >
        <div className="mx-auto max-w-[1540px]">
          <div className="mb-12 grid gap-7 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ia-ink/55">
              {t.systemsKicker}
            </p>
            <h2 className="max-w-[13ch] font-display text-[clamp(3.3rem,7vw,7.5rem)] font-normal uppercase leading-[0.85] tracking-[-0.045em]">
              {t.systemsH2}
            </h2>
          </div>
          <div className="border-t border-ia-line">
            {t.systems.map(([title, body], index) => (
              <article
                key={title}
                className="grid gap-4 border-b border-ia-line py-6 md:grid-cols-[4rem_.65fr_1.35fr] md:items-center md:py-8"
              >
                <span className="text-xs tracking-[0.16em] text-ia-ink/45">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-editorial text-[clamp(2.2rem,4vw,4.5rem)] leading-none">
                  {title}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-ia-ink/65">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="founder"
        className="bg-ia-earth px-5 py-24 text-ia-paper sm:px-8 md:px-12 md:py-36 lg:px-16 xl:px-24"
      >
        <div className="mx-auto grid max-w-[1540px] gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ia-paper/60">
              {t.founderKicker}
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-ia-paper/70">
              <MapPin size={16} />
              Puerto Vallarta, Jalisco
            </div>
          </div>
          <div>
            <h2 className="max-w-[15ch] font-editorial text-[clamp(2.6rem,5.5vw,6rem)] leading-[0.94] tracking-[-0.025em]">
              {t.founderH2}
            </h2>
            <p className="mt-9 max-w-2xl text-sm leading-relaxed text-ia-paper/75">
              {t.founderBody}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ia-cream px-5 py-24 sm:px-8 md:px-12 md:py-36 lg:px-16 xl:px-24">
        <div className="mx-auto max-w-[1540px]">
          <div className="mb-10 flex flex-col gap-5 border-b border-ia-line pb-7 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ia-ink/55">
                {t.notesKicker}
              </p>
              <h2 className="font-display text-[clamp(3.2rem,7vw,7rem)] font-normal uppercase leading-[0.85] tracking-[-0.045em]">
                {t.notesH2}
              </h2>
            </div>
            <Link
              href="/field-notes"
              className="group inline-flex items-center gap-3 text-sm font-medium"
            >
              {t.notesCta}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div className="border-t border-ia-line">
            {t.notes.map(([label, title]) => (
              <Link
                key={title}
                href="/field-notes"
                className="group grid gap-4 border-b border-ia-line py-6 md:grid-cols-[.55fr_1.45fr_auto] md:items-center"
              >
                <span className="text-[0.65rem] font-medium tracking-[0.18em] text-ia-ink/45">
                  {label}
                </span>
                <h3 className="font-editorial text-[clamp(1.8rem,3vw,3.2rem)] leading-[1.02]">
                  {title}
                </h3>
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="request-scan"
        className="bg-ia-paper px-5 py-24 sm:px-8 md:px-12 md:py-36 lg:px-16 xl:px-24"
      >
        <div className="mx-auto max-w-[1540px]">
          <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
            <div>
              <p className="mb-5 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ia-ink/55">
                {t.intakeKicker}
              </p>
              <h2 className="max-w-[10ch] font-display text-[clamp(3.6rem,8vw,8.8rem)] font-normal uppercase leading-[0.82] tracking-[-0.055em]">
                {t.intakeH2}
              </h2>
              <div className="mt-8 space-y-3 text-sm text-ia-ink/65">
                {t.intakeChecks.map((item) => (
                  <p key={item} className="flex items-start gap-3">
                    <Check size={16} className="mt-1 shrink-0" />
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="border-t border-ia-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <ProjectIntake />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
