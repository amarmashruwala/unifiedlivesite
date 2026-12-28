import {
  ArrowRight,
  ArrowUpRight,
  MessagesSquare,
  Network,
  Blocks,
  Headset,
  Monitor,
  Server,
  PanelsTopLeft,
  Activity,
} from "lucide-react";
import { company } from "../data/company";
import { services } from "../data/site";
import { solutions, root } from "../data/site";
import {
  CTA,
  Gallery,
  Divisions,
  Insights,
  Sectors,
  List,
} from "../components/common";
import { Section, Models, Steps, Dash, Ecosystem } from "../components/tools";
const layers = [
  {
    title: "Meeting rooms",
    Icon: Monitor,
    slug: "meeting-rooms",
    x: 15,
    y: 44,
    dx: 0,
    dy: -27,
  },
  {
    title: "Monitoring",
    Icon: Activity,
    slug: "unified-management",
    x: 51,
    y: 21,
    dx: -12,
    dy: -19,
  },
  {
    title: "Network & cloud",
    Icon: Server,
    slug: "it-network-cloud",
    x: 81,
    y: 23,
    dx: 7,
    dy: -24,
  },
  {
    title: "Digital workplace",
    Icon: PanelsTopLeft,
    slug: "digital-workplace",
    x: 74,
    y: 61,
    dx: 7,
    dy: 27,
  },
];
const divisions = [MessagesSquare, Network, Blocks, Headset];
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "UnifiedLive",
            url: root,
            logo: root + "/logo-light.svg",
            email: company.email,
            address: company.offices.map((office) => ({
              "@type": "PostalAddress",
              streetAddress: office.street.join(", "),
              addressLocality: office.locality,
              addressRegion: office.state || undefined,
              postalCode: office.postcode,
              addressCountry: office.countryCode,
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="hero" aria-label="Connected workplace">
        <div className="wrap stage">
          <div className="copy">
            <div className="eyebrow">
              Workplace Technology &amp; Managed Services
            </div>
            <h1>
              Connected technology.
              <br />
              <span>Intelligent operations.</span>
            </h1>
            <p>
              From Sydney and Mumbai, we design, integrate and support meeting
              rooms, networks, cloud platforms and live media systems worldwide.
            </p>
            <div className="row">
              <a className="btn" href="/solutions">
                Explore solutions <ArrowRight size={19} />
              </a>
              <a className="btn ghost" href="/solution-finder">
                Find a solution <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <div className="model">
            <img
              src="/workplace.webp"
              srcSet="/workplace-720.webp 720w, /workplace.webp 1536w"
              sizes="(max-width: 600px) 88vw, (max-width: 930px) 620px, (max-width: 1440px) 50vw, 760px"
              width="1536"
              height="1024"
              alt="Cutaway of a workplace with a boardroom, operations centre, server room and desk area"
              fetchPriority="high"
            />
            <svg aria-hidden="true" viewBox="0 0 1500 1000" className="circuit">
              <path
                className="signal"
                d="M550 591 L783 524 Q808 519 794 500 L756 439 Q746 427 765 421 L951 381 Q960 379 965 392 L980 400 L1065 380 Q1082 378 1076 366 L1060 343"
              />
              {layers.map((l) => (
                <g key={l.slug}>
                  <path
                    d={`M${l.x * 15} ${l.y * 10}v${l.dy * 6}l${l.dx * 15} ${l.dy * 4}`}
                  />
                  <circle cx={l.x * 15} cy={l.y * 10} r="11" />
                </g>
              ))}
            </svg>
            {layers.map(({ title, Icon, slug, x, y, dx, dy }) => (
              <a
                key={slug}
                className="pin"
                style={{ left: x + dx + "%", top: y + dy + "%" }}
                href={"/solutions/" + slug}
              >
                <Icon size={17} />
                {title}
              </a>
            ))}
          </div>
        </div>
      </section>
      <div className="ribbon">
        <div className="wrap">
          {services.map((e, i) => {
            const Icon = divisions[i];
            return (
              <a href={e.path} key={e.path}>
                <Icon strokeWidth={1.5} />
                <span>
                  {
                    [
                      "Consulting & Advisory",
                      "Systems Integration",
                      "Software Platforms & Integration",
                      "Managed Services & Operations",
                    ][i]
                  }
                </span>
                <ArrowUpRight size={18} />
              </a>
            );
          })}
        </div>
      </div>
      <section className="block wrap intro">
        <div>
          <img
            className="opener"
            loading="lazy"
            src="/office.webp"
            srcSet="/office-720.webp 720w, /office.webp 1536w"
            sizes="(max-width: 760px) 90vw, 42vw"
            alt="Boardroom set up for a video conference"
          />{" "}
        </div>
        <div>
          <div className="tag">About UnifiedLive</div>
          <h2>Designed to connect. Engineered to perform.</h2>
          <p>
            We handle design, engineering and day-to-day support remotely.
            When you need someone on site, we work with local technology partners
            to install equipment, test connections and resolve faults.
          </p>
          <a className="link" href="/our-approach">
            Our approach <ArrowUpRight />
          </a>
        </div>
      </section>
      <Divisions />
      <Gallery />
      <Ecosystem />
      <Section tag="Featured capabilities" title="Where we can help">
        <div className="columns">
          <img alt="Production control desk" loading="lazy" src="/desk.webp" />
          <div>
            <List
              list={[
                "meeting-rooms",
                "unified-management",
                "enterprise-broadcast",
                "integrated-workplace",
                "ai-automation",
                "managed-services",
              ].map((id, i) => ({
                ...solutions.find((s) => s.path === "/solutions/" + id)!,
                title: [
                  "Managed meeting rooms",
                  "Unified technology management",
                  "Enterprise broadcast & streaming",
                  "Integrated workplace technology",
                  "Enterprise AI & automation",
                  "Managed workplace technology",
                ][i],
              }))}
            />
          </div>
        </div>
      </Section>
      <Models />
      <Dash />
      <Steps />
      <Section
        tag="Technology ecosystem"
        title="Independent platform selection"
      >
        <p>
          We compare systems against your existing equipment, budget and support
          model. Examples include Q-SYS, Cisco, Microsoft, AWS, Dante, Zabbix
          and Grafana.
        </p>
        <a href="/technology-ecosystem" className="link">
          Browse technologies <ArrowRight />
        </a>
      </Section>
      <Sectors />
      <Insights />
      <CTA />
    </>
  );
}
