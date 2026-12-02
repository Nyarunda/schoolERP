# Parent login hardening: plan

| Requirement | Standard feature | Custom code |
|---|---|---|
| Force change | Frappe `www/update-password` (old-password path) sets `last_password_reset_date` | `portal.must_change_password`; `www/parent.py` redirect; `children_of()` empty for the session parent until then |
| Staff never a parent | | `ensure_parent_user` raises `StaffLogin` for a non-website match; `give_portal_access` counts `staff_accounts` |
| New password | `frappe.utils.password.update_password`, `frappe.sessions.clear_sessions` | `portal.send_new_password` + Student button **Send Parent a New Password** |

Files: `api/portal.py`, `www/parent.py`, `www/login.html` (note), `school/doctype/student/student.js`, `demo.py`,
`docs/EXAMS_PORTAL_PROMOTION.md`, `tests/test_parent_login_link.py` (`TestParentLoginHardening`), `tests/test_features.py`.

Risk: every existing parent on an SMS password is asked to change it once. They need their old (SMS) password to do so,
which they have. Deploy: pull, `bench build --app school_erp` (student.js), clear-cache, restart. No migrate.
