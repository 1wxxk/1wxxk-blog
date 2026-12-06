import {test,expect} from "@playwright/test";
test("portal history restores routes and anchors",async({page})=>{
 const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:900});
  await page.goto("/my-cheongyak/#/cheongyak");
  const heading=await page.locator("main h1").first().innerText();
  const toc=width===1440?page.locator(".doc-toc-list"):page.locator(".doc-mobile-toc");
  const clickAnchor=async(id:string)=>{
   if(width!==1440)await toc.locator("summary").click();
   await toc.locator('[data-toc-target="'+id+'"]').click();
  };
  await clickAnchor("cg-types");await expect(page).toHaveURL(/#cg-types$/);
  const first=page.url();
  await clickAnchor("cg-money");await expect(page).toHaveURL(/#cg-money$/);
  const second=page.url();
  await page.goBack();await expect(page).toHaveURL(first);
  await expect(page.locator("main h1").first()).toHaveText(heading);
  await expect(toc.locator('[data-toc-target="cg-types"]')).toHaveAttribute("aria-current","location");
  await expect.poll(()=>page.locator("#cg-types").evaluate(el=>{
   const r=el.getBoundingClientRect();return r.top>=-8&&r.top<innerHeight/2;
  })).toBe(true);
  await page.goForward();await expect(page).toHaveURL(second);
  await expect(toc.locator('[data-toc-target="cg-money"]')).toHaveAttribute("aria-current","location");
  await page.getByRole("link",{name:"1wxxk 블로그 홈"}).click();
  await expect(page).toHaveURL(/\/$/);
  await page.goBack();await expect(page).toHaveURL(second);
  await expect(page.locator("main h1").first()).toHaveText(heading);
  await expect(toc.locator('[data-toc-target="cg-money"]')).toHaveAttribute("aria-current","location");
 }
 await page.setViewportSize({width:1440,height:900});
 await page.goto("/my-cheongyak/#/docs/security");
 await page.locator("#tab-original").click();
 await expect(page.locator("#tab-original")).toHaveAttribute("aria-selected","true");
 const anchor=page.locator(".doc-toc-list a").nth(2);
 const id=await anchor.getAttribute("data-toc-target");
 await anchor.click();const anchored=page.url();
 await page.locator('.sidebar-link[href="#/docs/architecture"]').click();
 await expect(page).toHaveURL(/#\/docs\/architecture$/);
 await page.goBack();await expect(page).toHaveURL(anchored);
 await expect(page.locator("#tab-original")).toHaveAttribute("aria-selected","true");
 await expect(page.locator('.doc-toc-list [data-toc-target="'+id+'"]')).toHaveAttribute("aria-current","location");
 await page.goForward();await expect(page).toHaveURL(/#\/docs\/architecture$/);
 await expect(page.locator('.sidebar-link[href="#/docs/architecture"]')).toHaveAttribute("aria-current","page");
 expect(errors).toEqual([]);
});