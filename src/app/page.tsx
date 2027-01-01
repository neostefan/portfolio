import Image from "next/image";
import { Motion } from "@/components/motion";
import { Nav } from "@/components/nav";
import { button, label, textLink } from "@/components/styles";
import { about, clientWork, experience, ownProducts, site, skills, training } from "@/lib/content";

const external = { target: "_blank", rel: "noopener noreferrer" };
const shot = "block overflow-hidden rounded-media bg-stone";

// Animation hooks for components/motion.tsx: data-intro (hero), data-reveal (rises in on scroll),
// data-drift (moves with the scroll), data-settle (image eases into its frame).
export default function Home() {
  return (
    <>
      <a className="absolute -top-20 left-4 z-10 bg-white px-5 py-3 underline focus:top-2" href="#main">Skip to content</a>
      <p data-dark className="flex min-h-9 flex-wrap items-center justify-center gap-x-2 bg-black px-4 py-2 text-center text-[13px] leading-[1.4] text-white">
        Now live: Tillzo, sales and stock for small shops.{" "}
        <a className="underline" href="https://tillzo.framedwishes.com" {...external}>Take a look</a>
      </p>
      <Nav />
      <Motion />

      <main id="main">
        <section className="wrap pt-[clamp(48px,6vw,88px)] text-center" id="top">
          <h1 data-intro="title" className="mx-auto max-w-[13ch] font-display text-hero">Web and mobile products, built end to end.</h1>
          <p data-intro="text" className="mx-auto mt-7 max-w-140 text-lead text-pretty">
            I’m Stephen, a full stack developer. I take products from the database and API through to the browser and the app stores.
          </p>
          <div data-intro="text" className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <a className={button} href={`mailto:${site.email}`}>Email me</a>
            <a className={textLink} href="#products">See my work</a>
          </div>
          <div data-hero-media className="mt-[clamp(48px,5vw,72px)] grid gap-4 md:grid-cols-[2.1fr_1fr] md:gap-5">
            <div data-intro="media" className="grid h-67.5 items-center overflow-hidden rounded-media bg-green pl-[clamp(20px,5vw,72px)] md:h-[clamp(360px,45vw,640px)]">
              <Image className="h-[76%] w-full rounded-l-card object-cover object-left-top" src="/work/palbudget.webp" alt="PalBudget’s home page, with its dashboard on a laptop and a phone" width={1920} height={1200} preload sizes="(max-width: 767px) 92vw, 60vw" />
            </div>
            <div data-intro="media" className="flex h-95 items-start justify-center overflow-hidden rounded-media bg-coral-soft px-6 pt-[clamp(28px,4vw,56px)] md:h-[clamp(360px,45vw,640px)]">
              <Image data-drift className="w-[min(100%,290px)] rounded-[36px] border-7 border-primary" src="/work/tillzo-mobile.webp" alt="Tillzo’s home page on a phone" width={780} height={1688} preload sizes="(max-width: 767px) 60vw, 280px" />
            </div>
          </div>
        </section>

        <section className="wrap py-band text-center" aria-label="Products I have worked on">
          <p data-reveal>Products I’ve worked on for clients and employers</p>
          <ul className="mt-7 flex flex-wrap justify-center gap-x-[clamp(32px,6vw,88px)] gap-y-3">
            {clientWork.map((p) => (
              <li data-reveal key={p.name}>
                <a className="block py-2 font-display text-[clamp(22px,2.2vw,30px)] leading-[1.2] font-medium tracking-[-0.03em] text-black decoration-1 underline-offset-[6px] hover:underline" href={p.url} {...external}>{p.name}</a>
              </li>
            ))}
          </ul>
        </section>

        <section data-dark className="bg-green py-band text-white" id="products">
          <div className="wrap">
            <h2 data-reveal className="max-w-[14ch] text-section">Products I build and run myself</h2>
            {ownProducts.map((p, i) => (
              <article className={`mt-[clamp(56px,7vw,96px)] grid items-center gap-split ${i % 2 ? "lg:grid-cols-[1fr_1.45fr]" : "lg:grid-cols-[1.45fr_1fr]"}`} key={p.name}>
                <a data-settle className={`${shot} ${i % 2 ? "lg:order-2" : ""}`} href={p.url} {...external} aria-label={`Open ${p.name}`}>
                  <Image className="w-full" src={p.image} alt={`${p.name} home page`} width={1920} height={1200} sizes="(max-width: 1023px) 92vw, 700px" />
                </a>
                <div data-reveal>
                  <p className={`${label} text-coral-soft`}>{p.kind}</p>
                  <h3 className="mt-2.5 mb-3.5 text-product">{p.name}</h3>
                  <p>{p.summary}</p>
                  <ul className="my-6 divide-y divide-white/25 border-y border-white/25">
                    {p.points.map((x) => <li className="py-3" key={x}>{x}</li>)}
                  </ul>
                  <p className="mb-3 text-[14px] text-white/75">{p.stack}</p>
                  <a className={textLink} href={p.url} {...external}>{p.host}</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap pt-section" id="clients">
          <div data-reveal className="grid items-end gap-x-split gap-y-6 md:grid-cols-[1.45fr_1fr]">
            <h2 className="text-section">Client and company work</h2>
            <p className="max-w-[46ch] text-lead">This work is covered by NDAs, so I show each public page and a short summary of my part.</p>
          </div>
          <div className="mt-[clamp(40px,5vw,72px)] grid gap-x-6 gap-y-[clamp(48px,5vw,72px)] md:grid-cols-6">
            {clientWork.map((p) => (
              <article data-reveal className="md:col-span-2 md:nth-[-n+2]:col-span-3 md:nth-last-[-n+2]:col-span-3" key={p.name}>
                <a className={`${shot} border border-hairline`} href={p.url} {...external} aria-label={`Open ${p.name}`}>
                  <Image className="w-full" src={p.image} alt={`${p.name} public page`} width={1920} height={1200} sizes="(max-width: 767px) 92vw, 600px" />
                </a>
                <p className={`${label} mt-5 text-muted`}>{p.kind}</p>
                <h3 className="mt-1 mb-1.5 text-card">{p.name}</h3>
                <p>{p.summary}</p>
                {p.did && (
                  <ul className="mt-4 divide-y divide-hairline border-y border-hairline text-[15px]">
                    {p.did.map((d) => <li className="py-2.5" key={d}>{d}</li>)}
                  </ul>
                )}
                <p className="mt-1.5 flex flex-wrap gap-x-5 text-blue">
                  {[{ label: p.host, url: p.url }, ...(p.links ?? [])].map((l) => (
                    <a className="py-2.5 underline decoration-1 underline-offset-4" key={l.url} href={l.url} {...external}>{l.label}</a>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap pt-section" id="experience">
          <h2 data-reveal className="text-section">Experience</h2>
          <ul className="mt-head border-b border-hairline">
            {experience.map((e) => (
              <li data-reveal className="grid items-center gap-3 border-t border-hairline py-6 md:grid-cols-[1.4fr_1fr_190px] md:gap-6 md:py-7" key={e.company}>
                <div>
                  <h3 className="text-feature">{e.company}</h3>
                  <p className="text-muted">{e.role}</p>
                </div>
                <span className="justify-self-start rounded-[30px] border border-primary px-3.5 py-1.5 text-[14px]">{e.area}</span>
                <span className="text-muted md:text-right">{e.dates}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap pt-section" id="skills">
          <h2 data-reveal className="text-section">What I work with</h2>
          <div className="mt-head grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div data-reveal className="rounded-card bg-stone p-6 sm:p-8" key={s.title}>
                <h3 className="border-b border-ink/20 pb-5 text-feature">{s.title}</h3>
                <ul className="mt-5 grid gap-2">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <div data-reveal className="mt-[clamp(56px,6vw,88px)] mb-section grid gap-x-5 gap-y-6 md:grid-cols-[1fr_2.05fr]">
            <h3 className="text-feature">Training and awards</h3>
            <dl className="divide-y divide-hairline border-y border-hairline">
              {training.map((t) => (
                <div className="flex flex-wrap justify-between gap-x-6 gap-y-0.5 py-4" key={t.title}>
                  <dt>{t.title}</dt>
                  <dd className="text-muted">{t.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="wrap grid gap-x-split gap-y-6 pb-section md:grid-cols-[1fr_1.45fr]" id="about">
          <h2 data-reveal className="text-section">About me</h2>
          <div data-reveal className="grid max-w-[34em] gap-5 text-[clamp(18px,1.7vw,24px)] leading-[1.45] text-pretty">
            {about.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>
      </main>

      <footer data-dark className="bg-primary pt-band pb-8 text-white" id="contact">
        <div className="wrap">
          <h2 data-reveal="end" className="font-display text-closing">Have something to build?</h2>
          <a data-reveal="end" className="mt-7 inline-block py-2 text-[clamp(18px,2.3vw,32px)] leading-normal wrap-anywhere text-coral-soft underline decoration-1 underline-offset-8" href={`mailto:${site.email}`}>{site.email}</a>
          <div className="mt-band flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-white/20 pt-5 text-[14px] text-[#c9c9d1]">
            <span className="mr-auto">{site.name}</span>
            <a className="py-3 underline" href={site.github} {...external}>GitHub</a>
            <a className="py-3 underline" href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
