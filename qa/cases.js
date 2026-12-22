// Stable IDs are the join key for local reports. Retire IDs instead of recycling them.
"use strict";
const suite = (() => {
  const version = "1.0.0";
  const cases = [];
  let section;
  function add(id, title, steps, expect, smoke = false, storeOnly = false) {
    cases.push({ id, section, title, steps, expect, smoke, storeOnly });
  }

  section = "Start safely";
  add("RUN-01", "Verify the binary and profile",
    "For release runs match installed version and build in TestFlight or the exact distribution record to the running app. Check the bundle ID and channel. Inspect onboarding, recording, shortcut, exclusions, capacity, Direct Paste and access without edits. Set the run fields above.",
    "One intended release app, com.copystory.app, correct channel and existing profile. For diagnosis verify the separate preview identity. Stop on identity doubt, migration risk or unexpected onboarding. No preview counts.", true);
  add("UPG-01", "Preservation after an in-place update",
    "Only after an independently approved update with a known safe baseline. Compare the prior QA pin, template, variable default, PNG order, shortcut and privacy choices before creating fixtures.",
    "All retained within existing retention limits. No duplicate, reset, missing image or onboarding replay. Block without a prior comparison. Never install or downgrade here.");
  add("KEY-01", "Global Option+C",
    "With a blank TextEdit document frontmost and CopyStory in browse mode, press ⌥C, close with Esc, then use ⌥C twice. Repeat from Chrome. If remapped, check the saved shortcut instead and mark the default blocked.",
    "One panel opens on History and closes on Esc or a second invocation. No stray character, paste, duplicate or focus theft. Never register a new binding.", true);
  add("CTL-01", "Check the targets",
    "If capture is permitted, first confirm capacity for new fixtures without evicting existing history. Select the control marker here and press ⌘C. Paste once into the plain field and once into empty rich TextEdit. Copy the tile via Copy Image in Chrome. Paste that alone into TextEdit and the local rich draft. Clear only these trials.",
    "Exact text and a visible matching tile in both capable controls. Separate target limitations from app defects. Never paste an unknown clipboard.");
  section = "Recording and privacy";
  add("PRV-01", "Exclusions fail closed globally",
    "Build 31 policy or confirmed equivalent only. With any existing exclusion, awake, onboarded and otherwise recording, check status. From a non-excluded app copy the exclusion marker, then the tile. Wait 3 s after each and check History with filters cleared. Never open the excluded app.",
    "Capture paused by app exclusions. Neither new external item appears. Stop on a leak. Block if exclusions are absent, locked/asleep, paused for another reason or access is uncertain.", true);
  add("HIS-01", "Capture fresh text",
    "Only when Recording with capture allowed. Select the Alpha marker, ⌘C, wait up to 3 s, open History and search the run tag. Use the same wait for the next two captures.",
    "One fresh exact Alpha row with current time. A policy pause blocks this case. Never clear an exclusion to make it pass.", true);
  add("HIS-02", "Capture a link",
    "While Recording, copy the entire URL marker as plain text. Never navigate. Open History and filter Links.",
    "The standalone URL is present unchanged. Alpha is absent from Links.");
  add("HIS-03", "Capture a PNG",
    "While Recording, use Chrome’s Copy Image on the tile, not Copy Image Address. Clear the query and open Images.",
    "The tile appears with a fresh time, correct tag, orientation and colors. An identical earlier control may be deduplicated. No file path or URL substituted.");
  add("HIS-04", "Search, types and independent tabs",
    "Search the run tag in Text, then Links. Try a no-match suffix. Switch to Templates, enter a different query and return. Clear filters and inspect Images.",
    "Text includes Alpha and the URL. Links narrows to the URL. No-match is empty. Each tab retains its query. Images includes the tile without relying on OCR.");
  add("HIS-05", "Intersect dates with type and query",
    "For today’s new URL, combine the run tag and Links with Today, Yesterday, Past week, Past month and Custom from today through today. Clear filters.",
    "Only Yesterday excludes that URL. Custom includes both endpoints. Clear resets query, type and date. Repeat across midnight only with fresh fixtures.");
  add("IMG-01", "Inspect the full tile",
    "Select the QA image, use ⌘I or Preview, then 1, +, −, 0 and Esc. Reopen and resize the preview.",
    "Correct 640 × 360 tile with four edges, tag and asymmetric corners. Actual Size, zoom and Fit change scale. Esc closes preview without pasting or deleting.");
  add("KEY-02", "Keyboard and manual History copy",
    "Search for Alpha. Move from search into the list with arrows. Verify the selected fixture, press ⌘C, focus a blank TextEdit document and press ⌘V. Repeat via the Copy menu.",
    "One exact Alpha per trial, only after manual paste. No search string, duplicate, auto-insertion or newly captured replay.", true);
  add("HIS-06", "Pin a fixture",
    "With only this run’s Alpha selected in the list, press ⌘P. Switch to Pinned, close and reopen. Keep the pin through LIFE-01.",
    "Pinned shows the same item. Pin survives panel dismissal. Never toggle an existing user pin.");
  add("HIS-07", "Undo and restore",
    "Use only this run’s URL. Delete that row, Undo outside an editor with ⌘Z, verify, then delete that same URL again and restore its individual entry from History Trash.",
    "Each delete removes just that URL. Each restoration returns it once with its original time. Stop if identity, capacity or recoverability is uncertain. Never empty Trash.");
  add("PRV-02", "Pause and resume",
    "Only with explicit permission to toggle recording and an active capture baseline. Pause, copy the pause marker, wait 3 s, resume, wait 3 s, then copy the resume marker. Restore the original state.",
    "Paused marker never appears, including on resume. Only the fresh resume marker appears. Block if another gate masks the result.");
  add("PRV-03", "Lock or sleep and return",
    "Use an owner-assisted, approved lock or sleep cycle only. Observe prior status, let the owner unlock, then check the status and copy the wake marker once. Never interact with login or collect credentials.",
    "The prior policy returns, with no backlog or duplicate. Fresh capture occurs only if allowed. A stuck locked label on an awake Mac fails resume and blocks attribution of other privacy checks.");
  section = "Templates and single actions";
  add("TPL-01", "Single text and saved defaults",
    "Create or reuse the QA Single fixture below. In Templates use ⌘N for new, ⌘S to save. Reopen by search and Return. Clear name, enter Test, try Reset to saved defaults, then re-enter Test. Copy to blank TextEdit via ⌘V.",
    "Blank required value blocks output. Reset shows Seed. Preview and paste show exactly QA End Test once. Reopen retains Seed. No automatic paste.", true);
  add("TPL-02", "Mixed editor and manual parts",
    "Create QA Mixed with the text and PNG below. Reopen, fill Test and verify order. Use card Copy and ⌘V for each part in empty rich TextEdit. On earlier builds use Copy next. Check progress after hiding and reopening.",
    "QA Start Test then one tile. Build 31 retains the mixed form and manual copies do not advance Paste Next. Back exits. No automatic insertions.");
  add("TPL-03", "Text → image → text",
    "In one blank rich TextEdit document, paste Mixed text and PNG individually, then go Back and append Single text via Copy and ⌘V. Use Test for both. Do not type the output or add separators.",
    "QA Start Test → one tile → QA End Test in order. This tests composition across two templates. Never report single-template interleaving from it.");
  add("TPL-04", "Save from History and recover a template",
    "Select this run’s Alpha and use ⌘S. Save under a unique QA title. Favorite it, find it in Favorites, delete only this new template and restore that item from Templates Trash.",
    "Prefilled text matches Alpha. Restored item keeps favorite and text. The original History row remains pinned.");
  add("DIR-01", "History Direct Paste",
    "With existing Direct Paste and permission, focus empty TextEdit before opening CopyStory. Select only Alpha and press Return. Repeat in a fresh local Chrome input using double-click. Do not refocus or press ⌘V.",
    "Each intended target receives one Alpha. A request or success banner alone proves nothing. Stop all direct trials on wrong-window output.");
  add("DIR-02", "Single template Direct Paste",
    "With Direct Paste already enabled and permitted, focus a blank local plain field. Open Single, fill Test and press ⌘Return inside CopyStory once. Do not switch apps.",
    "QA End Test appears once at the destination without manual paste or submission.");
  add("KEY-03", "Temporary continuation shortcut",
    "If offered, start Paste Next in rich TextEdit. After the text arrives and the shortcut is armed, stay in that document and press ⌥⌘Return once within 30 s. Reopen the panel.",
    "One image follows the text without a panel detour. Sequence shows finished. Never try this key in a chat, after expiry or without the prompt.");
  section = "Cross-app delivery";
  const targets = [
    ["EDIT", "TextEdit · blank rich document", true],
    ["INPUT", "Chrome · local plain input", false],
    ["RICH", "Chrome · local rich draft", true],
    ["WEB", "Chrome · approved unsent rich composer", true],
    ["CODEX", "Codex · optional blank unsent draft", false],
  ];
  const methods = [
    ["COPY", "Copy Together", "Copy Stale first. In Mixed choose Copy Together once. Deliberately focus the empty target and press ⌘V once."],
    ["ALL", "Paste All", "Focus the empty target first. Open CopyStory from there, choose Mixed and click Paste All once. Wait for the entire batch. No refocus or ⌘V."],
    ["NEXT", "Paste Next", "Focus the empty target first. Open Mixed and click Paste Next 1/2. Verify text alone. Reopen from the same app and click 2/2 once. No refocus or ⌘V."],
  ];
  for (const [target, name, rich] of targets) {
    for (const [method, action, instruction] of methods) {
      add(method + "-" + target, action + " · " + name,
        "Fresh trial with Test. " + instruction,
        "QA Start Test exactly once, no stale marker. " + (rich
          ? "One matching image follows or attaches. Text alone is a delivery gap even when the destination chose a fallback."
          : "Score text only. An image is optional. Never submit.") +
        (method === "NEXT" ? " Verify one advance per request and completion." : ""));
    }
  }
  section = "Continuity and usability";
  add("LIFE-01", "Relaunch the installed build",
    "Save a checkpoint. With no unsaved work, quit only CopyStory. While quit, copy the launch marker. Reopen the identical installed build. Compare initial privacy settings, QA pin when available, templates, defaults and tile. Repeat a manual QA copy.",
    "No launch-marker ingestion, reset, stale lock or duplicate. Existing choices, prepared fixtures and copy work after restart. Block if a safe quit is unavailable.", true);
  add("LIFE-02", "Copy Together after restart",
    "After LIFE-01 repeat COPY-RICH with a fresh local rich draft. Keep settings unchanged. Compare with the original trial.",
    "One QA Start Test and one matching tile. Score text alone as a delivery gap. Keep the pre-restart result.");
  add("LIFE-03", "Paste All after restart",
    "After LIFE-01 repeat ALL-RICH with a fresh local rich draft and reset progress. Keep settings unchanged.",
    "One QA Start Test then one matching tile. Score independently of Copy Together and of the pre-restart trial.");
  add("A11Y-01", "Visible focus and navigation",
    "Using the existing keyboard settings, move through search, filters, list, Templates, editor and Back. Check a narrow panel, arrows in date controls and Esc. Avoid destructive actions.",
    "Readable labels, visible focus and selected state, no overlap or trap. Date edits do not navigate History or paste. Esc backs out or closes predictably.", true);
  add("A11Y-02", "Spoken controls",
    "Only with already available or explicitly approved VoiceOver in a safe private session. Check section, search, selected QA row, pin state, preview and image copy controls. Never record speech.",
    "Distinct accessible names, roles, selection and state. No unlabeled essential control. Block when private rows could be spoken.");
  add("PERF-01", "Warm open and search",
    "After one warm-up, time five open → search Alpha → settled results → Esc cycles. Measure open and search separately with a local stopwatch. Record the slower median band below.",
    "No hangs, skipped keystrokes or stale final list. Flag repeated delays over 2 s for investigation. Compare like profile sizes on the same Mac.");
  add("PERF-02", "Image responsiveness",
    "Repeat preview → zoom → Fit → close five times on the same tile. Time until sharp each time. Record the median band. Observe responsiveness during resize.",
    "No beachball, persistent blank preview, progressive slowdown or lost input. Flag repeated delays over 2 s. These are triage thresholds, not a shipping SLA.");
  add("STORE-01", "Check distribution policy",
    "On the exact candidate compare exposed actions against the approved configuration. For copy-only Production try Return on a QA row or ⌘Return on Single, then manual ⌘V. If explicitly shipping direct support, focus the empty local input, open Single, fill Test and use ⌘Return with existing access.",
    "Copy-only omits Direct Paste permission and batch UI and writes only on explicit copy actions. Approved Direct Paste inserts QA End Test exactly once. Block if policy is unknown.", true, true);
  add("END-01", "Leave the profile intact",
    "Clear only your test fields and drafts, close disposable documents, exit mixed mode and compare settings with the start. Keep approved QA baselines for the next update. Save JSON outside the repository.",
    "No message, search, unapproved upload, profile change or user data removal. Report any incident immediately. No real content in the report.", true);
  return { version, cases, targets, methods };
})();
if (typeof module !== "undefined") module.exports = suite;
