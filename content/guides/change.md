# Kindo Change — User Guide

Kindo Change runs IT change management inside Jira. Five Rovo agents take a change from request to closure: MARSHAL records it, BLAST assesses impact, QUORUM routes it for approval, REWIND reviews it afterwards, and KNOT helps you set the app up. Every change is one Jira issue in the **KCM** project, and every agent action is added to that issue as a comment, so the issue is the audit trail.

{{video:change-hero}}

---

## 1. Overview

**What you get**

- A Jira project, **Kindo Change Management** (key **KCM**). Each change is a Jira *Task* whose summary starts with its type (`[Emergency] …`). Reporter: **Kindo/Change**; assignee: the requester.
- Labels on each change: `change-type-<type>` and `risk-<level>` (for example `change-type-standard`, `risk-medium`).
- Jira priority set from the change's risk level (Medium risk → priority Medium).
- Three admin pages under **Jira settings → Apps**: **Get Started**, **Configure** and the **Dashboard**.
- The five agents above in Rovo, listed as **MARSHAL (Kindo Change)**, **BLAST (Kindo Change)**, **QUORUM (Kindo Change)**, **REWIND (Kindo Change)** and **KNOT (Kindo Change)**.

**The change lifecycle**

```
Draft → Submitted → Impact Review → Pending Approval → Approved → Scheduled → In Progress → Implemented → PIR → Closed
```

A change can also be **Rejected** (from Pending Approval) and then sent back to **Draft**. Steps cannot be skipped. Emergency changes are expedited but follow the same steps.

**Important:** Kindo Change keeps its own lifecycle status, and the change's Jira issue follows it. Kindo Change moves the issue to a To Do status for Draft and Submitted, to an In Progress status from Impact Review to PIR, and to a Done status for Closed and Rejected. Moving the issue on a Jira board does not change the change's status. To see the exact step, ask MARSHAL ("Get Change Details") or read the latest `[MARSHAL] Status changed` comment.

---

## 2. Getting Started

Open **Jira settings → Apps → Get Started** (Kindo Change). The page shows "Setup Progress: *n* of 7 complete" and seven checks. Click the arrow on any row to see what it is, why it matters and what to do.

| Check | What a green result looks like | How to make it green |
|---|---|---|
| Change project created | `Project: KCM` | Created at install. |
| ITIL framework applied | `Framework: ITIL` | Applied at install. |
| Discovery scan complete | `5 change-relevant items found` | Runs at install; see **Configure → Discovery**. |
| Change management team assigned | — | Starts as **Action needed — No team assigned**. Add people on **Configure → Team**, or ask KNOT to help set up the team. |
| Change windows configured | `3 windows configured` | Default windows are seeded at install. |
| Approval matrix configured | `7 tiers defined` | Seeded at install. |
| Peer apps connected | `Standalone mode` | Shows connected Kindo apps, or Standalone mode when there are none. |

Use **Refresh Checks** after you change something, and **Configure App** to jump to the Configure page.

On a fresh install, six of seven checks are green; only the team check needs you. Without a team the agents still work, but approval decisions need people: only a CAB Chair or CAB Member on the Team tab can record a decision (a CAB Chair or Change Manager for emergency changes). Add the team before you route changes for approval.

---

## 3. Configure

Open **Jira settings → Apps → Configure**. There are seven tabs. Each tab has its own save; a successful save shows a message such as "Windows settings saved successfully."

### Team

Default: empty — "No team members / Add at least one team member to enable approval routing."

Each member has a Display Name, Email, Role and a CAB Member tick box. Roles: **Change Manager**, **CAB Chair**, **CAB Member**, **Technical Lead**, **Requestor**.

Add a person by their email address. Kindo Change adds only the Jira user whose email matches exactly; if no user, or more than one, matches, it says so and adds nobody.

What to change: add your change manager, CAB chair and CAB members. Only CAB Chairs and CAB Members can record approval decisions, and only Change Managers and CAB Chairs may authorize an emergency change.

### Windows & Freezes

Defaults: three maintenance windows named "Default maintenance window" — Tuesday, Wednesday and Thursday, 02:00–06:00 (UTC). No freeze periods.

The tab also shows **Emergency Override Rules**: "Justification required: Yes" and "Authorized roles: Change Manager, CAB Chair".

What to change: set windows to your real maintenance slots, and add freeze periods (for example a year-end freeze). Freezes are enforced: MARSHAL reports a window as not clear if it falls in a freeze, refuses to schedule a change into one, and refuses to start a change (In Progress) while a freeze is active. An Emergency change can override a freeze when you give a justification. A freeze covers its whole end date.

Tip: time fields come pre-filled. Clear the field before typing, and check the row before you save.

### Approval Matrix

Approvers are set per change type **and** risk level, under "Required approvers by risk level". QUORUM routes with exactly these counts. Use 0 for pre-approved and "all" for every CAB member.

| Change type | Risk level: approvers | Timeout | On timeout |
|---|---|---|---|
| Standard | Low 0, Medium 1 | 24 h | Auto-approve (Max Risk Score 30) |
| Normal | Low 1, Medium 2, High 3, Critical all | 48 h | Escalate |
| Emergency | All risk levels 1 | 4 h | Escalate |

A Standard Medium change routes to a single approver; a Normal Medium change goes to CAB Review with a quorum of 2.

Tip: there are no Standard/High or Standard/Critical rows by default. A change with no matching row is routed with the ITIL default for its type and risk level, and the routing comment says so. Add rows for any combination you use.

Tip: "all" means every CAB Chair and CAB Member on the Team tab. If the matrix asks for more approvers than your team has, QUORUM still routes the change and warns that the quorum can't be met.

### Classification

Defaults:

- Categories: Infrastructure, Application, Database, Network, Security, Process. You can add your own.
- Risk weights: Impact 0.4, Likelihood 0.3, Complexity 0.2, Urgency 0.1. Weights must sum to 1.0; they drive BLAST's risk calculation.
- BLAST Assessment Threshold: 70. A risk score above this requires mandatory impact review.
- Service registry: empty until you run a discovery scan or add services.

### PIR

The tab's settings control how PIRs work. Its note, "How these settings are used", sums them up.

Defaults: PIR triggers **Emergency changes** ON, **Failed or rolled-back changes** ON, **Successful changes** OFF; Required Fields: Outcome (always required), Planned versus actual, Lessons learned; Anonymization ON; Metrics Retention Period 24 months.

- **Triggers.** Closing a change needs a PIR when a trigger that is ON applies to it. MARSHAL refuses to close the change until REWIND has recorded one. A change counts as failed or rolled back when its status history says so, for example in the notes given when it was moved to Implemented.
- **Required Fields.** REWIND refuses to record a PIR until every ticked field is filled, and names the ones missing. Outcome is always required.
- **Anonymization.** With it ON, the PIR comment names people by their role on the change ("the requester", "the implementer", "an approver", "a team member") instead of by name, including the names Jira shows for them.
- **Metrics Retention Period.** REWIND labels the change's issue with the month the PIR may be archived (for example `pir-retain-until-2028-12`) and the PIR comment shows "Retain until". Once that month has passed, a daily check adds one comment to the issue saying the PIR has passed its retention period. Kindo Change never deletes a PIR; archive or delete it per your own policy. With **Indefinite**, no label is added.

Save the tab once, even if you keep the defaults, to put these settings into effect. Until the PIR settings are first saved, only Emergency changes need a PIR and only the outcome is required.

### Discovery

Defaults: Source Type **None** (options: None, Jira Project, Confluence Space, JSM Assets). The tab lists your Jira projects, flags the ones that look change-relevant, and shows when the last scan ran.

Confluence spaces are not scanned; that needs an additional Confluence scope.

### Ecosystem

Shows the other Kindo apps registered in the shared GOV project, read from GOV each time you open the tab, any cross-app rules, and the Governance Integration switch. The switch is **Enabled** for new installs; an existing install keeps the setting it had. Nothing is shared until Kindo Governance is installed. Turn it off to stop Kindo Change publishing events to GOV. See section 7.

### Configure and KNOT stay in sync

You can change settings on the Configure page or by asking KNOT, and both see the same values:

- A freeze added on the Configure page is visible to KNOT.
- A maintenance window added through KNOT appears on the Windows & Freezes tab after a reload.

A KNOT config edit also creates a record in KCM, for example "[CONFIG] change windows" (labels `config-change`, `kindo-change`), noting the setting, who changed it and when. Saves on the Configure page do not create such an issue.

---

## 4. Dashboard

Open **Jira settings → Apps → Kindo Change** (the main admin page). Use **Refresh** to reload and **Configure** to jump to settings.

| Panel | What it shows |
|---|---|
| Changes This Month | Changes raised this calendar month |
| Success Rate | Share of implemented changes that succeeded |
| Active Changes | Changes currently in progress, for example "3 In Progress" |
| Emergency Count | Emergency changes this month |
| Agent Status | MARSHAL, BLAST, QUORUM, REWIND and KNOT, each "Active" with when it last ran |
| Recent Activity | Config edits and changes waiting on someone, for example "Awaiting approval — 28h remaining". Once the Approval Matrix timeout for the change's type has passed, it says so, for example "Awaiting approval — Overdue by 5h" (or "Overdue by 3d") |
| Freeze Windows | The next freeze, for example "Next freeze: 12/14/2026" — appears only when a freeze exists |

Agent Status shows when each agent last ran an action ("2 min ago", "Just now"). An agent shows "Never" until it runs its first action after an upgrade.

---

## 5. Agents

Open **Ask Rovo**, then pick the agent with the switcher at the top of the chat panel. Search for the agent's name, for example "MARSHAL (Kindo Change)". Typing an @mention in the message does not switch agents. If you have several Kindo apps, each has its own KNOT; pick **KNOT (Kindo Change)**.

Actions that change something show a **Please review** card first. Read the card and click **Confirm selected** or **Cancel**. Cancel creates nothing. Read-only actions run straight away.

If Rovo sends the same confirmed request twice, the agent does the work once: it returns the change, assessment or PIR it already made instead of a copy, and answers as it did the first time.

Agent replies, issue comments and the admin pages show people by name.

To see which action an agent ran, use **Debug response** under its reply; it lists the tools used by name.

### MARSHAL — change lifecycle

Actions: **Create Change Request**, **Update Change Request**, **Get Change Details**, **Get Change Board**, **Check Implementation Window**.

MARSHAL creates the change, moves it through the lifecycle and schedules it. It cannot set Pending Approval, Approved or Rejected; those belong to QUORUM, and MARSHAL says so if asked.

Risk level: you can change a change's risk level with **Update Change Request** (for example, to accept BLAST's recommendation) until QUORUM routes it, that is while it is Draft, Submitted or Impact Review. The change is recorded as a comment ("Risk level changed: Medium → High by …"), and the issue's risk label and priority follow. After routing, MARSHAL refuses and the routed quorum stands.

Example: asked to check a window, MARSHAL replies "CLEAR", Conflicts 0, "Maintenance Window: Within window." Each status change posts a comment such as:

> [MARSHAL] Status changed: Approved → Scheduled by …

with the window, any notes and the next allowed status.

Tips:

- **A rollback plan is required to create a change.** Without one, MARSHAL replies "I need a rollback plan before I can proceed" and creates nothing. MARSHAL will not draft the rollback plan for you; it has to come from the person who owns the change.
- Business justification is optional. Without one, the issue shows "Business Justification: Not provided".
- **Starting a change** (moving it to In Progress) is refused while a change freeze is active: "Cannot start: a change freeze is active (…)". An Emergency change can override the freeze with a justification. Starting outside the change's scheduled window is allowed: MARSHAL tells you, and the status comment adds "Started outside the scheduled window (scheduled … to … UTC)."
- **Closing a change** needs a PIR when one of the **Configure → PIR** triggers applies (by default, Emergency changes and failed or rolled-back changes). Create the PIR with REWIND first.
- **Get Change Board** gives counts by status plus alerts: Upcoming Scheduled, Overdue Implementations, Active Freezes, Awaiting PIR.

### BLAST — impact analysis

Actions: **Assess Change Impact**, **Get Change History**, **Map Dependencies**.

BLAST recommends a risk level; it never decides. Service criticality comes from Kindo Governance's component catalog (tier T1 low, T2 medium, T3 high, T4 critical). A system Governance doesn't list is not scored, and the change gets the label `system-not-in-catalog`. When BLAST assesses a Submitted change, it moves the change to Impact Review, ready for QUORUM. The assessment is posted as a `[BLAST Impact Assessment]` comment with a factor table (Blast Radius, Reversibility, Service Criticality, Historical Failure Rate), BLAST's risk recommendation and the line "Risk acceptance is ALWAYS a human decision."

Example: "Recommended risk level: Low (current: Medium). A person decides."

Tips:

- QUORUM will not route a change until BLAST has assessed it, and MARSHAL will not move a change to Impact Review by hand without an assessment.
- To accept BLAST's recommended risk level, ask MARSHAL to change the risk level before the change is routed.
- If the change has no affected systems and you name them when you ask BLAST, BLAST records them on the change; the comment says "Affected systems recorded on the change: …". If the change already lists different systems, BLAST shows both lists and asks which is right.
- The assessment includes a Compliance findings line: the open Kindo Compliance findings on the affected systems, "No open Compliance findings for these systems", or "Kindo/Compliance not installed." It is advice only and never changes the risk score.
- **Map Dependencies** needs services in the service registry. With none, it replies that the service "was not found in the service catalog".
- **Get Change History** lists each change's scheduled window separately from the date it was raised. Its status can be out of date for older changes; for a change's current status, ask MARSHAL.
- BLAST may propose an **Assess Change Impact** card even for questions that only need an answer. Cancel it if you don't want an assessment.

### QUORUM — approvals

Actions: **Route for approval**, **Record Approval Decision**, **Get Approval Status**, **Get CAB Agenda**, **Emergency Authorization**.

QUORUM routes and tracks approvals; it never approves on its own. Routing moves the change to Pending Approval and the routing comment lists the approvers; a recorded decision moves it to Approved or Rejected.

Who may decide:

- The decision is always recorded for the person signed in. Nobody can record a decision for someone else, and QUORUM never votes.
- Standard and Normal changes: a **CAB Chair** or **CAB Member** on the Team tab. Emergency changes: a **CAB Chair** or **Change Manager**. Anyone else is refused, with the names of who may decide.
- The number of approvals needed comes from the Approval Matrix row for the change's type and risk level. One rejection rejects the change.
- Routing happens once. Asking QUORUM to route a change that is already waiting for approval returns the current routing and changes nothing.

Example: "1 of 3 required approvals received (Quorum not yet met)". The change stays at Pending Approval until quorum is reached.

Tips:

- **Get CAB Agenda** lists every change at Pending Approval or Approved, with its status.
- **Emergency Authorization** needs emergency approvers on the Team tab (see Troubleshooting).
- When routing, QUORUM passes on the Compliance findings line word for word. It is advice only: it never blocks routing or changes the quorum.

### REWIND — post-implementation review

Actions: **Create Post-Implementation Review**, **Get Change Metrics**, **Get Change Trends**, **Get Lessons Learned**, **Analyze Failed Change**.

REWIND creates the PIR for an implemented change and moves it to PIR. If the change was already moved to PIR, REWIND records the PIR and leaves the status as it is. It does not close changes; close with MARSHAL. Its analysis never names or blames individuals.

REWIND follows **Configure → PIR**: it asks for every required field before recording the PIR, names people by their role when Anonymization is on, and labels the issue with its retention month.

Example: **Analyze Failed Change** works on successful changes too. It returns the outcome, whether BLAST's prediction was accurate (for example Predicted Risk Low, Accurate: true), and a timestamped timeline from Draft to Closed.

**Get Change Metrics** counts changes raised and changes implemented (now at Implemented, PIR or Closed) separately, along with the PIR completion rate for the period.

### KNOT — setup guide

Actions: **Check Platform Health**, **Get Platform Overview**, **Get Change Config**, **Edit configuration**.

KNOT explains the app, reports health and reads or edits settings. **Edit configuration** shows the setting and its full new value on the card before anything is saved.

---

## 6. Workflows

### Happy path: a Standard change

1. **MARSHAL** — create the change with a rollback plan → Draft. Then submit → Submitted.
2. **BLAST** — assess impact. The assessment comment is added and the change moves to Impact Review.
3. **QUORUM** — route for approval → Pending Approval (Single Approver, quorum 1). A CAB Chair or CAB Member records the approval → Approved.
4. **MARSHAL** — schedule inside a maintenance window → Scheduled → In Progress → Implemented.
5. **REWIND** — create the PIR → PIR.
6. **MARSHAL** — close → Closed.

All of this happens on one issue, as comments. No extra issues are created.

### Secondary path: rejection (a Normal change)

1. QUORUM routes the change to "CAB Review" with a quorum of 2.
2. A reject is recorded with **Record Approval Decision**. A single rejection makes the final decision "Rejected"; the comment reads "Quorum: 0/2 (NOT MET) Final Decision: Rejected".
3. MARSHAL moves it from Rejected back to Draft with a note, for example "Notes: needs data owner sign-off. / Next: Submitted".

The rejection also posts a `change_rejected` event to GOV when Kindo Governance is installed (see section 7).

### Secondary path: a freeze

With a freeze covering 15 December, MARSHAL reports a 15 December window as NOT CLEAR, naming the freeze, and refuses to schedule into it. Pick a window after the freeze and scheduling goes ahead. A change that was scheduled before a freeze was added cannot be started while the freeze is active; start it after the freeze ends.

### When something goes wrong

- A blocked step returns a message and the change stays where it was. Nothing is posted on the issue.
- Fix the cause (add the rollback plan, run BLAST, pick another window, configure the team), then ask the agent again.
- Emergency changes need an emergency approver (a Change Manager or CAB Chair on the Team tab) before QUORUM can authorize them.

---

## 7. Ecosystem Integration

Cross-app integration needs **Kindo Governance**, which creates and owns the GOV project. Without it, Kindo Change works fully on its own, and KNOT says: "Install Kindo/Governance to enable cross-app integration."

When several Kindo apps are installed, they share a Jira project called **GOV**. Each app registers there, and apps post events to it as issues labelled `ecosystem-event`.

**Events Kindo Change sends**

- `change_rejected` — when a change is rejected. The GOV issue is titled "[EVENT] change_rejected — from kindo-change" and labelled `ecosystem-event`, `event-change_rejected`, `source-kindo-change`. It carries the change key, summary, who rejected it, the reason and the risk level.
- `change_implemented` — when a change reaches Implemented.

Kindo Change publishes these only while **Governance Integration** is on (**Configure → Ecosystem**; on for new installs, and an existing install keeps its setting) and Kindo Governance's GOV project exists.

**Events Kindo Change receives:** `employee_departure` (from Kindo HR), `litigation_hold_issued` (from Kindo Legal), `risk_tier_changed` and `security_incident` (from Kindo Governance). Kindo Change subscribes to these through GOV. It also keeps the open findings Kindo Compliance shares, which BLAST and QUORUM report as advice (see section 5).

KNOT and **Configure → Ecosystem** list the other Kindo apps from their registrations in GOV as they are when you ask.

Kindo Change works fully on its own without GOV.

---

## 8. Security & Permissions

Kindo Change keeps its records as issues in the **KCM** Jira project, and posts cross-app events to **GOV** when Kindo Governance is installed. Jira's permission scheme decides who can open those issues. Jira doesn't let an app change a project's permission scheme, so a Jira admin sets it once after install.

**Who should see the data.** Only the people who run change management, plus Jira admins. A new project uses your site's default permission scheme, which usually lets everyone with Jira access browse it.

**What Kindo Change does for you**

- Keeps a project role called **Kindo Team** on KCM in step with your team on **Configure → Team**, when you save the team (on Configure or through KNOT) and once a day: people you add are added to the role, and people you remove are removed. Kindo creates the role the first time it's needed.
- Adds the same people to the Kindo Team role on GOV. It never removes anyone there, because every Kindo app adds its own team to GOV. Remove people from GOV yourself in **Project settings → People** for GOV.
- Checks KCM's permission scheme each time you open **Get Started** and shows a **Data access** message. Green: "KCM is restricted: only the Kindo Team role, Administrators and app accounts can browse it." A warning names who else can browse it and the scheme in use.
- Writes to GOV, and reads events from it, only when Kindo Governance set it up. A GOV project that someone else created is left alone.

**Set a restricted scheme (Jira admin, once per project)**

1. Go to **Jira settings → Issues → Permission schemes** and copy the default scheme. Give it a clear name, for example "Kindo restricted".
2. On **Browse Projects**, remove broad grants such as Application access, Any logged in user and groups. Grant **Project Role: Kindo Team**, **Project Role: Administrators** and **Project Role: atlassian-addons-project-access**.
3. Give the other permissions you use (create, edit, comment, transition) to the same holders.
4. Open **Project settings → Permissions** for KCM, choose **Actions → Use a different scheme**, and pick the restricted scheme. If you use Kindo Governance, do the same for GOV.
5. Open **Get Started** and click **Refresh Checks**. The Data access message turns green.

Keep **atlassian-addons-project-access** in the scheme. Jira gives app accounts, including Kindo's, their project access through that role.

Anyone with a Kindo Change license can still use the agents in Rovo chat. A restricted scheme limits who can open the KCM issues directly in Jira.

---

## 9. Troubleshooting

**MARSHAL: "I need a rollback plan before I can proceed."**
- Cause: no rollback plan in the request. Nothing is created.
- Fix: give MARSHAL a rollback plan in your own words.

**"Cannot submit change: rollback plan is required. Changes without a rollback plan cannot advance past Draft."** (`LIFECYCLE_VIOLATION`)
- Cause: a Draft with no rollback plan.
- Fix: ask MARSHAL to update the change with a rollback plan, then submit again.

**"Cannot schedule: the window … falls inside 1 change freeze period(s)."** (`LIFECYCLE_VIOLATION`)
- Cause: the requested window overlaps a freeze on **Configure → Windows & Freezes**.
- Fix: pick another window. Use **Check Implementation Window** first.

**"Cannot start: a change freeze is active (…)."** (`LIFECYCLE_VIOLATION`)
- Cause: a freeze on **Configure → Windows & Freezes** overlaps the time from now to the change's scheduled end. The change stays Scheduled.
- Fix: start it after the freeze ends. For an Emergency change, ask MARSHAL for an emergency freeze override and give a justification.

**"This change needs a Post-Implementation Review before closing (… changes, Configure > PIR)."** (`LIFECYCLE_VIOLATION`)
- Cause: a PIR trigger on **Configure → PIR** applies to this change and no PIR has been recorded.
- Fix: ask REWIND to **Create Post-Implementation Review**, then close with MARSHAL.

**"This PIR needs … (required fields, Configure > PIR)."** (`MISSING_FIELD`)
- Cause: a field ticked under Required Fields on **Configure → PIR** was not given. Nothing is recorded.
- Fix: give REWIND the missing details and ask again.

**"No emergency approvers configured. Configure emergency approvers in the change management settings."** (`NOT_FOUND`)
- Cause: QUORUM's **Emergency Authorization** needs emergency approvers on the Team tab.
- Fix: add a Change Manager or CAB Chair on **Configure → Team**. The change's status is unchanged.

**QUORUM won't route a change, or MARSHAL won't move it to Impact Review.**
- Cause: both need a BLAST impact assessment first. MARSHAL replies "Ask BLAST to assess it".
- Fix: ask BLAST to **Assess Change Impact**. BLAST moves a Submitted change to Impact Review itself; then route with QUORUM.

**"… is not on the change team as CAB Chair or CAB Member, so this decision was not recorded."** (`NOT_AN_APPROVER`)
- Cause: the signed-in person is not a CAB Chair or CAB Member (Emergency: CAB Chair or Change Manager) on the Team tab. Nothing is recorded.
- Fix: the named approvers sign in and record their own decisions, or a Jira admin updates **Configure → Team**.

**"Cannot change the risk level: the change is 'Pending Approval'"** (`LIFECYCLE_VIOLATION`)
- Cause: the risk level can only change before QUORUM routes the change.
- Fix: the routed quorum stands. To use a different risk level, reject the change and resubmit it from Draft.

**MARSHAL won't approve or reject.**
- Cause: approval states are set by QUORUM, not MARSHAL.
- Fix: use QUORUM.

**The Jira issue's status doesn't match the change.**
- Cause: Kindo Change's own status decides. It moves the issue to a To Do, In Progress or Done status to follow it, but moving the issue on a Jira board does not change the change's status.
- Fix: move the change with MARSHAL, QUORUM or REWIND; the issue follows. To see the exact step, ask MARSHAL or read the comments.

**An agent shows "Never" on the Dashboard.**
- Cause: it hasn't run an action since the last upgrade.
- Fix: run any action with that agent; the panel updates on refresh.

**Typed times look like "02:0001:00".**
- Cause: the time fields are pre-filled.
- Fix: clear the field before typing, or reload without saving.

**Which action ran?** Open **Debug response** under the reply.
