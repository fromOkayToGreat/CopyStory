"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const suite = require("./cases.js");
const reports = require("./report.js");

function fresh(channel = "TestFlight") {
  const run = {
    suite: suite.version, tag: "AA0012", version: "1.0.0", build: "35", revision: "27de7dd1cbcb7d9efedf9868c07f820721154f48", macOS: "26.0",
    channel, direct: "Enabled", shortcut: "Option+C", recording: "Recording", exclusions: "None",
    results: {},
  };
  for (const { id } of reports.active(suite, channel)) {
    run.results[id] = { status: "Pending", reason: "", output: "", time: "" };
  }
  return run;
}

test("stable IDs, complete instructions and explicit channel scopes", () => {
  assert.match(suite.version, /^\d+\.\d+\.\d+$/);
  const ids = suite.cases.map(c => c.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const c of suite.cases) {
    assert.match(c.id, /^[A-Z][A-Z0-9]+-(?:[A-Z]+|\d\d)$/);
    for (const value of [c.title, c.section, c.steps, c.expect]) assert.ok(value.trim());
    if (c.storeOnly) assert.ok(c.smoke);
  }
  const full = fresh().results;
  for (const id of ["RUN-01", "UPG-01", "KEY-01", "HIS-07", "PRV-01", "PRV-03", "IMG-01",
    "DIR-01", "TPL-03", "A11Y-01", "PERF-01", "LIFE-02", "LIFE-03", "END-01"]) assert.ok(full[id]);
  const smoke = fresh("App Store candidate").results;
  assert.deepEqual(Object.keys(smoke), ["RUN-01", "KEY-01", "PRV-01", "HIS-01", "KEY-02", "TPL-01",
    "LIFE-01", "A11Y-01", "STORE-01", "END-01"]);
  assert.ok(!full["STORE-01"]);
  assert.equal(reports.clean(suite, fresh("Preview diagnosis")).channel, "Preview diagnosis");
});

test("each action and target has its own result, with rich delivery scored separately", () => {
  const run = fresh();
  assert.ok(!run.results["COPY-WEB"]);
  for (const action of ["COPY", "ALL", "NEXT"]) {
    for (const target of ["EDIT", "INPUT", "RICH", "WEB", "CODEX"]) {
      const id = action + "-" + target;
      if (id === "COPY-WEB") continue;
      const row = run.results[id];
      row.approved = true;
      row.status = "Pass";
      row.output = "Text";
      if (["EDIT", "RICH", "WEB"].includes(target)) {
        assert.throws(() => reports.clean(suite, run), /requires an image/);
        row.output = "Text + attachment";
      }
      assert.equal(reports.clean(suite, run).results[id].output, row.output);
    }
  }
  Object.assign(run.results["LIFE-02"], { status: "Fail", reason: "Text only", output: "Text" });
  Object.assign(run.results["LIFE-03"], { status: "Pass", output: "Text + inline image" });
  const clean = reports.clean(suite, run);
  assert.equal(reports.counts(clean).Fail, 1);
  assert.equal(reports.counts(clean).Pass, 15);
  assert.deepEqual(reports.clean(suite, JSON.parse(JSON.stringify(clean))), clean);
});

test("inconclusive recording, permission, shortcut and timing cannot pass", () => {
  const run = fresh();
  run.exclusions = "Configured";
  run.results["HIS-01"].status = "Pass";
  assert.throws(() => reports.clean(suite, run), /no exclusions on Studio/);
  run.results["HIS-01"].status = "Pending";
  run.exclusions = "None";
  run.results["PRV-01"].status = "Pass";
  assert.throws(() => reports.clean(suite, run), /isolated exclusion/);
  run.exclusions = "Configured";
  run.recording = "Locked or asleep";
  assert.throws(() => reports.clean(suite, run), /isolated exclusion/);
  run.recording = "Exclusions";
  reports.clean(suite, run);
  run.direct = "Off";
  run.shortcut = "Custom";
  for (const id of ["HIS-01", "HIS-02", "HIS-03", "DIR-01", "KEY-01", "PERF-01"]) {
    run.results[id].status = "Pass";
    assert.throws(() => reports.clean(suite, run), new RegExp(id));
    Object.assign(run.results[id], { status: "Blocked", reason: "Missing prerequisite" });
  }
  assert.equal(reports.counts(reports.clean(suite, run)).Blocked, 6);
});

test("reports use only allowlisted metadata and outcomes, even on resume", () => {
  const run = fresh();
  run.clipboard = "SENTINEL";
  run.results["RUN-01"].notes = "SENTINEL";
  run.results.UNKNOWN = "SENTINEL";
  assert.ok(!JSON.stringify(reports.clean(suite, run)).includes("SENTINEL"));
  for (const key of ["version", "build", "macOS", "tag", "channel", "direct", "suite"]) {
    assert.throws(() => reports.clean(suite, { ...run, [key]: "SENTINEL" }));
  }
  for (const status of ["Fail", "Blocked", "invalid"]) {
    run.results["RUN-01"] = { status, reason: "" };
    assert.throws(() => reports.clean(suite, run), /RUN-01/);
    run.results["RUN-01"].reason = "SENTINEL";
    assert.throws(() => reports.clean(suite, run), /RUN-01/);
  }
  delete run.results["RUN-01"];
  assert.throws(() => reports.clean(suite, run), /RUN-01/);
});

test("local file entry loads classic scripts in order with no server dependency", () => {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  const scripts = [...html.matchAll(/<script defer src="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(scripts, ["cases.js", "report.js", "runner.js"]);
  assert.match(html, /default-src 'none'/);
  for (const name of scripts) {
    const source = fs.readFileSync(path.join(__dirname, name), "utf8");
    assert.doesNotMatch(source, /navigator\.clipboard|localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/);
  }
});

test("Studio requires a newer installed beta and opt-in for both ordered paths", () => {
  const run = fresh();
  for (const build of ["31", "32", "33", "34"]) {
    assert.throws(() => reports.clean(suite, { ...run, build }), /after 34/);
  }
  for (const id of ["WIN-01","WIN-02","WIN-03","WIN-04","BAND-01","BAND-02","BAND-03","BAND-04","BAND-05","VIEW-01","VIEW-02",
      "LOOK-SYSTEM","LOOK-LIGHT","LOOK-DARK","LOOK-GLASS","ACCESS-RT","ACCESS-IC",
      "FILL-01","FILL-02","FILL-03","DRAG-TEXT","DRAG-URL","DRAG-PNG","DRAG-CANCEL","PERF-03"]) {
    assert.equal(run.results[id].status, "Pending");
  }
  for (const id of ["ORDER-NEXT", "ORDER-ALL"]) {
    run.results[id].status = "Pass";
    assert.throws(() => reports.clean(suite, { ...run, direct: "Off" }), /enabled Direct Paste/);
    run.results[id].status = "Pending";
  }
  const clean = reports.clean(suite, run);
  assert.deepEqual(reports.clean(suite, JSON.parse(JSON.stringify(clean))), clean);
});

test("each beta starts with no credit and both destination trials blocked", () => {
  const run = fresh();
  run.build = "35";
  for (const id of Object.keys(run.results)) run.results[id] = reports.initialResult(id);
  const clean = reports.clean(suite, run);
  assert.deepEqual(reports.counts(clean), { Pending: 72, Pass: 0, Fail: 0, Blocked: 7 });
  for (const id of ["DRAG-X", "DRAG-CHATGPT"]) {
    assert.deepEqual(clean.results[id], { status: "Blocked", reason: "Approval required", approved: false });
  }
  for (const id of ["BAND-06", "BAND-07", "DRAG-LOCAL", "DRAG-BTEXT", "DRAG-BURL"]) assert.equal(clean.results[id].status, "Pending");
  assert.throws(() => reports.clean(suite, { ...run, suite: "2.1.0" }), /suite version/);
  assert.throws(() => reports.clean(suite, { ...run, build: "34" }), /after 34/);
});

test("build 35 identity and separate destination gates survive report validation", () => {
  const run = fresh();
  for (const mismatch of [{ version: "1.0.1" }, { revision: "0".repeat(40) }, { suite: "2.2.0" }, { suite: "3.0.0" }]) {
    assert.throws(() => reports.clean(suite, { ...run, ...mismatch }));
  }
  const x = run.results["DRAG-X"];
  x.status = "Pass";
  assert.throws(() => reports.clean(suite, run), /destination approval/);
  x.approved = true;
  assert.throws(() => reports.clean(suite, run), /requires DRAG-LOCAL/);
  run.results["DRAG-LOCAL"].status = "Pass";
  reports.clean(suite, run);
  run.results["DRAG-CHATGPT"].status = "Pass";
  assert.throws(() => reports.clean(suite, run), /DRAG-CHATGPT destination approval/);
});

// Exercise the HTML entry scripts offline. No browser, real files, clipboard or network.
const vm = require("node:vm");
function page(filename = "index.html") {
  const read = name => fs.readFileSync(path.join(__dirname, name), "utf8");
  const html = read(filename);
  const ids = {}, events = {}, downloads = [];
  class Node {
    constructor(tag) {
      this.tagName = tag.toUpperCase();
      this.dataset = {};
      this.children = [];
      this.value = "";
      this.classList = { add() {}, remove() {} };
    }
    set id(value) { ids[value] = this; this.name = value; }
    get id() { return this.name; }
    append(child) { this.children.push(child); }
    prepend(child) { this.children.unshift(child); }
    replaceChildren() { this.children = []; }
    add(option) { this.append(option); }
    addEventListener() {}
    querySelectorAll(selector) {
      assert.equal(selector, "input,select");
      return this.children.flatMap(c => ["INPUT", "SELECT"].includes(c.tagName) ? [c] : c.querySelectorAll(selector));
    }
    getContext() { return { fillRect() {}, fillText() {} }; }
    toDataURL() { return "data:image/png;base64,AA=="; }
    click() { downloads.push(this.href); }
  }
  for (const [, tag, id] of html.matchAll(/<(\w+) [^>]*?\bid="([^"]+)"/g)) new Node(tag).id = id;
  if (ids.identity) {
    const fields = html.split('id="identity">')[1].split("</div>")[0];
    for (const [, id] of fields.matchAll(/<input id="(\w+)"/g)) ids.identity.append(ids[id]);
  }
  const context = vm.createContext({
    document: { body: new Node("body"), createElement: tag => new Node(tag),
      getElementById: id => ids[id], querySelector: selector => ids[selector.slice(1)] },
    window: { addEventListener: (type, handler) => { events[type] = handler; } },
    crypto: { getRandomValues: a => { a[0] = 0xAA0012; return a; }, subtle: require("node:crypto").webcrypto.subtle },
    Option: class {}, Blob, URL: { createObjectURL: blob => blob, revokeObjectURL() {} },
    setTimeout: fn => fn(),
  });
  for (const [, src, inline] of html.matchAll(/<script(?: defer src="([^"]+)")?>([\s\S]*?)<\/script>/g)) {
    vm.runInContext(src ? read(src) : inline, context, { filename: src || filename });
  }
  if (ids.identity) for (const field of ids.identity.querySelectorAll("input,select")) field.value = fresh()[field.id];
  return { ids, events, downloads };
}

test("index starts, validates, saves, rejects changed baseline and resumes without carrying scores forward", async () => {
  const { ids, downloads } = page();
  ids.begin.onclick();
  assert.match(ids.counts.textContent, /72 Pending · 0 Pass · 0 Fail · 7 Blocked/);
  const fields = ids["BAND-07"].children.at(-1);
  const [status, reason] = fields.querySelectorAll("input,select");
  status.value = "Blocked";
  status.onchange();
  ids.save.onclick();
  assert.equal(downloads.length, 0);
  reason.value = "No physical notch";
  reason.onchange();
  fields.onchange();
  ids.save.onclick();
  const file = downloads[0];
  const saved = JSON.parse(await file.text());
  assert.equal(saved.counts.Blocked, 8);
  assert.equal(saved.revision, fresh().revision);
  const resumed = page().ids;
  const load = () => resumed.load.onchange({ target: { files: [file] } });
  for (const [key, value] of [["build", "36"], ["direct", "Off"], ["channel", "Preview diagnosis"]]) {
    resumed[key].value = value;
    await load();
    assert.match(resumed.notice.textContent, /same observed identity/);
    resumed[key].value = fresh()[key];
  }
  await load();
  assert.match(resumed.counts.textContent, /8 Blocked/);
  assert.equal(resumed["BAND-07"].dataset.status, "Blocked");
  const next = page().ids;
  next.build.value = "36";
  next.begin.onclick();
  assert.equal(next["BAND-07"].dataset.status, "Pending");
});

test("local pad distinguishes tagged text, URI and unexpected drops without echoing data", () => {
  const { ids } = page();
  ids.begin.onclick();
  const payload = new Map();
  const event = { preventDefault() {}, isTrusted: true, dataTransfer: {
    files: [], clearData: () => payload.clear(), setData: (k, v) => payload.set(k, v), getData: k => payload.get(k) || "",
  } };
  for (const [control, expected] of [["sampleText", /Exact Alpha/], ["sampleLink", /Exact URL and URI/]]) {
    ids[control].ondragstart(event);
    ids.pad.ondrop(event);
    assert.match(ids.pad.textContent, expected);
  }
  payload.delete("text/uri-list");
  ids.pad.ondrop(event);
  assert.match(ids.pad.textContent, /Unexpected payload/);
  payload.set("text/plain", "SENTINEL");
  ids.pad.ondrop(event);
  assert.doesNotMatch(ids.pad.textContent, /SENTINEL/);
  assert.match(ids.counts.textContent, /0 Pass/);
});

test("PNG page compares both reads and ignores untrusted drops with a simulated timer", async () => {
  const { events, ids } = page("image-drop.html");
  const file = new Blob([Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64")], { type: "image/png" });
  const event = { preventDefault() {}, dataTransfer: { files: [file], items: [], types: ["Files"] } };
  await events.drop(event);
  assert.equal(ids.receipts.children.length, 0);
  await events.drop({ ...event, isTrusted: true });
  const receipt = () => JSON.parse(ids.receipts.children[0].textContent).files[0];
  assert.equal(receipt().after5s, "match");
  let reads = 0;
  file.arrayBuffer = async () => Uint8Array.of(++reads).buffer;
  await events.drop({ ...event, isTrusted: true });
  assert.equal(receipt().after5s, "different");
});

test("entry point keeps distribution smoke and preview separate from beta evidence", async () => {
  for (const [channel, count, label] of [
    ["App Store candidate", 10, "Smoke"], ["Preview diagnosis", 79, "Diagnosis only"],
  ]) {
    const { ids, downloads } = page();
    ids.channel.value = channel;
    ids.begin.onclick();
    assert.ok(ids.summary.textContent.includes(label));
    ids.save.onclick();
    const saved = JSON.parse(await downloads[0].text());
    assert.equal(saved.channel, channel);
    assert.equal(saved.revision, undefined);
    assert.equal(Object.keys(saved.results).length, count);
    assert.equal(saved.counts.Pass, 0);
    assert.equal("STORE-01" in saved.results, channel === "App Store candidate");
  }
});
