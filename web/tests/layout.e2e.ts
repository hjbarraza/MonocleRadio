// Layout check: the home page must not scroll sideways on a phone.
// Needs a running server (npm run dev) and Google Chrome installed.
// Run: npm run test:layout   (BASE_URL defaults to http://localhost:3000)
import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const LONG_TITLE =
  "Final push: Campaigning wraps up ahead of Spain’s election but who has done enough to win? ".repeat(2);

test("home page fits a 375px phone with a long resume title", async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
    // Seed a resume entry before the app reads localStorage.
    await page.addInitScript((title) => {
      const entry: Record<string, string> = {
        showSlug: "the-globalist", title, audioURL: "https://example.com/a.mp3",
        number: "1", date: "Today", position: "566",
      };
      for (const k in entry) localStorage.setItem(`resume.${k}`, entry[k]);
    }, LONG_TITLE);
    await page.goto(BASE);
    await page.waitForSelector(".resume-banner");

    // The page scrolls inside panels (e.g. aside.side), not only the document,
    // so check every element that can scroll sideways.
    const wide = await page.evaluate(() =>
      [document.documentElement, ...document.querySelectorAll("body *")]
        .filter((e) => {
          const ox = getComputedStyle(e).overflowX;
          const scrolls = e === document.documentElement || ox === "auto" || ox === "scroll";
          return scrolls && e.scrollWidth > e.clientWidth + 1;
        })
        .map((e) => `${e.tagName.toLowerCase()}.${e.className}: ${e.scrollWidth}px in ${e.clientWidth}px`)
    );
    assert.deepEqual(wide, [], `scrolls sideways:\n${wide.join("\n")}`);
  } finally {
    await browser.close();
  }
});
