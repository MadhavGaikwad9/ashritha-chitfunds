import { expect, test } from "@playwright/test";

test("all approved routes render and key links are available", async ({ page }) => {
  const browserErrors: string[] = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  const routes = [
    "/",
    "/about/",
    "/how-it-works/",
    "/examples/",
    "/examples/example-a/",
    "/examples/example-b/",
    "/examples/example-c/",
    "/questions/",
    "/branches/",
    "/support/",
    "/visit-checklist/",
    "/disclosures/",
    "/privacy/"
  ];

  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.ok(), `route ${route}`).toBeTruthy();
    await expect(page.locator("main")).toBeVisible();
  }
  expect(browserErrors).toEqual([]);
});

test("comparison controls update URL and can be reset", async ({ page }) => {
  await page.goto("/examples/?first=example-c&second=example-a");
  await expect(page.getByRole("combobox", { name: "First example" })).toHaveValue("example-c");
  await expect(page.getByRole("combobox", { name: "Second example" })).toHaveValue("example-a");
  await page.getByRole("button", { name: "Swap examples" }).click();
  await expect(page).toHaveURL(/first=example-a&second=example-c/);
  await page.getByRole("button", { name: /Reset/ }).click();
  await expect(page).toHaveURL(/first=example-a&second=example-b/);
});

test("primary navigation highlights the examples section on detail routes", async ({ page }) => {
  await page.goto("/examples/example-a/");
  await expect(page.locator('#primary-navigation a[href="/examples/"]')).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("link", { name: "Ashritha Chit Funds home" })).toBeVisible();
});

test("editable example discount recalculates and reset restores assumptions", async ({ page }) => {
  await page.goto("/examples/example-a/");
  const discount = page.getByLabel("Illustrative discount");
  await discount.fill("20000");
  await expect(page.getByText("₹80,000")).toBeVisible();
  await page.getByRole("button", { name: "See an alternative: half the discount" }).click();
  await expect(page.getByText("₹94,000")).toBeVisible();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(discount).toHaveValue("12000");
  await expect(page.getByText("₹88,000")).toBeVisible();
});

test("customer guide explains joining, payments, auctions, documents, and obligations", async ({ page }) => {
  await page.goto("/how-it-works/");
  await expect(page.getByRole("heading", { name: "Joining and eligibility" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Contributions and payment" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Selection or auction procedure" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Documents and responsibilities" })).toBeVisible();
  await expect(page.getByText("This website does not accept enrolments.")).toBeVisible();
  await expect(page.getByText("Do not send payments through this website.")).toBeVisible();
});

test("FAQ search and checklist selection work", async ({ page }) => {
  await page.goto("/questions/");
  await page.getByRole("searchbox", { name: "Search frequently asked questions" }).fill("subscriber");
  await expect(page.getByText("Who is a subscriber?")).toBeVisible();
  const subscriberQuestion = page.locator("details").filter({ hasText: "Who is a subscriber?" });
  await subscriberQuestion.locator("summary").click();
  await subscriberQuestion.getByRole("button", { name: "Add to visit checklist" }).click();
  await page.goto("/visit-checklist/");
  await expect(page.getByText("Who is a subscriber?").first()).toBeVisible();
  await page.goto("/questions/");
  await page.getByRole("searchbox", { name: "Search glossary terms" }).fill("subscriber");
  await expect(page.locator(".glossary-list").getByText("Subscriber")).toBeVisible();
  await page.getByRole("searchbox", { name: "Search frequently asked questions" }).fill("what is a chit fund");
  const chitQuestion = page.locator("details").filter({ hasText: "What is a chit fund?" });
  await chitQuestion.locator("summary").click();
  await expect(chitQuestion.getByRole("link", { name: "Read how chit funds work" })).toBeVisible();
});

test("mobile menu opens with a visible support shortcut and closes on selection", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile navigation is validated in the mobile browser project.");
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Open navigation menu" });
  await menu.click();
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
  await page.getByRole("button", { name: "Close navigation menu" }).click();
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeHidden();
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(page.getByRole("link", { name: "Help" })).toBeVisible();
  await page.getByRole("link", { name: "Help" }).click();
  await expect(page).toHaveURL(/\/support\/$/);
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeVisible();
});

test("branch search provides an empty state and recovers", async ({ page }) => {
  await page.goto("/branches/");
  await page.getByRole("searchbox", { name: "Search branches by area" }).fill("Central");
  await expect(page.getByText("Central Area Sample")).toBeVisible();
  await expect(page.getByText("Riverside Area Sample")).toBeHidden();
  await page.getByRole("searchbox", { name: "Search branches by area" }).fill("not a sample");
  await expect(page.getByText("No sample areas match")).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByText("Central Area Sample")).toBeVisible();
});

test("walkthrough supports direct step selection, arrows, and reset", async ({ page }) => {
  await page.goto("/how-it-works/");
  await page.getByRole("link", { name: "Next step" }).click();
  await expect(page.getByRole("heading", { name: "Each subscriber contributes" })).toBeVisible();
  await page.getByRole("link", { name: "Go to step 4: The gross amount is considered" }).click();
  await expect(page.getByRole("heading", { name: "The gross amount is considered" })).toBeVisible();
  await page.getByRole("link", { name: "Previous step" }).click();
  await expect(page.getByRole("heading", { name: "A subscriber is selected" })).toBeVisible();
  await page.getByRole("link", { name: "Next step" }).click();
  await expect(page.getByRole("heading", { name: "The gross amount is considered" })).toBeVisible();
  await page.getByRole("link", { name: "Go to step 6: Obligations continue as agreed" }).click();
  await expect(page.getByRole("heading", { name: "Obligations continue as agreed" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next step" })).toBeDisabled();
  await page.getByRole("link", { name: "Go to step 1: A group agrees to participate" }).click();
  await expect(page.getByText("Step 1", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Previous step" })).toBeDisabled();
  await page.getByRole("link", { name: "Next step" }).click();
  await page.getByRole("link", { name: "Start again" }).click();
  await expect(page.getByRole("heading", { name: "A group agrees to participate" })).toBeVisible();
});

test("home hero provides direct routes to the main customer guides", async ({ page }) => {
  await page.goto("/");
  const heroCards = page.locator(".hero-action-cards");
  await expect(heroCards.getByRole("link", { name: /Understand the process/ })).toHaveAttribute("href", "/how-it-works/");
  await expect(heroCards.getByRole("link", { name: /Explore example calculations/ })).toHaveAttribute("href", "/examples/");
  await expect(heroCards.getByRole("link", { name: /Prepare your questions/ })).toHaveAttribute("href", "/questions/");
});

test("checklist supports selecting, removing, copying, printing, and clearing", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/visit-checklist/");
  const firstQuestion = page.getByLabel("What are all contribution amounts, due dates and payment methods?");
  await firstQuestion.check();
  await expect(page.getByText("1 selected")).toBeVisible();
  await expect(page.getByRole("list")).toContainText("What are all contribution amounts");
  await page.getByRole("button", { name: "Copy questions" }).click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain("1. What are all contribution amounts");
  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.printRequested = "true"; };
  });
  await page.getByRole("button", { name: "Print" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-print-requested", "true");
  await page.getByRole("button", { name: "Remove: What are all contribution amounts, due dates and payment methods?" }).click();
  await expect(page.getByText("0 selected")).toBeVisible();
  await firstQuestion.check();
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(page.getByText("0 selected")).toBeVisible();
});

test("unknown routes use the custom not-found page", async ({ page }) => {
  await page.goto("/not-a-real-route/");
  await expect(page.getByRole("heading", { name: /Page took|different turn/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "Return home" })).toBeVisible();
});

test("skip link and FAQ disclosures are keyboard accessible", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
  await page.goto("/questions/");
  const faq = page.locator("details").filter({ hasText: "What is a chit fund?" });
  await faq.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(faq).toHaveAttribute("open", "");
});

test("key layouts do not overflow at phone, tablet, and desktop widths", async ({ page }) => {
  test.setTimeout(90_000);
  const routes = [
    "/",
    "/about/",
    "/how-it-works/",
    "/examples/",
    "/examples/example-a/",
    "/examples/example-b/",
    "/examples/example-c/",
    "/questions/",
    "/branches/",
    "/support/",
    "/visit-checklist/",
    "/disclosures/",
    "/privacy/"
  ];

  for (const route of routes) {
    await page.goto(route);
    for (const width of [320, 375, 768, 1280, 1600]) {
      await page.setViewportSize({ width, height: 900 });
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth
      }));
      expect(dimensions.content, `${route} at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    }
  }
});
