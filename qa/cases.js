// Stable IDs are the join key for local reports. Retire IDs instead of recycling them.
"use strict";
const suite = (() => {
  const version = "4.0.0";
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
  section = "Pointer and menu bar";
  add("BAND-01", "Reveal is a separate opt-in",
    "Record Reveal in menu bar center and Direct Paste before testing. Both default off on a new profile. Saved choices should survive the update. With approval, check off then on in Preferences, the status menu and History options. Keep Direct Paste unchanged.",
    "All three controls agree. Off prevents hover. No request for Screen Recording or Accessibility. Stop on any prompt. Restore the original setting after all band checks.");
  add("BAND-06", "Open on the display under the pointer",
    "Use two real extended displays with distinct desktops. With a blank local document focused on display A, move the pointer to B without clicking and use the saved History shortcut. Set a tagged query and selection. Move back to A without clicking and invoke again. Repeat on the same display. Reverse the starting displays. Block without two screens.",
    "One panel opens on B, moves to A with its query and selection intact, then closes on the same screen. Keyboard focus on the other display never determines the destination. No paste.");
  add("BAND-07", "Check both sides of the camera",
    "Require a physical camera notch and an extended external display. With approved Reveal enabled and a clear menu row, dwell on the left and right of the notch separately without clicking. No simulation or resolution changes. Inspect search, grip, actions and the neighboring menus. Move to the clear center on the external screen, dwell again and reverse. Block without eligible displays.",
    "One non-key peek follows each dwell. Search and grip sit in the menu row clear of the camera. Actions fit across the gap or below. No control under the camera, overlap with system items, duplicate or stale peek.");
  add("BAND-02", "Peek without taking focus",
    "On one unnotched screen with a clear menu center and Reveal on, focus a blank local document. Cross the center quickly, then return and pause halfway down the bar for one second. Move into History, then away. Repeat five times.",
    "Quick crossing has no effect. Each dwell opens one interactive header at menu height. Document keeps focus. Moving into cards keeps the peek open. Leaving closes it without changing the previous layout.");
  add("BAND-03", "Engage and return",
    "Click the search field on a peek and type the QA tag. Move away, press Esc twice, then open History normally. Repeat with Reveal turned off during a peek if safe.",
    "The query stays in History after departure. Esc clears then closes. Explicit open restores the previous frame. Disabling Reveal ends a passive peek.");
  add("BAND-04", "Menus and busy centers",
    "Open and dismiss a harmless menu without choosing a command. Check controls beside a peek. With a long-menu local fixture, test a crowded center and switch to it from a peek.",
    "Menus stay usable. No peek over menus or status items. An unsafe peek withdraws. A docked shelf can still open below the bar. Block if no safe fixture exists.");
  add("BAND-05", "Unsupported display fallback",
    "Use only conditions already present. Check a hidden bar, unverified menu gap, increased contrast or reduced transparency. Do not change hardware, permissions or system preferences.",
    "No menu-height reveal on ineligible displays. The explicit shelf stays below the bar. Mark Blocked if no such condition is available. A notch or second monitor alone is eligible. Restore the original Reveal setting.");
  section = "Browser drag";
  for (const [id, marker, expected] of [
    ["DRAG-BTEXT", "Alpha", "exact text only"],
    ["DRAG-BURL", "URL", "exact URL as both plain text and a single URI"],
  ]) {
    add(id, marker + " to local Chrome",
      "Apply the clipboard guard. Drag the matching control onto the local drop pad first. Then drag the tagged " + marker + " from the History body in list, grid and shelf, avoiding controls. Never navigate. Block if the control fails.",
      "Each receipt confirms " + expected + " without a file. No duplicate, paste, navigation, source mutation or clipboard change. Score independently of TextEdit.");
  }
  add("DRAG-LOCAL", "One PNG after a delayed Chrome read",
    "Use the playbook guard and the local image drop page. Drop a tagged synthetic PNG from Finder as a control. Then drag the same image from the History body in list, grid and shelf, away from buttons and grip. Hold through lift. Wait five seconds per drop.",
    "One PNG per drop with matching bytes and SHA-256, readable immediately and after the delay. The original clip and clipboard remain unchanged. Block if the control fails.");
  for (const [id, site] of [["DRAG-X", "X"], ["DRAG-CHATGPT", "ChatGPT"]]) {
    add(id, "Optional PNG attachment in " + site,
      "Blocked by default. Require new explicit approval for " + site + " and the synthetic PNG, including automatic upload. After DRAG-LOCAL passes, use only a new blank unsent Chrome draft there. Drag the tagged History image by its body once. Inspect the result, remove the attachment and discard the trial. Never send or post.",
      "Exactly one correct image preview, no extra text, path, duplicate, paste or new History item. Clipboard stays unchanged. Confirm removal. Stop on any unexpected effect.");
  }
  section = "Recording and privacy";
  add("PRV-01", "Exclusions fail closed globally",
    "Studio TestFlight and confirmed equivalent builds. With any existing exclusion, awake, onboarded and otherwise recording, check status. From a non-excluded app copy the exclusion marker, then the tile. Wait 3 s after each and check History with filters cleared. Never open the excluded app.",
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
    "QA Start Test then one tile. Studio retains the mixed form and manual copies do not advance Paste Next. Back exits. No automatic insertions.");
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
    ["WEB", "Chrome · ChatGPT approved unsent rich composer", true],
    ["CODEX", "Codex · optional blank unsent draft", false],
  ];
  const methods = [
    ["COPY", "Copy Together", "Copy Stale first. In Mixed choose Copy Together once. Deliberately focus the empty target and press ⌘V once."],
    ["ALL", "Paste All", "Focus the empty target first. Open CopyStory from there, choose Mixed and click Paste All once. Wait for the entire batch. No refocus or ⌘V."],
    ["NEXT", "Paste Next", "Focus the empty target first. Open Mixed and click Paste Next 1/2. Verify text alone. Reopen from the same app and click 2/2 once. No refocus or ⌘V."],
  ];
  for (const [target, name, rich] of targets) {
    for (const [method, action, instruction] of methods) {
      // COPY-WEB retired: ChatGPT may discard images in combined rich clipboard items.
      if (method === "COPY" && target === "WEB") continue;
      add(method + "-" + target, action + " · " + name,
        (["WEB","CODEX"].includes(target) ? "Blocked by default. Require separate approval for this destination and content, even unsent. " : "") + "Fresh trial with Test. " + instruction,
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
  section = "Studio · installed build";
  add("WIN-01", "Move and restore the floating panel",
    "Note the initial layout, size and position. In History drag the six dots away from the top, resize to a recognizable safe frame, dismiss and reopen with the saved shortcut. With no drafts and approval to quit, relaunch the same installed copy.",
    "One panel returns on the same display at the last size and position after both operations. The grip moves the window without selecting or copying a clip. Restore the original frame at cleanup.");
  add("WIN-02", "Top edge and downward release",
    "With tagged History results selected, drag the dots to the usable top edge. Retreat before release once, then repeat and release on the snap hint. Pull the shelf grip down more than 28 points and release.",
    "Retreat cancels snapping. Release at top gives one accessible row below system UI. Pulling down restores the pre-snap frame, query, layout and selection.");
  add("WIN-03", "Keyboard shelf and persistence",
    "From History press ⌘3, dismiss, reopen and check shelf state. With safe quit approval relaunch, return to History, focus a tagged result, use ← and →, then ⌘3. Try the toolbar toggle twice too.",
    "Shelf returns across reopen and relaunch. With result focus, arrows move one clip and keep it in view. Both restore paths recover the floating frame. Arrows in search edit the caret.");
  add("WIN-04", "Trackpad shelf",
    "With enough known QA results for overflow, snap and scroll horizontally and vertically with two fingers. Reverse to the start, select another QA card, then unsnap.",
    "Both gestures traverse the horizontal row without a drag, deletion or paste. First and last items remain reachable. Selection follows the same clip back.");
  add("VIEW-01", "List and grid keep context",
    "Filter History to tagged QA text with Today and a source filter, select a non-first match, press ⌘2 then ⌘1, and repeat by toolbar. Resize across a column boundary. Exercise arrows, ⌘I, Esc and explicit ⌘C into the local plain target.",
    "Same intersection, query, visible selection and exact copied text. Grid arrows track the layout, preview closes independently, no stale result. Clear only trial filters.");
  add("VIEW-02", "Templates keep their own search",
    "Search tagged Templates, select a non-first QA match, alternate list and grid, then change sections twice. Check the History search separately.",
    "Query and selected entry survive layout changes. Section searches stay separate. Return opens the intended QA entry without sending anything.");
  for (const mode of ["System", "Light", "Dark", "Glass"]) {
    add("LOOK-" + mode.toUpperCase(), mode + " appearance and relaunch",
      "Note the starting appearance. Select " + mode + " via the panel menu, verify Preferences → General, reopen and safely quit/relaunch with approval. Inspect list, grid, shelf, selected row, metadata, editor, focus and a dropdown over two local synthetic backgrounds.",
      "Selection persists. " + (mode === "Glass" ? "Glass follows macOS with readable contrast, solid fallback under accessibility overrides." :
        mode === "System" ? "Solid interface follows current macOS appearance." : "Solid " + mode + " remains an app-only override.") +
        " No clipped labels, doubled outlines, lost input or unreadable controls. Restore original app setting.");
  }
  for (const [id, setting] of [["RT", "Reduce Transparency"], ["IC", "Increase Contrast"]]) {
    add("ACCESS-" + id, setting + " fallback",
      "Only on a profile already using " + setting + " or under separate explicit owner approval. Select Glass and inspect text, grip, selection and focus over a busy local QA tile. Never adjust macOS settings as test setup.",
      "Glass remains selected and renders solid with legible text and visible focus. Block when the condition cannot be verified. Restore the app appearance.");
  }
  add("FILL-01", "Linked fields and dropdowns",
    "In a new tagged template start with Hello Seed, tone Calm. Select Seed → ⇧⌘F, name it name. Make Calm a tone dropdown with Calm and Bold, default Calm. Append a space and Insert again for name. Save, reopen and inspect raw syntax.",
    "Defaults render Hello Seed, tone Calm Seed. Both name occurrences use one field. Two choices survive reopening. No duplicate controls.");
  add("FILL-02", "Temporary values and keyboard editing",
    "Use FILL-01. Tab and Shift-Tab through fields, set name to Café, choose Bold with arrows, inspect preview and use explicit Copy into the local plain input. Reset, reopen, then edit the saved defaults in a draft and cancel that edit.",
    "Exact Hello Café, tone Bold Café once. Reset and reopen recover Seed and Calm. Cancel keeps both linked references and saved defaults.");
  add("FILL-03", "Required value and ordered images",
    "Create a separate tagged QA Order template with QA Order {{name}}, empty name default, and tiles A then B. Save. Verify output disabled while empty, fill Test, copy parts into a new local rich TextEdit document and compare Copy Together in a second document.",
    "QA Order Test, A then B exactly once per trial. No literal placeholder, missing or swapped image. Manual actions leave direct progress untouched.");
  for (const action of ["Next", "All"]) {
    add("ORDER-" + action.toUpperCase(), "Ordered Paste " + action,
      "Only with existing opt-in and permission. From a fresh blank local rich TextEdit document open QA Order, fill Test and reset progress. " +
      (action === "Next" ? "Request each numbered part individually from the same target and inspect each advance." : "Request Paste All once and wait without changing focus."),
      "QA Order Test, A then B once each in the intended document. Sequence finishes, no extra output or send.");
  }
  section = "Typed drag · local only";
  for (const [type, expected] of [["TEXT", "full Alpha text"], ["URL", "exact URL with a link representation"]]) {
    add("DRAG-" + type, type + " to a rich document",
      "Use the clipboard guard in the playbook. First drag the same synthetic selection from a separate local rich TextEdit source with the expected representation as a control. Block if unsupported. Deliberately drag only the tagged " + type + " History clip by its body from list, grid and shelf into separate empty local rich documents. Avoid the six dots and buttons. Move at least six points while held. Distinguish no lift, rejected target and incorrect delivery. Inspect the actual result. Never follow a link. Check general clipboard after each drop.",
      "Each drop copies one " + expected + ". Source remains, no extra paste, no new History item, unchanged clipboard generation and sentinel. Block unsupported representations.");
  }
  add("DRAG-PNG", "PNG to local rich TextEdit",
    "Use the clipboard guard. First drag the tagged PNG file from Finder into a blank, unsynced local rich TextEdit document. Record inline image, attachment icon, filename or rejected drop. In fresh documents drag the same History image from the body in list, grid and shelf. Avoid buttons and the six dots. Move at least six points, hold through lift, then release in the document. Record no lift, rejection or actual content for each attempt.",
    "One visible matching image per drop, including a rendered image attachment. An icon alone, a filename or caption alone, a duplicate or no image fails. Block if the control cannot render the image. Source, clipboard generation and sentinel stay unchanged.");
  add("DRAG-CANCEL", "Cancel a lifted item",
    "Use the same guard. Start a tagged PNG drag, wait for lift, press Esc before dropping, then release. Repeat from the shelf. Try a quick release before lift, then retry the PNG drop. Compare a simple click and a two-finger scroll.",
    "No insertion, mutation, duplicate, deletion, stuck drag or paste. General clipboard generation and sentinel stay unchanged. The next intentional drop works.");
  add("PERF-03", "Studio interaction under load",
    "In solid and Glass separately time five list → grid → shelf → restore cycles with the same tagged image results. Scroll each layout, type a final search quickly and inspect the last match. Record the slower median band.",
    "Responsive scrolling and final query, no missing tiles, stale selection or accumulating stalls. Investigate repeated delays above 2 s and differences from the same-Mac baseline.");
  section = "Release checks";
  add("STORE-01", "Check distribution policy",
    "On the exact candidate compare exposed actions against the approved configuration. For copy-only Production try Return on a QA row or ⌘Return on Single, then manual ⌘V. If explicitly shipping direct support, focus the empty local input, open Single, fill Test and use ⌘Return with existing access.",
    "Copy-only omits Direct Paste permission and batch UI and writes only on explicit copy actions. Approved Direct Paste inserts QA End Test exactly once. Block if policy is unknown.", true, true);
  add("END-01", "Leave the profile intact",
    "Clear only your test fields and drafts, close disposable documents, exit mixed mode and compare settings with the start. Keep approved QA baselines for the next update. Save JSON outside the repository.",
    "No message, search, unapproved upload, profile change or user data removal. Report any incident immediately. No real content in the report.", true);
  return { version, cases, targets, methods };
})();
if (typeof module !== "undefined") module.exports = suite;
