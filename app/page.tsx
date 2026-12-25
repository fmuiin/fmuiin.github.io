import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import "./home.css";
import { CopyEmail } from "@/components/home/CopyEmail";
import { HomeMotion } from "@/components/home/HomeMotion";
import { MoreProjects } from "@/components/home/MoreProjects";
import { ProductArt } from "@/components/home/ProductArt";
import {
  approach,
  articles,
  jobs,
  moreProjects,
  products,
  stats,
  talks,
  teams,
  tools,
} from "@/content/data/home";
import { siteConfig } from "@/lib/constants";

const orbitTools = [
  "Python",
  "React",
  "TypeScript",
  "Node.js",
  "Laravel",
  "Docker",
];

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

const socials = [
  { name: "LinkedIn", handle: "fmuiin14", url: siteConfig.linkedin },
  { name: "GitHub", handle: "fmuiin", url: siteConfig.github },
  {
    name: "Instagram",
    handle: "@techwithfathul",
    url: "https://www.instagram.com/techwithfathul/",
  },
  {
    name: "Threads",
    handle: "@techwithfathul",
    url: "https://www.threads.com/@techwithfathul",
  },
];

function Halo({
  size,
  at,
  color,
  wait = "0s",
}: {
  size: number;
  at: CSSProperties;
  color: string;
  wait?: string;
}) {
  return (
    <i
      className="halo"
      style={{
        width: size,
        height: size,
        ...at,
        animationDelay: wait,
        background: `radial-gradient(closest-side, ${color}, transparent)`,
      }}
    />
  );
}

function Strip({ items }: { items: string[] }) {
  // The second copy makes the loop seamless
  return (
    <div>
      {[false, true].map((copy) => (
        <ul key={String(copy)} aria-hidden={copy || undefined}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function Home() {
  const figures = [
    ...stats,
    {
      value: String(products.length + moreProjects.length),
      label: "projects shown on this page",
    },
  ];

  return (
    <div className="home">
      <section className="hw" id="home">
        <div className="stage">
          <Halo size={460} at={{ right: -90, top: -120 }} color="#ffc72c80" />
          <Halo
            size={480}
            at={{ left: -160, bottom: -220 }}
            color="#25c3b199"
            wait="-6s"
          />
          <div className="in hero">
            <div>
              <p className="hi">Hi, I’m Fathul</p>
              <h1>I build AI and software that teams actually use</h1>
              <p>
                Senior full-stack engineer and solution architect in Jakarta. I
                work with the people who run the process, from reinsurance
                claims to event ticketing, then design, build and ship the
                system. Now focused on applied AI.
              </p>
              <div className="acts">
                <a className="btn" href="#work">
                  See my work
                </a>
                <a className="btn g" href="#contact">
                  Get in touch
                </a>
              </div>
            </div>
            <div className="art" id="badge">
              <div className="orb">
                <span className="glow" aria-hidden="true" />
                <ul className="orbit" aria-hidden="true">
                  {orbitTools.map((t, i) => (
                    <li
                      key={t}
                      style={
                        {
                          "--a": `${(360 / orbitTools.length) * i}deg`,
                        } as CSSProperties
                      }
                    >
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="face">
                  <Image
                    src="/images/fathul.png"
                    alt="Illustrated portrait of Fathul Muiin, smiling, with round glasses and a plaid shirt"
                    width={460}
                    height={460}
                    priority
                  />
                </div>
                <p className="cap">
                  <span className="live" aria-hidden="true" />
                  Senior Software Engineer, W.Media
                </p>
              </div>
              <div className="fl" style={{ left: -8, top: "12%" }}>
                <b>40% faster</b>claims processing
              </div>
              <div
                className="fl"
                style={{ right: -10, top: "34%", animationDelay: "-2.4s" }}
              >
                <b>AWS</b>certified, 2026
              </div>
              <div
                className="fl"
                style={{ left: -12, top: "56%", animationDelay: "-4.8s" }}
              >
                <b>850+</b>exercises, own SaaS
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="intro">
        <div className="in">
          <dl className="nums rv">
            {figures.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd data-count>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="rv strips">
            <h2 className="lead">
              Teams and programmes I’ve worked with, and the tools I use
            </h2>
            <div className="mq">
              <Strip items={teams} />
              <Strip items={tools} />
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="work">
        <div className="in">
          <h2 className="rv">Products and systems I’ve built</h2>
          <div className="bento">
            {products.map((p, i) => (
              <article
                key={p.id}
                className="pc rv"
                style={delay(`${(i % 3) * 90}ms`)}
              >
                <ProductArt id={p.id} />
                <div className="tx">
                  <h3>{p.url ? <a href={p.url}>{p.name}</a> : p.name}</h3>
                  <p>{p.text}</p>
                  <span className="k">{p.highlight}</span>
                  <p className="m tg">{p.stack}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="m tg">
            The pictures are simplified illustrations, not screenshots.
          </p>
          <h3 className="rv more">More projects</h3>
          <MoreProjects />
          <p>
            Six of these have a longer write-up on the{" "}
            <Link href="/works">Works page</Link>.
          </p>
        </div>
      </section>

      <section className="band" id="approach">
        <div className="in">
          <h2 className="rv">How I work with a team</h2>
          <div className="g3">
            {approach.map((a, i) => (
              <div key={a.title} className="bx rv" style={delay(`${i * 90}ms`)}>
                <h3>{a.title}</h3>
                <p className="m">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="career">
        <div className="in">
          <h2 className="rv">From landing pages to solution architecture</h2>
          <div id="jobs">
            {jobs.map((j) => (
              <article key={j.period} className="job rv">
                <div className="w">{j.period}</div>
                <h3>{j.role}</h3>
                <p className="co m">{j.company}</p>
                <ul>
                  {j.points.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="g3">
            <div className="bx rv">
              <h3>Education</h3>
              <p className="m">
                Bachelor of Informatics Engineering, Institute of Technology
                Nurul Fikri, 2014–2018. GPA 3.58.
              </p>
            </div>
            <div className="bx rv" style={delay("90ms")}>
              <h3>Bootcamp</h3>
              <p className="m">
                Web Development, Glints x Binar Academy, November 2018 to
                January 2019.
              </p>
            </div>
            <div className="bx rv" style={delay("180ms")}>
              <h3>Certifications</h3>
              <p>
                <a href="https://www.credly.com/badges/4a070cec-0302-4025-ad9b-9213d74f45c1/linked_in_profile">
                  AWS Certified Cloud Practitioner
                </a>
              </p>
              <p>
                <a href="https://www.credly.com/badges/17a7de10-cccb-4b16-846d-58d759e0197d">
                  Gemini Enterprise Application
                </a>
                , Google Cloud skill badge
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="services">
        <div className="in">
          <h2 className="rv">What I can help you with</h2>
          <div className="sv">
            <div className="bx rv">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <rect
                  x="5"
                  y="12"
                  width="38"
                  height="28"
                  rx="9"
                  fill="#ffc72c"
                />
                <path
                  d="M24 12V5M17 24v5M31 24v5"
                  stroke="#083c42"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
              <h3>Applied AI</h3>
              <p className="m">
                LLM features inside real products, such as document analysis and
                recommendations, plus safety evaluation before release.
              </p>
            </div>
            <div className="bx rv" style={delay("90ms")}>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <rect
                  x="3"
                  y="7"
                  width="42"
                  height="34"
                  rx="7"
                  fill="#0f6f6c"
                />
                <path d="M3 17h42" stroke="#fff" strokeWidth="2.5" />
                <rect
                  x="9"
                  y="22"
                  width="12"
                  height="13"
                  rx="3"
                  fill="#ffc72c"
                />
                <path
                  d="M26 25h13M26 32h9"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <h3>Systems for operations teams</h3>
              <p className="m">
                ERP, CRM, claims and internal tools, from requirements to
                production. Custom WordPress plugins too.
              </p>
            </div>
            <div className="bx rv" style={delay("180ms")}>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path
                  d="M4 12h40v8a4 4 0 0 0 0 8v8H4v-8a4 4 0 0 0 0-8z"
                  fill="#ffc72c"
                />
                <path
                  d="M30 14v20"
                  stroke="#083c42"
                  strokeWidth="2.5"
                  strokeDasharray="3 3"
                />
                <path
                  d="M11 21h12M11 27h8"
                  stroke="#083c42"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <h3>Event and registration systems</h3>
              <p className="m">
                Multi-tier tickets, dynamic pricing, Stripe payments, attendee
                apps and sponsor features.
              </p>
            </div>
            <div className="bx rv" style={delay("270ms")}>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path
                  d="M14 38a10 10 0 0 1-1-20 13 13 0 0 1 25 3 9 9 0 0 1-2 17z"
                  fill="#0f6f6c"
                />
                <path
                  d="M25 34V23m-5 5 5-5 5 5"
                  fill="none"
                  stroke="#ffc72c"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h3>Delivery and cloud foundations</h3>
              <p className="m">
                Automated tests, CI/CD with GitHub Actions, Docker, Redis
                caching and AWS setup.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="hw" id="teaching">
        <div className="stage">
          <Halo size={420} at={{ left: -120, top: -120 }} color="#ffc72c66" />
          <div className="in tc">
            <div className="rv">
              <h2>I teach what I use at work</h2>
              <p>
                I mentor students, career changers and teachers through
                Indonesia’s developer programmes, and speak about Laravel,
                databases and working as an engineer. SelangkahLabs carries that
                on with AI, data and cloud practice.
              </p>
            </div>
            <ul id="talks">
              {talks.map((t, i) => (
                <li
                  key={t.title}
                  className="rv"
                  style={delay(`${(i % 2) * 90}ms`)}
                >
                  <strong>{t.title}</strong>
                  {t.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band" id="writing">
        <div className="in">
          <h2 className="rv">Writing about engineering and AI</h2>
          <ul className="wr">
            {articles.map((a, i) => (
              <li
                key={a.title}
                className="bx rv"
                style={delay(`${(i % 2) * 90}ms`)}
              >
                <h3>{a.title}</h3>
                <p className="m">{a.text}</p>
              </li>
            ))}
          </ul>
          <p>
            <a href="https://www.linkedin.com/in/fmuiin14/recent-activity/articles/">
              Read the articles on LinkedIn
            </a>{" "}
            or see <Link href="/posts">posts on this site</Link>.
          </p>
        </div>
      </section>

      <section className="hw" id="contact">
        <div className="stage">
          <Halo
            size={480}
            at={{ right: -140, bottom: -200 }}
            color="#ffc72c66"
          />
          <div className="in ct">
            <div className="rv">
              <h2>Have a process that needs better software or AI?</h2>
              <a className="mail" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
              <CopyEmail email={siteConfig.email} />
            </div>
            <ul className="so rv">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url}>
                    {s.name} <span>{s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <HomeMotion />
    </div>
  );
}
