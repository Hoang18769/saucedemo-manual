\# Test Plan — SauceDemo Manual Testing Project



\## 1. Introduction

This test plan covers manual black-box testing of SauceDemo 

(https://www.saucedemo.com), a demo e-commerce web application. The project 

is built as a portfolio piece to demonstrate entry-level manual QA skills 

including test case design, defect documentation, and bug reporting across 

core e-commerce flows.



\## 2. Scope



In scope:

\- Login module

\- Home Page module

\- Cart module

\- Checkout module



Out of scope:

\- Automated testing

\- API testing

\- Performance and load testing

\- Accessibility testing



\## 3. Test Objectives

\- Verify core e-commerce flows function correctly across all 6 user accounts

\- Identify UI/UX defects, session bugs, and input validation gaps

\- Document defects with reproducible steps, severity, and priority

\- Demonstrate manual black-box testing techniques at entry level



\## 4. Test Environment



Desktop:

\- OS: Windows 11

\- Browser: Microsoft Edge 150.0.4078.13

\- Viewport: Full screen and tablet (via DevTools)



Mobile:

\- Device: OnePlus Nord 3

\- OS: Android 15

\- Browser: Chrome 149.0.7827.197



Application URL: https://www.saucedemo.com



Test accounts (6):

\- standard\_user

\- locked\_out\_user

\- problem\_user

\- performance\_glitch\_user

\- error\_user

\- visual\_user



All accounts use password: secret\_sauce



\## 5. Test Approach

Testing is manual black-box, executed by a solo tester. Test cases are 

designed using the following techniques: Equivalence Partitioning, Boundary 

Value Analysis, Decision Table, Negative Testing, Error Guessing, State 

Transition, and Security Testing.



To keep the test suite concise and representative, similar user behaviors 

are consolidated into single rows using Equivalence Partitioning. Negative 

cases are selective — representative fail scenarios are included rather than 

exhaustive per-user repetition.



Attachments follow this convention:

\- Screenshot: static or visual bugs

\- Screen recording: bugs requiring interaction to reproduce

\- Files named by Bug ID and stored in /attachments



\## 6. Entry Criteria

\- All test cases documented across 4 modules

\- Test environment accessible and stable

\- All 6 user accounts verified as functional

\- Browser versions confirmed on both desktop and mobile



\## 7. Exit Criteria

\- All 67 test cases executed

\- All defects logged with severity, priority, and reproduction steps

\- No open High severity bugs left undocumented

\- Bugs confirmed as demo site limitations marked as By Design



\## 8. Deliverables

\- Test Cases: Login (20), Home Page (20), Cart (12), Checkout (15)

\- Bug Report: 15 bugs documented

\- Attachments: screenshots and screen recordings per bug

\- Test Summary Report (post-execution)



\## 9. Risks and Mitigations

\- SauceDemo is a public demo site with no fix cycle — bugs are logged and 

&#x20; tracked but not expected to be resolved. Limitations confirmed as 

&#x20; intentional are marked By Design.

\- Some user accounts (problem\_user, visual\_user, error\_user) exhibit 

&#x20; intentional UI defects by site design — these are documented but not 

&#x20; treated as blockers.

\- Video attachments may be large — files exceeding 50MB will be hosted 

&#x20; externally and linked in the bug report.

