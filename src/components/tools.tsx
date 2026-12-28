import { company } from "../data/company";
import {
  technologies,
  solutions,
  bySolution,
  vendors,
  classify,
  phases,
  services,
} from "../data/site";
import {
  ArrowRight,
  Monitor,
  Video,
  Network,
  PanelsTopLeft,
  Tv,
  RadioTower,
  Cpu,
  Activity,
} from "lucide-react";
export function Section({
  tag,
  title,
  children,
  dark = false,
  id,
}: {
  tag: string;
  title: string;
  children?: React.ReactNode;
  dark?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className={"block " + (dark ? "dark" : "")}>
      <div className="wrap">
        <div className="tag">{tag}</div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
export function Tabs({ data }: { data: string[][] }) {
  return (
    <div data-tabs>
      <div className="row tabs">
        {data.map(([l], i) => (
          <button key={i} aria-pressed={i === 0}>
            {l}
          </button>
        ))}
      </div>
      {data.map(([l, d, p], i) => (
        <div className="panel" key={i} hidden={i !== 0}>
          <h3>{l}</h3>
          <p>{d}</p>
          {p && (
            <a className="link" href={p}>
              Explore {l.toLowerCase()} <ArrowRight />
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
export function Steps() {
  return (
    <Section
      tag="Our approach"
      title="From the first survey to ongoing support"
    >
      <div className="stages">
        <Tabs data={phases} />
      </div>
    </Section>
  );
}
export function Models() {
  return (
    <Section
      tag="Deployment models"
      title="The right technology for your requirements."
    >
      <Tabs
        data={[
          [
            "Commercial SaaS",
            "The software vendor operates the application. Your team owns tenant access and data policy. Budget for subscriptions, API access and data export.",
          ],
          [
            "Commercial self-hosted",
            "Run licensed software on your infrastructure. Assign patching and backup duties and confirm licence portability before a move.",
          ],
          [
            "Open-source self-hosted",
            "Operate a chosen release on your own systems. Include administration, updates, extension licences and recovery testing in the cost.",
          ],
          [
            "Managed open-source",
            "We can operate a dedicated installation under agreed terms. Check hosting rights and define response hours, data location and handover.",
          ],
          [
            "Hybrid",
            "Keep local device interfaces on site and use cloud applications for shared workflows. Agree which functions continue during a connection loss.",
          ],
        ]}
      />
      <a className="link" href="/open-source-solutions#cost">
        Compare ownership costs <ArrowRight />
      </a>
    </Section>
  );
}
export function Plans() {
  return (
    <Section tag="Service comparison" title="Choose the support you need">
      <Tabs
        data={["Monitor", "Support", "Manage", "Enterprise"].map((l, i) => [
          l,
          [
            "Asset inventory, device health, automated alerts and a monthly report. Your team handles incidents.",
            "Everything in Monitor, plus a service desk, remote troubleshooting, incident ownership and vendor escalation.",
            "Everything in Support, plus configuration changes, firmware, preventative maintenance, backup checks and lifecycle reviews.",
            "Everything in Manage with agreed on-site visits and a service manager. Dedicated staffing and 24/7 coverage depend on contract and location.",
          ][i],
        ])}
      />
      <div className="matrix" role="table" aria-label="Managed plan inclusions">
        {[
          "Service|Monitor|Support|Manage|Enterprise",
          "Health reports|Yes|Yes|Yes|Yes",
          "Helpdesk|—|Yes|Yes|Yes",
          "Maintenance|—|—|Yes|Yes",
          "Site visits|—|Option|Option|Agreed",
          "24/7 cover|—|—|—|Option",
        ].map((row, k) => (
          <div role="row" key={row}>
            {row.split("|").map((x, i) => (
              <span
                role={!k ? "columnheader" : !i ? "rowheader" : "cell"}
                key={i}
              >
                {x}
              </span>
            ))}
          </div>
        ))}
      </div>
      <p>
        Options require a separate agreement. Response times depend on the
        supported sites and service hours.
      </p>
    </Section>
  );
}
export function Ecosystem() {
  return (
    <Section tag="Technology explorer" title="How the systems connect" dark>
      <div data-tabs className="eco">
        <div className="orbit">
          {[
            Monitor,
            Video,
            Network,
            PanelsTopLeft,
            Tv,
            RadioTower,
            Cpu,
            Activity,
          ].map((I, i) => (
            <button
              key={i}
              style={{
                left: 50 + 39 * Math.sin((i * Math.PI) / 4) + "%",
                top: 50 - 39 * Math.cos((i * Math.PI) / 4) + "%",
              }}
              aria-label={technologies[i].title}
              title={technologies[i].title}
              aria-pressed={i === 0}
            >
              <I />
            </button>
          ))}
          <img alt="" src="/mark.svg" width="60" />
        </div>
        <div>
          {technologies.map((t, i) => (
            <div key={i} hidden={i !== 0}>
              <small>Selected technology</small>
              <h3>{t.title}</h3>
              <p>{t.intro}</p>
              <p>{t.items.join(" · ")}</p>
              <a className="link" href={t.path}>
                Explore technology <ArrowRight />
              </a>
              <p>
                Related solution ·{" "}
                <a href={bySolution[t.links[0]].path}>
                  {bySolution[t.links[0]].title}
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
export function Dash() {
  return (
    <Section tag="Unified management" title="See what needs attention." dark>
      <p>
        Connect supported vendor portals, dashboards and service desks. We
        verify which signals are available before promising remote control.
      </p>
      <div className="dash">
        <div className="row">
          <b>Operations overview · Sample data</b>
          <select aria-label="Filter demonstration" id="status">
            <option>All systems</option>
            <option>Healthy</option>
            <option>Attention</option>
          </select>
        </div>
        {[
          "Meeting rooms|14 of 15 ready|Camera offline · INC 102",
          "AV devices|42 online|",
          "Network|6 switches online|",
          "Cloud services|3 connected|",
          "Digital signage|9 of 10 playing|Stale feed · INC 103",
          "Media pipelines|2 streaming|",
        ].map((s) => {
          const [name, value, f] = s.split("|");
          return (
            <div
              key={name}
              className="stat"
              data-status={f ? "Attention" : "Healthy"}
            >
              <b>{name}</b>
              <span>{value}</span>
              {f ? (
                <details>
                  <summary>{f}</summary>
                  <p>
                    {name === "Meeting rooms"
                      ? "Room 03 · Check the camera power and USB connection. Verify video on a test call before closing the incident."
                      : "Lobby · The player is online but the feed is out of date. Confirm the source has published and compare it with the screen."}
                  </p>
                </details>
              ) : (
                <span>Healthy</span>
              )}
            </div>
          );
        })}
        <small>
          Illustrative view using synthetic data. Actual interfaces depend on
          the selected platforms.
        </small>
      </div>
      <a className="link" href={bySolution["unified-management"].path}>
        Explore unified management <ArrowRight />
      </a>
    </Section>
  );
}
export function Vendors() {
  return (
    <Section tag="Platform directory" title="Explore technologies">
      <p>
        Examples for evaluation. Availability, editions, licences and
        integration rights vary. Listing a name implies no vendor endorsement or
        partner status.
      </p>
      <form id="filters">
        <label>
          Search
          <input type="search" placeholder="Manufacturer or platform" />
        </label>
        <label>
          Technology
          <select>
            <option value="">All categories</option>
            {technologies.map((t, i) => (
              <option value={i} key={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Type or licence
          <select>
            {[
              "All types",
              "Manufacturer",
              "Software",
              "Commercial",
              "Open-source",
              "Source-available",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Deployment
          <select>
            {["All models", "Cloud", "Self-hosted", "Hybrid"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <button className="btn" type="reset">
          Reset
        </button>
      </form>
      <p id="results" aria-live="polite" />
      <div className="directory">
        {vendors.map((group, i) =>
          group.map((n) => (
            <div key={i + n} data-cat={i}>
              <b>{n}</b>
              <br />
              {technologies[i].title}
              <br />
              <small>{classify(n)}</small>
            </div>
          )),
        )}
      </div>
    </Section>
  );
}
export function Cost() {
  return (
    <Section
      tag="Cost calculator"
      title="Compare total cost of ownership"
      id="cost"
    >
      <p>
        Enter estimates in one currency for equivalent capacity and support.
        Empty fields count as zero. Use total labour costs for administration.
      </p>
      <form id="tco">
        <label>
          Months
          <input defaultValue="36" type="number" required min="1" max="240" />
        </label>
        {["Commercial", "Self-hosted"].map((s) => (
          <fieldset key={s}>
            <legend>{s}</legend>
            {[
              "Implementation",
              "Hardware (one-off)",
              "Monthly licences",
              "Monthly hosting",
              "Monthly storage & backup",
              "Monthly maintenance",
              "Monthly support",
              "Monthly administration",
              "Exit and migration",
            ].map((l) => (
              <label key={l}>
                {l}
                <input
                  data-recurring={l.startsWith("Monthly")}
                  type="number"
                  placeholder="0"
                  min="0"
                  step="any"
                />
              </label>
            ))}
            <output>0</output>
          </fieldset>
        ))}
        <p aria-live="polite">Enter costs to compare.</p>
        <button type="reset" className="btn">
          Reset
        </button>
      </form>
    </Section>
  );
}
const challenges: Record<string, string> = {
  "integrated-workplace": "Fit out or modernise an office",
  "meeting-rooms": "Make meetings consistent across rooms",
  "unified-communications": "Connect calling and conferencing platforms",
  "it-network-cloud": "Improve network and cloud resilience",
  "digital-workplace": "Simplify staff access to files and tools",
  "software-platforms": "Consolidate or host applications",
  "digital-signage": "Publish content across screens",
  "enterprise-broadcast": "Produce a town hall or studio programme",
  "media-streaming": "Stream and archive video",
  "ai-automation": "Automate repetitive tasks",
  "unified-management": "See service faults in one place",
  "managed-services": "Hand over ongoing support",
};
export function Finder() {
  return (
    <Section tag="Solution finder" title="What do you need to change?">
      <form id="finder" className="fields">
        <label>
          Business challenge
          <select required name="challenge" defaultValue="">
            <option value="" disabled>
              Choose a challenge
            </option>
            {Object.entries(challenges).map(([id, t]) => (
              <option value={id} key={id}>
                {t}
              </option>
            ))}
          </select>
        </label>
        {Object.entries({
          Environment: [
            "Office",
            "Training facility",
            "Studio",
            "Venue",
            "Distributed estate",
          ],
          Locations: ["One", "2–5", "6–20", "More than 20"],
          Deployment: ["Flexible", "Cloud", "On-premises", "Hybrid"],
        }).map(([name, items]) => (
          <label key={name}>
            {name}
            <select required name={name} defaultValue="">
              <option value="" disabled>
                Choose an option
              </option>
              {items.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        ))}
        {[technologies, services].map((list, i) => (
          <fieldset className="options" key={i}>
            <legend>
              {i
                ? "Where do you need help?"
                : "Which technologies are involved?"}
            </legend>
            <div className="choices">
              {list.map((t) => (
                <label key={t.id}>
                  <input
                    type="checkbox"
                    name={i ? "Service" : "Technology"}
                    data-target={
                      t.id === "managed-services-operations"
                        ? "managed-services"
                        : t.links[0]
                    }
                    value={t.title}
                  />
                  {t.title}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <button className="btn">
          Show recommendations <ArrowRight />
        </button>
        <button type="reset" className="link">
          Start again
        </button>
      </form>
      <div id="matches" hidden tabIndex={-1}>
        <h3>Suggested starting points</h3>
        {solutions.map((s) => (
          <article data-solution={s.id} key={s.id}>
            <a href={s.path} className="listlink">
              {s.title}
              <ArrowRight />
            </a>
            <p />
          </article>
        ))}
        <a href={"mailto:" + company.email} className="btn">
          Email these requirements <ArrowRight />
        </a>
      </div>
    </Section>
  );
}
