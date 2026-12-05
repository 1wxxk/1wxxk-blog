import {test,expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("full-text search",async({page})=>{
  await page.goto("/blog");
  await page.getByRole("searchbox").fill("영속성 컨텍스트");
  await expect(page.locator(".article-list > *")).toHaveCount(0);
  await page.getByRole("link",{name:"전체 본문 검색"}).click();
  await expect(page).toHaveURL(/\/search$/);
  await page.getByRole("searchbox",{name:"글·학습·프로젝트 본문 검색"}).fill("영속성 컨텍스트");
  await page.getByRole("button",{name:"검색",exact:true}).click();
  await expect(page.locator(".full-search-hit a").first()).toHaveAttribute("href","/blog/jpa-n-plus-one");
});
test("architecture and mobile",async({page})=>{
  await page.goto("/projects/my-cheongyak");
  await expect(page.locator(".architecture")).toBeVisible();
  await page.getByRole("button",{name:"인터랙티브 구조도"}).click();
  await expect(page.locator(".react-flow__node")).toHaveCount(7);
  await page.locator(".react-flow__node").filter({hasText:"비회원 입력"}).click();
  await expect(page.locator(".project-flow figcaption strong")).toHaveText("비회원 입력");
  await page.getByRole("button",{name:"기본 구조도"}).click();
  await expect(page.locator(".architecture")).toBeVisible();
  await page.setViewportSize({width:390,height:844});
  await page.goto("/search");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});
test("public housing guide",async({page})=>{
  await page.goto("/my-cheongyak/#/cheongyak");
  await expect(page.locator(".rf-lesson")).toHaveCount(4);
  await page.locator("#cg-region").selectOption("gyeonggi");
  await expect(page.locator("#cg-residence-result")).toHaveText("조건 충족");
  await expect(page.locator("#cg-priority-result")).toHaveText("우선 대상 아님");
});
test("WCAG regression scan",async({page},testInfo)=>{
  const baseline:Record<string,Record<string,number>>={"/":{"label-content-name-mismatch":4},"/blog":{"color-contrast":20},"/blog/jpa-n-plus-one":{"color-contrast":48},"/projects/my-cheongyak":{"color-contrast":6},"/search":{}};
  for(const [route,allowed] of Object.entries(baseline)){
    await page.goto(route);
    const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
    await testInfo.attach("axe-"+route.replaceAll("/","-"),{body:JSON.stringify(result.violations,null,2),contentType:"application/json"});
    for(const v of result.violations) expect(v.nodes.length,route+" "+v.id).toBeLessThanOrEqual(allowed[v.id]??0);
  }
});
