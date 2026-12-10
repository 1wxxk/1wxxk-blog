import { navIcon } from "./nav-icons.js";
import { ownerNameOf } from "./team-roster.js";
import { esc } from "./ui-helpers.js";

/** 본문에서 바로 내 담당을 고르는 버튼 목록. 선택 처리는 [data-set-my-track] 위임 핸들러가 맡습니다. */
function renderRolePicker(portalData) {
  const tracks = (portalData.features || []).filter((t) => t.ownerRole);
  const buttons = tracks
    .map((t) => {
      const issues = (t.subIssues || []).map((s) => "#" + s.number).join(" ");
      return (
        '<button type="button" class="role-pick" data-set-my-track="' + esc(t.id) + '">' +
        '<span class="role-pick-name">' + navIcon("user", 14) + esc(ownerNameOf(t)) + "</span>" +
        "<strong>" + esc(t.ownerRole) + "</strong>" +
        '<span class="role-pick-issues">' + esc(issues) + "</span></button>"
      );
    })
    .join("");
  return '<div class="role-pick-grid">' + buttons + "</div>";
}

/** 담당을 아직 고르지 않았을 때 보이는 시작 안내. */
export function renderMyWorkEmpty(portalData, hint) {
  return (
    '<section class="my-work-panel is-empty"><h2>누구의 작업을 볼까요?</h2>' +
    '<p class="muted">' + esc(hint) + " 선택은 이 브라우저에만 저장됩니다.</p>" +
    renderRolePicker(portalData) + "</section>"
  );
}
