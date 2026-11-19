export function activeHeadingId(
  headings: { id: string; top: number }[],
  readingLine: number,
  atEnd = false,
): string | null {
  if (atEnd) return headings.at(-1)?.id ?? null;

  let active = headings[0]?.id ?? null;
  for (const heading of headings) {
    if (heading.top > readingLine) break;
    active = heading.id;
  }
  return active;
}
