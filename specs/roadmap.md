# Roadmap

*Ordered list of features. Status: **Next** → **In progress** → **Done** (with PR). A feature is Done only when its
`acceptance.md` passes on test.stemicschools.com and the docs are updated. Replan here, not in the chat.*

## In progress

Merged and deployed; **Done** once the boxes in their `acceptance.md` are ticked from a live check. Items 11–15 were
checked live in part on 22 Nov, but the ticks were not recorded; record them on the next pass.

| # | Feature | Spec | Merged | Left to do |
|---|---|---|---|---|
| 11 | **Control Center accounts + sidebar** (compulsory posting, Post Missing Entries, Check Ledger, Accounts/Tax/Operations groups) | `specs/features/control-center-accounts/` | #94 | Tick acceptance on admin.stemicschools.com |
| 12 | **Stemic expenses** (categories with accounts, approval posts to the GL, monthly repeats, Costs vs Revenue) | `specs/features/stemic-expenses/` | #95 | Tick acceptance on admin.stemicschools.com |
| 13 | **Refunds and credit notes** (Sales Invoice returns, refund Payment Entries, KRA flag) | `specs/features/credit-notes/` | #96 | Tick acceptance on admin (credit note GL checked 22 Nov) |
| 14 | **Growth and health KPIs** (Growth & Health tab, County on schools) | `specs/features/growth-kpis/` | #97 | Tick acceptance on admin; MRR shows 0 while the paying school's plan price is 0 |
| 15 | **Schools with several branches** (School Groups, combined/separate billing, cost center per school) | `specs/features/school-groups/` | #98 | Tick acceptance on admin (group and cost centers checked 22 Nov) |
| 16 | **School website** (branded homepage at "/", branded sign-in, shared header/footer, calm portal-paused page, website notices) | `specs/features/school-website/` | #99, #100 | Lines 2, 4, 6, 10, 12 on test.stemicschools.com (results so far: #101) |
| 17 | **Parent login hardening** (change the SMS password at first sign-in, office sends a new one, staff never a parent) | `specs/features/parent-login-hardening/` | #103 | Acceptance on test.stemicschools.com after deploy |

## Next (in order): ready for three pilot schools

From the external review of 2 Dec 2026, agreed with the owner: no new modules until these are done.

| # | Feature | Why | Done when |
|---|---|---|---|
| 18 | **Proprietary licence** (all rights reserved; repository made private) | Review P1: the repository was public under MIT | PR #102 merged and the repository is private (owner, GitHub settings) |
| 19 | **Control Center safety** (two-factor sign-in for admin.stemicschools.com, off-server backup destination, nightly backups back on, one restore drill on the test school) | Review P0: one admin site controls every school; restore never proven | 2FA on, a backup lands off-server, the test school restored from it and checked |
| 20 | **M-Pesa money checks** (tests for callback replay, same receipt with a different payload, worker crash, reversal; import Safaricom statements and reconcile; one small live Till payment) | Review P0: school funds; the 26 Oct review's open items | Tests in CI, the reconciliation report matches a real statement, the live Till payment posted |
| 21 | **Pilot demo school** (one realistic school running admit → bill → pay by M-Pesa → parent sees it → head teacher reports, end to end) | Review: the first sales demonstration | The five steps run on a clean school with no workaround |
| — | Later: confirming parent phone numbers by one-time code (OTP) | Review: parent identity | — |

## Done

| Date | Feature | PR |
|---|---|---|
| 2026-11-22 | Control Center backups and restore (checked live: backups recorded, list, preview; long-path and nightly fixes) | #89, #92, #93 |
| 2026-11-22 | Control Center automation: Update All Schools, bulk actions, health watch, Service Health (checked live: after-update batch ran, site watch answering) | #90 |
| 2026-11-22 | Delete a school (preview checked live; deletion covered by CI) | #91 |
| 2026-11-21 | Every shilling through the General Ledger (checked live: opening entry, deposit, daily sales summary, Fine Paid, reconciliation) | #86 |
| 2026-11-21 | Clearer sidebar; graduate a learner; move learners between classes (checked live, incl. Move Class dialog) | #84, #85 |
| 2026-11-21 | Auto-link guardians to parent logins (checked live on the test site) | #81 |
| 2026-11-21 | Several platform domains (Check Domains: stemicschools.com ready, 3 schools) | #82 |
| 2026-11-21 | Sales kit: sales kit doc, School leads tracker sheet, one-page brochure | (artifacts) |
| 2026-11-21 | Guide screenshots for the 6 newer modules; PDF/Word re-exported | (user guide) |
| 2026-11-21 | Spec-driven development: constitution, feature template, CHANGELOG, sidebar guard | #80 |
| 2026-11-14 | Report cards per stream/class by each class teacher; bulk PDF | #79 |
| 2026-11-14 | Default job role profiles (14) and Setup → Job Roles | #77, #78 |
| 2026-11-14 | New licence refreshes the desk at once; library fine invoice remarks | #76 |
| 2026-11-14 | Sidebar links restored; non-group Supplier Group in tests | #75 |
| 2026-11-10 | Signed outbound webhooks | #52 |
| 2026-11-10 | Student status: Active, Transferred, Graduated lists; Transfer Out / Re-admit | #74 |
| 2026-11-10 | Sick bay, visitors, gate passes | #72 |
| 2026-11-10 | Library with fines billed to fees | #71 |
| 2026-11-10 | Pocket money | #70 |
| 2026-11-10 | Boarding and exeat | #69 |
| 2026-11-10 | Homework and assignments | #68 |
| 2026-11-10 | Online admissions | #67 |
| 2026-11-10 | CBC competency assessment and progress reports | #66, #73 |
| 2026-11-10 | Government learner IDs and NEMIS Census | #65 |
| 2026-11-06 | Parent portal: tabs, fees breakdown, results, lessons, concerns | #63, #64 |
| 2026-11-06 | Control Center: one-form onboarding and automation | #58 |
| 2026-11-05 | Daily class attendance; Head of Department marks approval | #56 |
| 2026-10-30 | Custom domains, live-checked, usable as main address | #54, #55 |
| 2026-10-29 | School Viewer read-only role | #53 |
| 2026-10-29 | Suspension, communications, welcome email, SMS gateways | #44–#51 |
| 2026-10-28 | Stemic's own books: subscription invoices, commissions | #43 |
| 2026-10-27 | Provisioning, backups checked, watchdog, alerts, licences hidden-not-locked | #20–#35 |
| 2026-10-27 | Full ERPNext accounting for schools; eTIMS preparation | #13, #14, #19 |
| 2026-10-26 | QR-verifiable receipts, report cards, statements, certificates | #6, #9 |
| 2026-10-26 | M-Pesa Till, STK, callback verification, Needs Review | #4, #5, #7, #8, #17 |
| 2026-10-26 | Control plane foundation; dashboards | #3, #10–#12 |
