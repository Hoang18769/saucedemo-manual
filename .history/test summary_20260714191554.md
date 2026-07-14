# Test Summary Report — SauceDemo Testing Project

## 1. Project Overview

**Application:** SauceDemo (https://www.saucedemo.com)  
**Testing Type:** Manual Black-Box + Playwright Automation  
**Tester:** Huynh Huy Hoang  
**Execution Period:** 2026  
**Report Date:** July 2026  

---

## 2. Test Execution Summary

### Manual Testing

| Module    | Total TC | Pass   | Fail   |
|-----------|----------|--------|--------|
| Login     | 20       | 18     | 2      |
| Home Page | 20       | 14     | 6      |
| Cart      | 12       | 10     | 2      |
| Checkout  | 15       | 10     | 5      |
| **Total** | **67**   | **52** | **15** |

> Note: 15 Fail results include 4 By Design cases (BUG-008, BUG-009, BUG-013, BUG-014) — intentional behaviors of the demo site.

---

### Automation Testing

| Module    | TC Automated | Browsers | Total Runs | Pass    | Fail  |
|-----------|--------------|----------|------------|---------|-------|
| Login     | 30           | 3        | 90         | 90      | 0     |
| Home Page | 26           | 3        | 78         | 72      | 6     |
| Cart      | 12           | 3        | 36         | 36      | 0     |
| Checkout  | 13           | 3        | 39         | 39      | 0     |
| **Total** | **81**       | **3**    | **243**    | **237** | **6** |

> Note: 6 failures = TC-HP-001 and TC-HP-020 × 3 browsers — known bugs documented in bug report (BUG-003, BUG-009), no test.fail() annotation applied. No unexpected regressions detected.

**Expected-fail test cases — annotated with test.fail():**

| TC          | Bug     | Description                                         |
|-------------|---------|-----------------------------------------------------|
| TC-LP-015   | BUG-001 | No account lockout after 5 failed attempts          |
| TC-LP-020   | BUG-002 | Back button after login redirects to login page     |
| TC-HP-008   | BUG-005 | Sort resets after page refresh                      |
| TC-CP-006   | BUG-010 | Empty cart state message not displayed              |
| TC-CKO-004  | BUG-011 | Accepts invalid checkout inputs without error       |
| TC-CKO-007  | BUG-012 | Shipment serial number static across orders         |
| TC-CKO-015  | BUG-015 | Purchase completes with empty cart                  |

---

## 3. Bug Summary

**Total bugs logged: 15**

| Severity   | Count |
|------------|-------|
| High       | 6     |
| Medium     | 6     |
| Low        | 3     |

| Status     | Count |
|------------|-------|
| New        | 11    |
| By Design  | 4     |

| Detection Method           | Count |
|----------------------------|-------|
| Both (Manual + Playwright) | 9     |
| Manual Only                | 6     |
| Playwright Only            | 0     |

### Bug List

| Bug ID  | Module    | Title                                                | Severity | Status    |
|---------|-----------|------------------------------------------------------|----------|-----------|
| BUG-001 | Login     | Account not locked out after multiple failed attempts | High     | New       |
| BUG-002 | Login     | Back button after login redirects to login page      | Medium   | New       |
| BUG-003 | Home Page | Incorrect product name format                        | Low      | New       |
| BUG-004 | Home Page | Unknown syntax in product description                | Low      | New       |
| BUG-005 | Home Page | Sorting resets to default after page refresh         | Medium   | New       |
| BUG-006 | Home Page | All Items menu item is unresponsive                  | Low      | New       |
| BUG-007 | Home Page | Incorrect product images displayed                   | Medium   | New       |
| BUG-008 | Home Page | Distorted UI layout — visual_user                    | High     | By Design |
| BUG-009 | Home Page | Sorting and buttons unresponsive — problem_user      | High     | By Design |
| BUG-010 | Cart      | Empty cart state message not displayed               | Low      | New       |
| BUG-011 | Checkout  | Accepts invalid inputs without error                 | Medium   | New       |
| BUG-012 | Checkout  | Shipment serial number static across orders          | Medium   | New       |
| BUG-013 | Checkout  | Missing delivery address input field                 | Medium   | By Design |
| BUG-014 | Checkout  | Missing payment method options                       | Medium   | By Design |
| BUG-015 | Checkout  | Purchase completes with empty cart                   | High     | New       |

---

## 4. Coverage Summary

| Category                 | Count |
|--------------------------|-------|
| Total unique TC          | 91    |
| Manual TC                | 67    |
| Automation TC            | 81    |
| Automation Only TC       | 24    |
| Skipped (Visual)         | 5     |
| Skipped (Time-based)     | 1     |
| Manual Only              | 4     |

**Automation coverage of manual scope:** 57/67 manual TC automated = **85%**

---

## 5. Quality Assessment

| Module    | Status                  | Notes                                                                        |
|-----------|-------------------------|------------------------------------------------------------------------------|
| Login     | ⚠️ Needs attention      | No lockout mechanism (security risk). Back button session issue.             |
| Home Page | ⚠️ Needs attention      | Sorting persistence bug. Image/naming issues. 2 profiles with By Design defects. |
| Cart      | ✅ Mostly stable         | Empty state message missing — low severity, no functional impact.            |
| Checkout  | ❌ Critical issues       | Empty cart purchase allowed. Invalid input accepted. Static shipment serial. |

---

## 6. Recommendation

**Go / No-Go: NO-GO for production**

> SauceDemo is a demo site with intentional defects — this recommendation is for demonstration purposes only.

**Blockers — must fix before release:**
- **BUG-015** — Empty cart purchase completes without validation: critical logic error, revenue and data integrity risk
- **BUG-001** — No account lockout: security vulnerability, brute-force attack risk
- **BUG-011** — Invalid checkout inputs accepted without error: data quality risk

**Recommended to fix — non-blocking:**
- BUG-002 (session), BUG-005 (UX), BUG-006 (navigation), BUG-007 (content), BUG-012 (order tracking)

**Acceptable as known limitations:**
- BUG-003, BUG-004, BUG-010 — low severity, no functional impact
- BUG-008, BUG-009, BUG-013, BUG-014 — By Design, intentional demo site behavior