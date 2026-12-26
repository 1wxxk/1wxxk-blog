import { createElement as h } from "react";
import { ArrowUpRight } from "lucide-react";

/** @param {{name:string,profile:{github:string,email:string},navigation:{href:string,label:string}[],InternalLink?:import('react').ElementType,resolveHref?:(href:string)=>string}} props */
export function SiteFooter({
  name,
  profile,
  navigation,
  InternalLink = "a",
  resolveHref = (href) => href,
}) {
  const link = (href, label, props = {}) =>
    h(InternalLink, { ...props, href: resolveHref(href), key: href }, label);
  const group = (title, links) =>
    h(
      "nav",
      { className: "footer-group", "aria-label": title },
      h("h2", null, title),
      ...links,
    );
  const arrow = () => h(ArrowUpRight, { size: 13 });
  return h(
    "footer",
    { className: "site-footer wrap" },
    h(
      "div",
      { className: "footer-grid" },
      h(
        "div",
        { className: "footer-brand" },
        link("/", name, { className: "brand" }),
        h(
          "p",
          null,
          "백엔드의 동작 원리를 실험하고,",
          h("br"),
          "코드와 검증으로 기록합니다.",
        ),
        h(
          "a",
          { className: "text-link", href: resolveHref("/rss.xml") },
          "RSS 구독 ",
          arrow(),
        ),
      ),
      group(
        "Explore",
        navigation
          .filter((item) => item.href !== "/about")
          .map((item) => link(item.href, item.label)),
      ),
      group(
        "Topics",
        [
          ["java", "Java"],
          ["spring-web", "Spring"],
          ["database", "Database"],
          ["jpa", "JPA"],
          ["advanced", "실무 심화"],
        ].map(([slug, label]) => link(`/learn#${slug}`, label)),
      ),
      group("General", [
        link("/about", "About · 이력서"),
        ...(profile.github
          ? [
              h(
                "a",
                {
                  key: "github",
                  href: profile.github,
                  target: "_blank",
                  rel: "noreferrer",
                },
                "GitHub ",
                arrow(),
              ),
            ]
          : []),
        h("a", { key: "rss", href: resolveHref("/rss.xml") }, "RSS"),
        ...(profile.email
          ? [
              h(
                "a",
                { key: "email", href: `mailto:${profile.email}` },
                "이메일",
              ),
            ]
          : []),
      ]),
    ),
    h(
      "div",
      { className: "footer-bottom" },
      h("span", { className: "mono" }, `© ${new Date().getFullYear()} ${name}`),
    ),
  );
}
