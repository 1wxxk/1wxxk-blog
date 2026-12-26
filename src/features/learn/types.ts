type RelatedLink = {
  href: string;
  label: string;
};

export type Lesson = {
  slug: string;
  title: string;
  description: string;
  related?: RelatedLink[];
};

export type Series = {
  slug: string;
  trackSlug: string;
  topic: string;
  title: string;
  description: string;
  keywords: string[];
  lessons: Lesson[];
};

export type Track = {
  slug: string;
  stage: string;
  title: string;
  shortLabel: string;
  description: string;
  labLink?: RelatedLink;
  series: Series[];
};
