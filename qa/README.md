# CopyStory release QA

Skydive runs this playbook with the owner on the Mac. Use a fresh **TestFlight** run for **every approved installed Studio build after 34**, including a rebuild of the same marketing version. Use **App Store candidate** for a separate short smoke check of the exact distribution binary. **Preview diagnosis** helps reproduce issues early and gives no release credit. No workflow invokes the app or performs acceptance for you.

From the repository root, open the local checklist in Chrome.

```sh
open -a "Google Chrome" qa/index.html
```

Keep the directory together. No server, package install, sign-in, extension, clipboard read or upload is needed by the runner. GitHub's source viewer cannot run it.

**Prompt for Skydive**

> On this Mac, follow qa/README.md and qa/index.html for the actual installed CopyStory TestFlight build, keep my profile and permissions intact, use only synthetic fixtures and blank local documents, block anything needing approval, save the JSON privately and report build, counts, failures and blocked IDs.

## Studio acceptance for TestFlight 1.0.0 (35)

The build 35 reference is release commit `27de7dd1cbcb7d9efedf9868c07f820721154f48`, QA tree `f5278a0697f45e5e19743679cc36ce2b703d7667`. Its v2.2.0 runner has 78 beta IDs, including all 46 from the earlier review. Suite v3.0.0 added DRAG-BTEXT and DRAG-BURL and changed report validation. This v4.0.0 suite retires COPY-WEB: ordinary mixed rich clipboard items from native Mac apps also delivered text alone to ChatGPT, so mixed Copy Together in ChatGPT is outside the release acceptance matrix. Keep native and local rich Copy Together checks; use Paste All or Paste Next in ChatGPT. Start at **79 beta cases · 72 Pending · 7 Blocked · 0 Pass · 0 Fail**. Previous scores, including build 34 and earlier, are historical only. Never relabel or import an older report.

Enter the observed version, build, full lowercase TestFlight revision, macOS and profile fields before starting or resuming. Build 35 requires the exact version and revision above. For a later build verify its own approved release record independently. The runner checks entered values, cannot inspect the app and cannot authenticate an edited report. Reload and start fresh on any new build, reinstall, profile, baseline, channel or suite change. Resume only an unchanged session after rechecking identity and all approvals. A saved approval records a previous observation and grants no authority to repeat a trial.

Use only the approved installed binary during an authorized session. Do not run on build 34 or earlier, a build-zero package, a local review app or an unsigned archive. Match the running process to the approved path and version, source revision, channel and team first. Read the installed bundle directly if needed, replacing the path with the verified installation.

```sh
APP="<verified installed bundle path>"
plutil -p "$APP/Contents/Info.plist" | grep -E 'CFBundle(Identifier|ShortVersionString|Version)|CopyStory(BuildConfiguration|SourceRevision|SourceDirty|TestFlightBuild|AppReviewCandidateBuild)|ITSAppUsesNonExemptEncryption'
codesign -dv --verbose=4 "$APP" 2>&1 | grep -E '^(Identifier|TeamIdentifier)='
```

Expect com.copystory.app, team MBA354NC7J, TestFlight, clean, the expected release revision, beta marker true, encryption declaration false and no App Review marker. Confirm the update from TestFlight. Block on any mismatch. A larger number by itself does not establish provenance. Do not open another copy. Run BAND-06 with two extended displays, changing pointer location independently of keyboard focus. BAND-07 also requires a real camera notch and a clear menu row on both screens. Block missing hardware or unapproved changes. A simulator or single-screen pass cannot substitute.

| Fixture | Blank native rich TextEdit | Offline Chrome |
| --- | --- | --- |
| Tagged Alpha | DRAG-TEXT | DRAG-BTEXT · Alpha control then drop pad |
| Tagged example.invalid link | DRAG-URL | DRAG-BURL · URL control then drop pad |
| Tagged PNG A | DRAG-PNG · Finder control then visible image | DRAG-LOCAL · Finder control then [local PNG receiver](image-drop.html) |

Use the guard below before each drag. Compare list, grid and shelf independently within each case. Verify a **new** receipt each time. The pad checks exact plain text and, for links, a matching URI without navigation. Compare both PNG receipts for size and digest plus each delayed read. A match after five seconds alone only establishes repeatability. No automatic scoring. Block missing controls or unsafe setups. Fail observed mismatches under valid conditions. Score cancellation separately in DRAG-CANCEL.

All five remaining WEB/CODEX rows and DRAG-X and DRAG-CHATGPT start Blocked. Each needs fresh explicit approval covering that destination, synthetic content and automatic sync or upload before any interaction. Record confirmation per row. Require DRAG-LOCAL to pass before either external PNG trial. Use only new empty disposable drafts. Remove the trial content and discard without sending or posting. Keep failures reportable even if an unexpected incident occurs without approval.

The ten-case distribution smoke run remains separate. Production is copy-only. AppReviewCandidate has opt-in paste without the experimental batch.

- Before changing anything, compare the retained QA pin, shortcut, template values, favorite, PNG order, recording state, exclusions, login and Direct Paste choice to the agreed pre-update baseline. Never inspect unrelated clips. Block UPG-01 without evidence. No first-run reset or tutorial test.
- Use a blank, local, unsynced rich document and the local page. Create only tagged QA entries. The first yellow/coral tile is A, the striped purple tile is B. Mixed still uses A only. QA Order uses both. Prefer multiple tagged rows with a common prefix to exercise filters. Use existing synthetic history if exclusions prevent seeding. Never disable exclusions, override prompts or change permissions.
- Record original app layout, size, position, appearance and filters privately before the window tests. Restore them afterward. Group safe relaunch checks only when the same state is being tested. Block relaunch or app preference trials without approval. Observe macOS appearance, contrast and transparency as found. Block unsupported accessibility combinations instead of toggling settings.
- Use the body of a History row or card to drag a clip. The six dots move the panel. A local receiver check alone cannot establish cross-app delivery. For each drag, first confirm permission to replace the clipboard with the tagged Stale marker. With no other copy in progress, compare only the general pasteboard generation immediately before and after the drag. On a Mac with Swift already available, run the following read-only command by typing it, never by copying it between observations. Never inspect existing clipboard contents.

```sh
swift -e 'import AppKit; print(NSPasteboard.general.changeCount)'
```

  If the count changed unexpectedly, stop and do not paste unknown data. If unchanged and still known synthetic, manually paste the sentinel into the empty local input to verify it survived. A different generation under controlled conditions fails the clipboard check. Block ambiguous changes, unavailable generation checks and targets that cannot verify a type. No logging of clipboard contents. Esc must cancel before release. Never drag to Finder or another user document. Only DRAG-X and DRAG-CHATGPT permit an external drag with fresh destination-specific approval.
- Record performance in the runner's bands on comparable local profiles. Separate warm open, search, preview and layout latency. A synthetic benchmark cannot answer installed responsiveness. A wrong-window event, data loss or privacy incident ends the run immediately. Save only a sanitized partial report.

## Release checklist

- [ ] Identify the exact installed binary and intended capabilities. Compare a previous upgrade baseline before writing fixtures.
- [ ] Run the full checklist on this TestFlight build. Inspect actual destinations, including post-restart results. Save a local checkpoint before interruption.
- [ ] Investigate failures and explicitly review blocked coverage. Rerun fixes on the next installed build. Keep earlier outcomes separate.
- [ ] Run a new candidate smoke check on the exact approved distribution binary, including its paste policy. If unavailable, report the gate outstanding. No substitution, installation, submission or upload.
- [ ] Verify the local report and cleanup. Summarize only sanitized counts, affected IDs and reason categories. Release decisions stay with the owner.

## Before touching the clipboard

1. Check TestFlight and About or the installed bundle's Info.plist against the release record, including version, build, bundle ID and channel. TestFlight and Production share `com.copystory.app` and may share data. Check the running copy, avoid duplicate instances, and stop on a mismatch. Use only a preview with an isolated identity and sample store. For diagnosis record the preview's own numbers and mark absent live paths Blocked. Never launch a preview against the live store.
2. Use the existing profile. Observe baseline recording label, whether any exclusion exists, global binding and Direct Paste state. Leave onboarding, login, privacy, accessibility, clipboard permissions, shortcuts, retention and exclusions untouched. Never open Passwords. If a prompt appears, stop that case without granting access. Any change, including a temporary toggle, needs specific prior approval and restoration. No reinstall, reset, downgrade, store operations or modifying a backup.
3. Confirm the owner can spare the current clipboard and has space for harmless new history. Copies replace it. Never inspect, save or restore its old contents. Stop fixture writes if eviction, migration or loss of existing work is possible. Do not use real clips even as controls. No Clear History, permanent delete, Empty Trash or broad selection. Delete and recover only the uniquely identified fixtures created by that case.
4. Start a run with the observed version, build and macOS numbers. The tag identifies fresh markers and the generated tile. Download it locally for **Add PNG**. Use the exact Single and Mixed definitions on the page. Reuse only known QA templates with matching content, or create uniquely tagged ones when safe. Do not edit an unrelated or ambiguous entry. Preserve the agreed QA pin and templates across updates. Compare settings and surviving QA items before the next run, within the current retention policy. With no known baseline, block UPG-01.
5. Open a **new blank rich** TextEdit document and use the page's plain input and rich draft in Chrome. Optional external targets require a safe, already available unsent composer. Drafts may sync or upload attachments before sending. Without approval for that destination and content, block WEB or CODEX. Never sign in for a test, paste into the address bar, submit a search, send a message or touch existing drafts. Use only local controls if uncertain.

## Interpret the build and the profile

| Scope | What the source establishes | Exercise |
| --- | --- | --- |
| Bootstrap | Onboarding precedes recording. With no saved choice the production shortcut defaults to ⌥C, Direct Paste and login default off, confidential markers are respected and the exclusion list starts with Passwords. Saved bindings and choices take precedence. Development can start with the shortcut disabled. | RUN, KEY, UPG. Do not manufacture first launch. |
| Live History | Text, standalone HTTP(S) links, images, search, date ranges, pins, recoverable Trash, save text to Templates, manual copy. Text includes links. Image text is not OCR indexed. | HIS, KEY, TPL, LIFE |
| Live Templates | Search and favorites, saved text, variables and defaults, text first followed by up to four ordered PNGs. Copy together offers one rich item with a text fallback. Studio retains single-PNG compatibility from build 32 and a 10 MiB total PNG budget. | TPL, COPY |
| Channel-specific | The baseline Production configuration is copy-only. TestFlight can expose opt-in Direct Paste, subject to existing permission and focus. Check the actual candidate configuration each time. | DIR, STORE |
| Build 31 reference | Local preview of a selected clip, per-card copy, mixed form continuity, Paste Next, temporary continuation shortcut and experimental Paste All. The beta has a 10 MiB aggregate template image budget. Confirm the feature set on subsequent builds. | IMG, KEY, NEXT, ALL, LIFE |
| Future or unproven | Arbitrary text/image interleaving inside one template has no editor representation in either baseline. TPL-03 composes two templates. Legacy import is deferred. No guarantee of retaining the original destination field or of universal rich paste support. | Add cases with implementation. Do not infer a pass. |

The historical repository reference is [main at b4ad268](https://github.com/fromOkayToGreat/CopyStory/tree/b4ad268966e2273f67c95c55016a90cf644785d5). The separately audited TestFlight 31 source was `48cbc432ea9d8e6ee11bd24c6cde2d831b4d2e91`. Build-specific rows describe that source, without assuming its changes have landed on main. See [distribution and defaults](../Sources/CopyStory/AppDistribution.swift), [app model](../Sources/CopyStory/AppModel.swift), [template controls](../Sources/CopyStory/LibraryViews.swift), [pasteboard representations](../Sources/CopyStory/PlatformServices.swift) and [beta configuration](../Config/TestFlight.xcconfig).

**Studio privacy gate (unchanged from 31 and 32).** Any configured app exclusion pauses **all automatic external capture**, including from a non-excluded app. A foreground app cannot prove clipboard authorship. Expect “Capture paused by app exclusions” when otherwise ready. Test PRV-01, block fresh positive captures and dependent cases without safe fixtures, and continue independent manual checks. An explicit template action is not evidence of external recording. With no exclusions and Recording, run the positive captures and block PRV-01. Never remove or add an exclusion as setup. A locked/asleep label, unfinished onboarding, pause, full store or missing access confounds the negative check. Report it as Blocked, preserve the original baseline and diagnose separately. If a restart changes the state, start a separate run. Never infer a privacy pass from missing history alone.

## Score each trial

- **Pass** requires observing every expectation. **Fail** means an observed mismatch or safety incident. **Blocked** means a prerequisite was unavailable, permission was missing or the result was inconclusive. Select a reason for each Fail or Blocked. **Pending** means untested. Unsupported features in the verified configuration are Blocked. A missing feature promised for that configuration is a failure. No totals automatically grant acceptance.
- Use direct actions only with existing opt-in and access. Verify the actual intended blank window is frontmost before invoking CopyStory. It targets the app's current focus. Do not switch manually after a direct request, retry blindly or treat feedback as proof. Stop on wrong-window output, a privacy leak, unexpected data loss or an unsafe prompt. Save a partial report.
- Reset each trial with a clean target and Reset sequence or Back and reopen. Confirm Mixed starts at text and fill Test again. For Copy Together seed the stale marker **before** the action. Inspect the rendered content after ⌘V. For Paste All wait through the batch. For Paste Next inspect each advance. If the target does not support images, score only the exact text. Do not attempt mixed Copy Together in ChatGPT; the COPY-WEB case has been retired, not converted to a pass. An inline image and an attachment are distinct successful rich outcomes. MIME hints alone cannot establish visible delivery.
- **Regression focus** after relaunch in Chrome's rich target, Copy Together has previously delivered text alone while Paste All also delivered the image. Score the two paths separately. Text alone is a rich delivery gap, even if a supported fallback explains it. Compare the TextEdit control before attributing a cause. A stale marker is a different failure.
- Time performance by hand on the same Mac and comparable profile. Record the median band and investigate repeated slowdowns. The runner does not measure native timing.

## Local evidence and maintenance

**Save JSON** requests a browser download named `CopyStory-QA-<build>-<tag>.json`. Verify the downloaded report is outside Git and cloud sync, with expected suite version, channel, build, macOS, baseline categories, counts and case outcomes. Use the latest checkpoint to resume the same run on the same profile and suite. Unsaved state is in memory only. The browser may suffix repeated downloads. A new build always starts empty. Clear drafts and test fields and close the tab. Never commit run files, clipboard contents, screenshots, credentials, personal data or machine paths, even on a private branch.

[Cases](cases.js) are the single source for steps, expectations and smoke selection. Keep IDs stable, retire obsolete IDs and give materially different checks new IDs. Bump the suite version there for checklist or report changes. Use patch for clarifications, minor for additions and major for incompatible scoring or schema changes. Record the repository revision with the release record. Do not paste results into this playbook.

Run `node --test qa/runner.test.js` with Node 20+ for deterministic catalog, validation and export checks. The tests execute the scripts from both HTML entry points in Node with a minimal simulated DOM, in-memory downloads, synthetic drag data and an immediate timer. They do not exercise real browser rendering, OS events, file lifetime, actual delay or installed behavior. During authorized browser QA verify those separately and check start, export and resume. The browser runner needs no Node installation. Neither check performs native acceptance.

Existing synthetic evidence in [core tests](../Tests/CopyStoryCoreTests) covers filter intersections and dates (`HistoryStoreTests`), recovery (`TrashStoreTests`), variables and image order (`PromptLibraryTests`). [Platform tests](../Tests/CopyStoryPlatformTests) cover binding persistence (`ShortcutTests`), tab state (`SectionSearchTests`), representations (`PlatformServicesTests`), injected routing (`NativeSourceIntegrationTests`) and configuration (`ProductionConfigurationTests`). Build 31 adds exclusion admission checks in `HardeningTests` and mixed sequencing in `LibraryIntegrationTests` and `NativeSourceIntegrationTests`. Follow the [development checks](../CONTRIBUTING.md) for code changes. Never run native clipboard tests unattended.
