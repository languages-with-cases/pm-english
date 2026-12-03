const { chromium } = require("playwright");
const assert = require("node:assert/strict");

const base = process.env.CAREER_URL || "http://127.0.0.1:8000/";

async function geometry(locator) {
  return locator.evaluate((element) => {
    const frame = document.getElementById("app-frame").getBoundingClientRect();
    const box = element.getBoundingClientRect();
    return [box.x - frame.x, box.y - frame.y, box.width, box.height];
  });
}

async function assertFrame(page, width, height) {
  const box = await page.locator("#app-frame").boundingBox();
  const expectedWidth = Math.min(430, width);
  assert.deepEqual(box, { x: (width - expectedWidth) / 2, y: 0, width: expectedWidth, height });
  await assertNoOverflow(page);
}

async function assertNoOverflow(page) {
  assert.ok(
    await page.evaluate(() => {
      const app = document.getElementById("app");
      return (
        app.scrollWidth <= app.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth
      );
    }),
    "Only the app's vertical scroller should be needed",
  );
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1366, height: 768 },
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("**/*", (route) =>
      route.request().url().startsWith(base) ? route.continue() : route.abort(),
    );
    await page.goto(base);
    await assertFrame(page, 1366, 768);
    assert.deepEqual(await geometry(page.locator(".splash img")), [0, 0, 430, 768]);
    await page.locator("#splash").waitFor({ state: "detached" });

    const cards = page.locator(".tcard");
    assert.equal(await cards.count(), 5);
    const first = await geometry(cards.first());
    const second = await geometry(cards.nth(1));
    assert.ok(second[0] === first[0] && second[1] > first[1]);
    const project = cards.filter({
      has: page.getByRole("heading", { name: "Project Manager English" }),
    });
    await project.getByRole("button", { name: /Details/ }).click();
    await project.getByRole("button", { name: "Start this track" }).click();
    assert.deepEqual(await geometry(page.locator(".ov2.onb")), [0, 0, 430, 768]);
    await page.locator(".oskip").click();

    const nav = page.locator(".nav");
    const home = page.locator(".ctarow");
    const stats = page.locator(".tiles");
    await page.setViewportSize({ width: 430, height: 768 });
    const phone = await Promise.all([home, stats, nav].map(geometry));
    assert.ok(phone[1][1] > phone[0][1] + phone[0][3]);
    for (const width of [1366, 1920]) {
      await page.setViewportSize({ width, height: 768 });
      await assertFrame(page, width, 768);
      assert.deepEqual(await Promise.all([home, stats, nav].map(geometry)), phone);
    }

    for (const [width, height] of [
      [1024, 600],
      [1280, 360],
      [390, 844],
      [320, 568],
    ]) {
      await page.setViewportSize({ width, height });
      await assertFrame(page, width, height);
      const [x, y, navWidth, navHeight] = await geometry(nav);
      assert.equal(x, 14);
      assert.equal(navWidth, Math.min(430, width) - 28);
      assert.equal(y + navHeight, height - 10);
    }

    await page.setViewportSize({ width: 1024, height: 600 });
    await nav.getByRole("button", { name: "Levels" }).focus();
    await page.keyboard.press("Enter");
    const menuBefore = await nav.boundingBox();
    await page.mouse.move(512, 300);
    await page.mouse.wheel(0, 480);
    await page.waitForFunction(() => document.getElementById("app").scrollTop > 300);
    assert.deepEqual(await nav.boundingBox(), menuBefore);
    await nav.getByRole("button", { name: "Words" }).click();
    await page.getByRole("searchbox").fill("scope");
    await assertNoOverflow(page);

    await page.evaluate(() => startCase(BYID[PLAN[0].boss], false, "camp", true));
    await assertFrame(page, 1024, 600);
    await page.locator(".notif").click();
    await page.locator(".bub .tw").last().click();
    const [popLeft, popTop, popWidth, popHeight] = await geometry(page.locator(".trpop"));
    assert.ok(popLeft >= 12 && popLeft + popWidth <= 418);
    assert.ok(popTop >= 12 && popTop + popHeight <= 588);
    await page.setViewportSize({ width: 320, height: 568 });
    await assertNoOverflow(page);
    await page.locator(".opts .opt").first().click();
    await page.locator("#fb").waitFor();
    assert.deepEqual(errors, []);
    console.log(
      "PASS: centered phone frame, viewport edges, one-column parity, overlays and exercise.",
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
