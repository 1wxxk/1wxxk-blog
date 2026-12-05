import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { FullTextSearch } from "@/components/full-text-search";

export const metadata: Metadata = {
  title: "검색",
  description: "공개 글·학습 자료·프로젝트 본문 검색",
  robots: { index: false, follow: true },
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return <div className="wrap">
    <PageIntro eyebrow="SEARCH" title="필요한 지식 찾기"><p>제목에서 찾지 못한 개념도 본문을 검색해 찾아보세요.</p></PageIntro>
    <FullTextSearch />
  </div>;
}
