import Image from "next/image";
import { Motion } from "@/components/motion";
import { Nav } from "@/components/nav";
import { clientWork, experience, ownProducts, site, skills, training } from "@/lib/content";

const external = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <p className="announce">
        Now live: Tillzo, sales and stock for small shops. <a href="https://tillzo.framedwishes.com" {...external}>Take a look</a>
      </p>
      <Nav />
      <Motion />

      <main id="main">
        <section className="hero wrap" id="top">
          <h1>Web and mobile products, built end to end.</h1>
          <p className="lead">
            I’m Stephen, a full stack developer. I take products from the database and API through to the browser and the app stores.
          </p>
          <div className="actions">
            <a className="button" href={`mailto:${site.email}`}>Email me</a>
            <a className="text-link" href="#products">See my work</a>
          </div>
          <div className="hero-media">
            <div className="media-wide">
              <Image src="/work/palbudget.webp" alt="PalBudget’s home page, with its dashboard on a laptop and a phone" width={1920} height={1200} preload sizes="(max-width: 767px) 92vw, 60vw" />
            </div>
            <div className="media-tall">
              <Image src="/work/tillzo-mobile.webp" alt="Tillzo’s home page on a phone" width={780} height={1688} preload sizes="(max-width: 767px) 60vw, 280px" />
            </div>
          </div>
        </section>

        <section className="strip wrap" aria-label="Products I have worked on">
          <p>Products I’ve worked on for clients and employers</p>
          <ul>
            {clientWork.map((p) => <li key={p.name}><a href={p.url} {...external}>{p.name}</a></li>)}
          </ul>
        </section>

        <section className="band" id="products">
          <div className="wrap">
            <h2>Products I build and run myself</h2>
            {ownProducts.map((p) => (
              <article className="product" key={p.name}>
                <a className="shot" href={p.url} {...external} aria-label={`Open ${p.name}`}>
                  <Image src={p.image} alt={`${p.name} home page`} width={1920} height={1200} sizes="(max-width: 1023px) 92vw, 700px" />
                </a>
                <div>
                  <p className="label">{p.kind}</p>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                  <p className="stack">{p.stack}</p>
                  <a className="text-link" href={p.url} {...external}>{p.host}</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" id="clients">
          <div className="section-head">
            <h2>Client and company work</h2>
            <p>This work is covered by NDAs, so I only show what’s already public. Visit each site to see the product itself.</p>
          </div>
          <div className="clients">
            {clientWork.map((p) => (
              <article key={p.name}>
                <a className="shot" href={p.url} {...external} aria-label={`Open ${p.name}`}>
                  <Image src={p.image} alt={`${p.name} public page`} width={1920} height={1200} sizes="(max-width: 767px) 92vw, 600px" />
                </a>
                <p className="label">{p.kind}</p>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                {p.part && <p className="part">{p.part}</p>}
                <p className="links">
                  <a href={p.url} {...external}>{p.host}</a>
                  {p.links?.map((l) => <a key={l.url} href={l.url} {...external}>{l.label}</a>)}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" id="experience">
          <h2>Experience</h2>
          <ul className="rows">
            {experience.map((e) => (
              <li key={e.company}>
                <div><h3>{e.company}</h3><p>{e.role}</p></div>
                <span className="pill">{e.area}</span>
                <span className="dates">{e.dates}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section wrap" id="skills">
          <h2>What I work with</h2>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.title}><h3>{s.title}</h3><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
            ))}
          </div>
          <div className="training">
            <h3>Training and awards</h3>
            <dl>{training.map((t) => <div key={t.title}><dt>{t.title}</dt><dd>{t.detail}</dd></div>)}</dl>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Have something to build?</h2>
          <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
          <div className="foot">
            <span>{site.name}</span>
            <a href={site.github} {...external}>GitHub</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
