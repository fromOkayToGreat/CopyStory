# CopyStory release QA

Skydive runs this playbook with the owner on the Mac. Use a fresh **TestFlight** run for **every installed build**, including a rebuild of the same marketing version. Use **App Store candidate** for a separate short smoke check of the exact distribution binary. **Preview diagnosis** helps reproduce issues early and gives no release credit. No workflow invokes the app or performs acceptance for you.

From the repository root, open the local checklist in Chrome.

```sh
open -a "Google Chrome" qa/index.html
```

Keep the directory together. No server, package install, sign-in, extension, clipboard read or upload is needed by the runner. GitHub's source viewer cannot run it.

**Prompt for Skydive**

> On this Mac, follow qa/README.md and qa/index.html for the actual installed CopyStory TestFlight build, keep my profile and permissions intact, use only safe QA fixtures and empty unsent drafts, block anything needing approval, save the JSON privately and report build, counts, failures and blocked IDs.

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
| Live Templates | Search and favorites, saved text, variables and defaults, text first followed by up to four ordered PNGs (4 MiB combined at the repository baseline). Copy together offers one rich item with a text fallback. The repository baseline also has Copy next. | TPL, COPY |
| Channel-specific | The baseline Production configuration is copy-only. TestFlight can expose opt-in Direct Paste, subject to existing permission and focus. Check the actual candidate configuration each time. | DIR, STORE |
| Build 31 reference | Local preview of a selected clip, per-card copy, mixed form continuity, Paste Next, temporary continuation shortcut and experimental Paste All. The beta has a 10 MiB aggregate template image budget. Confirm the feature set on subsequent builds. | IMG, KEY, NEXT, ALL, LIFE |
| Future or unproven | Arbitrary text/image interleaving inside one template has no editor representation in either baseline. TPL-03 composes two templates. Legacy import is deferred. No guarantee of retaining the original destination field or of universal rich paste support. | Add cases with implementation. Do not infer a pass. |

The repository reference is [main at b4ad268](https://github.com/fromOkayToGreat/CopyStory/tree/b4ad268966e2273f67c95c55016a90cf644785d5). The separately audited TestFlight 31 source was `48cbc432ea9d8e6ee11bd24c6cde2d831b4d2e91`. Build-specific rows describe that source, without assuming its changes have landed on main. See [distribution and defaults](../Sources/CopyStory/AppDistribution.swift), [app model](../Sources/CopyStory/AppModel.swift), [template controls](../Sources/CopyStory/LibraryViews.swift), [pasteboard representations](../Sources/CopyStory/PlatformServices.swift) and [beta configuration](../Config/TestFlight.xcconfig).

**Build 31 privacy gate.** Any configured app exclusion pauses **all automatic external capture**, including from a non-excluded app. A foreground app cannot prove clipboard authorship. Expect “Capture paused by app exclusions” when otherwise ready. Test PRV-01, block fresh positive captures and dependent cases without safe fixtures, and continue independent manual checks. An explicit template action is not evidence of external recording. With no exclusions and Recording, run the positive captures and block PRV-01. Never remove or add an exclusion as setup. A locked/asleep label, unfinished onboarding, pause, full store or missing access confounds the negative check. Report it as Blocked, preserve the original baseline and diagnose separately. If a restart changes the state, start a separate run. Never infer a privacy pass from missing history alone.

## Score each trial

- **Pass** requires observing every expectation. **Fail** means an observed mismatch or safety incident. **Blocked** means a prerequisite was unavailable, permission was missing or the result was inconclusive. Select a reason for each Fail or Blocked. **Pending** means untested. Unsupported features in the verified configuration are Blocked. A missing feature promised for that configuration is a failure. No totals automatically grant acceptance.
- Use direct actions only with existing opt-in and access. Verify the actual intended blank window is frontmost before invoking CopyStory. It targets the app's current focus. Do not switch manually after a direct request, retry blindly or treat feedback as proof. Stop on wrong-window output, a privacy leak, unexpected data loss or an unsafe prompt. Save a partial report.
- Reset each trial with a clean target and Reset sequence or Back and reopen. Confirm Mixed starts at text and fill Test again. For Copy Together seed the stale marker **before** the action. Inspect the rendered content after ⌘V. For Paste All wait through the batch. For Paste Next inspect each advance. If the target does not support images, score only the exact text. An inline image and an attachment are distinct successful rich outcomes. MIME hints alone cannot establish visible delivery.
- **Regression focus** after relaunch in Chrome's rich target, Copy Together has previously delivered text alone while Paste All also delivered the image. Score the two paths separately. Text alone is a rich delivery gap, even if a supported fallback explains it. Compare the TextEdit control before attributing a cause. A stale marker is a different failure.
- Time performance by hand on the same Mac and comparable profile. Record the median band and investigate repeated slowdowns. The runner does not measure native timing.

## Local evidence and maintenance

**Save JSON** requests a browser download named `CopyStory-QA-<build>-<tag>.json`. Verify the downloaded report is outside Git and cloud sync, with expected suite version, channel, build, macOS, baseline categories, counts and case outcomes. Use the latest checkpoint to resume the same run on the same profile and suite. Unsaved state is in memory only. The browser may suffix repeated downloads. A new build always starts empty. Clear drafts and test fields and close the tab. Never commit run files, clipboard contents, screenshots, credentials, personal data or machine paths, even on a private branch.

[Cases](cases.js) are the single source for steps, expectations and smoke selection. Keep IDs stable, retire obsolete IDs and give materially different checks new IDs. Bump the suite version there for checklist or report changes. Use patch for clarifications, minor for additions and major for incompatible scoring or schema changes. Record the repository revision with the release record. Do not paste results into this playbook.

Run `node --test qa/runner.test.js` with Node 20+ for deterministic catalog and export checks. Open the HTML file and exercise start, result validation, export and resume after UI changes. The browser runner needs no Node installation. Neither check performs native acceptance.

Existing synthetic evidence in [core tests](../Tests/CopyStoryCoreTests) covers filter intersections and dates (`HistoryStoreTests`), recovery (`TrashStoreTests`), variables and image order (`PromptLibraryTests`). [Platform tests](../Tests/CopyStoryPlatformTests) cover binding persistence (`ShortcutTests`), tab state (`SectionSearchTests`), representations (`PlatformServicesTests`), injected routing (`NativeSourceIntegrationTests`) and configuration (`ProductionConfigurationTests`). Build 31 adds exclusion admission checks in `HardeningTests` and mixed sequencing in `LibraryIntegrationTests` and `NativeSourceIntegrationTests`. Follow the [development checks](../CONTRIBUTING.md) for code changes. Never run native clipboard tests unattended.
