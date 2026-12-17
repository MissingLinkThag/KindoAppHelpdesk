# Kindo Governance (WALDO) — User Guide

## 1. Overview

Kindo Governance keeps a register of the projects, apps and AI components on your Jira site, scores how far each one can be trusted, and records policies and access rules about them. The work is done by five Rovo agents, and every decision they make is written to a Jira project called **GOV**, so the GOV project is your audit trail.

In Jira the app appears as **Kindo/Governance** in the admin sidebar and on the Atlassian Marketplace, and as **Configure Kindo Governance** on its settings page. In Rovo the agents appear as **WALDO (Kindo Governance)**, **CENSUS (Kindo Governance)**, **EMBER (Kindo Governance)**, **DECREE (Kindo Governance)** and **VISTA (Kindo Governance)**.

| Agent | Job |
|---|---|
| CENSUS | Registers components and sets their risk tier, owner and review dates |
| EMBER | Records trust events and keeps each component's trust score |
| DECREE | Policies, data classification and access rules |
| VISTA | Read-only reports: dashboard, risk posture, board report, trends |
| WALDO | Setup advisor: permissions, configuration, health check, peer apps |

When other Kindo apps (Change, HR, Mentor, Compliance, Legal) are installed, the GOV project is also where they exchange events (see section 7).

## 2. Getting Started

### What install creates

On install the app creates the GOV project and these issues:

| Summary |
|---|
| App Registration: Kindo Governance |
| Assign Governance Team |
| CENSUS, EMBER, DECREE, VISTA and WALDO Operating Instructions (one issue each) |

It also scans the site for projects and Forge apps, applies the KGF-1 framework, and adds the person who installed it to the governance team as an Admin.

### The Get Started page

Open **Jira admin settings → Marketplace apps → Kindo/Governance → Get Started**. The page shows "Setup Progress: N of 7 complete" and one row per check. Expand a row (▶) to see what the check is, why it matters and what to do. Use **Refresh Checks** after making a change.

| Check | Shown when complete | How to make it green |
|---|---|---|
| Discovery scan complete | "28 projects, 27 apps found" | Runs on install. If components are missing, run a re-scan from Configure → Discovery. |
| GOV project created | "Project: GOV" | Created on install. If it is missing, contact support. |
| Governance framework applied | "Framework: Generalized KGF" | Applied on install. Customise the controls in Configure → Framework. |
| Governance team assigned | "1 member" | Configure → Team: add at least one governance admin. |
| Components classified | "2/2 classified" | Give each governed component a risk tier (T1–T4) with CENSUS. |
| Component owners assigned | "2/2 with owners" | Assign owners through CENSUS. |
| Peer apps connected | "0 peers connected" | Install other Kindo apps. See the note below. |

When all seven pass, the page reads "All checks passed — Your governance platform is fully configured. All agents are ready."

Every row also suggests a question to ask WALDO, such as "Ask WALDO to prioritize which components to classify first".

**Seeing which Kindo apps are connected:** "Peer apps connected" counts as complete whatever number it shows, because Kindo/Governance also works on its own. Each Kindo app registers itself in GOV as an "App Registration" issue, and the count is read from those issues as they are now, so an app installed or removed since Kindo/Governance was installed is counted correctly. The **Registered Peer Apps** list on Configure → Ecosystem and WALDO's peer app discovery read the same issues. Peer apps are read only from the GOV project Kindo/Governance created.

### Starter policies

The Get Started page has a **Starter policies** section with a **Create starter policies** button. It creates six draft policies in KGF wording, one per policy type (usage, access, data handling, deployment, monitoring and incident response), owned by the role "Governance lead", each with a GOV issue. A policy that already exists by name is not created again, and the button is unavailable once all six exist. Drafts change nothing until they are approved (see DECREE in section 5).

## 3. Configure

Open **Configure App** from Get Started, or the Configure page for Kindo/Governance. There are six tabs. Each tab has **Save** and **Reset to Defaults** buttons, and a link to discuss the section with WALDO. Click Save to keep a change.

### Team

This is the list of people who review governance decisions and approve risk classifications. Team members can create and change governance records through the agents. When you save, emails are matched to Atlassian accounts.

- **Fields:** the person's email, Display Name, and Role. The roles are **Admin**, **Reviewer** and **Auditor**; the default is Reviewer.
- **Default:** the person who installed the app, shown by name, with the Admin role.
- **What to change:** add the people who own AI and application risk. Without a team, "all governance actions default to site admins — nobody is specifically accountable."

### Risk Tiers

There are four tiers. T1 gets the lowest scrutiny and T4 the highest. CENSUS uses these settings when it classifies components and schedules reviews.

| Tier | Default name | Default description | Review frequency |
|---|---|---|---|
| T1 | Low Scrutiny | Internal tools, non-customer-facing, no sensitive data | Annual |
| T2 | Moderate Scrutiny | Internal with internal data access, or customer-facing with no data access | Semi-Annual |
| T3 | High Scrutiny | Customer-facing with data access, or internal with sensitive/confidential data | Quarterly |
| T4 | Critical Scrutiny | Autonomous decision-making, restricted data access, regulatory implications | Monthly |

The review frequency sets the next review date. Moving a component to T2 sets its next review about six months out.

### Trust Scoring (EMBER)

This tab sets the trust score thresholds, the decay rate and the violation severity weights that EMBER uses.

| Setting | Default |
|---|---|
| Green at or above | 80 |
| Yellow at or above | 50 |
| Red | below the Yellow threshold |
| Decay Rate (points per day without a positive signal) | 2 |
| Alert Threshold (score below which a notification is sent) | 40 |
| Drift Threshold (points, 1–100) | 15 |
| Drift Window (days, 1–90) | 7 |
| Violation weights: Critical / High / Medium / Low | 35 / 20 / 10 / 5 |

The stored trust score is the component's score of record, and trust events adjust it:

- A negative event lowers the score by its severity's weight. With the defaults, a critical event takes a component from 100 to 65.
- A positive event raises the score by half its severity's weight, and by at least 1 point.
- A neutral event leaves the score unchanged.

The score always stays between 0 and 100. EMBER can also show a five-factor model of the score as advice; that model never replaces the stored score.

The **Drift** settings apply to Kindo agents and agents you register with CENSUS. EMBER flags an agent when its trust score drops by more than the Drift Threshold within the Drift Window, and clears the flag when the score recovers. With the defaults, an agent is flagged when its score falls more than 15 points in 7 days. See the Dashboard's **Trust drift** section (section 4).

### Framework

This tab shows the active framework, "Generalized KGF", version 1.0, status Applied, with the date it was applied. It lists 27 controls, all enabled by default:

- **T1 (3):** registration, ownership, basic_change_tracking
- **T2 (5):** registration, ownership, change_tracking, access_controls, periodic_testing
- **T3 (8):** the T2 controls plus behavioral_monitoring, incident_response, data_classification
- **T4 (11):** the T3 controls plus continuous_monitoring, mandatory_human_in_loop, quarterly_access_review, drift_detection

**Add Custom Control** takes a Control Name, a Description and a Risk Tier (default "T1 — Low").

### Discovery

| Setting | Default |
|---|---|
| Auto-Scan Interval (Daily, Weekly or Manual Only) | Weekly |
| Include Patterns (project key patterns, comma-separated) | `*` |
| Exclude Patterns | empty |
| Shadow AI Detection (marks apps found by the scan that aren't Kindo apps) | on |
| Sensitivity (Low, Medium or High) | Medium |

Every scan follows these settings, whether it runs on install, on schedule, from **Scan Now** or when you ask WALDO to rescan:

- **Auto-Scan Interval:** a scan runs automatically once the last scan is older than the interval. With Manual Only, scans run only when you ask for one.
- **Include and Exclude Patterns:** only projects whose keys match an include pattern and no exclude pattern are scanned. The GOV project and the other Kindo apps' projects are always kept.
- **Shadow AI Detection and Sensitivity:** with detection on, the scan marks installed apps that aren't Kindo apps as Shadow AI. **High** marks every such app; **Medium** marks those whose name or description uses common AI terms; **Low** uses a shorter list of AI terms. With detection off, no app is marked. Kindo apps are never marked.

**Last Scan** shows when the most recent scan ran and its result, for example "Found 28 projects, 27 apps", and the date of the next automatic scan. **Scan Now** runs a scan immediately. If a scan has just run or is still running (within about two minutes), Scan Now doesn't start another one; you get the result of that scan.

### Ecosystem

This tab shows "GOV Project: GOV", a **Registered Peer Apps** list (see "Seeing which Kindo apps are connected" in section 2), and three **Cross-App Data Sharing** toggles:

- Share the component catalog and risk tier changes with peers (component_catalog_updated, risk_tier_changed)
- Share policy approvals and retirements (policy_approved_retired)
- Share security incidents from trust events (security_incident)

All three are on for a new install. Upgrading keeps the settings you already have. Events are posted only to the GOV project that Kindo/Governance created; if that project doesn't exist, nothing is posted.

Saving shows "Saved — Ecosystem settings saved successfully."

With a toggle off, the change is still recorded as a comment on the component's GOV issue, but no event is posted. The agents cannot change these toggles; use this tab.

## 4. Dashboard

Open the Kindo/Governance app page under Jira admin settings. The panels load when you open the page, so use **Refresh** or reload to see recent agent work.

| Panel | Shows |
|---|---|
| Total Components | Every component in the register: discovered and governed |
| Component Breakdown | **Governed** (registered through CENSUS), **Discovered** (found by the scan) and **Decommissioned** |
| Trust Posture | Components by trust colour, using the Trust Scoring thresholds |
| Overdue Reviews | Governed components whose review date has passed |
| Agent Status | Each agent with Active and its last activity, for example "CENSUS Active 2 hr ago" |
| Recent Config Changes | Saves from the Configure page, by section, for example "ecosystem — Updated ecosystem configuration" |
| Recent WALDO Actions | Changes made through WALDO. Read-only requests to WALDO, such as a health check, are not listed |

New and discovered components start at a trust score of 100 and show as Green. With the default weights, a critical trust event brings a component to 65, which shows as Yellow.

**Overdue review alerts.** A daily check opens a "[Review Overdue]" issue in GOV for each governed component whose review date has passed, and a "[Policy Review Overdue]" issue for each active policy past its review date. Each alert is raised once and stays open while the review is overdue; it is not repeated every day. If someone closes an alert while the review is still overdue, a new alert is raised 7 days later.

### Agent score history and trust drift

Kindo/Governance records one trust score per agent per day, for Kindo agents (the Kindo apps found by the scan) and the agents you register with CENSUS. Each agent's tier is the one on its component record.

The **Trust drift** section lists the open drift flags: each agent's name, its score before the drop and its lowest score since, its GOV issue and when it was flagged. An agent is flagged when its trust score drops by more than the Drift Threshold within the Drift Window (defaults: more than 15 points in 7 days; set in Configure → Trust Scoring). The check runs daily; **Check drift now** runs it straight away.

When an agent is flagged, EMBER opens one "[DRIFT]" issue in GOV for it, assigned to the agent's owner when it has one, listing the trust events that moved the score. If the score keeps falling by another full threshold, EMBER adds a comment. When the score is back within the threshold of where it started, EMBER comments that the flag is cleared. A later drop on the same agent is commented on the same issue.

### Board report

The **Board report** section builds a report for Kindo agents and agents you register. Choose a period (**This quarter**, **Last 30 days**, **Last 90 days** or **Last 12 months**) and click **Generate report**. It shows:

- **Agents by tier:** the number of agents in T1–T4 and unclassified.
- **Trust scores and trend:** the average score now and at the start of the period, how many agents are falling or rising, and each agent's score and change. The trend uses the daily score records, so it fills in as days pass.
- **Drift flags:** open flags, and how many were raised and cleared in the period.
- **Policy coverage:** active, draft and overdue-for-review policies, and any tier without an active policy.
- **Open findings:** open findings received from Kindo/Compliance, when it is installed.

Print the page, or copy the **Text version** below the report into your board pack. When you ask VISTA for a board report, it includes the same agent posture.

## 5. Agents

Open **Ask Rovo** and use the agent switcher at the top of the chat panel. Search for the agent's name, for example "CENSUS"; an @mention in the chat does not switch agents. Before any action that changes a record, a **Please review** card appears showing the inputs; nothing is written until you confirm it. Read-only actions run without a card and are described below by what they do.

- **Names, not IDs:** agent replies, GOV issue text and the admin pages show people by name.
- **Repeated requests:** if Rovo sends the same create request twice, for example when an action takes a while, the agent returns the record it already made instead of a second copy, and replies as it did the first time.
- **Settings:** when you ask CENSUS, EMBER or WALDO about a setting, such as the risk tiers, review frequencies or trust thresholds, the agent reads the current configuration first and answers from it.

### CENSUS — component registry

- **Write actions:** **Register governed component** and **Update component** (tier, owner, other details).
- **Read actions:** get a component, list the registry, list reviews due.
- **Example:** ask CENSUS to register "Invoice Bot 2.4.0". It creates a GOV issue "[Governed Component] Invoice Bot 2.4.0" with an advisory tier of T1 and a trust score of 100. Move it to T2 with a reason, and the change is a comment on that issue, for example: "Risk tier set to T2 (was T3) by CENSUS. Reason: …". The issue's tier label changes to `t2`, and a risk_tier_changed event is posted.
- **Owner:** the component's owner is the assignee of its GOV issue. Give the owner as a name or email. When the owner changes, CENSUS reassigns the issue and adds a comment about the change.
- **Status:** the component's GOV issue follows the component's status: an active component's issue stays in To Do, under review moves it to In Progress, and decommissioned moves it to Done.
- **AI agents:** when you register a component of type agent, CENSUS asks for its tools, knowledge scope, web search and creator. Give the creator as a person's name, or "me". If no one or more than one person matches, CENSUS asks you who you mean. The GOV issue shows the creator by name.
- **Tip:** give a reason with every tier change. It is written into the comment and into the event that peer apps receive.

### EMBER — trust scoring

- **Write action:** **Log trust event**.
- **Read actions:** get a trust score, check drift (including the trust-score drift and open drift flags for Kindo agents and agents you register; see section 4), list trust signals.
- **Scoring:** the stored trust score is the score of record. Each logged event adjusts it by the severity weights set in Configure → Trust Scoring (see section 3).
- **Audit trail:** each logged event is commented on the component's GOV issue, for example "Trust event logged by EMBER: policy violation, high, negative. … Trust score 100 → 80 (trusted). Logged by <name>." For a critical event, the incident comment below takes its place.
- **Example:** log a critical policy_violation against a component with a score of 100. With the default weights the score goes to 65, which is provisional (Yellow). EMBER opens an "[INCIDENT] Critical trust event escalated — <component>" issue, comments on the component's issue "Critical trust event escalated to incident …", links the two issues with Relates, and posts a security_incident event.
- **Tip:** EMBER accepts only its own set of event types. For example, policy_violation is accepted and security_violation is not. Ask EMBER which types it accepts.

### DECREE — policies, classification and access

- **Write actions:** **Create governance policy**, **Update governance policy**, **Approve governance policy**, **Set data classification** and **Create access rule**.
- **Read actions:** classify data from a description, list policies, check access, list exceptions.
- **Policy lifecycle:** draft → active → retired. A new policy is always a draft. It becomes active only through Approve governance policy. The policy's GOV issue follows its status: a draft stays in To Do, an active policy moves to In Progress, and a retired policy moves to Done.
- **Who approves:** only the signed-in user can approve, and only if they are on the governance team (Configure → Team) with the Admin or Reviewer role. The agents never approve a policy for anyone.
- **Example:** a new policy is created as a draft and no event is posted. Approving it with notes adds a comment ("Policy approved by DECREE — now active. status: "draft" → "active" Approval notes: …") and posts a policy_approved_retired event. Retiring a policy posts the same event.
- **More examples:** classifying "customer invoice amounts and billing emails" returns **confidential**, and setting that classification on a component adds a comment to its issue. An access check against an access rule returns, for example, "requires_approval" with the matching rule.
- **Tip:** retired policies are left out of the policy list by default. Ask DECREE to include retired policies to see them.

### VISTA — reporting

VISTA is read-only. It produces a governance dashboard summary, a risk posture report, a board report, trends, and a comparison across tiers. The board report takes a period (this quarter, or a number of days) and includes the agent posture described under Board report in section 4. Its figures match the other agents, for example the average trust across your governed components.

### WALDO — setup advisor

WALDO is read-only. It checks your permissions (for example "governance_team" with full scope), shows the current configuration, runs a health check, discovers peer apps, maps the topology and resolves component owners.

- **Tip:** the WALDO health check also runs the app's maintenance pass, which refreshes trust levels. Run one after an upgrade, then reload the Dashboard. The pass also runs daily.

## 6. Workflows

### Happy path: bring a component under governance

1. **CENSUS — Register governed component.** Give the name, owner and a description of the data it touches. Creates a "[Governed Component]" issue in GOV at a trust score of 100.
2. **CENSUS — Update component.** Set the risk tier, with a reason. Adds a comment, updates the tier label, and sets the next review date from the tier's review frequency.
3. **DECREE.** Classify the data, then **Set data classification** on the component.
4. **DECREE — Create access rule** if access needs approval.
5. **DECREE — Create governance policy**, then **Approve governance policy.**
6. **VISTA.** Report on the result. On Get Started, the classified and owners counts go up.

### Secondary path: a trust incident

1. **EMBER — Log trust event** with severity critical.
2. The score drops, the component turns Yellow or Red, and an "[INCIDENT]" issue is opened and linked to the component's issue, which gets a comment naming the incident.
3. Investigate in the incident issue.

### When something goes wrong

- **Activating a policy by editing it** is refused: "Policies become active only through approval. Use Approve governance policy (decree-approve-policy)." Use the approve action instead.
- **A Please review card that isn't confirmed** means nothing is written. Older cards from earlier chats can remain on screen, so confirm the newest one.

## 7. Ecosystem Integration

Events are GOV issues titled "[EVENT] <event type> — from <app>". They carry the labels `ecosystem-event`, `event-<type>` and `source-<app>`. When an app processes an event, it adds a comment to that issue.

### Events Governance posts

| Event | When |
|---|---|
| risk_tier_changed | A component's tier changes |
| security_incident | A critical trust event opens an incident |
| policy_approved_retired | A policy is approved or retired |
| component_catalog_updated | Components are registered, or their tier, owner, status or deployment scope changes. Changes made within about two minutes share one event |

risk_tier_changed, security_incident and policy_approved_retired can each be switched off in Configure → Ecosystem.

### Events Governance receives

| Event | From | What Governance does |
|---|---|---|
| change_rejected | Kindo Change | Records it against the component as a trust event, with a comment such as "Processed by Kindo Governance (neutral_trust_event)." |
| employee_departure | Kindo HR | Checks whether the person owns any governed component |
| change_implemented | Kindo Change | Processed and commented on the event issue |
| employee_role_change, new_hire, employee_onboarded | Kindo HR | Processed and commented on the event issue |
| finding_opened, finding_closed, corrective_action_overdue, audit_engagement_started | Kindo Compliance | Processed and commented on the event issue |

Events are processed as they arrive. Events posted before Governance could process them, for example before it was installed, are not replayed.

### Standalone

All agents and admin pages work without other Kindo apps installed.

## 8. Security & Permissions

Kindo Governance writes its records, and the events other Kindo apps exchange, to the **GOV** Jira project. Jira's permission scheme decides who can open those issues. Jira doesn't let an app change a project's permission scheme, so a Jira admin sets it once after install.

**Who should see the data.** Only the people who run governance, plus Jira admins. A new project uses your site's default permission scheme, which usually lets everyone with Jira access browse it.

**What Kindo Governance does for you**

- Keeps a project role called **Kindo Team** on GOV up to date with your team on **Configure → Team**: people you add are added to the role when you save the team. It never removes anyone from the role, because every Kindo app adds its own team to GOV. Remove people from the role yourself in **Project settings → People** for GOV.
- Checks GOV's permission scheme each time you open **Get Started** and shows a **Data access** message. Green: "GOV is restricted: only the Kindo Team role, Administrators and app accounts can browse it." A warning names who else can browse it and the scheme in use.
- Marks the GOV project it creates as Kindo's. If a project called GOV already exists on your site and wasn't set up by Kindo Governance, the app never writes to it, and Get Started shows a **GOV project conflict** message. Change that project's key in its project settings, then refresh Get Started.

**Set a restricted scheme (Jira admin, once per project)**

1. Go to **Jira settings → Issues → Permission schemes** and copy the default scheme. Give it a clear name, for example "Kindo restricted".
2. On **Browse Projects**, remove broad grants such as Application access, Any logged in user and groups. Grant **Project Role: Kindo Team**, **Project Role: Administrators** and **Project Role: atlassian-addons-project-access**.
3. Give the other permissions you use (create, edit, comment, transition) to the same holders.
4. Open **Project settings → Permissions** for GOV, choose **Actions → Use a different scheme**, and pick the restricted scheme.
5. Open **Get Started** and click **Refresh Checks**. The Data access message turns green.

Keep **atlassian-addons-project-access** in the scheme. Jira gives app accounts, including Kindo's, their project access through that role.

---

## 9. Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| Dashboard Trust Posture shows every component Yellow after an upgrade | Trust levels have not been refreshed for the new version yet | Ask WALDO to run a health check, then reload the Dashboard. The daily maintenance pass also fixes it. |
| "Policies become active only through approval. Use Approve governance policy (decree-approve-policy)." | You asked DECREE to change a policy's status to active | Ask DECREE to approve the policy |
| An event comment from Kindo Governance says ownership cannot be checked | The event didn't name a person Governance could match, for example a new hire who isn't a Jira user yet | No action needed; the event was received but there was no one to match |
| An [EVENT] issue in GOV has no "Processed by Kindo Governance" comment | Governance does not receive that event type, or the event was posted before Governance could process it | Check the received-events list in section 7 |
| "Peer apps connected: 0 peers connected" though other Kindo apps are installed | The other apps have no active "App Registration" issue in the GOV project Kindo/Governance created | Check the "App Registration" issues in GOV, then click **Refresh Checks** a few minutes later, or ask WALDO to discover peer apps |
| "Recent WALDO Actions: No recent WALDO actions." after using WALDO | The panel lists actions that change GOV; WALDO is read-only | Nothing to do |
| Dashboard doesn't show work an agent just did | Panels load only when the page opens | Click Refresh or reload |
| EMBER refuses an event type | The type is not one EMBER accepts | Use one of EMBER's event types, such as policy_violation |
| The agent replies but nothing changes in GOV | The Please review card was not confirmed | Confirm the newest card |
