import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/ui";
import { BlogExplorer } from "@/features/blog/explorer";
import { getPosts, postMeta } from "@/lib/content";
export const metadata: Metadata = {
  title: "Writing",
  description:
    "Java, Spring Boot, 데이터베이스와 성능 문제를 이해하고 검증한 기술 기록.",
  alternates: { canonical: "/blog" },
};
export default async function BlogPage() {
  const posts = (await getPosts()).map(postMeta);
  return (
    <div className="wrap">
      <PageIntro eyebrow="WRITING / FIELD NOTES" title="원인을 이해하는 기록">
        <p>
          어떻게 해결했는지보다, 왜 그랬는지를 먼저 적습니다.
          <br />
          개념에서 출발해 코드와 검증으로 이어지는 백엔드 이야기.
        </p>
      </PageIntro>
      <Suspense fallback={<p>글 목록을 불러오는 중입니다.</p>}>
        <BlogExplorer posts={posts} />
      </Suspense>
    </div>
  );
}
