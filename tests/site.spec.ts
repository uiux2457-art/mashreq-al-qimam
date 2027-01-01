import { test, expect } from "@playwright/test";
import { readFile, rename, writeFile, unlink } from "node:fs/promises";
import { links } from "../lib/site";
import { services } from "../lib/services";

test("the full catalog and all page routes render in both languages", async ({
  request,
}) => {
  const paths = [
    ...links.map((l) => l.path),
    ...services(false).map((s) => "/services/" + s.slug),
  ];
  for (const lang of ["en", "ar"]) {
    for (const path of paths) {
      const res = await request.get(
        lang === "ar" ? "/ar" + (path === "/" ? "" : path) : path,
      );
      expect(res.status()).toBe(200);
      const markup = await res.text();
      expect(markup).toContain(
        'lang="' + lang + '" dir="' + (lang === "en" ? "ltr" : "rtl") + '"',
      );
      expect(markup.match(/<h1[ >]/g)).toHaveLength(1);
    }
  }
});

for (const mobile of [false, true]) {
  test(
    mobile
      ? "Arabic phone layout and RTL navigation"
      : "Desktop hero, services, map and timeline",
    async ({ page }) => {
      await page.setViewportSize(
        mobile ? { width: 390, height: 844 } : { width: 1366, height: 768 },
      );
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(mobile ? "/ar" : "/");
      await page.waitForFunction(() =>
        document
          .querySelector(".hero-foot")
          ?.getAttribute("style")
          ?.includes("opacity: 1"),
      );
      const tower = await page.locator(".tower").boundingBox();
      expect(
        Math.abs(tower!.x + tower!.width / 2 - page.viewportSize()!.width / 2),
      ).toBeLessThan(6);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.locator(".play").click();
      await page.waitForFunction(
        () => document.querySelector("video")!.currentTime > 0,
      );
      await page.keyboard.press("Escape");
      await expect(page.locator(".film")).not.toBeVisible();
      if (mobile) {
        await page.locator(".menu-open").click();
        await expect(page.locator(".menu nav a")).toHaveCount(7);
        await page.locator(".menu .circle").click();
      }
      await page.locator(".scroll-down").click();
      await expect(page.locator("#about h2")).toBeInViewport();
      await page.waitForFunction(
        () =>
          Math.abs(
            document.querySelector("#about")!.getBoundingClientRect().top,
          ) < 2,
      );
      await page.evaluate(() =>
        document.querySelector("#services")!.scrollIntoView(),
      );
      await page.locator(".service-heading button").last().click();
      await expect
        .poll(() =>
          page.locator(".rail").evaluate((e) => Math.abs(e.scrollLeft)),
        )
        .toBeGreaterThan(170);
      await page.waitForFunction(
        () => !document.documentElement.classList.contains("lenis-scrolling"),
      );
      await page.locator(".marker").nth(1).click();
      await expect(page.locator(".city-info h3")).toHaveText(
        mobile ? "جدة" : "Jeddah",
      );
      await page.locator(".process li button").nth(3).click();
      await expect(page.locator(".count")).toHaveText("04 / 06");
      expect(errors).toEqual([]);
    },
  );
}

test("service selection, language change and confirmed receipt", async ({
  page,
}) => {
  await page.goto("/services/consulting");
  await page.locator(".detail .action").click();
  await expect(page.locator("select")).toHaveValue("consulting");
  await page.locator(".language").click();
  await expect(page.locator("select")).toHaveValue("consulting");
  for (const [key, val] of Object.entries({
    name: "Test Visitor",
    email: "test@example.test",
    country: "Canada",
    phone: "+1 202 555 0101",
    message: "Test enquiry",
  })) {
    await page.locator('[name="' + key + '"]').fill(val);
  }
  const receipt = page.waitForResponse((r) =>
    r.url().endsWith("/api/consultations"),
  );
  await page.locator("form button").click();
  const result = await receipt;
  expect(result.status()).toBe(201);
  const { id } = await result.json();
  await expect(page.locator(".sent")).toContainText(id.slice(0, 8));
  const file = JSON.parse(
    await readFile("test-results/consultations/" + id + ".json", "utf8"),
  );
  expect(file.service).toBe("consulting");
});

test("invalid, cross-site, excessive and unsaved requests never return a receipt", async ({
  request,
}) => {
  const data = {
    name: "اختبار",
    email: "sample@example.test",
    country: "السعودية",
    phone: "+٩٦٦٥٠١٢٣٤٥٦٧",
    service: "consulting",
    message: "تجربة",
  };
  const post = (patch = {}, headers = {}) =>
    request.post("/api/consultations", {
      data: { ...data, ...patch },
      headers,
    });
  for (const patch of [
    { email: "bad" },
    { phone: "111" },
    { name: "" },
    { message: "   " },
    { service: "invalid" },
    { website: "bot" },
  ]) {
    expect((await post(patch)).status()).toBe(422);
  }
  expect((await post({ message: "x".repeat(26000) })).status()).toBe(413);
  expect((await post({}, { "sec-fetch-site": "cross-site" })).status()).toBe(
    403,
  );
  for (let i = 0; i < 4; i++) expect((await post()).status()).toBe(201);
  expect((await post()).status()).toBe(429);
  const dir = "test-results/consultations";
  await rename(dir, dir + "-backup");
  try {
    await writeFile(
      dir,
      "test-only file that blocks creation of the directory",
      { flag: "wx" },
    );
    const res = await post({ email: "failed@example.test" });
    expect(res.status()).toBe(503);
    expect(await res.json()).toEqual({ saved: false });
  } finally {
    await unlink(dir);
    await rename(dir + "-backup", dir);
  }
});
