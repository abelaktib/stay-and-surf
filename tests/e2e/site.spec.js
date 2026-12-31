import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { prepare, settle } from "./helpers";

const isMobile = (p) => p.project.name === "mobile";

test.describe("Pages et navigation", () => {
  test("l'accueil se charge sans erreur console", async ({ page }) => {
    const errors = await prepare(page);
    const res = await page.goto("/fr");
    expect(res.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("dans la région de Oualidia");
    await expect(page).toHaveTitle(/Oualidia/);
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });

  test("redirige / vers la langue du navigateur", async ({ browser }) => {
    const en = await browser.newContext({ locale: "en-GB" });
    const p = await en.newPage();
    await p.goto("/");
    await expect(p).toHaveURL(/\/en$/);
    await en.close();
    const fr = await browser.newContext({ locale: "fr-FR" });
    const q = await fr.newPage();
    await q.goto("/");
    await expect(q).toHaveURL(/\/fr$/);
    await fr.close();
  });

  test("métadonnées SEO et hreflang", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en$/);
    await expect(page.locator('link[hreflang="fr"]')).toHaveCount(1);
    const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t));
    expect(blocks.some((b) => b["@type"] === "BedAndBreakfast")).toBe(true);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /og\.jpg/);
  });

  test("404 traduite pour une adresse inconnue", async ({ page }) => {
    await prepare(page);
    const res = await page.goto("/en/does-not-exist");
    expect(res.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("drifted");
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL(/\/en$/);
  });

  test("informations légales accessibles depuis le pied de page", async ({ page }) => {
    await prepare(page);
    await page.goto("/fr");
    await page.getByRole("contentinfo").getByRole("link", { name: "Informations légales" }).click();
    await expect(page).toHaveURL(/informations-legales/);
    await expect(page.getByRole("heading", { level: 2, name: "Confidentialité" })).toBeVisible();
  });

  test("changement de langue", async ({ page }, info) => {
    test.skip(isMobile(info), "sélecteur de bureau");
    await prepare(page);
    await page.goto("/fr");
    await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("link", { name: "EN", exact: true }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("guesthouse in the Oualidia region");
  });

  test("lien d'évitement vers le contenu", async ({ page }, info) => {
    test.skip(isMobile(info), "clavier");
    await prepare(page);
    await page.goto("/fr");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Aller au contenu" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#contenu$/);
  });

  test("le contenu reste lisible sans JavaScript", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const p = await ctx.newPage();
    await p.goto("/fr");
    await p.waitForTimeout(1600);
    await expect(p.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(p.getByText("Questions fréquentes")).toBeVisible();
    await ctx.close();
  });
});

test.describe("Menu mobile", () => {
  test("s'ouvre, se ferme avec Échap et rend le focus", async ({ page }, info) => {
    test.skip(!isMobile(info), "mobile uniquement");
    await prepare(page);
    await page.goto("/fr");
    const btn = page.getByRole("button", { name: "Menu" });
    await btn.click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Fermer" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(btn).toBeFocused();
    await btn.click();
    await dialog.getByRole("link", { name: "Surf", exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#sejour$/);
  });

  test("la barre de réservation apparaît après le héros", async ({ page }, info) => {
    test.skip(!isMobile(info), "mobile uniquement");
    await prepare(page);
    await page.goto("/fr");
    await page.mouse.wheel(0, 3000);
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 2.5));
    await expect(page.locator(".sticky-book")).toBeVisible();
  });
});

test.describe("Galerie", () => {
  test("ouvre une pièce, fait défiler les photos, se ferme", async ({ page }) => {
    await prepare(page);
    await page.goto("/fr");
    await page.getByRole("button", { name: /Voir les photos : Le salon/ }).click();
    const dialog = page.getByRole("dialog", { name: "Le salon" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Photo 1 sur 5")).toBeVisible();
    await dialog.getByRole("button", { name: "Photo suivante" }).click();
    await expect(dialog.getByText("Photo 2 sur 5")).toBeVisible();
    await page.keyboard.press("ArrowLeft");
    await expect(dialog.getByText("Photo 1 sur 5")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});

test.describe("Réservation", () => {
  const blocked = ["2026-11-20", "2026-11-21", "2026-11-22"];

  async function pick(page, a, b) {
    await page.locator("#reserver").scrollIntoViewIfNeeded();
    await page.locator(`button[data-d="${a}"]`).click();
    await page.locator(`button[data-d="${b}"]`).click();
  }

  test("parcours complet : dates, prix, coordonnées, paiement désactivé", async ({ page }, info) => {
    await prepare(page, { blocked });
    await page.goto("/fr");
    if (isMobile(info)) {
      await page.locator("#reserver").scrollIntoViewIfNeeded();
      await page.getByRole("button", { name: "Mois suivant" }).click();
    }
    await pick(page, "2026-11-03", "2026-11-10");
    const summary = page.getByRole("complementary", { name: "Votre séjour" });
    // B&B : prix de la maison par nuit, quel que soit le nombre de voyageurs
    await expect(summary.getByText("343 €").first()).toBeVisible();
    await summary.getByRole("button", { name: "Ajouter un voyageur" }).click();
    await expect(summary.getByText("343 €").first()).toBeVisible();
    // Pack surf : 255 € sous 4 personnes, 195 € à partir de 4, plus 57 € par nuit au-delà de 5
    await summary.getByRole("radio", { name: /Séjour surf/ }).check();
    await expect(summary.getByText("1 107 €").first()).toBeVisible();
    await summary.getByRole("button", { name: "Ajouter un voyageur" }).click();
    await expect(summary.getByText("1 236 €").first()).toBeVisible();
    await page.getByLabel("Nom complet").fill("Test Voyageur");
    await page.getByLabel("E-mail").fill("test@example.com");
    await page.getByRole("button", { name: /Payer .* et réserver/ }).click();
    const alert = page.getByRole("alert").filter({ hasText: "pas encore activé" });
    await expect(alert).toBeVisible();
    await expect(alert.getByRole("link")).toHaveAttribute("href", /^https:\/\/wa\.me\/\d+\?text=/);
  });

  test("sans paiement en ligne : demande WhatsApp préremplie avec dates et prix", async ({ page }, info) => {
    await prepare(page);
    await page.route("**/api/availability", (r) => r.fulfill({ json: { blocked: [], demo: true, degraded: false, payments: false } }));
    await page.goto("/fr#reserver");
    if (isMobile(info)) await page.getByRole("button", { name: "Mois suivant" }).click();
    await page.locator('button[data-d="2026-11-03"]').click();
    await page.locator('button[data-d="2026-11-10"]').click();
    const link = page.getByRole("complementary", { name: "Votre séjour" }).getByRole("link", { name: "Réserver sur WhatsApp" });
    await expect(link).toBeVisible();
    const text = new URL(await link.getAttribute("href")).searchParams.get("text");
    expect(text).toContain("3 novembre 2026");
    expect(text).toContain("10 novembre 2026");
    expect(text).toContain("343");
    await expect(page.getByRole("button", { name: /Payer/ })).toHaveCount(0);
  });

  test("fin de mois : le calendrier s'ouvre sur le mois suivant", async ({ page }) => {
    await prepare(page, { blocked: [] });
    await page.clock.setFixedTime(new Date("2026-12-31T16:00:00"));
    await page.goto("/fr#reserver");
    await expect(page.locator('button[data-d="2027-01-08"]')).toBeVisible();
  });

  test("redirige vers Stripe quand le paiement est créé", async ({ page }, info) => {
    test.skip(isMobile(info), "même logique que sur bureau");
    await prepare(page, { blocked });
    await page.route("**/api/checkout", (r) => r.fulfill({ json: { url: "/fr/merci?session_id=cs_test_fake" } }));
    await page.goto("/fr");
    await pick(page, "2026-11-03", "2026-11-10");
    await page.getByLabel("Nom complet").fill("Test Voyageur");
    await page.getByLabel("E-mail").fill("test@example.com");
    await page.getByRole("button", { name: /Payer/ }).click();
    await expect(page).toHaveURL(/\/fr\/merci/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("validation");
  });

  test("refuse un séjour trop court et des nuits prises", async ({ page }, info) => {
    test.skip(isMobile(info), "logique identique");
    await prepare(page, { blocked });
    await page.goto("/fr");
    await page.locator("#reserver").scrollIntoViewIfNeeded();
    // 2 nuits à partir du 19 novembre traverseraient une nuit prise
    await expect(page.locator('button[data-d="2026-11-19"]')).toBeDisabled();
    await expect(page.locator('button[data-d="2026-11-18"]')).toBeEnabled();
    await page.locator('button[data-d="2026-11-03"]').click();
    await expect(page.getByRole("status").filter({ hasText: "départ" })).toBeVisible();
    // Départ le lendemain : refusé avec une explication
    await page.locator('button[data-d="2026-11-04"]').click();
    await expect(page.getByRole("status").filter({ hasText: "2 nuits minimum" })).toBeVisible();
    await expect(page.getByText("Sélectionnez vos dates pour voir le prix.")).toHaveCount(0);
  });

  test("affiche une erreur si l'API refuse les dates (prises entre-temps)", async ({ page }, info) => {
    test.skip(isMobile(info), "logique identique");
    await prepare(page, { blocked });
    await page.route("**/api/checkout", (r) => r.fulfill({ status: 409, json: { error: "unavailable" } }));
    await page.goto("/fr");
    await pick(page, "2026-11-03", "2026-11-10");
    await page.getByLabel("Nom complet").fill("Test Voyageur");
    await page.getByLabel("E-mail").fill("test@example.com");
    await page.getByRole("button", { name: /Payer/ }).click();
    await expect(page.getByText("Sélectionnez vos dates pour voir le prix.")).toBeVisible();
  });

  test("calendrier : panne réseau puis nouvel essai", async ({ page }) => {
    await prepare(page);
    let fail = true;
    await page.route("**/api/availability", (r) =>
      fail ? r.fulfill({ status: 503, json: { error: "unavailable" } }) : r.fulfill({ json: { blocked: [], demo: false, degraded: false } })
    );
    await page.goto("/fr#reserver");
    const alert = page.getByRole("alert").filter({ hasText: "disponibilités" });
    await expect(alert).toBeVisible();
    fail = false;
    await alert.getByRole("button", { name: "Réessayer" }).click();
    await expect(alert).toBeHidden();
    await expect(page.locator('button[data-d="2026-11-03"]')).toBeEnabled();
  });

  test("navigation au clavier dans le calendrier", async ({ page }, info) => {
    test.skip(isMobile(info), "clavier");
    await prepare(page, { blocked: [] });
    await page.goto("/fr#reserver");
    const d = page.locator('button[data-d="2026-11-03"]');
    await d.focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator('button[data-d="2026-11-04"]')).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(page.locator('button[data-d="2026-11-11"]')).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator('button[data-d="2026-11-11"]')).toHaveAttribute("aria-pressed", "true");
  });

  test("message d'annulation au retour de Stripe", async ({ page }) => {
    await prepare(page, { blocked: [] });
    await page.goto("/fr?annule=1#reserver");
    await expect(page.getByText("Paiement annulé")).toBeVisible();
  });
});

test.describe("Accessibilité (axe-core, WCAG 2.2 AA)", () => {
  for (const path of ["/fr", "/en", "/fr/informations-legales", "/fr/inconnue", "/fr/surf-oualidia", "/en/surf-oualidia", "/fr/blog", "/en/blog/huitres-oualidia", "/fr/blog/que-faire-a-oualidia"]) {
    test(`aucune violation sur ${path}`, async ({ page }) => {
      await prepare(page, { blocked: ["2026-11-20"] });
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      if (path === "/fr") {
        await page.locator("#reserver").scrollIntoViewIfNeeded();
        await page.locator(".cal-month button.day").first().waitFor();
      }
      await settle(page);
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const summary = r.violations.map((v) => `${v.id} (${v.impact}) : ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`);
      expect(summary).toEqual([]);
    });
  }
});

test.describe("Préférences", () => {
  test("animations réduites : pas de voile, héros immobile et lisible", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const p = await ctx.newPage();
    await p.goto("/fr");
    await expect(p.locator(".intro-veil")).toBeHidden();
    await expect(p.getByRole("heading", { level: 1 })).toBeVisible();
    const h = await p.locator(".hero").evaluate((el) => el.offsetHeight / window.innerHeight);
    expect(h).toBeLessThanOrEqual(1.01);
    await ctx.close();
  });

  test("première visite : le voile s'efface puis libère la page", async ({ page }) => {
    await page.goto("/fr");
    await expect(page.locator(".intro-veil")).toBeHidden({ timeout: 4000 });
    await page.reload();
    await expect(page.locator(".intro-veil")).toBeHidden();
  });
});

test.describe("Retours du propriétaire", () => {
  test("piscine, voiture, contact WhatsApp et accès rapide aux options", async ({ page }) => {
    await prepare(page);
    await page.goto("/fr");
    await expect(page.getByText("Accès à la piscine", { exact: true })).toBeAttached();
    await expect(page.locator(".car-note")).toContainText("moins de 10 minutes en voiture");
    const wa = page.locator(".bnb-card").getByRole("link", { name: "Demander sur WhatsApp" });
    await expect(wa).toHaveAttribute("href", /wa\.me\/212660432158\?text=/);
    await expect(page.locator(".hero-trip")).toHaveAttribute("href", "/fr#formules");
  });

  test("la vidéo ne charge YouTube qu'au clic", async ({ page }) => {
    await prepare(page);
    await page.route("https://www.youtube-nocookie.com/**", (r) => r.fulfill({ body: "<html></html>", contentType: "text/html" }));
    await page.goto("/en");
    await expect(page.locator("iframe")).toHaveCount(0);
    await page.getByRole("button", { name: "Play the house video" }).click();
    await expect(page.locator("iframe[src*='youtube-nocookie.com/embed/']")).toHaveCount(1);
  });
});

test.describe("Direction artistique", () => {
  test("formules en vitrine avec stickers, bandeau de réassurance", async ({ page }) => {
    await prepare(page);
    await page.goto("/fr");
    const offers = page.locator(".offer");
    await expect(offers).toHaveCount(3);
    // Le logement d'abord, le surf et l'excursion en option
    await expect(offers.first()).toHaveClass(/offer-bnb/);
    await expect(page.locator(".offer-bnb")).toContainText("49 €");
    await expect(page.locator(".offer-stay")).toContainText("195 €");
    await expect(page.locator(".offer-stay .arch-tag")).toHaveText("En option");
    await expect(page.locator(".offer-trip .arch-tag")).toHaveText("En option");
    await expect(page.locator(".offer-bnb a")).toHaveAttribute("href", "/fr#reserver");
    // Le bandeau est lu une seule fois par les lecteurs d'écran
    await expect(page.locator(".trust-row:not([aria-hidden])")).toHaveCount(1);
    await expect(page.getByRole("region", { name: "Pourquoi réserver en direct" })).toContainText("Paiement sécurisé par Stripe");
  });
});

test.describe("Vitrine de la maison d’hôtes", () => {
  test("table, équipements et avis sans provenance", async ({ page }) => {
    await prepare(page);
    await page.goto("/fr");
    await expect(page.getByRole("heading", { name: "La table de Dar Nejma" })).toBeAttached();
    await expect(page.locator("#infos")).toContainText("Parking privé gratuit");
    await expect(page.locator("#infos")).toContainText("de 15 h à 19 h");
    const reviews = page.locator("#avis");
    await expect(reviews.locator(".postcard")).toHaveCount(6);
    await expect(reviews).toContainText("4,97/5");
    await expect(reviews).not.toContainText(/booking|airbnb|agoda/i);
  });

  test("le lien du pack surf présélectionne la formule", async ({ page }, info) => {
    test.skip(isMobile(info), "logique identique");
    await prepare(page);
    await page.goto("/fr?formule=surf#reserver");
    await expect(page.getByRole("radio", { name: /Séjour surf/ })).toBeChecked();
  });
});
