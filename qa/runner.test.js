"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const suite = require("./cases.js");
const reports = require("./report.js");

function fresh(channel = "TestFlight") {
  const run = {
    suite: suite.version, tag: "AA0012", version: "1.0.0", build: "31", macOS: "26.0",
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
  for (const action of ["COPY", "ALL", "NEXT"]) {
    for (const target of ["EDIT", "INPUT", "RICH", "WEB", "CODEX"]) {
      const id = action + "-" + target;
      const row = run.results[id];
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
  assert.equal(reports.counts(clean).Pass, 16);
  assert.deepEqual(reports.clean(suite, JSON.parse(JSON.stringify(clean))), clean);
});

test("inconclusive recording, permission, shortcut and timing cannot pass", () => {
  const run = fresh();
  run.exclusions = "Configured";
  run.results["HIS-01"].status = "Pass";
  assert.throws(() => reports.clean(suite, run), /no exclusions on build 31/);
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
