import { company } from "../data/company";
import "./style.css";
import Script from "next/script";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import {
  groups,
  names,
  root,
  families,
  familyIds,
  bySolution,
} from "../data/site";
export const metadata = {
  metadataBase: new URL(root),
  title: {
    default: "UnifiedLive | Workplace Technology & Managed Services",
    template: "%s | UnifiedLive",
  },
  description:
    "From Sydney and Mumbai, UnifiedLive designs, integrates and supports workplace technology worldwide, with local partners for on-site work.",
  icons: { icon: "/mark.svg" },
  twitter: { card: "summary_large_image", images: ["/social.jpg"] },
  openGraph: {
    siteName: "UnifiedLive",
    locale: "en_AU",
    images: ["/social.jpg"],
  },
};
function Logo() {
  return (
    <a href="/" className="logo">
      <img width="242" height="48" src="/logo-dark.svg" alt="UnifiedLive" />
    </a>
  );
}
const menus = [
  ...groups.map((g, i) =>
    (i === 0 ? familyIds.flat().map((id) => bySolution[id]) : g).map((e) => [
      e.path,
      e.title,
    ]),
  ),
  [
    ["/resources/insights", "Insights"],
    ["/resources/guides", "Technical guides"],
    ["/solution-finder", "Solution finder"],
    ["/open-source-solutions", "Compare software costs"],
  ],
];
const labels = [...names, "Resources"];
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <head>
        <link
          rel="preload"
          href="/dm.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header>
          <div className="wrap top">
            <Logo />
            <button
              id="hamb"
              aria-label="Navigation"
              aria-controls="nav"
              aria-expanded="false"
            >
              <Menu />
              <X />
            </button>
            <nav id="nav" aria-label="Main">
              {menus.map((menu, i) => (
                <details key={i}>
                  <summary>
                    {labels[i]} <ChevronDown size={14} />
                  </summary>
                  <div className="mega">
                    <div className="wrap">
                      <div>
                        <a
                          className="biglink"
                          href={"/" + labels[i].toLowerCase()}
                        >
                          {labels[i]} <ArrowUpRight />
                        </a>
                        <p>
                          {
                            [
                              "Explore by business need.",
                              "Choose where you need help.",
                              "Explore engineering disciplines.",
                              "See how each environment works.",
                              "Read guides and compare options.",
                            ][i]
                          }
                        </p>
                      </div>
                      <div className={i === 0 ? "solutionMenu" : ""}>
                        {menu.map(([path, t], j) => (
                          <a key={path} href={path}>
                            {i === 0 && j % 3 === 0 && (
                              <strong>{families[j / 3]}</strong>
                            )}
                            {t}
                          </a>
                        ))}
                        {i === 2 && (
                          <a href="/technology-ecosystem">
                            Technology ecosystem
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </details>
              ))}
              <a href="/about">About</a>
              <a className="contactNav" href="/contact">
                Contact
              </a>
            </nav>
            <a href="/contact" className="btn">
              Talk to an expert <ArrowUpRight size={18} />
            </a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="wrap">
            <div className="foot">
              <div>
                <Logo />
                <a className="officeLink" href="/contact">
                  {company.offices.map(({ city, country }) => (
                    <span key={city}>
                      {city}, {country}
                    </span>
                  ))}
                </a>
                {company.email && (
                  <a href={"mailto:" + company.email}>{company.email}</a>
                )}
                {company.phone && (
                  <a href={"tel:" + company.phone.replace(/[^+0-9]/g, "")}>
                    {company.phone}
                  </a>
                )}
                {company.linkedin && <a href={company.linkedin}>LinkedIn</a>}
              </div>
              {[
                [
                  "Explore",
                  "Solutions",
                  "Services",
                  "Technologies",
                  "Industries",
                ],
                ["Company", "About", "Our approach", "Resources", "Contact"],
                [
                  "Tools",
                  "Solution finder",
                  "Technology ecosystem",
                  "Open source solutions",
                ],
              ].map(([t, ...links]) => (
                <div key={t}>
                  <b>{t}</b>
                  {links.map((l) => (
                    <a
                      key={l}
                      href={"/" + l.toLowerCase().replaceAll(" ", "-")}
                    >
                      {l}
                    </a>
                  ))}
                </div>
              ))}
            </div>
            <div className="row legal">
              <span>
                © {new Date().getFullYear()}{" "}
                {company.legalName || "UnifiedLive"}
                {company.abn && " · ABN " + company.abn}
              </span>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </div>
          </div>
        </footer>
        <Script src="/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
