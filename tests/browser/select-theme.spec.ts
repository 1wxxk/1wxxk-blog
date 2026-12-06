import {test,expect} from "@playwright/test";

test("opened select menus use blog tokens and keep native selection",async({page},testInfo)=>{
  const errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const cases=[
    {url:"/lab/n-plus-one",selector:".control-field select",name:"n-plus-one",value:"fetch"},
    {url:"/lab/concurrency",selector:".control-field select",name:"concurrency",value:"pessimistic"},
    {url:"/my-cheongyak/#/cheongyak",selector:"#cg-region",name:"housing",value:null},
    {url:"/my-cheongyak/#/docs",selector:"#catalog-cat-select",name:"catalog",value:null}
  ];
  for(const item of cases){
    await page.setViewportSize({width:1440,height:900});
    await page.goto(item.url);
    await page.waitForFunction(()=>!!window.__tabTheme);
    const supported=await page.evaluate(()=>CSS.supports("appearance","base-select")&&CSS.supports("selector(::picker(select))"));
    expect(supported).toBe(true);
    const select=page.locator(item.selector).first();
    await expect(select).toBeVisible();
    for(const mode of ["light","dark"] as const){
      await page.evaluate(mode=>window.__tabTheme?.set(mode),mode);
      await expect(select).toHaveCSS("appearance","base-select");
      await expect(select).toHaveCSS("display","flex");
      await expect(select).toHaveCSS("align-items","center");
      expect(await select.evaluate(el=>el.getBoundingClientRect().height)).toBeLessThan(56);
      await select.scrollIntoViewIfNeeded();
      await select.click();
      await expect.poll(()=>select.evaluate(el=>el.matches(":open"))).toBe(true);
      expect(await select.evaluate(el=>{
        const picker=getComputedStyle(el,"::picker(select)");
        const chosen=el.querySelector("option:checked")!;
        const probe=document.createElement("span");
        probe.style.color="var(--accent)";
        probe.style.backgroundColor="var(--accent-soft)";
        el.parentElement!.append(probe);
        const ps=getComputedStyle(probe), cs=getComputedStyle(chosen);
        const match=picker.appearance==="base-select" && cs.color===ps.color && cs.backgroundColor===ps.backgroundColor;
        probe.remove();
        return match;
      })).toBe(true);
      await page.screenshot({path:testInfo.outputPath(item.name+"-"+mode+".png")});
      const target=await select.evaluate(el=>{
        const s=el as HTMLSelectElement;
        return Array.from(s.options).find(o=>!o.disabled&&o.value!==s.value)?.value;
      });
      expect(target).toBeDefined();
      const next=select.locator("option").evaluateAll((xs,value)=>xs.findIndex(x=>(x as HTMLOptionElement).value===value),target);
      await select.locator("option").nth(await next).click();
      await expect(select).toHaveValue(target!);
      expect(await select.evaluate(el=>el.matches(":open"))).toBe(false);
      await select.focus();await select.press("Space");
      expect(await select.evaluate(el=>el.matches(":open"))).toBe(true);
      await page.keyboard.press("Escape");
      expect(await select.evaluate(el=>el.matches(":open"))).toBe(false);
    }
    await page.setViewportSize({width:390,height:844});
    await select.scrollIntoViewIfNeeded();
    await select.click();
    expect(await select.evaluate(el=>el.matches(":open"))).toBe(true);
    await page.screenshot({path:testInfo.outputPath(item.name+"-mobile.png")});
    await page.keyboard.press("Escape");
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  }
  expect(errors).toEqual([]);
});
