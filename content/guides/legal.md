# Kindo Legal — User Guide

{{video:legal-hero}}

## 1. Overview

Kindo Legal is a set of Rovo agents for an in-house legal team, working inside a dedicated Jira project. It covers four areas of legal operations: legal matters (ATTICUS), contract reviews (CLAUSE), regulatory alerts, litigation holds and filing deadlines (SENTINEL), and outside counsel spend (LEDGER). A fifth agent, BENCH, helps you set the app up and reports its health.

Every record the agents create becomes one issue in the Legal project, which doubles as your legal audit trail. The agents track and flag; they don't make legal decisions.

## 2. Getting Started

### What installing creates

On install, Kindo Legal sets up the following without any input from you:

- **A Jira project, `KLG` ("Kindo Legal").** Everything the agents create goes here.
- **An "Assign Legal Team" issue**, labelled `kindo-team-assignment`, `legal`, `onboarding`.
- **One "Operating Instructions" issue per agent** — "ATTICUS Operating Instructions", "CLAUSE Operating Instructions", and so on for SENTINEL, LEDGER and BENCH — labelled `kindo-agent-prompt` plus `kindo-<agent>`.
- **You, as the first team member.** The person who installs the app is added to the Legal team with the role General Counsel.
- **Four matter types** with default response and resolution times (see Configure).
- **If a `GOV` project exists** (it does when Kindo Governance is installed), an "App Registration: Kindo Legal" issue in GOV.

### The Get Started checks

Open **Jira settings → Apps → Kindo/Legal → Get Started**. The page shows "Setup Progress: N of 7 complete". Expand any item (▶) for What / Why / Action. After install, only **Contract standards set** usually needs action.

| Check | Turns green when | What to do |
|---|---|---|
| **Legal project created** | Shows "Project: KLG" | Created on install. |
| **Legal framework applied** | Shows "Framework: Kindo Legal Framework" | Applied on install. Adjust it in Configure → Matter Types & Routing, Contract Standards and Regulatory Configuration. |
| **Discovery scan complete** | Shows "N legal-relevant projects found" | Runs once on install; it can't be re-run from the admin pages. |
| **Legal team assigned** | At least one member | Configure → Legal Team. |
| **Matter types configured** | Shows "4 types defined" | Defaults count; edit in Configure → Matter Types & Routing. |
| **Contract standards set** | Shows "Playbook linked" once you add a playbook link, or "Signing authority set, no playbook link" when only the authority matrix is filled in. Shows "Not configured" until you add either. | Configure → Contract Standards. |
| **Peer apps connected** | Shows how many other Kindo apps are registered in the GOV project right now, or "No peers (standalone mode)" | Install other Kindo apps to connect them. |

## 3. Configure

**Jira settings → Apps → Kindo/Legal → Configure** has six tabs. Each has its own **Save** and **Reset to Defaults** button. Changes reach the agents straight away: a jurisdiction added on the Regulatory Configuration tab is reported back by BENCH on the next question.

### Legal Team
Who uses the app. Add each member by email address, with a name and a role (the add form defaults to Attorney). The person who installed the app is pre-filled as General Counsel. Only people on this list can use the actions that create or change records, and the LEDGER spend actions. Add everyone on the legal team who will work with the agents.

### Matter Types & Routing
Defaults:

| Type | Response SLA (hrs) | Resolution SLA (hrs) |
|---|---|---|
| Litigation | 24 | 720 |
| Regulatory | 48 | 1440 |
| Advisory | 72 | 2160 |
| Transactional | 48 | 1440 |

No default assignee is set. Adjust the SLAs to your own targets, add types with **Add Type**, and set a default assignee per type if you route by type.

A matter's type is one of these values, or a type you add here:

| Type | Use it for |
|---|---|
| litigation | Lawsuits, disputes, claims and demand letters |
| regulatory | Government inquiries, audits and regulatory investigations |
| advisory | General legal questions that need counsel input |
| transactional | Contracts, NDAs and deals |
| investigation | Internal investigations, for example HR or ethics cases |
| ip | Patents, trademarks and copyright |

Close variants are mapped to these values: "contract issue" or "NDA" becomes transactional, "lawsuit" becomes litigation. A type that matches none of them is refused, and ATTICUS lists the valid types.

### Contract Standards
Empty by default except **Renewal Tracking Window: 90 days**. Fill in:
- **Standard Terms Playbook** — a Confluence link or URL.
- **Non-Standard Term Flags** — the clauses CLAUSE lists for an attorney to check.
- **Signing Authority Matrix** — dollar thresholds by seniority.

Until you do, CLAUSE can record contracts but can't list clauses to review or check signing authority, and it tells you so.

### Regulatory Configuration
Applicable jurisdictions, a filing deadline calendar, a litigation hold template, and **SENTINEL Alert Routing**. All empty by default.

### Outside Counsel & Billing
Approved firms, rate cards by seniority, billing guideline templates, and spend alert thresholds per matter type. All empty by default. ATTICUS suggests approved firms whose practice areas match a matter's type, and LEDGER uses this tab for invoice review and cost analysis. Without spend thresholds, invoices are reported as "within budget" with "No budget".

### Ecosystem
Shows **Connected Peer Apps** and **Cross-App Cascade Rules** ("These rules are managed by BENCH"). Kindo Legal shares events with other Kindo apps through the GOV project; there is nothing to switch on — it happens when GOV exists.

**Connected Peer Apps** lists the other Kindo apps registered in the GOV project, read from GOV each time you open the tab, so an app installed later appears without any action from you. With no other Kindo apps registered, the tab shows **"Standalone mode"**.

## 4. Dashboard

**Jira settings → Apps → Kindo/Legal** opens the Dashboard.

- **Needs Your Attention** — items that need action, for example "2 litigation holds with pending acknowledgments".
- **Tiles:** Active Matters (with a breakdown by type), Legal Spend (total outside counsel), Contracts (pending review), Filing Deadlines, Closed (30d) (matters resolved in the last 30 days).
- **Litigation Holds → Pending Acknowledgments** — each hold with the custodians who haven't acknowledged, how many have ("Acknowledged: 1 of 3"), and the issue date.
- **Agents** — ATTICUS, CLAUSE, SENTINEL, LEDGER and BENCH, each "Active" or "Idle" with when it was last used. Idle means the agent hasn't been used for about a day, not that it's broken.
- **Recent Activity** (click **Show**) — the Configure change history ("Updated: regulatory", "Reset: ecosystem") with who made each change. Agent activity lives in the issue comments.

**Filing Deadlines** counts every open filing, with how many are due in the next 30 days and an "overdue" label when any are late. A filing due in three months shows as 1, "open · 0 due in 30 days".

A new install shows zeros until the agents create records.

## 5. Agents

Open **Ask Rovo**, then use the agent switcher at the top of the chat panel and search for the agent ("ATTICUS (Kindo Legal)"). Typing @ATTICUS in the message box does not switch agents.

When a required detail is missing, such as the law firm on an invoice, a contract's counterparty, a hold's custodians or a matter's jurisdiction, the agent asks you for it rather than filling it in.

Actions that create or change something show a **"Please review"** card first; the action runs only when you click **Confirm selected**. The card titles below are the action names as Rovo shows them. Most read-only actions run without a card and are described by what they do. The agent profile pages list conversation starters, not actions.

Actions that change a matter, or create a hold, contract or invoice for one, post a comment on the matter's issue, in this form:
`[ATTICUS] Status changed: Intake → Open by <your name>`

### ATTICUS — matters
**Role:** opens, tracks and updates legal matters.

**Key actions:**
- **Create Legal Matter** — type, jurisdiction, exposure, parties, description. Creates a `[ADVISORY] US-NY -- …` style issue, status Intake. If you give the matter a title, the title follows the type and jurisdiction in the issue summary; otherwise the description does. Exposure can be a level (low, medium, high or critical), which is stored as that level, or an estimated amount. ATTICUS also suggests approved firms whose practice areas match the matter's type.
- **Update Legal Matter** — status, privilege flag, notes, resolution summary.
- Read-only: matter details with status history, a legal dashboard by type, status and exposure, counsel routing for a matter (the same firm suggestions as at create, best match first), and a privilege reminder.

**Example:** ask ATTICUS to create an advisory matter in US-NY with low exposure. The "Create Legal Matter" card lists the values; after you confirm, ATTICUS replies "Matter Created: KLG-… Status: Intake". Ask it to open the matter, and the "Update Legal Matter" card is followed by a comment on the matter: "[ATTICUS] Status changed: Intake → Open / Note: intake reviewed". The legal dashboard then counts it as an active matter.

**Setup:** you must be on the Legal Team.

**Tips:**
- Matter statuses (Intake, Open, On Hold, Closed) belong to the app. The Jira workflow status of the issue stays **To Do**. Use ATTICUS or the Dashboard for the real status.
- Matters don't follow a fixed order: a declined or withdrawn matter can be closed straight from Intake, and an Open matter can go On Hold and back. Only backward moves from Closed are refused.
- When no approved firm fits, counsel routing says so ("No firm on the panel lists advisory or US-NY.") and lists the firms on your panel with their practice areas. Counsel selection is always yours; the suggestions are advisory.
- If a new request matches a matter that is already open, ATTICUS doesn't create a second one. It adds a comment to the existing matter and tells you that only a comment was added and nothing else on it changed. To change that matter, use **Update Legal Matter**; to open a separate one, say so and change the description.

### CLAUSE — contracts
**Role:** records contracts for review and tracks renewals.

**Key actions:**
- **Submit Contract for Review** — type, counterparty, value, effective and expiry dates, and optionally **Related Matter**. Creates `[MSA] … -- Contract Review`.
- Read-only: contract details, renewals grouped by 30/60/90 days, signing authority check, and a terms check. The terms check lists the clauses your Contract Standards say an attorney must review for that type of contract. It doesn't read the contract's text, so it doesn't say whether a clause in the contract differs from your standards; that review is your attorney's.

**Example:** submit an MSA with "Ad Agency LLC" for $12,000, related to an open matter. CLAUSE creates the contract issue and confirms "An audit comment has been posted to this matter". The matter gets "[CLAUSE] Contract review submitted: MSA with Ad Agency LLC ($12,000)".

**Setup:** Legal Team membership; fill in Contract Standards for the authority and terms checks.

**Tips:** without Contract Standards, the authority check returns "Delegation of authority rules are not currently configured in the system" and the terms check says there are "no standard NDA terms configured in your playbook yet". Name the related matter in your request if you want the contract linked to it; otherwise nothing is posted on the matter.

### SENTINEL — regulatory, holds and filings
**Role:** tracks regulatory changes, litigation holds and filing deadlines.

**Key actions:**
- **Create Regulatory Alert** — regulation, jurisdiction, change type, effective date. Creates `[REGULATORY] AMENDED -- …`, status Identified.
- **Issue Litigation Hold** — related matter, custodians, scope, date range. Creates `[HOLD] Litigation Hold -- <matter>`, priority Highest. The hold issue's description tells custodians how to acknowledge it.
- **Acknowledge Litigation Hold** — a custodian asks SENTINEL to acknowledge a hold by its issue key ("Acknowledge litigation hold <key>"). SENTINEL recognises them from their Atlassian account, so custodians don't need to be on the Legal team. Anyone who isn't a custodian on that hold is told so. Acknowledging twice changes nothing. The hold gets a comment: "[SENTINEL] Acknowledged by <name> (<date>)."
- **Record Hold Acknowledgment** — a Legal team member records that a custodian acknowledged another way, for example by email, with an optional note on how it was received. The hold gets a comment saying who recorded it.
- **Manage Filing Deadlines** — with filing details it creates `[FILING] … (Due: date)` with reminders 30, 14, 7, 3 and 1 days before; with no details it lists upcoming and overdue filings. The list still shows an empty "Please review" card; confirming it only lists, nothing is created.
- Read-only: regulatory overview by jurisdiction and status, and hold acknowledgment status: who has acknowledged (by themselves, or recorded by a team member), who is still outstanding, and escalation flags.

**Example:** a hold on a matter for three custodians creates a hold issue (status Issued, each custodian "Pending") and posts "[SENTINEL] Litigation hold issued: 3 custodians" on the matter. Hold status then reports "Acknowledgment Progress: 0 / 3 Custodians … Escalations (Past 48h Threshold): 0". A filing due in three months appears in the filing list with its days remaining.

**Setup:** Legal Team membership, except for custodians acknowledging their own hold.

**Escalation and reminders:** a daily check posts one "HOLD ESCALATION" comment on a hold when custodians are still outstanding after the acknowledgment threshold (48 hours by default), naming them. After that it posts at most one "HOLD REMINDER" a week, and nothing once everyone has acknowledged. Filing reminders work the same way: each reminder, and the overdue notice, is posted once on the filing issue rather than every day.

**Tips:** the hold comment and the GOV event give only the number of custodians, not their names. Name custodians by their exact display name or email when you issue a hold, so SENTINEL can recognise them when they acknowledge.

### LEDGER — outside counsel spend
**Role:** records outside counsel invoices and reports spend.

**Key actions:**
- **Submit Invoice for Review** — firm, matter, amount, period, fee arrangement. Creates `[BILLING] … -- $2,400 (2026-11)`. If Outside Counsel & Billing lists approved firms, a firm on the list is saved with the list's spelling. A firm that isn't on the list is still accepted, and LEDGER asks you to confirm it. An invoice counts as already recorded only when the firm, matter, period and amount all match one LEDGER has; then LEDGER adds a comment to that invoice instead of creating a second one, and tells you nothing else on it changed. A second invoice from the same firm for the same period with a different amount or matter is recorded as a new invoice.
- Read-only: spend report, billing audit (flags invoices well above a firm's average) and department KPIs.

**Example:** a $2,400 hourly invoice for a matter creates a billing issue and posts "[LEDGER] Invoice recorded: Test Counsel LLP $2,400 for 2026-11" on the matter. The billing audit then reports total spend and invoice count, with any anomalies.

**Setup:** Legal Team membership. Every LEDGER action, including the reports, is limited to team members.

**Tips:** LEDGER flags and reports; it never approves, rejects or disputes invoices. Budget checks need spend thresholds on the Outside Counsel & Billing tab.

### BENCH — setup and health
**Role:** answers setup questions and reports the app's health and cross-app status.

**Key actions:** status (configuration health, onboarding, peer apps, GOV access), the cross-app event log, and peer registration.

**Example:** asked for status, BENCH reports whether onboarding is complete, whether it has write access to GOV with its registration issue and the events it has written, and the peer Kindo apps registered in GOV.

**Tips:** start with "Show me the health of my legal setup" or "What should I configure first?".

### Working with any KLG issue
- **Update KLG project issue** adds a comment to a KLG issue. It refuses issues outside the Legal project.
- A read action shows any KLG issue's summary, status, labels and description.

## 6. Workflows

### Happy path: a new matter with its records
1. **ATTICUS → Create Legal Matter.** The matter is created at Intake.
2. **ATTICUS → Update Legal Matter** to Open. A comment is added to the matter.
3. **SENTINEL → Issue Litigation Hold** for the matter's custodians. The hold issue, a comment on the matter, and a GOV event if GOV exists.
4. **CLAUSE → Submit Contract for Review** with the matter as Related Matter. The contract issue and a comment on the matter.
5. **LEDGER → Submit Invoice for Review** for the matter. The billing issue and a comment on the matter.
6. **ATTICUS → Update Legal Matter** to Closed with a resolution summary.

After steps 2–5, the matter carries one comment from each agent — ATTICUS, SENTINEL, CLAUSE and LEDGER — so its issue is the full record.

### Secondary: regulatory tracking
1. **SENTINEL → Create Regulatory Alert.** Created at Identified.
2. **SENTINEL → Manage Filing Deadlines** with the filing details. The filing is created and reminders are scheduled.
3. Ask SENTINEL for the regulatory overview and the filing list; both include the new records.

### When something goes wrong
- **The same request sent twice within two minutes** (Rovo sometimes re-sends a confirmed request) creates only one record. The agent returns the record it already made and answers as it did the first time, for example "Created matter KLG-…".
- **An issue outside KLG** is refused: "I am only authorized to read and update issues within the Legal project (KLG)." The other issue is left unchanged.
- **Missing configuration** doesn't fail; the agent tells you what to set up (see CLAUSE and ATTICUS).

## 7. Ecosystem Integration

Cross-app integration needs **Kindo Governance**, which creates and owns the GOV project. Without it, Kindo Legal works fully on its own, and BENCH says: "Install Kindo/Governance to enable cross-app integration."

When Kindo Governance is installed, a `GOV` project exists and Kindo Legal registers itself there on install. Other Kindo apps register in the same project. Get Started, Configure → Ecosystem and BENCH list them from GOV as it is now, so an app installed later shows up there too.

**What Kindo Legal sends.** Issuing a litigation hold posts a GOV issue titled `[EVENT] litigation_hold_issued — from kindo-legal`, labelled `ecosystem-event`, `event-litigation_hold_issued` and `source-kindo-legal`. It carries the hold and matter keys, scope, date range and the custodian count. Kindo Legal also sends `contract_executed` and `regulatory_filing_submitted` when a contract or filing issue reaches a signed or filed status.

**What it listens for.** `employee_departure` from Kindo HR (flagging matters and holds involving the person), `finding_opened` and `finding_closed` from Kindo Compliance (an advisory matter when the finding has legal implications), and `change_implemented` / `change_rejected` from Kindo Change (logged). BENCH's event log shows the events received.

## 8. Security & Permissions

Kindo Legal keeps its records as issues in the **KLG** Jira project, and posts cross-app events to **GOV** when Kindo Governance is installed. Jira's permission scheme decides who can open those issues. Jira doesn't let an app change a project's permission scheme, so a Jira admin sets it once after install.

**Who should see the data.** Only the people who run legal, plus Jira admins. A new project uses your site's default permission scheme, which usually lets everyone with Jira access browse it.

**What Kindo Legal does for you**

- Keeps a project role called **Kindo Team** on KLG in step with your team on **Configure → Legal Team**, when you save the team and once a day: people you add are added to the role, and people you remove are removed. Kindo creates the role the first time it's needed.
- Adds the same people to the Kindo Team role on GOV. It never removes anyone there, because every Kindo app adds its own team to GOV. Remove people from GOV yourself in **Project settings → People** for GOV.
- Checks KLG's permission scheme each time you open **Get Started** and shows a **Data access** message. Green: "KLG is restricted: only the Kindo Team role, Administrators and app accounts can browse it." A warning names who else can browse it and the scheme in use.
- Writes to GOV, and reads events from it, only when Kindo Governance set it up. A GOV project that someone else created is left alone.

**Set a restricted scheme (Jira admin, once per project)**

1. Go to **Jira settings → Issues → Permission schemes** and copy the default scheme. Give it a clear name, for example "Kindo restricted".
2. On **Browse Projects**, remove broad grants such as Application access, Any logged in user and groups. Grant **Project Role: Kindo Team**, **Project Role: Administrators** and **Project Role: atlassian-addons-project-access**.
3. Give the other permissions you use (create, edit, comment, transition) to the same holders.
4. Open **Project settings → Permissions** for KLG, choose **Actions → Use a different scheme**, and pick the restricted scheme. If you use Kindo Governance, do the same for GOV.
5. Open **Get Started** and click **Refresh Checks**. The Data access message turns green.

Keep **atlassian-addons-project-access** in the scheme. Jira gives app accounts, including Kindo's, their project access through that role.

---

## 9. Troubleshooting

**A "Please review" card appears twice.**
Rovo sometimes shows the same card twice for one request. Confirm one card only, the newest; only one record is created.

**The request is refused for permission.**
Write actions and all LEDGER actions are limited to people on Configure → Legal Team. Add the person to the team.

**The agent can't be found, or an @mention doesn't work.**
Use the agent switcher at the top of the Rovo chat panel and search "ATTICUS (Kindo Legal)" (or the other agent names). The Dashboard's Agents panel shows when each was last used.

**The Dashboard shows zeros.**
It only shows records the agents created. Create a matter through ATTICUS and click **Refresh**.

**"No firm on the panel lists …"**
No approved firm's practice areas match that matter type. Add firms, or their practice areas, on Outside Counsel & Billing.

**"Delegation of authority rules are not currently configured" / "no standard NDA terms configured".**
Contract Standards is empty. Fill it in; the Get Started check "Contract standards set" turns green.

**"This request matches open matter KLG-…, so no new matter was created."**
An open matter already matches your request, so ATTICUS added a comment to it instead of creating another. Nothing else on that matter changed. Update it with ATTICUS, or ask for a separate matter with a different description. CLAUSE, SENTINEL and LEDGER answer the same way for a matching contract review, regulatory alert or invoice.

**"I am only authorized to read and update issues within the Legal project (KLG)."**
The agents only touch issues in the Legal project. Use the issue's own app or Jira for issues elsewhere.

**The Ecosystem tab says "Standalone mode" but other Kindo apps are installed.**
The tab lists the Kindo apps registered in the GOV project, which needs Kindo Governance. Check that Kindo Governance is installed, then reopen the tab, or ask BENCH for status to see what is registered in GOV.

**A matter shows Closed in ATTICUS but To Do in Jira.**
Expected: matter status is tracked by the app, not by the Jira workflow.

**BENCH says onboarding is incomplete.**
Ask BENCH for status. It names what is missing — for example the team list or an agent's Operating Instructions issue — and marks onboarding complete once everything is in place.
