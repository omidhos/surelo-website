import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const live = process.argv.includes("--live");
  const origin = live ? "https://surelo-website.netlify.app/" : "http://localhost:3000/";
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", res => { if (!res.ok() && res.status() >= 400) errors.push(res.url()); });
  const response = await page.goto(origin, { waitUntil: "networkidle", timeout: 45000 });
  assert.equal(response.status(), 200);
  assert.equal(page.url(), origin);
  const revision = await page.locator('meta[name=site-revision]').getAttribute("content");
  if (process.env.COMMIT_REF) assert.equal(revision, process.env.COMMIT_REF);
  console.log("Signed-out desktop", origin, response.status(), revision);
  assert.match(await page.title(), /^SURELO/);
  assert.match(await page.locator('meta[name=robots]').getAttribute("content"), /noindex/);
  assert.equal(await page.locator(".portrait img").count(), 4);
  assert.equal(await page.locator('a[href="mailto:Surush.Sartepe@gmail.com"]').count(), 2);
  assert.equal(await page.locator('a[href="tel:+61431111011"]').count(), 2);
  for (const width of [320, 360, 390, 430, 768, 844, 900, 1024, 1280, 1440, 1672, 1920]) {
    await page.setViewportSize({ width, height: width === 844 ? 390 : width < 500 ? 844 : 941 });
    await page.evaluate(() => document.fonts.ready);
    const problems = await page.evaluate(() => {
      const bad = [];
      if (document.documentElement.scrollWidth > innerWidth) bad.push("horizontal overflow");
      for (const el of document.querySelectorAll("a,button,summary,input,select,textarea,h1,h2,h3")) {
        const { width, height, left, right } = el.getBoundingClientRect();
        if (!width || el.matches(".skip")) continue;
        if (el.matches("a,button,summary,input,select,textarea") && (width < 44 || height < 44)) bad.push("small target " + el.outerHTML.slice(0, 80));
        if (left < -1 || right > innerWidth + 1) bad.push("clip " + el.tagName);
      }
      return bad;
    });
    console.log("Viewport", width, problems);
    assert.deepEqual(problems, []);
  }
  await page.keyboard.press("Tab");
  assert.equal(await page.locator('.skip:focus').count(), 1);
  await page.keyboard.press("Enter");
  await page.waitForURL("**/#home");
  for (const id of ["about", "capabilities", "partnerships", "team", "contact", "home"]) {
    await page.locator('.desktop-nav a[href="#' + id + '"]').click();
    await page.waitForURL("**/#" + id);
    assert.ok(await page.locator("#" + id).evaluate(el => el.getBoundingClientRect().top >= 60));
  }
  await page.getByRole("button", { name: "Next image" }).click();
  await page.locator('[data-slide="port"] img').waitFor();
  await page.getByRole("button", { name: "Previous image" }).click();
  await page.locator('[data-slide="ship"] img').waitFor();
  for (const selector of [".hero-actions a:first-child", ".nav-inner > a[href='#contact']"]) {
    await page.locator(selector).click();
    await page.waitForURL("**/#contact");
    await page.locator(".back-top").click();
    await page.waitForURL("**/#home");
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const mobileResponse = await page.goto(origin, { waitUntil: "networkidle", timeout: 45000 });
  assert.equal(mobileResponse.status(), 200);
  await page.getByRole("heading", { level: 1, name: /Connecting Global/ }).waitFor();
  console.log("Mobile", page.url(), mobileResponse.status());
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await page.getByRole("dialog").waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await menu.click();
  await page.locator(".mobile-nav a[href='#team']").click();
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await page.waitForURL("**/#team");
  for (const img of await page.locator(".portrait img").all()) {
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(el => el.decode());
  }
  await page.locator("summary").nth(1).click();
  assert.equal(await page.locator("details[open]").count(), 1);
  await page.locator(".hero-actions a").last().click();
  await page.waitForURL("**/#capabilities");
  await page.locator(".partnerships a").click();
  await page.waitForURL("**/#contact");
  const submit = page.getByRole("button", { name: "Prepare email" });
  await submit.click();
  assert.equal(await page.locator("form [role=alert]").count(), 6);
  for (const [field, value] of Object.entries({
    fullName: "Sample Visitor", company: "Example", email: "hello@example.test",
    country: "Australia", message: "Sample & test"
  })) await page.locator("#" + field).fill(value);
  await page.locator("#type").selectOption({ label: "Wholesale & Distribution" });
  await submit.click();
  const mailto = await page.getByRole("link", { name: "Open email app" }).getAttribute("href");
  assert.match(mailto, /^mailto:Surush\.Sartepe@gmail\.com\?/);
  assert.match(new URL(mailto).searchParams.get("body"), /Sample & test/);
  await page.locator(".back-top").click();
  await page.waitForURL("**/#home");
  console.log("Browser errors", errors);
  assert.deepEqual(errors, []);
  console.log("Navigation, mobile menu, portraits, contacts and email draft passed");
  if (live) {
    const mobile = await browser.newPage({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 844 } });
    const mobileLoad = await mobile.goto(origin, { waitUntil: "networkidle", timeout: 45000 });
    assert.equal(mobileLoad.status(), 200);
    await mobile.getByRole("button", { name: "Open menu" }).tap();
    await mobile.locator(".mobile-nav a[href='#team']").tap();
    await mobile.waitForURL("**/#team");
    assert.equal(await mobile.locator('meta[name=site-revision]').getAttribute("content"), revision);
    console.log("Signed-out mobile", mobile.url(), mobileLoad.status(), revision);
    const repo = await browser.newPage();
    const github = await repo.goto("https://github.com/omidhos/surelo-website/tree/develop", { waitUntil: "domcontentloaded", timeout: 45000 });
    assert.equal(github.status(), 200);
    assert.match(await repo.title(), /surelo-website/i);
    console.log("Signed-out repository", repo.url(), github.status(), await repo.title());
    const source = await repo.goto("https://raw.githubusercontent.com/omidhos/surelo-website/develop/package.json");
    assert.equal(source.status(), 200);
    assert.equal((await source.json()).name, "surelo-website");
    console.log("Signed-out source", repo.url(), source.status());
  }
} finally {
  await browser.close();
}
