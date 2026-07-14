# SauceDemo Manual Testing Project

## Overview
Manual QA portfolio project targeting https://www.saucedemo.com — a demo 
e-commerce site with 6 built-in user accounts designed to simulate different 
application behaviors. Built to demonstrate entry-level manual testing skills 
including test case design, bug reporting, and defect documentation.

## Project Structure
- test-plan.md
- test-cases/ — Login, Home Page, Cart, Checkout
- bug-report/
- attachments/ — screenshots and screen recordings named by Bug ID
- test-summary.md (pending)

## Test Coverage
67 test cases across 4 modules: Login (20), Home Page (20), Cart (12), 
Checkout (15). Cases use Equivalence Partitioning to consolidate similar 
user behaviors into single rows. Negative cases are selective and 
representative, not exhaustive per user account.

## Key Findings
15 bugs logged across all modules (12 New, 3 By Design).
- Critical flow: purchase completes with empty cart (BUG-016)
- Session/security: back button bypasses login redirect (BUG-002)
- User-specific: problem_user, visual_user, error_user exhibit intentional 
  UI defects by site design — noted and documented, not blocked

## Tools & Environment
- Desktop: Windows 11 / Microsoft Edge 150.0.4078.13 (full screen + tablet viewport via DevTools)
- Mobile: Android 15 / OnePlus Nord 3 / Chrome 149.0.7827.197
- Screen recording: Windows built-in recorder
- Documentation: Google Sheets / CSV

## How to Navigate
Start with test-plan.md for scope and approach, then review test cases by 
module. Cross-reference any Fail result with the bug report using the 
Linked TC ID column. Attachments are named by Bug ID for direct reference.