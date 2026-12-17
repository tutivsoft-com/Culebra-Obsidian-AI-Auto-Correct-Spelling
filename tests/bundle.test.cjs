const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

// Exercise the distributed plugin without loading a vault or granting network access.
class TFile {
  constructor(path) { this.path = path; this.extension = path.split(".").pop(); }
}
class TFolder {
  constructor(...children) { this.children = children; }
}
const host = { TFile, TFolder, Plugin: class {}, PluginSettingTab: class {}, Modal: class {} };
const source = fs.readFileSync(path.join(__dirname, "../main.js"), "utf8");
const api = vm.runInNewContext(source + `
  ;({ selectedFiles, markdownFile, correctionDiff, selectionCorrection, batchSummary,
      accountBalance, BILLING_UNIT, validCheckout, prepareAccountCheckout, extractResponseText })
`, { module: {}, setTimeout: () => ({}), setInterval: () => ({}), require(name) { assert.equal(name, "obsidian"); return host; } });

test("overlapping selections preserve order and skip non-Markdown files", () => {
  const a = new TFile("a.md"), b = new TFile("b.MD");
  const folder = new TFolder(a, new TFile("image.png"), b);
  folder.children.push(folder);
  assert.deepEqual(Array.from(api.selectedFiles([b, folder, a], api.markdownFile)), [b, a]);
});

test("review reconstructs both texts including whitespace and large replacements", () => {
  for (const [before, after] of [["", "Add"], ["Delete", ""], ["same", "same"],
    ["# Hélo\r\n\t世界!", "# Hello\r\n\t世界."], ["x ".repeat(1300), "y ".repeat(1300)]]) {
    const parts = api.correctionDiff(before, after);
    const omit = kind => parts.filter(p => p.kind !== kind).map(p => p.text).join("");
    assert.equal(omit("inserted"), before);
    assert.equal(omit("removed"), after);
  }
});

test("avoid duplicate punctuation only when newly added at selection boundary", () => {
  assert.equal(api.selectionCorrection("Teh", "The.", ". Next"), "The");
  assert.equal(api.selectionCorrection("Teh.", "The.", ". Next"), "The.");
  assert.equal(api.selectionCorrection("Teh", "The.", " Next"), "The.");
});

test("batch summary counts each outcome while running", () => {
  const results = ["applied", "failed", "unchanged", "skipped"].map(status => ({ status }));
  assert.equal(api.batchSummary({ total: 5, results }), "4/5 notes: 1 applied, 1 unchanged, 1 skipped, 1 failed.");
});

test("balance excludes holds and rejects inconsistent or foreign data", () => {
  const row = { unit: api.BILLING_UNIT, free_remaining: 6, free_held: 2,
    paid_balance: 10, paid_held: 3, spendable: 11, deficit: 0 };
  const data = { app_id: "demo", revision: 1, balances: [row] };
  const read = () => api.accountBalance(data, "demo");
  assert.equal(read().free_usage.remaining, 4);
  assert.equal(read().credits.balance, 7);
  assert.throws(() => api.accountBalance(data, "other"), /verified/);
  row.spendable++;
  assert.throws(read, /verified/);
});

test("checkout identity must match the app and pending offer", () => {
  const valid = overrides => api.validCheckout({ app_id: "demo", offer: { code: "a" },
    checkout_id: "test", ...overrides }, { appId: "demo" }, { plan: "a" });
  assert.ok(valid({}));
  for (const change of [{ app_id: "other" }, { offer: { code: "b" } }, { checkout_id: "" }])
    assert.ok(!valid(change));
});

test("reject truncated, refused or tool-based corrections", () => {
  const read = (finish_reason, message) => api.extractResponseText({ choices: [{ finish_reason, message }] });
  assert.equal(read("stop", { content: "Done" }), "Done");
  assert.throws(() => read("length", { content: "Part" }), /incomplete/);
  assert.throws(() => read("stop", { refusal: "Declined" }), /incomplete/);
  assert.throws(() => read("stop", { tool_calls: [{}], content: "Part" }), /incomplete/);
});

test("payment check preserves the journal during an outage", async t => {
  let feedback, requests = 0;
  const buttons = {};
  host.Setting = class {
    descEl = { setAttribute() {} };
    setName() { return this; }
    setDesc(text) { feedback = text; }
    addButton(setup) {
      setup({
        setButtonText(name) { this.name = name; return this; },
        onClick(fn) { buttons[this.name] = fn; return this; },
        setDisabled() {}
      });
      return this;
    }
  };
  host.requestUrl = async () => { requests++; return { status: 503, json: {} }; };
  const email = "tester@example.invalid";
  const purchase = { version: 2, key: "demo", email, plan: "example" };
  const state = { billingAccountLinked: true, billingEmail: email, pendingAccountCheckout: purchase };
  api.prepareAccountCheckout({
    state, appId: "demo", async persist() {},
    preparationRoot: { querySelector: () => null, createDiv: () => ({}) }
  });
  await buttons["Check payment"]();
  assert.equal(requests, 1);
  assert.equal(state.pendingAccountCheckout, purchase);
  assert.equal(purchase.checkoutId, undefined);
  await t.test("report an unavailable payment check on HTTP 503", {
    todo: "4.4.108 reports a successful check after an unsuccessful request"
  }, () => assert.match(feedback, /could not check payment/i));
});
