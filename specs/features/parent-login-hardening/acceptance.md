# Parent login hardening: acceptance

| # | Given / when | Then | Test | On test site |
|---|---|---|---|---|
| 1 | A new parent login (SMS password) opens /parent | Redirected to /update-password; `children_of()` empty | `TestParentLoginHardening::test_school_password_must_be_changed` | [ ] |
| 2 | They choose their own password | /parent shows their children | same test + by hand | [ ] |
| 3 | A guardian's phone matches a staff account | No parent login, staff account has no Parent role, the message counts it | `::test_staff_account_gets_no_parent_role` | [ ] |
| 4 | Office: Send Parent a New Password | New password works, must be changed again, comment on the student | `::test_send_new_password` | [ ] |
| 5 | No login yet / another learner's guardian | Refused | `::test_send_new_password_refused` | [ ] |
| 6 | Staff or non-parent website user | Never forced | `::test_must_change_only_for_parents` | — |

## Not broken
- [ ] check.sh and CI green
- [ ] Parent portal test (`test_parent_portal_and_stk_payment`) still passes

## Docs
- [x] `docs/EXAMS_PORTAL_PROMOTION.md`
- [x] CHANGELOG
- [ ] User guide parent portal section after merge
