# Kindo Compliance — User Guide

Kindo Compliance runs compliance work inside Jira Cloud: frameworks and their controls, evidence, control tests, audits, findings and corrective actions. You work with it through five Rovo agents and three Jira admin pages. Every record the agents create is a Jira issue in the **KCC** project, and changes to a record are written as comments on that same issue, so each audit, finding and corrective action has one timeline.

{{video:compliance-hero}}

## 1. Overview

| Agent | What it does |
|---|---|
| **CANON (Kindo Compliance)** | Framework management: compliance frameworks, control libraries and gap analysis. |
| **VIGIL (Kindo Compliance)** | Evidence and monitoring: evidence collection, evidence status and control testing. |
| **RELIC (Kindo Compliance)** | Audit management: audits, findings, corrective actions and their verification. |
| **GAUGE (Kindo Compliance)** | Reporting and risk: the compliance dashboard and risk scores. It measures and reports only and never certifies compliance. |
| **KNOT (Kindo Compliance)** | Your guide to setting up and running Kindo Compliance, including health checks. |

Everyone with a Kindo Compliance license can use the app and all five agents. The team list in Configure is a directory, not an access list.

## 2. Getting Started

### What install creates

Installing the app creates the **KCC** project and these issues (all of type Task):

- `[TEAM] Assign Compliance Team`
- `[FRAMEWORK] …`, one for each built-in framework: SOC 2 Type II, ISO 27001:2022, HIPAA Security Rule, PCI-DSS v4.0
- `[SCORING] Compliance Risk Thresholds`
- `[CONFIG] Compliance App Configuration`
- `[AGENT PROMPT] <AGENT> Operating Instructions`, one for each agent

If your site already has a **GOV** project (created by another Kindo app), install also adds an issue there called `App Registration: Kindo Compliance`.

### The Get Started page

Go to **Jira settings → Apps → Kindo/Compliance → Get Started**. The page says "Complete these 4 steps" and shows progress, for example "1 of 4 complete (25%)". Click **Refresh Checks** after you change something, or **Configure App** to go to the settings.

| Check | Not done | How to complete it |
|---|---|---|
| **Compliance project created** | — | Done on install. It shows "Project: KCC". |
| **Activate a framework** | "None active" | Configure → **Frameworks** → **Activate** on the standard you need. |
| **Add your team** | "No team yet" | Configure → **Your Team** → add at least one person. |
| **Connect your projects** | "Tell us which Jira projects to scan" | Configure → **Your Projects** → **Monitor** the projects that hold compliance work. |

The footer lists other Kindo apps found on the site, for example "Other Kindo apps: Kindo Governance".

While the database setup is still running, or if it stopped on an error, a **Finishing setup** message shows how far it got. Setup retries by itself in the background and once a day. **Retry setup** starts it again now; reload the page after a minute or two to see the result.

## 3. Configure

Configure has three tabs, **Your Team**, **Frameworks** and **Your Projects**, plus an **Advanced Configuration** section. Each section of Advanced has a "Need help? Discuss this section with KNOT." link.

### Your Team

This is the compliance team directory. It is used to assign control owners, not to control access. Until you add people the tab says "No team members yet. Add your compliance team so control owners can be assigned. The app works without it."

To add someone, fill in **Email or Account ID**, optionally **Display Name**, and a **Role**:

- Chief Compliance Officer
- Compliance Analyst (the default)
- Control Owner
- Internal Auditor

Then click **Save**. **Reset to Defaults** clears your changes.

New KCC issues are assigned to the KCC project lead.

### Frameworks

Four frameworks come with the app:

| Framework | Version | Controls |
|---|---|---|
| HIPAA Security Rule | 45 CFR Parts 160, 162, 164 | 18 |
| ISO 27001:2022 | 2022 | 93 |
| PCI-DSS v4.0 | 4.0 | 48 |
| SOC 2 Type II | 2017 (TSP Section 100) | 64 |

As the banner says, seeded is not the same as active. A built-in framework shows **Seeded** until you click **Activate**, then **Active** with a **Deactivate** button. The agents only work with active frameworks. For example, asking GAUGE about an inactive framework returns `NOT_FOUND: No active framework matches 'HIPAA'.`

Activation works both ways. A framework you activate here is visible to the agents. A framework CANON activates in chat shows as **Active** here after you reload the page.

To add your own standard, go to **Custom Frameworks → Add Custom Framework**, enter **Framework Name** and **Version**, and click **Create Framework**.

### Your Projects

"Which Jira projects contain work relevant to compliance? We'll scan these for evidence automatically."

The tab shows when the last scan ran and how many projects and spaces it found. Each project starts as **Not monitored**. Click **Monitor** on the projects you want scanned, then **Save**. **Refresh Discovery Data** rescans the site.

### Advanced Configuration

**Control Ownership.** Assign an owner to a control or group of controls with **Control Code or Group** and **Owner Name or Account ID**. It starts as "No control owners assigned yet."

**Evidence & Testing.** These are the defaults:

| Setting | Default |
|---|---|
| Evidence validity: Screenshot | 90 days |
| Evidence validity: System Export | 180 days |
| Evidence validity: Policy Document | 365 days |
| Evidence validity: Audit Report | 365 days |
| Automatic collection for each type | Off |
| Default Testing Cadence | Quarterly |
| Staleness Threshold | 30 days before valid evidence becomes "expiring soon" |

**Audit Configuration.** These are the defaults:

| Setting | Default |
|---|---|
| Audit Types | Internal, External, Certification, Surveillance |
| Finding Severity SLA: Critical | 7 days |
| Finding Severity SLA: Major | 30 days |
| Finding Severity SLA: Minor | 90 days |
| Finding Severity SLA: Observation | 180 days |
| RELIC Prep Automation Lead Time | 30 days |

**Connected Apps.** **Governance Integration** is **On** unless an admin turns it off. When it is off, Kindo Compliance sends no events to GOV and ignores events from other Kindo apps; click the button, then save the section. **Registered Peer Apps** lists the other Kindo apps on the site, with their status and when each was last seen (for example "Kindo Governance — Active"). **Cross-App Evidence Sources** reads "No evidence sources configured. Connect peer apps first." until you set one up.

## 4. Dashboard

Open **Jira settings → Apps → Kindo/Compliance**. Use **Refresh** to reload the figures and **Configure** to go to the settings.

- **Active Standards**: the number of active frameworks ("No standards activated" when there are none).
- **Requirements**: the controls in your active frameworks and how many have evidence, for example "0% Covered — 0 covered, 64 gaps" with only SOC 2 Type II active.
- **Proof Collected**: how much of the evidence on file is still in date, with a status (for example "100% On Track"). It says "No standards configured" while no framework is active, and "No evidence collected" when a framework is active but nothing has been collected. It measures freshness, not coverage: one valid record shows 100% even while **Requirements** shows 0% covered, so use **Requirements** to judge coverage.
- **Issues Found**: findings from active audits ("No active audits" when there are none).
- **How Ready Are You?**: readiness for each active framework. Until you activate one, it says to go to Configure.
- **What Needs Attention**:
  - **Overdue Items** ("No overdue items").
  - **Recent Activity**: configuration changes, for example "frameworks: Updated frameworks", and when each agent was last active.
  - **Coming Up**: scheduled control tests, for example "Test: CC6.1 2027-02-27".
- **Agents**: each agent's status and last activity.

## 5. Agents

To talk to an agent, open **Ask Rovo** in Jira, open the agent menu at the top of the chat panel and search for the agent's name, for example "CANON (Kindo Compliance)". If you have several Kindo apps, each has its own KNOT; pick **KNOT (Kindo Compliance)**. Typing an @mention in the message box does not switch agents.

Actions that change data show a **Please review** card first. The card's title is the action's name. Check the values on the card and click **Confirm** once. Rovo sometimes shows the same card two or three times; see Troubleshooting.

Agent profiles in Rovo do not list actions. Actions that only read data show no card, so they are described below by what they do.

### CANON — frameworks and controls

**Suggested prompts:** "Add a compliance framework", "Run a gap analysis", "What frameworks are active?"

**Key actions**
- Activate a framework (a framework activated in chat shows as Active in Configure).
- Gap analysis. It only reads: it reports the gaps and how many gap issues it would create, and changes nothing in Jira.
- **Create Gap Issues**, a separate step with its own **Please review** card. It runs in the background and creates one sub-task for each high or critical risk control that isn't implemented (at most 20), under one `[Gap Analysis] <framework>` issue. A control that already has an open gap issue keeps it; running the step again adds no copies. Ask CANON for the gap issue status to see what the last run created.
- **Update Control Status**.
- **Build Framework Crosswalk**.

Control counts in every agent cover active frameworks only.

**Examples**
- With SOC 2 active, a gap analysis lists all 64 controls and how many are covered.
- When every high and critical gap already has an open gap issue, gap analysis reports them as open with 0 to create, and creates nothing.
- Asking to move control CC8.1 to in progress returns `not_implemented → in_progress`.

**Setup:** activate at least one framework.

### VIGIL — evidence and testing

**Suggested prompts:** "Check evidence expiry status", "Collect evidence for a control", "Show control testing status"

**Key actions**
- Collect evidence for a control.
- **Record Control Test**.
- Check a control's evidence.
- **Supersede Evidence** with a newer record.

**Examples**
- Collecting a policy document as evidence for CC6.1 records it as valid for 365 days.
- Recording a quarterly test for CC6.1 sets the next test date, which then appears under Dashboard → Coming Up.
- Checking evidence for CC6.1 reports the control covered by 1 record, with its expiry date.
- Checking evidence for a control with nothing collected reports "control is UNCOVERED".

**Tip:** expiry follows the validity periods in Advanced → Evidence & Testing.

### RELIC — audits, findings and corrective actions

**Suggested prompts:** "Are we ready for the audit?", "Create a corrective action", "Create an audit engagement"

**Key actions** (card titles)
- **Create audit engagement**
- **Create audit finding**
- **Create Corrective Action**
- **Update Corrective Action Status**
- **Verify Corrective Action**
- **Update audit status**

RELIC can also, without a card:
- check audit readiness;
- list an audit's open findings with each finding's corrective actions and their current status.

**Example: one audit, one finding, one corrective action**
- RELIC gives each record's KCC issue key in its reply, so you can open the issue straight away.
- The first finding moves the audit to in progress, with the comment `[RELIC] Status changed: planning → in_progress`.
- The first corrective action moves the finding to in remediation: `[RELIC] Status changed: open → in_remediation`.
- Each status change on the corrective action adds a comment, so a corrective action that needed rework shows its full history:
  - in_progress → complete
  - complete → requires_rework (with the result and notes)
  - requires_rework → in_progress
  - in_progress → complete
  - complete → verified (with the result and notes)

**Readiness example:** an audit prep on SOC 2 returns NOT READY or READY, with the number of controls in scope, how many have evidence, how many are tested and how many corrective actions are overdue.

### GAUGE — reporting and risk

**Suggested prompts:** "Show the compliance dashboard", "What is our risk score?", "Tell me about yourself"

**Key actions**
- Compliance dashboard (coverage for each active framework).
- Risk score for a framework. You can name the framework by its display name.

**Example:** with SOC 2 Type II active and none of its 64 controls implemented, the risk score is **88, critical**. The factors listed are:
- unimplemented controls by severity (21 medium, 32 high, 11 critical);
- uncovered controls.

A higher score means more risk. If a framework can't be scored, GAUGE reports it as not assessed rather than giving a score.

GAUGE reports and never states that you are compliant.

### KNOT — setup guide and health

**Suggested prompts:** "How do I set up a compliance framework?", "Show me the health of my compliance setup", "Walk me through evidence collection"

**Key actions**
- Show the current configuration, including active frameworks.
- Platform health, including the KCC project and any connected Kindo apps on the GOV project.

**Tip:** the Configure page is the quickest place to change settings.

## 6. Workflows

### Happy path: audit to closed corrective action

1. Activate the framework in Configure → Frameworks.
2. RELIC: **Create audit engagement**. This creates a KCC issue and the audit starts in planning.
3. RELIC: **Create audit finding**. This creates a KCC issue with a finding code in the form F-XXXX-001. The audit moves to in progress.
4. RELIC: **Create Corrective Action** with an owner and target date. This creates a KCC issue. The finding moves to in remediation and the corrective action starts as not_started.
5. RELIC: **Update Corrective Action Status** to in_progress, then to complete.
6. RELIC: **Verify Corrective Action** with result effective. The corrective action becomes verified and its issue moves to Done. The finding closes and its issue moves to Done.
7. When the audit's last finding closes, RELIC says all findings are closed and adds a comment to the audit issue. The audit stays open until the auditor closes it.
8. RELIC: **Update audit status** to completed. The audit issue moves to Done.

Corrective action order: not_started → in_progress → complete → verified. **verified** is final.

### Secondary path: corrective action not effective

At step 6, verify with result not effective. The corrective action becomes **requires_rework** and its issue stays In Progress with the comment "Verification result: not_effective" and your notes. To restart, ask RELIC to set it to in_progress, then complete it and verify again.

### Jira board moves

The app keeps its own status for each record, which is what the agents report. Dragging a KCC issue forward on the board updates the app status. For example, moving a corrective action from Backlog to In Progress changes not_started to in_progress.

The app ignores a backward or sideways move:
- dragging a requires_rework corrective action to Done leaves it requires_rework;
- dragging a verified one to In Progress leaves it verified.

In those cases the Jira column and the app status no longer match, so move the issue back. Restart rework through RELIC, not by dragging.

### What happens when something goes wrong

- **Verifying too early.** Verifying a corrective action that isn't complete is refused: `CA status is 'not_started'. Only a 'complete' corrective action can be verified.`
- **Invalid status changes.** Invalid status changes name the allowed next status, for example:
  - `Cannot transition from 'in_progress' to 'in_progress'. Allowed: complete`
  - `Cannot transition from 'verified' to 'in_progress'. Allowed: none (terminal state)`
- **Inactive frameworks.** Asking about a framework that isn't active returns `NOT_FOUND: No active framework matches '<name>'.`
- **A save that fails.** When the record itself can't be saved, the action returns an error that starts with what was not saved, for example `The finding was not saved: …. Nothing else was changed.` When the record is saved but a later step fails (for example creating its KCC issue), the reply says "Saved, with problems" and lists each step that failed.

## 7. Ecosystem Integration

Cross-app integration needs **Kindo Governance**, which creates and owns the GOV project. Without it, Kindo Compliance works fully on its own, and KNOT says: "Install Kindo/Governance to enable cross-app integration."

When a **GOV** project exists (it is created by Kindo Governance), Kindo Compliance registers itself there and shares events as GOV issues labelled `ecosystem-event`. Configure → Advanced → **Connected Apps** shows the peer apps it has found. Turning **Governance Integration** off there stops both sending and receiving events. Without GOV, the app works on its own.

**Events sent**

| Event | When |
|---|---|
| `audit_engagement_started` | An audit is created |
| `finding_opened` | A finding is created |
| `finding_closed` | A finding closes after verification |
| `corrective_action_overdue` | A corrective action passes its target date |

RELIC's reply includes the GOV event key separately from the record's own KCC key.

**Events received** (from other Kindo apps):
- `employee_departure` (Kindo HR)
- `change_implemented` and `change_rejected` (Kindo Change)
- `risk_tier_changed` (Kindo Governance)
- `training_completed` (Kindo Mentor)

## 8. Security & Permissions

Kindo Compliance keeps its records as issues in the **KCC** Jira project, and posts cross-app events to **GOV** when Kindo Governance is installed. Jira's permission scheme decides who can open those issues. Jira doesn't let an app change a project's permission scheme, so a Jira admin sets it once after install.

**Who should see the data.** Only the people who run compliance, plus Jira admins. A new project uses your site's default permission scheme, which usually lets everyone with Jira access browse it.

**What Kindo Compliance does for you**

- Keeps a project role called **Kindo Team** on KCC in step with your team on **Configure → Your Team**, when you save the team and once a day: people you add are added to the role, and people you remove are removed. Kindo creates the role the first time it's needed.
- Adds the same people to the Kindo Team role on GOV. It never removes anyone there, because every Kindo app adds its own team to GOV. Remove people from GOV yourself in **Project settings → People** for GOV.
- Checks KCC's permission scheme each time you open **Get Started** and shows a **Data access** message. Green: "KCC is restricted: only the Kindo Team role, Administrators and app accounts can browse it." A warning names who else can browse it and the scheme in use.
- Writes to GOV, and reads events from it, only when Kindo Governance set it up. A GOV project that someone else created is left alone.

**Set a restricted scheme (Jira admin, once per project)**

1. Go to **Jira settings → Issues → Permission schemes** and copy the default scheme. Give it a clear name, for example "Kindo restricted".
2. On **Browse Projects**, remove broad grants such as Application access, Any logged in user and groups. Grant **Project Role: Kindo Team**, **Project Role: Administrators** and **Project Role: atlassian-addons-project-access**.
3. Give the other permissions you use (create, edit, comment, transition) to the same holders.
4. Open **Project settings → Permissions** for KCC, choose **Actions → Use a different scheme**, and pick the restricted scheme. If you use Kindo Governance, do the same for GOV.
5. Open **Get Started** and click **Refresh Checks**. The Data access message turns green.

Keep **atlassian-addons-project-access** in the scheme. Jira gives app accounts, including Kindo's, their project access through that role.

Anyone with a Kindo Compliance license can still use the agents in Rovo chat. A restricted scheme limits who can open the KCC issues directly in Jira.

---

## 9. Troubleshooting

**The agent asks you to confirm the same "Please review" card again.**
- Cause: the action returned an error, and Rovo asks again instead of showing it.
- Fix: click **Cancel** on the repeated card and ask the agent what the action returned. It will quote the error, usually one of the messages below.

**`CA status is 'not_started'. Only a 'complete' corrective action can be verified.`**
- Cause: you tried to verify before the work was marked done.
- Fix: use **Update Corrective Action Status** to move it to in_progress and then complete, then verify.

**`Cannot transition from 'X' to 'Y'. Allowed: …`**
- Cause: the status change skips a step or goes backwards.
- Fix: use the status named after "Allowed". "Allowed: none (terminal state)" means the record is finished; a verified corrective action can't change.

**`NOT_FOUND: No active framework matches 'HIPAA'.`**
- Cause: the framework is seeded but not active.
- Fix: activate it in Configure → Frameworks, or name an active framework. The error lists the active frameworks.

**The Jira column and the agent disagree about a record's status.**
- Cause: someone dragged the issue backwards or sideways, which the app ignores.
- Fix: the agent's status is the record's status. Move the issue to the matching column.

**Get Started still shows a step as not done after you changed Configure.**
- Fix: click **Refresh Checks**.

**Proof Collected shows 100% while Requirements shows 0% covered.**
- Cause: Proof Collected measures whether the evidence you have is in date, not how many controls it covers.
- Fix: use **Requirements** (covered vs gaps) for coverage.

**An admin page still looks the same after an app update.**
- Cause: a Jira tab that was already open can keep showing the page from before the update, even when you navigate to it again.
- Fix: open the page in a new browser tab.

**The Dashboard shows no readiness or coverage.**
- Cause: no framework is active yet.
- Fix: activate a framework in Configure → Frameworks, then click **Refresh**.

**New KCC issues are assigned to someone unexpected.**
- Cause: they are assigned to the KCC project lead.
- Fix: reassign the issues in Jira.
