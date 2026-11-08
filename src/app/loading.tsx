export default function Loading() {
  return (
    <div className="wrap loading-state" role="status">
      <span className="eyebrow">LOADING</span>
      <p>기록을 불러오고 있습니다.</p>
      <div className="skeleton" />
      <div className="skeleton short" />
    </div>
  );
}
