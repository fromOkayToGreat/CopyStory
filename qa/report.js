"use strict";
// The only export boundary. Rebuild every field from a closed vocabulary.
const reports = (() => {
  const fields = {
    channel: ["TestFlight", "App Store candidate", "Preview diagnosis"],
    recording: ["Unknown", "Recording", "Exclusions", "Locked or asleep", "Paused", "Onboarding", "Needs attention", "Full"],
    exclusions: ["Unknown", "Configured", "None"],
    direct: ["Unknown", "Off", "Enabled", "Unavailable"],
    shortcut: ["Unknown", "Option+C", "Custom", "Disabled"],
  };
  const reasons = {
    Pending: [""],
    Pass: [""],
    Fail: ["Wrong window", "Privacy leak", "Unexpected reset", "Stale marker", "No output", "Text only",
      "Missing text", "Wrong order", "Duplicate", "Wrong content", "Progress mismatch", "Unexpected capture",
      "Capture missing", "Stuck locked", "Focus or shortcut", "Missing control", "Incorrect status",
      "Lost state", "Accessibility", "Slow or hung", "Crash", "Other mismatch"],
    Blocked: ["Approval required", "Exclusions active", "No exclusions", "Locked or asleep", "Paused",
      "Capture unavailable", "Access unavailable", "Direct Paste off", "Different binding", "Unsupported build",
      "Target unavailable", "Target control failed", "No safe fixture", "No upgrade baseline", "Identity uncertain",
      "Missing prerequisite", "Unsafe to continue", "Inconclusive"],
  };
  const outputs = ["", "Text", "Text + inline image", "Text + attachment", "Image only", "Stale", "Nothing", "Other"];
  const times = ["", "Under 1 s", "1–2 s", "Over 2 s", "Hung"];
  const delivery = id => /^(COPY|ALL|NEXT)-/.test(id) || /^LIFE-0[23]$/.test(id);
  const active = (catalog, channel) => catalog.cases.filter(c => channel === "App Store candidate" ? c.smoke : !c.storeOnly);

  function check(ok, name) {
    if (!ok) throw Error("Check " + name);
  }
  function clean(catalog, input) {
    check(input.suite === catalog.version, "suite version");
    check(typeof input.tag === "string" && /^[A-F0-9]{6}$/.test(input.tag), "run tag");
    const run = { suite: catalog.version, tag: input.tag };
    for (const [key, options] of Object.entries(fields)) {
      check(options.includes(input[key]), key);
      run[key] = input[key];
    }
    for (const key of ["version", "build", "macOS"]) {
      const value = input[key];
      const format = key === "build" ? /^[1-9]\d{0,8}$/ : /^\d{1,3}(\.\d{1,3}){0,2}$/;
      check(typeof value === "string" && format.test(value), key + " (numbers only)");
      run[key] = value;
    }
    run.results = {};
    for (const { id } of active(catalog, run.channel)) {
      const row = input.results[id];
      check(row && Object.hasOwn(reasons, row.status) && typeof row.status === "string", id);
      const { status, reason } = row;
      check(reasons[status].includes(reason), id + " reason");
      const result = { status, reason };
      if (delivery(id)) {
        check(outputs.includes(row.output) && (status !== "Pass" || row.output.startsWith("Text")), id + " output");
        if (status === "Pass" && /-(EDIT|RICH|WEB)$|^LIFE-0[23]$/.test(id)) {
          check(row.output.startsWith("Text +"), id + " requires an image");
        }
        result.output = row.output;
      }
      if (id.startsWith("PERF-")) {
        check(times.includes(row.time) && (status !== "Pass" || times.slice(1, 3).includes(row.time)), id + " median");
        result.time = row.time;
      }
      if (status === "Pass") {
        if (id === "PRV-01") {
          check(run.exclusions === "Configured" && run.recording === "Exclusions", id + " requires an isolated exclusion pause");
        }
        if (/^HIS-0[123]$/.test(id)) {
          check(run.recording === "Recording", id + " requires active recording");
          if (run.channel === "TestFlight" && run.build === "31") {
            check(run.exclusions === "None", id + " requires no exclusions on build 31");
          }
        }
        if (/^(DIR|ALL|NEXT)-|^KEY-03$|^LIFE-03$/.test(id)) {
          check(run.direct === "Enabled", id + " requires enabled Direct Paste");
        }
        if (id === "KEY-01") check(run.shortcut === "Option+C", id + " requires the default binding");
      }
      run.results[id] = result;
    }
    return run;
  }
  function counts(run) {
    const totals = { Pending: 0, Pass: 0, Fail: 0, Blocked: 0 };
    for (const row of Object.values(run.results)) totals[row.status]++;
    return totals;
  }
  return { fields, reasons, outputs, times, active, clean, counts, delivery };
})();
if (typeof module !== "undefined") module.exports = reports;
