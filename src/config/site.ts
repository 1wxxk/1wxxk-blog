/** Edit this file before publication. Empty links are intentionally not rendered. */
const configuredOrigin =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3100";
const origin = new URL(configuredOrigin);
if (
  !["http:", "https:"].includes(origin.protocol) ||
  origin.pathname !== "/" ||
  origin.search ||
  origin.hash
) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without path, query or hash.",
  );
}
export const site = {
  name: "1wxxk",
  shortName: "1wxxk",
  description:
    "백엔드의 동작 원리를 실험하고, 실제 서비스의 문제를 분석하고 검증한 기록입니다.",
  url: origin.origin,
  production:
    origin.hostname !== "localhost" && origin.hostname !== "127.0.0.1",
  profile: {
    name: "Backend Engineer", // Replace with your display name.
    role: "Java · Spring Boot 백엔드 개발자",
    github: "https://github.com/hwkimv",
    email: "",
    resume: "",
  },
  interests: [
    "Java",
    "Spring Boot",
    "Database",
    "Performance",
    "Distributed Systems",
  ],
};
export const navigation = [
  { href: "/blog", label: "Writing" },
  { href: "/learn", label: "Learn" },
  { href: "/lab", label: "Engineering Lab" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "이력서" },
];
export const categories = [
  "Java",
  "Spring Boot",
  "Database",
  "Architecture",
  "Performance",
  "Infrastructure",
  "AI Engineering",
  "Troubleshooting",
] as const;
export type Category = (typeof categories)[number];
