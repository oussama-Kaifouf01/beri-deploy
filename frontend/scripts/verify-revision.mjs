import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir } from "node:fs/promises";
import { createServer } from "node:http";
import { pathToFileURL } from "node:url";

const playwright = await import(process.env.PLAYWRIGHT_MODULE
  ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href
  : "playwright");
const origin = "http://localhost:3191";
let writes = 0;
let stored;
const cms = createServer(async (request, response) => {
  if (request.method !== "POST" || request.url !== "/api/leads") {
    if (!request.url.includes("fields%5B0%5D=slug")) {
      response.writeHead(503).end();
      return;
    }
    response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({ data: [] }));
    return;
  }
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  stored = JSON.parse(Buffer.concat(chunks)).data;
  writes++;
  response.writeHead(stored.email.startsWith("fail") ? 500 : 201).end();
});
cms.listen(0, "127.0.0.1");
await once(cms, "listening");

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", "3191"], {
  env: { ...process.env, STRAPI_API_URL: `http://127.0.0.1:${cms.address().port}`, STRAPI_API_TOKEN: "local-test", NEXT_TELEMETRY_DISABLED: "1" },
  stdio: "inherit",
});

async function waitForSite() {
  for (let attempt = 0; attempt < 40; attempt++) {
    if (server.exitCode !== null) throw new Error("Next.js a quitté avant les tests.");
    try {
      if ((await fetch(origin)).ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error("Next.js ne répond pas.");
}

const postal = "75014";
const property = { postalCode: postal, area: "68", type: "T3+", standing: "Haut de gamme" };
const lead = { kind: "estimate", firstName: "Camille", lastName: "Exemple", email: "qa@example.test", phone: "0612345678", website: "", properties: [property] };
const post = (data) => fetch(`${origin}/api/leads`, {
  method: "POST", headers: { "Content-Type": "application/json", Origin: origin }, body: JSON.stringify(data),
});

try {
  await waitForSite();
  for (const entry of [
    { ...lead, phone: "abc" }, { ...lead, email: "abc" }, { ...lead, lastName: "" },
    { ...lead, properties: [{ ...property, postalCode: "75" }] },
    { ...lead, properties: [{ ...property, area: "0" }] },
    { ...lead, website: "spam" },
  ]) assert.equal((await post(entry)).status, 400);

  const before = writes;
  const duplicateResponses = await Promise.all([post(lead), post(lead)]);
  assert.deepEqual(duplicateResponses.map((response) => response.status), [201, 201]);
  assert.equal(writes, before + 1);
  assert.equal((await post({ ...lead, email: "fail@example.test" })).status, 502);
  assert.equal((await fetch(`${origin}/confidentialite`, { redirect: "manual" })).status, 308);
  const missing = await fetch(`${origin}/page-inconnue-test`);
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /Cette page est introuvable/);
  for (const path of ["/robots.txt", "/sitemap.xml"]) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /https:\/\/beri\.lynel\.space/);
  }
  await mkdir("../qa", { recursive: true });
  for (const engineName of process.argv.slice(2).length ? process.argv.slice(2) : ["chromium"]) {
    const browser = await playwright[engineName].launch();
    try {
      const page = await browser.newPage();
      await page.route("**/*", (route) => route.continue());
      const exceptions = [];
      page.on("pageerror", (error) => exceptions.push(error.message));
      for (const width of [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        for (const path of ["/", "/services", "/tarifs", "/a-propos", "/blog", "/estimation", "/rendez-vous", "/mentions-legales", "/politique-de-confidentialite", "/cookies"]) {
          assert.ok([200, 304].includes((await page.goto(origin + path)).status()), path);
          assert.equal(await page.locator("h1").count(), 1, path);
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Débordement ${engineName} ${path} à ${width}px`);
          const metadata = await page.locator('link[rel="canonical"]').getAttribute("href");
          assert.equal(new URL(metadata).href, new URL(path, "https://beri.lynel.space").href);
          for (const snippet of await page.locator('script[type="application/ld+json"]').allTextContents()) assert.ok(JSON.parse(snippet)["@context"]);
          if (engineName === "chromium" && [390, 1440].includes(width) && ["/", "/services", "/tarifs", "/a-propos"].includes(path)) {
            await page.screenshot({ path: `../qa/${path.slice(1) || "accueil"}-${width}.png`, fullPage: true });
          }
        }
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(origin);
      const formAlert = page.locator(".estimate-flow").getByRole("alert");
      await page.getByRole("button", { name: "Ouvrir le menu" }).click();
      assert.ok(await page.getByRole("dialog").isVisible());
      await page.keyboard.press("Escape");
      assert.equal(await page.getByRole("dialog").count(), 0);
      assert.equal(await page.getByRole("navigation", { name: "Contact rapide" }).getByRole("link", { name: /Appeler/ }).getAttribute("href"), "tel:+33660206089");
      await page.getByRole("button", { name: "Obtenir mon estimation" }).click();
      assert.match(await formAlert.textContent(), /code postal/);
      await page.getByRole("button", { name: "Ajouter un logement" }).click();
      const groups = page.locator("fieldset");
      assert.equal(await groups.count(), 2);
      for (const group of await groups.all()) {
        await group.getByLabel("Code postal").fill(postal);
        await group.getByLabel("Surface").fill("68");
        await group.getByRole("combobox", { name: "Type de logement" }).click();
        await group.getByRole("option", { name: "T3+", exact: true }).click();
        await group.getByRole("combobox", { name: "Standing du logement" }).click();
        await group.getByRole("option", { name: "Haut de gamme", exact: true }).click();
      }
      await page.getByRole("button", { name: "Obtenir mon estimation" }).click();
      await page.getByRole("button", { name: "Retour aux logements" }).click();
      await page.getByRole("heading", { name: "Votre logement", exact: true }).waitFor();
      assert.equal(await groups.last().getByLabel("Code postal").inputValue(), postal);
      await page.getByRole("button", { name: "Obtenir mon estimation" }).click();
      await page.getByRole("button", { name: "Finaliser mon estimation" }).click();
      assert.match(await formAlert.textContent(), /nom et votre prénom/);
      await page.getByLabel("Nom", { exact: true }).fill("Exemple");
      await page.getByLabel("Prénom").fill("Camille");
      await page.getByLabel("Adresse e-mail").fill(`fail-${engineName}@example.test`);
      await page.getByLabel("Numéro de téléphone").fill("0612345678");
      await page.getByRole("button", { name: "Finaliser mon estimation" }).click();
      await formAlert.waitFor();
      assert.equal(await page.getByRole("heading", { name: /bien été reçue/ }).count(), 0);
      await page.getByLabel("Adresse e-mail").fill(`${engineName}@example.test`);
      await page.getByRole("button", { name: "Finaliser mon estimation" }).click();
      await page.getByRole("heading", { name: /bien été reçue/ }).waitFor();
      assert.equal(stored.properties.length, 2);
      await page.goto(origin + "/a-propos");
      await page.locator("summary").filter({ hasText: "Que se passe-t-il en cas de dégât ?" }).press("Enter");
      assert.ok(await page.getByText(/Les éventuelles indemnisations/).isVisible());
      assert.deepEqual(exceptions, []);
      console.log(`${engineName}: 10 largeurs × 10 pages, estimation et navigation validées.`);
    } finally {
      await browser.close();
    }
  }
} finally {
  server.kill();
  cms.close();
}
