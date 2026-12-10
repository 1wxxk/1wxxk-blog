/**
 * 담당 역할 → 팀원 대응표.
 * 출처: 마이청약 저장소 README "팀" 표(이름·GitHub·담당 영역).
 * 실명은 동기화 데이터(data.js·문서 청크)로 들어가지 않으며, 화면 표시용으로 이 파일에만 둡니다.
 * 팀 구성이 바뀌면 이 파일만 고치고, portal:verify는 데이터 번들의 실명 유입을 계속 막습니다.
 */
export const TEAM_ROSTER = Object.freeze({
  "공고 조회 담당": { name: "김동윤", github: "Dy-990221" },
  "공고 수집 담당": { name: "강영훈", github: "kyhdudgns113" },
  "임시 입력 담당": { name: "심민승", github: "minseung0521" },
  "자격 분석 담당": { name: "박상민", github: "Sara03C" },
  "공통 기반 담당": { name: "김한욱", github: "1wxxk" },
});

/** @param {{ ownerRole?: string } | null | undefined} track */
export function ownerNameOf(track) {
  return (track && TEAM_ROSTER[track.ownerRole]?.name) || "";
}
