"use strict";
const by = id => document.getElementById(id);
let run;
let dirty = false;

function element(parent, tag, text = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}
function choices(select, values, selected) {
  select.replaceChildren();
  for (const value of values) select.add(new Option(value || "—", value));
  select.value = selected;
}
function field(parent, label, values, selected) {
  const select = element(element(parent, "label", label), "select");
  choices(select, values, selected);
  return select;
}
function notice(text) { by("notice").textContent = text; }
function progress() {
  try {
    reports.clean(suite, run);
  } catch (error) {
    by("counts").textContent = "Incomplete · " + error.message;
    return;
  }
  by("counts").textContent = Object.entries(reports.counts(run))
    .map(([key, n]) => n + " " + key).join(" · ");
}
function fixtures(tag) {
  const markers = {
    Alpha: "QA Alpha " + tag,
    URL: "https://example.invalid/qa/" + tag,
    Control: "QA Control " + tag,
    Stale: "QA Stale " + tag,
    Exclusion: "QA Exclusion " + tag,
    Pause: "QA Pause " + tag,
    Resume: "QA Resume " + tag,
    Wake: "QA Wake " + tag,
    Launch: "QA Launch " + tag,
  };
  for (const [name, value] of Object.entries(markers)) {
    const input = element(element(by("markers"), "label", name), "input");
    input.readOnly = true;
    input.value = value;
    input.onclick = () => input.select();
  }
  for (const [id, value] of [["sampleText", markers.Alpha], ["sampleLink", markers.URL]]) {
    by(id).ondragstart = event => {
      event.dataTransfer.clearData();
      event.dataTransfer.setData("text/plain", value);
      if (id === "sampleLink") event.dataTransfer.setData("text/uri-list", value);
      event.dataTransfer.effectAllowed = "copy";
    };
  }
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 360;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#143348";
  ctx.fillRect(0, 0, 640, 360);
  ctx.fillStyle = "#ffda75";
  ctx.fillRect(0, 0, 120, 100);
  ctx.fillStyle = "#ff7768";
  ctx.fillRect(480, 240, 160, 120);
  ctx.fillStyle = "white";
  ctx.font = "bold 58px monospace";
  ctx.fillText("QA " + tag, 150, 195);
  by("tile").src = by("png").href = canvas.toDataURL("image/png");
  by("png").download = "CopyStory-QA-" + tag + "-A.png";
  ctx.fillStyle = "#412358";
  ctx.fillRect(0, 0, 640, 360);
  ctx.fillStyle = "#88e5c6";
  ctx.fillRect(0, 20, 640, 30);
  ctx.fillRect(0, 310, 640, 30);
  ctx.fillText("B · " + tag, 140, 195);
  by("tileB").src = by("pngB").href = canvas.toDataURL("image/png");
  by("pngB").download = "CopyStory-QA-" + tag + "-B.png";
}
// Prevent a missed drop from navigating to a URL. Only the pad inspects drag data.
window.addEventListener("dragover", event => event.preventDefault());
window.addEventListener("drop", event => event.preventDefault());
let receipt = 0;
by("pad").ondragover = event => {
  event.preventDefault();
  event.dataTransfer.dropEffect = "copy";
};
by("pad").ondrop = event => {
  event.preventDefault();
  if (!event.isTrusted || !run) return;
  const data = event.dataTransfer;
  const text = data.getData("text/plain");
  const uri = data.getData("text/uri-list").replace(/\r?\n$/, "");
  let result = "Unexpected payload";
  if (!data.files.length) {
    if (text === "QA Alpha " + run.tag && !uri) result = "Exact Alpha text";
    if (text === "https://example.invalid/qa/" + run.tag && uri === text) result = "Exact URL and URI";
  }
  by("pad").textContent = "Drop " + (++receipt) + " · " + result;
};
function clearTargets() {
  by("pad").textContent = "Drop Alpha or URL here";
  by("plain").value = "";
  by("rich").replaceChildren();
  for (const id of ["plain", "rich"]) {
    by(id + "Log").textContent = "No paste yet";
    by(id + "View").textContent = "";
  }
}
for (const id of ["plain", "rich"]) {
  const target = by(id);
  function inspectField() {
    const value = id === "plain" ? target.value : target.innerText;
    const markers = { Start: "QA Start Test", End: "QA End Test", Stale: "QA Stale " + run.tag,
      Alpha: "QA Alpha " + run.tag, Control: "QA Control " + run.tag };
    const matches = Object.keys(markers).filter(name => value.includes(markers[name]));
    const loaded = [...target.querySelectorAll("img")].filter(img => img.naturalWidth > 0).length;
    by(id + "View").textContent = "Markers · " + (matches.join(", ") || "none") + " · Loaded images " + loaded;
  }
  target.addEventListener("input", inspectField);
  target.addEventListener("load", inspectField, true);
  target.addEventListener("paste", event => {
    // Preserve the browser's native insertion. Never read or serialize the payload.
    const types = event.clipboardData.types.filter(t => ["text/plain", "text/html", "Files", "image/png"].includes(t));
    const log = by(id + "Log");
    if (log.textContent === "No paste yet") log.textContent = "";
    log.textContent += (log.textContent ? " → " : "") + (types.join(" + ") || "other");
  });
}
by("clear").onclick = clearTargets;

function checklist() {
  const rows = reports.active(suite, run.channel);
  const sections = [...new Set(rows.map(c => c.section))];
  const section = field(by("filters"), "Section", ["All sections", ...sections], "All sections");
  const status = field(by("filters"), "Result filter", ["All results", ...Object.keys(reports.reasons)], "All results");
  function filter() {
    for (const item of by("list").children) {
      item.hidden = (section.selectedIndex > 0 && section.value !== item.dataset.section) ||
        (status.selectedIndex > 0 && item.tagName === "ARTICLE" && status.value !== item.dataset.status);
    }
  }
  section.onchange = status.onchange = () => {
    by("back").hidden = true;
    filter();
  };
  for (const group of sections) {
    const heading = element(by("list"), "h3", group);
    heading.dataset.section = group;
    if (group === "Cross-app delivery") {
      element(heading, "small", "Reset sequence or Back and reopen Mixed between attempts. Test locally first. For direct actions require existing access and open from the intended blank target with ⌥C or the saved shortcut. Do not send or use a networked draft without approval.");
    }
    for (const item of rows.filter(c => c.section === group)) {
      const row = run.results[item.id];
      const card = element(by("list"), "article");
      card.id = item.id;
      card.dataset.section = group;
      card.dataset.status = row.status;
      const heading = element(card, "h4");
      element(heading, "span", item.id + " · ");
      heading.append(item.title);
      const bench = element(card, "a", "Use test fields");
      bench.href = "#bench";
      bench.onclick = () => {
        by("back").hidden = false;
        by("back").href = "#" + item.id;
        by("back").textContent = "Return to " + item.id;
      };
      element(card, "p", item.steps);
      const expected = element(card, "p");
      element(expected, "strong", "Expect ");
      expected.append(item.expect);
      const fields = element(card, "div");
      fields.className = "fields";
      if ("approved" in row) {
        const approval = field(fields, item.id + " explicit approval for destination, content and sync",
          ["Unconfirmed", "Confirmed"], row.approved ? "Confirmed" : "Unconfirmed");
        approval.onchange = () => { row.approved = approval.value === "Confirmed"; };
      }
      const result = field(fields, item.id + " result", Object.keys(reports.reasons), row.status);
      const reason = field(fields, "Reason if failed or blocked", reports.reasons[row.status], row.reason);
      reason.disabled = reports.reasons[row.status].length === 1;
      result.onchange = () => {
        row.status = card.dataset.status = result.value;
        row.reason = "";
        reason.disabled = reports.reasons[row.status].length === 1;
        choices(reason, reason.disabled ? [""] : ["", ...reports.reasons[row.status]], "");
      };
      reason.onchange = () => { row.reason = reason.value; };
      for (const [key, label, options] of [["output", "Observed delivery", reports.outputs], ["time", "Median", reports.times]]) {
        if (key in row) {
          const select = field(fields, label, options, row[key]);
          select.onchange = () => { row[key] = select.value; };
        }
      }
      fields.onchange = () => {
        dirty = true;
        notice("Unsaved changes · Save JSON before leaving");
        progress();
        // Keep the current card visible so its reason can still be completed.
      };
    }
  }
}
function start(input) {
  run = reports.clean(suite, input);
  for (const control of by("identity").querySelectorAll("input,select")) {
    control.value = run[control.id] ?? "";
    control.disabled = true;
  }
  by("setup").hidden = true;
  by("summary").textContent = run.channel + " " + run.version + " (" + run.build + ") · " + (run.channel === "App Store candidate" ? "Smoke" :
    run.channel === "TestFlight" ? "Full acceptance" : "Diagnosis only") + " · Run " + run.tag;
  fixtures(run.tag);
  clearTargets();
  checklist();
  by("run").hidden = false;
  by("save").disabled = false;
  progress();
  notice("");
}
by("suite").textContent = "v" + suite.version;
for (const [id, options] of Object.entries(reports.fields)) {
  const label = id[0].toUpperCase() + id.slice(1);
  field(by("identity"), label, options, options[0]).id = id;
}
function identity() {
  const values = {};
  for (const control of by("identity").querySelectorAll("input,select")) {
    values[control.id] = control.value;
  }
  if (values.channel !== "TestFlight") delete values.revision;
  return values;
}
by("begin").onclick = () => {
  if (run) return;
  const tag = crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8, "0").slice(-6).toUpperCase();
  const input = { ...identity(), suite: suite.version, tag, results: {} };
  for (const { id } of reports.active(suite, input.channel)) {
    input.results[id] = reports.initialResult(id);
  }
  try { start(input); } catch (e) { notice(e.message); }
};
by("load").onchange = async event => {
  const file = event.target.files[0];
  if (!file || run) return;
  try {
    if (file.size > 100000) throw Error();
    const input = JSON.parse(await file.text());
    if (run) return;
    if (Object.entries(identity()).some(([key, value]) => input[key] !== value)) {
      notice("Resume requires the same observed identity and baseline. Start fresh if anything changed.");
      return;
    }
    start(input);
  } catch { notice("Choose a valid report from this suite version."); }
  finally { event.target.value = ""; }
};
by("save").onclick = () => {
  try {
    const snapshot = reports.clean(suite, run);
    snapshot.savedAt = new Date().toISOString();
    snapshot.counts = reports.counts(snapshot);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" }));
    link.download = "CopyStory-QA-" + run.build + "-" + run.tag + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    dirty = false;
    notice("Download requested. Verify the file locally before closing.");
  } catch (e) { notice(e.message + " before saving."); }
};
window.addEventListener("beforeunload", event => {
  if (dirty) { event.preventDefault(); event.returnValue = true; }
});
