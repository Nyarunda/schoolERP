# Parent login hardening: requirements

*Branch: `feat/parent-login-hardening` · Status: Agreed (owner "yes", 2 Dec 2026, to the external review's P0 "parent access")*

## Why

An external review of the repository (2 Dec 2026) flagged parent identity as high priority. Checking the code confirmed three gaps:

1. The 8-character password the school texts to a parent never has to be changed, so it stays in the SMS history.
2. A guardian whose phone or email matches a **staff** account gets that staff account linked as the parent login,
   and the Parent role added to it.
3. The sign-in page tells parents to ask the office for a new password, but the office has no tool to send one.

## Who

| Role | What changes |
|---|---|
| Parent | At first sign-in, on the school's password, goes to **Change Password**. Sees no children's data until then. |
| School office (Student write) | **Send Parent a New Password** on the student. A new SMS password, shown once, old sessions end. |
| Staff | Their account is never given the Parent role through a guardian's phone or email. |

## Must

1. A parent whose password was made by the school (`last_password_reset_date` empty) is sent from /parent to /update-password.
   `children_of()` for the signed-in parent returns nothing until they choose their own. Frappe sets the date when they do.
2. Give Parents Portal Access skips a guardian whose phone or email belongs to a staff (non-website) account. It counts them
   (`staff_accounts`), and the message tells the office what to do.
3. `send_new_password(student, guardian)`:
   - needs Student write, the portal module, a guardian row of that student, and a website login;
   - sets a new random 8-character password, which must be changed again;
   - ends existing sessions, sends the SMS, comments on the student, and returns the password for the office to see once.
4. The demo parent is not forced to change, so demos still work.

## Must not / out of scope

- **Confirming phone numbers by one-time code (OTP)**: a separate feature, which needs an SMS budget and a design.
- **Changing Frappe's sign-in flow**: the redirect happens in the portal, not in the sign-in handler. Frappe's login
  script overrides any `redirect_to` for website users.
- **Parents who already set their own password through Forgot Password**: they are unaffected, because the date is set.

## Rules

- Existing parents still on the school's SMS password must change it the next time they open the portal. This is
  intended, and the docs and the sign-in note say so.
