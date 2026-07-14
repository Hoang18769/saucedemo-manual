# SauceDemo Testing Project

![Playwright](https://img.shields.io/badge/Playwright-1.61.1-green)
![TypeScript](https://img.shields.io/badge/TypeScript-blue)
![Test Cases](https://img.shields.io/badge/Test%20Cases-91-blue)
![Automation Runs](https://img.shields.io/badge/Automation%20Runs-243-blue)
![Bugs](https://img.shields.io/badge/Bugs-15-red)

## Overview

QA portfolio project targeting https://www.saucedemo.com — a demo e-commerce site with 6 built-in user accounts designed to simulate different application behaviors. Combines manual black-box testing with Playwright automation to demonstrate end-to-end QA workflow including test case design, automation scripting, bug reporting, and defect documentation.

---

## Project Structure

```
.github/                      ← GitHub Actions (CI/CD)
attachments/                  ← Screenshots and screen recordings named by Bug ID
bug-report/                   ← Bug report CSV
data/                         ← Automation test data (testData.ts)
pages/                        ← Page Object Model
  LoginPage.ts
  HomePage.ts
  CartPage.ts
  CheckoutPage.ts
tests/                        ← Playwright spec files
  login.spec.ts
  homepage.spec.ts
  cart.spec.ts
  checkout.spec.ts
test-cases/                   ← Manual test case CSVs by module
playwright-report/            ← HTML report (open index.html locally)
playwright.config.ts
test-plan.md
README.md
```

---

## Test Coverage

**91 unique test cases** across 4 modules:

| Module | Manual | Auto Only | Total | Automated |
|---|---|---|---|---|
| Login | 20 | 10 | 30 | 30 |
| Home Page | 20 | 10 | 30 | 26 |
| Cart | 12 | 4 | 16 | 12 |
| Checkout | 15 | 0 | 15 | 13 |
| **Total** | **67** | **24** | **91** | **81** |

Automation runs: **81 TC × 3 browsers (Chromium, Firefox, WebKit) = 243 runs**

Black-box techniques applied: Equivalence Partitioning, Boundary Value Analysis, Decision Table, Negative Testing, Error Guessing, State Transition, Security Testing.

---

## Key Findings

15 bugs logged across all modules (11 New, 4 By Design).
Detected by: Manual only (6), Playwright only (0), Both (9).

**Notable bugs:**
- **BUG-015** — Purchase flow completes with empty cart, no validation or error shown
- **BUG-001** — No account lockout mechanism after repeated failed login attempts
- **BUG-009** — Add to Cart and sorting filter unresponsive under problem_user profile
- **BUG-008** — Distorted UI layout and misaligned buttons under visual_user profile

4 bugs marked By Design (BUG-008, BUG-009, BUG-013, BUG-014) — intentional behaviors of the demo site's restricted user profiles and simplified checkout flow, documented for completeness.

---

## Tools & Environment

**Manual:**
- Desktop: Windows 11 / Microsoft Edge 150.0.4078.13 (full screen + tablet via DevTools)
- Mobile: Android 15 / OnePlus Nord 3 / Chrome 149.0.7827.197
- Screen recording: Windows built-in recorder

**Automation:**
- Playwright 1.61.1 + TypeScript
- Page Object Model pattern
- Browsers: Chromium, Firefox, WebKit
- Report: Playwright HTML Report

**Documentation:** Google Sheets / CSV

---

## How to Run Automation

```bash
npm install
npx playwright test                        # Run all tests (headless)
npx playwright test --headed               # Run with browser visible
npx playwright test tests/login.spec.ts    # Run single module
npx playwright show-report                 # Open HTML report
```

---

## How to Navigate

Start with `test-plan.md` for full scope, approach, and automation strategy. Review test cases by module in `test-cases/`. Cross-reference any Fail result with the bug report using the Linked TC ID column. Attachments are named by Bug ID for direct reference. To view automation results, download `playwright-report/` and open `index.html` locally.