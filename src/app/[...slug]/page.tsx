import { company } from "../../data/company";
import { guides, deployment, engineering } from "../../data/guides";
import { notFound } from "next/navigation";
import {
  routes,
  entries,
  familyIds,
  bySolution,
  other,
  groups,
  names,
  solutions,
  services,
  technologies,
  articles,
  families,
  references,
  vendors,
  Entry,
  root,
} from "../../data/site";
import { fields, schema } from "../../data/form";
import {
  Section,
  Dash,
  Models,
  Cost,
  Plans,
  Steps,
  Ecosystem,
  Finder,
  Vendors,
} from "../../components/tools";
import { CTA, Cards, List, Divisions } from "../../components/common";
import { ArrowRight } from "lucide-react";
type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return routes.map((s) => ({ slug: s.split("/") }));
}
function get(slug: string[]) {
  const key = slug.join("/"),
    e = entries.find((x) => x.path === "/" + key),
    i = names.findIndex((n) => n.toLowerCase() === slug[0]);
  return { key, e, i, title: e?.title || other[key] || names[i] };
}
export async function generateMetadata({ params }: Props) {
  const { title, e, key } = get((await params).slug);
  const description =
    e?.intro ||
    title +
      " from UnifiedLive. Explore workplace technology options, engineering services and support.";
  return {
    title,
    description,
    alternates: { canonical: "/" + key },
    openGraph: {
      title,
      description,
      url: "/" + key,
      images: ["/" + (e?.pic || "office") + ".webp"],
    },
  };
}
function Contact() {
  return (
    <Section tag="Project enquiry" title="What are you planning?">
      <p>
        Email us at <a href={"mailto:" + company.email}>{company.email}</a>{" "}
        with your project goals and timeline. Please leave out credentials and
        sensitive information.
      </p>
      {company.region && <p>Service region · {company.region}</p>}
      {company.location && <p>{company.location}</p>}
      <form id="enquiry" method="post" action="/api/enquiry" className="fields">
        {Object.keys(schema.shape)
          .slice(0, 11)
          .map((n, i) => (
            <label key={n}>
              {fields[i]}
              {i === 10 ? (
                <textarea
                  required
                  name={n}
                  minLength={10}
                  maxLength={4000}
                  rows={6}
                />
              ) : i === 6 || i === 7 ? (
                <select required name={n} defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  {(i === 6 ? solutions : services).map((s) => (
                    <option key={s.path}>{s.title}</option>
                  ))}
                  <option>Help me decide</option>
                </select>
              ) : (
                <input
                  name={n}
                  type={i === 3 ? "email" : i === 4 ? "tel" : "text"}
                  required={![4, 8, 9].includes(i)}
                  maxLength={i === 4 ? 50 : i === 8 ? 60 : i === 9 ? 100 : 160}
                />
              )}
            </label>
          ))}
        <label aria-hidden="true" className="trap">
          Leave blank
          <input tabIndex={-1} autoComplete="off" name="website" />
        </label>
        <label>
          <input type="checkbox" required name="privacy" /> I have read the{" "}
          <a href="/privacy">privacy notice</a> and agree to be contacted about
          this enquiry.
        </label>
        <button type="submit" disabled className="btn">
          Send enquiry <ArrowRight />
        </button>
        <p role="status">Checking enquiry delivery…</p>
      </form>
    </Section>
  );
}
const journeys = [
  [
    "Survey each site",
    "Stage a pilot room",
    "Roll out and accept",
    "AV, room platforms and network readiness",
    "A phased upgrade can retain equipment that passes the agreed pilot tests.",
  ],
  [
    "Capture speech",
    "Process and mix",
    "Send to far end",
    "Camera and microphone placement",
    "A guest laptop can share content through a wired input or a validated wireless connection.",
  ],
  [
    "Number plan",
    "SIP routing",
    "Endpoint tests",
    "Telephony and meeting platforms",
    "Number ports need a carrier window. Keep a temporary route available until inbound and outbound calls pass.",
  ],
  [
    "Map traffic",
    "Configure switching",
    "Test failover",
    "Network capacity and timing",
    "We can keep an existing switch if its power budget, multicast behaviour and available capacity meet the design.",
  ],
  [
    "Identity",
    "Application access",
    "Device policy",
    "Applications and identity",
    "Move a representative group first and compare both file access and sharing permissions.",
  ],
  [
    "Export data",
    "Connect APIs",
    "Reconcile records",
    "Hosting and application integration",
    "An export test checks which fields and attachments survive a change of platform.",
  ],
  [
    "Publish content",
    "Schedule a player",
    "Confirm playback",
    "Players and displays",
    "Offline playback depends on the player cache and content type. A live feed needs a local fallback.",
  ],
  [
    "Cameras and guests",
    "Vision and audio mix",
    "Record and transmit",
    "Production equipment",
    "A portable system can serve several venues when setup times, room acoustics and connection points permit.",
  ],
  [
    "Contribution feed",
    "Encode and package",
    "Deliver to viewers",
    "Encoding and distribution",
    "Viewer location and simultaneous demand determine whether a site needs local distribution.",
  ],
  [
    "Receive event",
    "Check permissions",
    "Review and act",
    "Workflow integration",
    "We can keep a human approval step before any automation changes a record or sends a message.",
  ],
  [
    "Read telemetry",
    "Correlate faults",
    "Update the ticket",
    "Device and platform interfaces",
    "An existing helpdesk can remain the incident record when its API supports authorised ticket updates.",
  ],
  [
    "Monitor health",
    "Triage the fault",
    "Verify recovery",
    "Service coverage",
    "Existing systems can enter support after an inventory review identifies exclusions, support hours and unresolved faults.",
  ],
];
function Detail({ e, i }: { e: Entry; i: number }) {
  const a = articles.indexOf(e),
    s = familyIds.flat().indexOf(e.id),
    mapped = technologies.filter((t) => t.links.includes(e.id));
  return (
    <>
      {a >= 0 ? (
        <article>
          <Section tag="Engineering guide" title={guides[e.id].sections[0][0]}>
            <div className="prose">
              {guides[e.id].sections.map(([heading, paragraph], index) => (
                <div key={heading}>
                  {index > 0 && <h3>{heading}</h3>}
                  <p>{paragraph}</p>
                </div>
              ))}
              <h3>A practical test</h3>
              <p>{e.detail}</p>
              <div className="flow">
                {e.items.map((t) => (
                  <b key={t}>{t}</b>
                ))}
              </div>
              <p>{e.proof}</p>
              <a className="link" href={references[a][1]}>
                {references[a][0]} ↗
              </a>
              <p>
                Related discipline ·{" "}
                <a href={"/technologies/" + guides[e.id].discipline}>
                  {
                    technologies.find((t) => t.id === guides[e.id].discipline)
                      ?.title
                  }
                </a>
              </p>
              <a
                className="btn"
                href={
                  "/contact?interest=" +
                  encodeURIComponent(bySolution[e.links[0]].title)
                }
              >
                Discuss this project <ArrowRight />
              </a>
            </div>
          </Section>
        </article>
      ) : (
        <Section
          tag="Scope"
          title={i === 2 ? "Engineering considerations" : "What we deliver"}
        >
          <div className="columns">
            <div>
              <p>{e.detail}</p>
              <h3>
                {i === 2 ? "Protocols and platforms" : "What you take away"}
              </h3>
              <p>{e.proof}</p>
            </div>
            <ul>
              {e.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </Section>
      )}
      {i === 2 && (
        <Section tag="Examples" title="Technology options">
          <div className="columns">
            <div>
              <h3>Representative platforms</h3>
              <p>{vendors[technologies.indexOf(e)].join(" · ")}</p>
            </div>
            <div>
              <h3>Engineering handover</h3>
              <p>{engineering[e.id]}</p>
              <a href="/services/systems-integration" className="link">
                Systems integration <ArrowRight />
              </a>
            </div>
          </div>
          <a className="link" href="/technology-ecosystem">
            Explore the directory <ArrowRight />
          </a>
        </Section>
      )}
      {i === 0 && (
        <Section
          tag={families[Math.floor(s / 3)]}
          title="How delivery works"
          dark
        >
          <div className="workflow" data-tabs>
            <div className="row tabs">
              {journeys[s].slice(0, 3).map((t, k) => (
                <button key={t} aria-pressed={!k}>
                  {t}
                </button>
              ))}
            </div>
            {[e.detail, journeys[s][4], e.proof].map((t, k) => (
              <p key={k} hidden={!!k}>
                {t}
              </p>
            ))}
          </div>
          <div className="columns">
            <div>
              <h3>{journeys[s][3]}</h3>
              {mapped.map((t) => (
                <p key={t.path}>
                  <a href={t.path}>{t.title}</a> ·{" "}
                  {vendors[technologies.indexOf(t)].slice(0, 3).join(", ")}
                </p>
              ))}
              <h3>Deployment options</h3>
              <p>{deployment[e.id]}</p>
            </div>
            <div>
              <h3>Common questions</h3>
              <details>
                <summary>Can you work with our existing systems?</summary>
                <p>{journeys[s][4]}</p>
              </details>
              <details>
                <summary>Who supports the system after handover?</summary>
                <p>
                  Your team can operate the system, or we can agree monitoring
                  and escalation through our{" "}
                  <a href="/services/managed-services-operations">
                    managed services
                  </a>
                  .
                </p>
              </details>
              <details>
                <summary>Where does the software run?</summary>
                <p>
                  Compare customer-hosted, cloud and hybrid options in the{" "}
                  <a href="/open-source-solutions">deployment guide</a>.
                </p>
              </details>
            </div>
          </div>
        </Section>
      )}
      {(e.path === "/solutions/managed-services" ||
        e.id === "managed-services-operations") && <Plans />}
      {(e.id === "unified-management" ||
        e.id === "software-platforms-integration") && <Dash />}
      {e.id === "software-platforms" && <Models />}
      <Section tag="Explore further" title="Related solutions">
        <Cards list={e.links.map((n) => bySolution[n])} />
        {i === 0 && (
          <a
            className="btn"
            href={"/contact?interest=" + encodeURIComponent(e.title)}
          >
            Discuss this solution <ArrowRight />
          </a>
        )}
      </Section>
    </>
  );
}
export default async function Page({ params }: Props) {
  const { slug } = await params,
    { key, e, i, title } = get(slug);
  if (!title) notFound();
  const about = key === "about",
    res = key.startsWith("resources"),
    parent = e
      ? res
        ? "Resources"
        : names[i]
      : res && key !== "resources"
        ? "Resources"
        : "";
  const json = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: root },
          ...(parent
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: parent,
                  item: root + "/" + parent.toLowerCase(),
                },
              ]
            : []),
          {
            "@type": "ListItem",
            position: parent ? 3 : 2,
            name: title,
            item: root + "/" + key,
          },
        ],
      },
      ...(e && i <= 1 && i >= 0
        ? [
            {
              "@type": "Service",
              name: title,
              description: e.intro,
              provider: { "@type": "Organization", name: "UnifiedLive" },
            },
          ]
        : []),
      ...(e && res
        ? [{ "@type": "Article", headline: title, description: e.intro }]
        : []),
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(json).replace(/</g, "\\u003c"),
        }}
      />
      <div className="sub">
        <img
          className="back"
          alt=""
          src={
            "/" +
            (e?.pic ||
              ["lobby", "team", "rack", "office"][i] ||
              (about || key === "contact"
                ? "team"
                : key === "technology-ecosystem"
                  ? "rack"
                  : res
                    ? "studio"
                    : key === "open-source-solutions"
                      ? "ops"
                      : key === "solution-finder"
                        ? "lobby"
                        : "office")) +
            ".webp"
          }
        />
        <div className="wrap">
          <div className="crumb">
            <a href="/">Home</a>
            {parent && (
              <>
                {" "}
                / <a href={"/" + parent.toLowerCase()}>{parent}</a>
              </>
            )}{" "}
            / {title}
          </div>
          <h1>{title}</h1>
          {e && <p>{e.intro}</p>}
        </div>
      </div>
      {e ? (
        <Detail e={e} i={i} />
      ) : i === 0 ? (
        <>
          <div className="wrap choose">
            <a href="/solution-finder" className="link">
              Find a solution for your project <ArrowRight />
            </a>
          </div>
          {families.map((f, j) => (
            <Section tag="Solution family" title={f} key={f}>
              <Cards list={familyIds[j].map((id) => bySolution[id])} />
            </Section>
          ))}
        </>
      ) : i >= 1 ? (
        <>
          {i === 2 && <Ecosystem />}
          <Section
            tag="Explore"
            title={
              [
                "",
                "How we work with you",
                "Our engineering disciplines",
                "Find your environment",
              ][i]
            }
          >
            <Cards list={groups[i]} />
          </Section>
          {i === 1 && <Plans />}
        </>
      ) : res ? (
        <Section
          tag="Field notes"
          title={
            key === "resources/guides"
              ? "Practical checks for your next project"
              : "Engineering insights"
          }
        >
          {key === "resources/guides" ? (
            articles.map((e) => (
              <details key={e.path}>
                <summary>{e.title}</summary>
                <p>{e.proof}</p>
                <a href={e.path}>Read guide</a>
              </details>
            ))
          ) : (
            <Cards list={articles} />
          )}
          <List
            list={
              [
                {
                  title: "Compare software costs",
                  path: "/open-source-solutions",
                },
                { title: "Solution finder", path: "/solution-finder" },
              ] as Entry[]
            }
          />
        </Section>
      ) : key === "contact" ? (
        <Contact />
      ) : key === "solution-finder" ? (
        <Finder />
      ) : key === "technology-ecosystem" ? (
        <Vendors />
      ) : key === "open-source-solutions" ? (
        <>
          <Models />
          <Cost />
          <a className="wrap link" href="/technology-ecosystem">
            Browse software platforms →
          </a>
        </>
      ) : about || key === "our-approach" ? (
        <>
          {about && (
            <Section
              tag="Our purpose"
              title="Make complex technology easier to operate."
            >
              <div className="columns">
                <p>
                  UnifiedLive brings consultants, integrators and operations
                  engineers together around the way people work. Our aim is a
                  workplace where a change in one system doesn’t disrupt the
                  rest.
                </p>
                <p>
                  We compare commercial and open-source options against your
                  requirements. We document trade-offs, test interoperability
                  and define who owns support, privacy and security decisions
                  for the life of the system.
                </p>
              </div>
              <div className="columns purpose">
                <div>
                  <h3>Our mission</h3>
                  <p>
                    Make workplace systems easier to use and support through
                    thoughtful design and careful integration.
                  </p>
                </div>
                <div>
                  <h3>Our vision</h3>
                  <p>
                    Give organisations the freedom to change their technology as
                    they grow, while keeping the tools their people rely on
                    connected.
                  </p>
                </div>
              </div>
              <a className="link" href="/technology-ecosystem">
                Explore our technology ecosystem <ArrowRight />
              </a>
            </Section>
          )}
          <Divisions />
          <Steps />
          <Ecosystem />
        </>
      ) : (
        <Section
          tag="Site information"
          title={key === "terms" ? "Using this website" : "Your information"}
        >
          <p>
            {key === "terms"
              ? "This site describes possible project scopes. Product examples do not imply endorsement. Pricing, support coverage, licences and acceptance criteria are agreed in writing for each engagement. Calculations are estimates based on your inputs."
              : "The finder and calculator run in your browser. Choosing to discuss a recommendation carries your selections to the enquiry form. When you submit a live enquiry we use your contact information and project details to respond. The site temporarily stores an encrypted copy for each selected delivery channel and removes it after acceptance or expiry. Email and workflow systems may retain their own records. Please avoid sensitive details. No advertising trackers are included. Use the contact page to request access or correction."}
          </p>
        </Section>
      )}
      {key !== "contact" && <CTA />}
    </>
  );
}
