import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import "./home.css";
import { CopyEmail } from "@/components/home/CopyEmail";
import { HomeMotion } from "@/components/home/HomeMotion";
import { MoreProjects } from "@/components/home/MoreProjects";
import { ProductArt } from "@/components/home/ProductArt";
import {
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

function Barcode() {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (const char of "FATHULMUIINFULLSTACKJAKARTA") {
    const n = char.charCodeAt(0);
    for (const w of [1 + (n % 4), 1 + (n % 3)]) {
      bars.push({ x, w });
      x += w + 2 + (n % 2);
    }
  }
  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" aria-hidden="true">
      {bars.map((b) => (
        <rect key={b.x} x={b.x} width={b.w} height="40" fill="#12201f" />
      ))}
    </svg>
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
              <h1>I build the software that gets people through the door</h1>
              <p>
                Full-stack software engineer in Jakarta. I build event
                ticketing, attendee apps and business platforms with Laravel,
                Node.js, React and Vue, and I teach other developers how to do
                the same.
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
              <div className="sw">
                <div className="tilt">
                  <svg className="lan" viewBox="0 0 180 158" aria-hidden="true">
                    <path d="M0 0 80 134h20L34 0Z" fill="#e0a800" />
                    <path d="M180 0 100 134H80L146 0Z" fill="#ffc72c" />
                    <rect
                      x="77"
                      y="128"
                      width="26"
                      height="16"
                      rx="4"
                      fill="#dfe8e6"
                    />
                    <path
                      d="M84 144v8a6 6 0 0 0 12 0v-8"
                      fill="none"
                      stroke="#9fb0ad"
                      strokeWidth="4"
                    />
                  </svg>
                  <div className="pass">
                    <div className="hd">All access: front end to back end</div>
                    <Image
                      src="/images/fathul.png"
                      alt="Illustrated portrait of Fathul Muiin, smiling, with round glasses and a plaid shirt"
                      width={460}
                      height={460}
                      priority
                    />
                    <div className="nm">
                      <strong>Fathul Muiin</strong>
                      Senior Software Engineer, W.Media
                    </div>
                    <div className="st">
                      <Barcode />
                    </div>
                  </div>
                </div>
              </div>
              <div className="fl" style={{ left: -4, top: "55%" }}>
                <b>3x faster</b>registration flow
              </div>
              <div
                className="fl"
                style={{ right: -6, top: "37%", animationDelay: "-2.4s" }}
              >
                <b>AWS</b>certified, 2026
              </div>
              <div
                className="fl"
                style={{ right: -2, bottom: 4, animationDelay: "-4.8s" }}
              >
                <b>500+</b>attendees per event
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
          <h2 className="rv">Products I’ve built and shipped</h2>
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

      <section className="band" id="career">
        <div className="in">
          <h2 className="rv">From landing pages to platforms</h2>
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
              <h3>Web apps and internal tools</h3>
              <p className="m">
                From requirements to production with Laravel or Node.js, and
                React or Vue.
              </p>
            </div>
            <div className="bx rv" style={delay("180ms")}>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path
                  d="M6 16h10a6 6 0 1 1 12 0h10v10a6 6 0 1 1 0 12v5H6z"
                  fill="#ffc72c"
                />
                <path
                  d="M14 30h14"
                  stroke="#083c42"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <h3>WordPress beyond the plugin store</h3>
              <p className="m">
                Custom plugins and themes for needs that ready-made plugins
                don’t cover, plus performance work.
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
            </div>{" "}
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
                databases and working as an engineer.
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
              <h2>Have a system to build, or a class to teach?</h2>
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
