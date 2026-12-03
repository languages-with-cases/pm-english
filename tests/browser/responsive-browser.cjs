const { chromium } = require("playwright");
const assert = require("node:assert/strict");

const base = process.env.CAREER_URL || "http://127.0.0.1:8000/";

async function assertNoPageOverflow(page, screen) {
  const { width, appWidth, appScrollWidth, rootScrollWidth } = await page.evaluate(() => {
    const app = document.getElementById("app");
    return {
      width: innerWidth,
      appWidth: app.clientWidth,
      appScrollWidth: app.scrollWidth,
      rootScrollWidth: document.documentElement.scrollWidth,
    };
  });
  assert.ok(appScrollWidth <= appWidth + 1 && rootScrollWidth <= width, screen + " at " + width);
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
    const fit = await page
      .locator(".splash img")
      .evaluate((image) => getComputedStyle(image).objectFit);
    assert.equal(fit, "contain");
    await page.locator("#splash").waitFor({ state: "detached" });

    const cards = page.locator(".track-grid .tcard");
    assert.equal(await cards.count(), 5);
    const first = await cards.nth(0).boundingBox();
    const third = await cards.nth(2).boundingBox();
    assert.ok(third.x > first.x && third.y === first.y, "Three track cards fit on a laptop row");
    const project = cards.filter({
      has: page.getByRole("heading", { name: "Project Manager English" }),
    });
    await project.getByRole("button", { name: /Details/ }).click();
    await project.getByRole("button", { name: "Start this track" }).click();
    await page.locator(".oskip").click();

    const nav = page.getByRole("navigation", { name: "Main" });
    const dashboard = page.locator(".home-layout");
    const primary = page.locator(".ctarow");
    const stats = page.locator(".home-details .tiles");
    for (const [width, height] of [
      [1366, 768],
      [1280, 720],
      [1024, 600],
      [960, 600],
      [959, 600],
      [768, 1024],
      [390, 844],
      [320, 568],
    ]) {
      await page.setViewportSize({ width, height });
      await assertNoPageOverflow(page, "Home");
      const menu = await nav.boundingBox();
      const content = await dashboard.boundingBox();
      const next = await primary.boundingBox();
      const side = await stats.boundingBox();
      if (width >= 960) {
        assert.ok(content.width > 600);
        assert.ok(menu.x + menu.width < content.x && menu.y === content.y);
        assert.ok(side.x > next.x + next.width, "Dashboard cards use the second column");
      } else {
        assert.ok(menu.y > height - 90 && menu.x + menu.width <= width);
        assert.ok(side.x === next.x && side.y > next.y, "Dashboard stacks on narrow screens");
      }
    }

    await page.setViewportSize({ width: 1280, height: 720 });
    const levels = nav.getByRole("button", { name: "Levels" });
    await levels.focus();
    await page.keyboard.press("Enter");
    assert.equal(await levels.getAttribute("aria-current"), "page");
    await assertNoPageOverflow(page, "Career path");
    const menuBefore = await nav.boundingBox();
    await page.mouse.move(640, 350);
    await page.mouse.wheel(0, 480);
    await page.waitForFunction(() => document.getElementById("app").scrollTop > 300);
    assert.deepEqual(await nav.boundingBox(), menuBefore);
    await nav.getByRole("button", { name: "Words" }).click();
    await page.getByRole("searchbox").fill("scope");
    await assertNoPageOverflow(page, "Dictionary");

    await nav.getByRole("button", { name: "Home" }).click();
    await page.getByRole("button", { name: /Stats, streak and topics/ }).click();
    await assertNoPageOverflow(page, "Progress");
    await page.getByRole("button", { name: "Back", exact: true }).click();
    await page.getByRole("button", { name: /Additional practice/ }).click();
    const tasks = page.locator(".practice-list .pr-task");
    const task1 = await tasks.nth(0).boundingBox();
    const task3 = await tasks.nth(2).boundingBox();
    assert.ok(task3.x > task1.x && task3.y === task1.y);
    await page.locator('[data-pr-action="start"][data-pr-id="pm-gantt-v1"]').click();
    assert.equal(await nav.count(), 0);
    await assertNoPageOverflow(page, "Laptop practice");
    await page.setViewportSize({ width: 390, height: 844 });
    const chart = page.locator(".pr-scroll").first();
    const disclosure = page.locator("details").filter({ has: chart });
    if (await disclosure.count()) await disclosure.locator("summary").click();
    await chart.focus();
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(() => document.querySelector(".pr-scroll").scrollLeft > 0);
    await assertNoPageOverflow(page, "Mobile practice");

    await page.evaluate(() => {
      startCase(BYID[PLAN[0].boss], false, "camp", true);
    });
    await page.setViewportSize({ width: 320, height: 568 });
    await assertNoPageOverflow(page, "Mobile multistep case");
    const tag = await page.locator(".top .tag").boundingBox();
    assert.ok(tag.x + tag.width <= 320);
    await page.locator(".notif").click();
    await page.locator(".opts .opt").first().waitFor();
    await page.setViewportSize({ width: 1280, height: 720 });
    await assertNoPageOverflow(page, "Laptop multistep case");
    await page.locator(".opts .opt").first().click();
    await page.locator("#fb").waitFor();
    assert.deepEqual(errors, []);
    console.log("PASS: responsive launch, catalog, dashboard, navigation and practice.");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
