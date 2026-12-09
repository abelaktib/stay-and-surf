import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { prepare, settle } from "./helpers";

// Samedis simulés autour du jeudi 3 décembre 2026 (date figée par prepare)
const dates = [
  { date: "2026-12-05", left: 4, closed: false, souk: true },
  { date: "2026-12-06", left: 4, closed: false, souk: false },
  { date: "2026-12-12", left: 3, closed: false, souk: true },
  { date: "2026-12-19", left: 0, closed: false, souk: true },
  { date: "2026-12-26", left: 4, closed: true, souk: true },
];

async function mockDates(page) {
  await page.route("**/api/excursion/availability", (r) => r.fulfill({ json: { dates, capacity: 12, degraded: false } }));
}

test.describe("Excursion du samedi", () => {
  test("page FR : programme, prix et samedis disponibles", async ({ page }) => {
    const errors = await prepare(page);
    await mockDates(page);
    const res = await page.goto("/fr/excursion-oualidia");
    expect(res.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Oualidia");
    await expect(page.getByRole("heading", { name: "Le souk traditionnel" })).toBeVisible();
    await expect(page.locator(".exc-price strong")).toHaveText("24 €");
    await expect(page.locator('[data-d="2026-12-19"]')).toBeDisabled();
    await expect(page.locator('[data-d="2026-12-26"]')).toBeDisabled();
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });

  test("réservation : samedi, participants, options, paiement", async ({ page }) => {
    await prepare(page);
    await mockDates(page);
    let sent;
    await page.route("**/api/excursion/checkout", async (r) => {
      sent = r.request().postDataJSON();
      await r.fulfill({ json: { url: "/fr/merci?session_id=cs_test_fake" } });
    });
    await page.goto("/fr/excursion-oualidia#reserver-excursion");
    const pay = page.getByRole("button", { name: /Payer/ });
    await expect(pay).toBeDisabled();
    await page.locator('[data-d="2026-12-12"]').click();
    await page.getByRole("button", { name: "Ajouter un enfant", exact: true }).click();
    await expect(page.getByRole("complementary", { name: "Votre réservation" }).locator(".total dd")).toHaveText("60 €");
    // Seulement 3 places : impossible d'ajouter une 4e personne
    await expect(page.getByRole("button", { name: "Ajouter un adulte" })).toBeDisabled();
    await page.getByRole("checkbox", { name: "Balade à cheval" }).check();
    await page.getByLabel("Nom complet").fill("Test Voyageur");
    await page.getByLabel("E-mail").fill("test@example.com");
    await page.getByLabel(/WhatsApp/).fill("+212 600 00 00 00");
    await page.getByRole("button", { name: "Payer 60 € et réserver" }).click();
    await expect(page).toHaveURL(/\/fr\/merci/);
    expect(sent).toMatchObject({ date: "2026-12-12", adults: 2, children: 1, options: ["horse"] });
  });

  test("affiche l'erreur du serveur et propose WhatsApp quand le paiement est désactivé", async ({ page }, info) => {
    test.skip(info.project.name === "mobile", "logique identique");
    await prepare(page);
    await mockDates(page);
    await page.goto("/fr/excursion-oualidia#reserver-excursion");
    await page.locator('[data-d="2026-12-05"]').click();
    await page.getByLabel("Nom complet").fill("Test Voyageur");
    await page.getByLabel("E-mail").fill("test@example.com");
    await page.getByLabel(/WhatsApp/).fill("+212 600 00 00 00");
    await page.getByRole("button", { name: /Payer/ }).click();
    const alert = page.getByRole("alert").filter({ hasText: "pas encore activé" });
    await expect(alert).toBeVisible();
    await expect(alert.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /wa\.me\/212660432158/);
  });

  test("photos : galerie légendée, textes alternatifs et image de partage", async ({ page }) => {
    await prepare(page);
    await mockDates(page);
    await page.goto("/en/excursion-oualidia");
    const imgs = page.locator(".exc-gallery img");
    await expect(imgs).toHaveCount(8);
    for (const alt of await imgs.evaluateAll((els) => els.map((e) => e.alt))) expect(alt.length).toBeGreaterThan(10);
    await expect(page.locator(".exc-program img")).toHaveCount(7);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /og-excursion\.jpg/);
  });

  test("galerie : la photo s'ouvre en grand, se parcourt au clavier et se ferme", async ({ page }) => {
    await prepare(page);
    await mockDates(page);
    await page.goto("/fr/excursion-oualidia");
    await page.locator(".exc-gallery").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: /Agrandir : Étals de légumes/ }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Photo 1 sur 8")).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Fermer" })).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByText("Photo 2 sur 8")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("sans JavaScript, le titre et le programme restent visibles", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const p = await ctx.newPage();
    await p.goto("/fr/excursion-oualidia");
    await expect(p.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(p.getByRole("heading", { name: "Le souk traditionnel" })).toBeVisible();
    await ctx.close();
  });

  test("dimanche sans souk et enfants de moins de 3 ans gratuits", async ({ page }) => {
    await prepare(page);
    await mockDates(page);
    let sent;
    await page.route("**/api/excursion/checkout", async (r) => {
      sent = r.request().postDataJSON();
      await r.fulfill({ json: { url: "/fr/merci?session_id=cs_test_fake" } });
    });
    await page.goto("/fr/excursion-oualidia#reserver-excursion");
    await expect(page.locator('[data-d="2026-12-06"]')).toContainText("sans souk");
    await page.locator('[data-d="2026-12-06"]').click();
    await page.getByRole("button", { name: "Ajouter un enfant de moins de 3 ans" }).click();
    const summary = page.getByRole("complementary", { name: "Votre réservation" });
    await expect(summary.locator(".total dd")).toHaveText("48 €");
    await page.getByLabel("Nom complet").fill("Test Voyageur");
    await page.getByLabel("E-mail").fill("test@example.com");
    await page.getByLabel(/WhatsApp/).fill("+212 600 00 00 00");
    await page.getByRole("button", { name: "Payer 48 € et réserver" }).click();
    await expect(page).toHaveURL(/\/fr\/merci/);
    expect(sent).toMatchObject({ date: "2026-12-06", adults: 2, children: 0, babies: 1 });
  });

  test("l'accueil et le menu mènent à l'excursion", async ({ page }) => {
    await prepare(page);
    await page.goto("/en");
    await expect(page.locator(".offer-trip a")).toHaveAttribute("href", "/en/excursion-oualidia");
    await expect(page.locator(".offer-trip")).toContainText("Book a trip");
  });

  test("API : les samedis sont renvoyés avec les places", async ({ request }) => {
    const j = await (await request.get("/api/excursion/availability")).json();
    expect(j.dates.length).toBeGreaterThan(4);
    expect(j.dates.every((d) => [6, 0].includes(new Date(d.date + "T00:00:00Z").getUTCDay()))).toBe(true);
    expect(j.dates.some((d) => d.souk === false)).toBe(true);
  });

  for (const path of ["/fr/excursion-oualidia", "/en/excursion-oualidia"]) {
    test(`accessibilité ${path}`, async ({ page }) => {
      await prepare(page);
      await mockDates(page);
      await page.goto(path);
      await page.locator('[data-d="2026-12-05"]').waitFor();
      await settle(page);
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(r.violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
    });
  }
});
