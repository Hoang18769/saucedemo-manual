# Test Plan — SauceDemo Testing Project (Manual + Automation)

## 1. Introduction

This test plan covers both manual black-box testing and Playwright automation of SauceDemo (https://www.saucedemo.com), a demo e-commerce web application. The project is built as a portfolio piece to demonstrate QA skills including test case design, black-box testing techniques, automation scripting with Playwright, defect documentation, and bug reporting across core e-commerce flows.

---

## 2. Scope

**In scope:**
- Login module
- Home Page module
- Cart module
- Checkout module

**Out of scope:**
- API testing
- Performance and load testing
- Accessibility testing
- Visual regression testing (noted where applicable in test cases)

---

## 3. Test Objectives

- Verify core e-commerce flows function correctly across all 6 user accounts
- Identify UI/UX defects, session bugs, and input validation gaps
- Document defects with severity, priority, detection method, and reproduction steps
- Demonstrate manual black-box testing techniques at entry level
- Demonstrate Playwright automation covering functional, security, and session test cases
- Expand test coverage beyond manual scope using automation-only test cases

---

## 4. Test Environment

**Manual Testing — Desktop:**
- OS: Windows 11
- Browser: Microsoft Edge 150.0.4078.13
- Viewport: Full screen and tablet (via DevTools)

**Manual Testing — Mobile:**
- Device: OnePlus Nord 3
- OS: Android 15
- Browser: Chrome 149.0.7827.197

**Automation:**
- Framework: Playwright 1.61.1
- Language: TypeScript (@types/node 26.1.0)
- Browsers: Chromium, Firefox, WebKit
- Execution: Local (headed/headless), CI-ready (retries: 2 on CI)
- Report: Playwright HTML Report

**Application URL:** https://www.saucedemo.com

**Test accounts (6):**
- standard_user
- locked_out_user
- problem_user
- performance_glitch_user
- error_user
- visual_user

All accounts use password: secret_sauce

---

## 5. Test Approach

### 5.1 Manual Testing
Testing is manual black-box, executed by a solo tester. Test cases are designed using the following techniques: Equivalence Partitioning, Boundary Value Analysis, Decision Table, Negative Testing, Error Guessing, State Transition, and Security Testing.

To keep the test suite concise and representative, similar user behaviors are consolidated into single rows using Equivalence Partitioning. Negative cases are selective — representative fail scenarios are included rather than exhaustive per-user repetition.

### 5.2 Automation Testing
Automation is implemented using Playwright with TypeScript and the Page Object Model (POM) pattern. Scripts cover all automatable manual test cases plus additional cases that are more efficiently validated through automation (security, boundary, session, and navigation cases).

Test cases are classified by Automation Status:

| Status | Description |
|---|---|
| Both | Test case executed manually and covered by automation script |
| Manual Only | Test case requires human judgment or physical device — not automated |
| Automation Only | Additional case added in automation scope, no manual execution |
| Skipped (Visual) | Excluded from automation — requires visual/image comparison |
| Skipped (Time-based) | Excluded from automation — requires extended wait time unsuitable for CI |

Expected-fail test cases (known bugs) are annotated with `test.fail()` in Playwright to distinguish intentional failures from regressions.

### 5.3 Attachment Convention
- Screenshot: static or visual bugs
- Screen recording: bugs requiring interaction to reproduce
- Playwright trace/screenshot: automation-detected bugs
- Files named by Bug ID and stored in /attachments

---

## 6. Test Case Structure

Test cases are documented in `test-cases/` per module. Each module covers manual cases and automation-only extensions. Automation Status is tracked per case. For full breakdown see test-cases/ and test-summary.md.

| Module | Manual TC | Automation Only | Total Unique TC |
|---|---|---|---|
| Login | 20 | 10 | 30 |
| Home Page | 20 | 10 | 30 |
| Cart | 12 | 4 | 16 |
| Checkout | 15 | 0 | 15 |
| **Total** | **67** | **24** | **91** |

Automation Status classification:

| Status | Description |
|---|---|
| Both | Manual + automated |
| Automation Only | Script only, no manual steps |
| Manual Only | Human judgment required |
| Skipped (Visual) | Requires visual comparison tool |
| Skipped (Time-based) | Impractical wait time for CI |

---

## 7. Entry Criteria

- All test cases documented across 4 modules
- Test environment accessible and stable
- All 6 user accounts verified as functional
- Browser versions confirmed on desktop and mobile
- Playwright environment installed and configured
- All automation scripts reviewed prior to execution

---

## 8. Exit Criteria

- All manual test cases executed
- All automation scripts executed across 3 browsers
- All defects logged with severity, priority, detection method, and test script reference where applicable
- No open High severity bugs left undocumented
- Bugs confirmed as demo site limitations marked as By Design
- Playwright HTML report generated and reviewed
- Test Summary Report completed

---

## 9. Deliverables

- Test Cases: 4 modules — see test-cases/
- Bug Report: see bug-report/
- Attachments: screenshots and screen recordings — see attachments/
- Playwright HTML Report: see playwright-report/
- Test Summary Report: see test-summary.md

---

## 10. Risks and Mitigations

- **SauceDemo is a public demo site with no fix cycle** — bugs are logged and tracked but not expected to be resolved. Limitations confirmed as intentional are marked By Design.
- **Some user accounts exhibit intentional UI defects by design** (problem_user, visual_user, error_user) — these are documented with By Design status and noted in bug report.
- **Visual bugs cannot be covered by automation** — TC-HP-018, TC-HP-019, TC-CP-011, TC-CP-012 require manual visual inspection and are marked Skipped (Visual) in automation.
- **Time-based tests are excluded from automation** — TC-CP-010 (30-minute inactivity) is impractical for CI/CD pipelines and is marked Skipped (Time-based).
- **Video attachments may be large** — files exceeding 50MB will be hosted externally and linked in the bug report.
- **Demo site may change without notice** — automation selectors use data-test attributes where available to minimize selector brittleness.