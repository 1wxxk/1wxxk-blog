import { test, expect } from "@playwright/test";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

test("all embedded Java exercises follow the current tab theme without reloading", async ({
  page,
}, testInfo) => {
  test.setTimeout(120000);
  const learnRoot = path.resolve("content/learn");
  const seen = new Set<string>();
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const series of await readdir(learnRoot, { withFileTypes: true })) {
    if (!series.isDirectory()) continue;
    const seriesRoot = path.join(learnRoot, series.name);
    for (const file of await readdir(seriesRoot)) {
      if (!file.endsWith(".mdx")) continue;
      const text = await readFile(path.join(seriesRoot, file), "utf8");
      const sources = [
        ...text.matchAll(/<LearnExercise\b[^>]*\bsrc="([^"]+)"/g),
      ].map((match) => match[1]);
      if (!sources.length) continue;
      await page.goto(`/learn/${series.name}/${file.slice(0, -4)}`);
      await page.waitForFunction(() => Boolean(window.__tabTheme));
      await page.evaluate(() => window.__tabTheme?.set("dark"));
      for (const src of sources) {
        const iframe = page.locator(`iframe[src="${src}"]`);
        await expect(iframe).toBeVisible();
        await iframe.scrollIntoViewIfNeeded();
        await expect(iframe).toHaveAttribute("sandbox", "allow-scripts");
        const body = page.frameLocator(`iframe[src="${src}"]`).locator("body");
        await expect(body).toBeVisible();
        await expect
          .poll(async () => {
            const expected = await body.evaluate((el) =>
              Math.min(
                4000,
                Math.max(
                  160,
                  Math.ceil(
                    el.ownerDocument.documentElement.getBoundingClientRect()
                      .height,
                  ),
                ),
              ),
            );
            const actual = await iframe.evaluate((el) =>
              Number.parseFloat(el.style.height),
            );
            return Math.abs(actual - expected);
          })
          .toBeLessThanOrEqual(2);
        // A same-origin window message is not a valid sandbox channel or height update.
        await page.evaluate(() =>
          window.postMessage(
            { type: "learn-exercise-height", height: 4000 },
            window.location.origin,
          ),
        );
        await expect
          .poll(async () => {
            const expected = await body.evaluate((el) =>
              Math.min(
                4000,
                Math.max(
                  160,
                  Math.ceil(
                    el.ownerDocument.documentElement.getBoundingClientRect()
                      .height,
                  ),
                ),
              ),
            );
            const actual = await iframe.evaluate((el) =>
              Number.parseFloat(el.style.height),
            );
            return Math.abs(actual - expected);
          })
          .toBeLessThanOrEqual(2);
        await page.evaluate(() => window.__tabTheme?.set("dark"));
        await expect(body).toHaveCSS("background-color", "rgb(27, 28, 27)");
        await expect(body).toHaveCSS("color", "rgb(228, 232, 225)");
        await body.evaluate((el) => (el.dataset.themeTestMarker = "preserved"));
        await page.evaluate(() => window.__tabTheme?.set("light"));
        await expect(body).toHaveCSS("background-color", "rgb(250, 250, 247)");
        await expect(body).toHaveCSS("color", "rgb(34, 43, 40)");
        await expect(body).toHaveAttribute(
          "data-theme-test-marker",
          "preserved",
        );
        expect(
          await body.evaluate(
            (el) => el.ownerDocument.documentElement.dataset.exerciseTheme,
          ),
        ).toBe("light");
        await iframe.screenshot({
          path: testInfo.outputPath(
            `${series.name}-${path.basename(src, ".html")}-light.png`,
          ),
        });
        await page.evaluate(() => window.__tabTheme?.set("dark"));
        await expect(body).toHaveCSS("background-color", "rgb(27, 28, 27)");
        await expect(body).toHaveAttribute(
          "data-theme-test-marker",
          "preserved",
        );
        await iframe.screenshot({
          path: testInfo.outputPath(
            `${series.name}-${path.basename(src, ".html")}-dark.png`,
          ),
        });
        seen.add(src);
      }
    }
  }
  expect(seen.size).toBe(28);
});
