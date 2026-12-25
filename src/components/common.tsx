import {
  Entry,
  bySolution,
  familyIds,
  articles,
  industries,
  families,
  services,
} from "../data/site";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Section } from "./tools";
export function CTA() {
  return (
    <div className="end">
      <div className="wrap">
        <h2>Your technology. Unified.</h2>
        <p>
          Planning a new site, upgrading an existing system or looking for
          ongoing support?
        </p>
        <a href="/contact" className="btn white">
          Start a conversation <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}
export function Cards({ list }: { list: Entry[] }) {
  return (
    <div className="cards">
      {list.map((e) => (
        <a href={e.path} key={e.path}>
          <img loading="lazy" alt="" src={"/" + e.pic + "-720.webp"} />
          <h3>
            {e.title} <ArrowUpRight />
          </h3>
          <p>{e.intro}</p>
        </a>
      ))}
    </div>
  );
}
export function List({ list }: { list: Entry[] }) {
  return (
    <>
      {list.map((e) => (
        <a key={e.path} href={e.path} className="listlink">
          {e.title}
          <ArrowUpRight />
        </a>
      ))}
    </>
  );
}
export function Gallery() {
  return (
    <Section tag="Solutions" title="Explore by business need">
      <div data-tabs>
        <div className="tabs row">
          {families.map((n, i) => (
            <button key={n} aria-pressed={!i}>
              {n}
            </button>
          ))}
        </div>
        {families.map((n, i) => (
          <div key={n} hidden={!!i}>
            <Cards list={familyIds[i].map((id) => bySolution[id])} />
          </div>
        ))}
      </div>
      <a className="link" href="/solution-finder">
        Help me find a solution <ArrowRight />
      </a>
    </Section>
  );
}
export function Divisions() {
  return (
    <Section tag="Our four divisions" title="From advice to daily operations">
      <div data-tabs className="divisions">
        <div className="divisionLinks">
          {services.map((e, i) => (
            <button key={e.id} aria-pressed={!i}>
              {e.title}
              <ArrowRight size={22} />
            </button>
          ))}
        </div>
        {services.map((e, i) => (
          <div key={e.id} hidden={!!i}>
            <img src={"/" + e.pic + "-720.webp"} loading="lazy" alt="" />
            <p>{e.intro}</p>
            <a className="link" href={e.path}>
              Explore {e.title.toLowerCase()} <ArrowRight />
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}
export function Insights() {
  return (
    <Section tag="Insights" title="Engineering field guides">
      <Cards list={articles.slice(0, 3)} />
      <a className="link" href="/resources">
        All resources <ArrowRight />
      </a>
    </Section>
  );
}
export function Sectors() {
  return (
    <Section tag="Industries" title="Technology in your environment">
      <div className="columns">
        <img
          src="/team.webp"
          alt="Team in a glass meeting room"
          loading="lazy"
        />
        <div>
          <List list={industries} />
        </div>
      </div>
    </Section>
  );
}
