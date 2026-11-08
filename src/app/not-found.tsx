import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap empty-page">
      <p className="eyebrow">404 / NOT FOUND</p>
      <h1>이 페이지는 아직 실험 중인가 봅니다.</h1>
      <p>주소가 바뀌었거나 존재하지 않는 페이지입니다.</p>
      <Link className="button primary" href="/">
        홈으로 돌아가기
      </Link>
    </div>
  );
}
