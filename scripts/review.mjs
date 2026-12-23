import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", res => { if (!res.ok() && res.status() >= 400) errors.push(res.url()); });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  assert.match(await page.title(), /^SURELO/);
  assert.match(await page.locator('meta[name=robots]').getAttribute("content"), /noindex/);
  assert.equal(await page.locator(".portrait img").count(), 4);
  for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1672, 1920]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 941 });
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
  for (const id of ["about", "capabilities", "partnerships", "team", "contact", "home"]) {
    await page.locator('.desktop-nav a[href="#' + id + '"]').click();
    await page.waitForURL("**/#" + id);
    assert.ok(await page.locator("#" + id).evaluate(el => el.getBoundingClientRect().top >= 60));
  }
  await page.getByRole("button", { name: "Next image" }).click();
  await page.locator('[data-slide="port"] img').waitFor();
  await page.getByRole("button", { name: "Previous image" }).click();
  await page.locator('[data-slide="ship"] img').waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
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
} finally {
  await browser.close();
}
