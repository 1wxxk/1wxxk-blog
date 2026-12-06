import { test } from "node:test";
import assert from "node:assert/strict";
import "../public/my-cheongyak/http-status.js";

const { isReadableHttpStatus } = (
  globalThis as unknown as {
    myCheongyakHttpStatus: {
      isReadableHttpStatus(
        text: string,
        index: number,
        term: string,
        statusCell: boolean,
      ): boolean;
    };
  }
).myCheongyakHttpStatus;

function check(text: string, term = "404", statusCell = false) {
  const index = text.lastIndexOf(term);
  assert.ok(index >= 0);
  return isReadableHttpStatus(text, index, term, statusCell);
}

test("portal distinguishes HTTP statuses from quantities and larger numbers", () => {
  for (const text of ["404", "  404  "])
    assert.equal(check(text, "404", true), true);
  for (const text of [
    "1404",
    "4040",
    "3.404",
    "404.5",
    "404건",
    "404 만원",
    "404 MB",
    "404 ㎡",
    "404%",
    "plain 404",
  ]) {
    assert.equal(check(text), false, text);
  }
});

test("portal recognizes status context, lists and response descriptions", () => {
  for (const text of [
    "HTTP 404",
    "HTTP 상태 코드: 404",
    "응답 코드 = 404",
    "HTTP 상태 코드: 200 / 404",
    "HTTP 상태 코드: 200, 201 · 404",
    "HTTP 상태 코드: 200/404",
    "HTTP\t상태\n코드:\t200 /  404",
    "404 NOT_FOUND",
    "404 Not Implemented",
    "404 OK",
    "404를 반환",
    "404 응답",
    "오류: 404",
  ]) {
    assert.equal(check(text), true, text);
  }
  for (const text of [
    "200 / 404",
    "x / 404",
    "ab, 404",
    "abcd, 404",
    "HTTP 200 / xyz / 404",
    "/404",
  ]) {
    assert.equal(check(text), false, text);
  }
});

test("portal handles long whitespace and status lists without ambiguous backtracking", () => {
  const whitespace = " ".repeat(10000);
  assert.equal(
    check("HTTP" + whitespace + "상태 코드:" + whitespace + "404"),
    true,
  );
  assert.equal(check("HTTP 코드가 아님" + whitespace + "404"), false);
  assert.equal(check("HTTP " + "200 / ".repeat(1000) + "404"), true);
  assert.equal(
    check("not HTTP status " + "200 / ".repeat(1000) + "404"),
    false,
  );
});
