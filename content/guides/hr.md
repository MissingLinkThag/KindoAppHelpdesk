# Kindo HR — User Guide

## 1. Overview

Kindo HR adds four Rovo agents to Jira that run day-to-day HR operations in a dedicated Jira project, **KHR**. HARPER keeps employee records and opens employee-relations (ER) cases, ONYX builds onboarding and offboarding plans with jurisdiction-specific compliance tasks, PULSE reports team-level workforce numbers, and KNOT is the setup and integration guide.

Kindo HR installs in Jira. Connecting Confluence is optional.

Everything the agents create is an ordinary Jira issue in KHR. Records and plans can't be created until your HR Director has accepted the seeded policies (the *policy gate*, below).

## 2. Getting Started

### What install creates

Installing Kindo HR creates:

- **Project `KHR` ("Kindo HR")**, with the installing admin as project lead.
- **4 agent prompt issues**: "HARPER Operating Instructions", "ONYX Operating Instructions", "PULSE Operating Instructions", "KNOT Operating Instructions", labelled `kindo-agent-prompt`.
- **12 required policy issues**, each titled `[POLICY] <name>` and labelled `policy`, `required`, `kindo-hr` and a `policy-<area>` label, all in **To Do**: Code of Conduct; Anti-Harassment and Non-Discrimination; Equal Employment Opportunity; Data Privacy and Protection; Acceptable Use of Technology; Remote and Hybrid Work Policy; Leave and Time Off Policy; Workplace Safety; Whistleblower and Non-Retaliation; Conflict of Interest; Social Media Policy; Workplace Accommodation Process.
- **The installer as the first HR team member**, listed by name with the role HR Director.
- **Starter lifecycle templates** for onboarding, offboarding and transitions (section 3).
- If a Governance project (`GOV`) exists, an **App Registration** issue there ("App Registration: Kindo HR"). See section 7.

> **Allow a few minutes after install.** Jira's search can take a few minutes to index a new project. In that window, searches may report that project KHR doesn't exist and the Dashboard may say "No required policies found. Reinstall the app or ask KNOT to seed the policy framework.", even though the issues already exist. Wait and refresh before reinstalling.

### The Get Started checks

Open **Apps → Kindo HR → Get Started**. A fresh install shows "Setup Progress: 6 of 8 complete (75%)". Expand any check (▶) for what it means and what to do.

| Check | Fresh-install state | How to turn it green |
|---|---|---|
| HR project created | Complete — "Project: KHR" | Automatic. |
| HR framework applied | Complete — "Framework: Kindo HR Framework" | Automatic. |
| Discovery scan complete | Complete — e.g. "3 HR-relevant projects found" | Automatic. |
| HR team assigned | Complete — "1 member" | Add your HR staff in Configure → HR Team. |
| Lifecycle templates configured | Complete — "2 templates configured" (the starter templates) | Automatic. Edit the starters in Configure → Lifecycle Templates to match your process. |
| Compliance requirements set | Action needed — "Not configured" | Add requirements in Configure → Compliance Requirements. |
| Peer apps connected | e.g. "2 peers connected" | Automatic when other Kindo apps are installed (section 7). |
| HR policies reviewed and accepted | Action needed — "0/12 policies accepted - 12 require review" | Accept all 12 policies (below). |

### The policy gate

The 12 policies must be accepted before HR operations start: "The policy gate blocks employee record creation, lifecycle plans, and analytics until all required policies are accepted."

**To open the gate:** open the KHR project, review each `[POLICY]` issue, and transition it to **Done**. When all 12 are Done, the Dashboard shows "Complete — 12/12 required policies accepted" and the agents work normally.

Accepting policies is a human decision made in Jira. KNOT will not accept or reopen a policy for you; only the HR Director changes policy status, in Jira.

## 3. Configure

Open **Apps → Kindo HR → Configure**. There are eight tabs. Each has **Save** and **Reset to Defaults**. Changes saved here are what the agents use; for example, adding a team member here changes the team size KNOT reports.

### HR Team

The people who can use the HR agents. "Team members listed here receive full access to all HR agent capabilities." To add someone, enter their email address, a Display Name and a Role (the role list includes HR Business Partner and HR Director). Kindo HR looks the email up in Jira and adds the person whose email matches. If more than one person could match, it says so instead of guessing.

- **Default:** one member, the person who installed the app, shown by name, as HR Director.
- **Consider:** add every HR person who should use HARPER, ONYX and PULSE. The ER Specialist role "gates access to ONYX case data" — the privacy boundary for ER information.

### Lifecycle Templates

Checklists ONYX uses when it builds plans, in three templates: **Onboarding**, **Offboarding** and **Transition**. Each task has a Task Name, Owner Role (default "HR Ops") and Timeline (Day #).

- **Starter templates:** a new install starts with generic templates marked "Starter template: edit it to match your process". Onboarding has 9 tasks (welcome and first-day details, accounts and access, equipment, a buddy, I-9 for US hires, a first-week check-in, required training, policy acknowledgments and a 30-day check-in). Offboarding has 8 (last day and reason, reassigning open work, knowledge handover, final pay and benefits information, exit interview, equipment return, access revocation, archiving records). Transition has 5.
- **Edit them:** add or remove tasks, then **Save**. The starter note goes away once you change a template. **Reset to Defaults** on this tab puts the starter templates back. An installation that already had templates keeps them.
- **How ONYX uses them:** each onboarding task is due its Day number after the start date (Day 0 is the start date). Offboarding tasks are due on the last day. A task the plan already has from the location's compliance list (for example I-9, exit interview or access revocation) is listed once, and tasks marked "US only" are left out for a location outside the US.
- **Tip:** the jurisdiction-specific compliance tasks (tax forms, final pay, COBRA — section 5) come from the employee's location. Use the templates for your own company steps.

### ER Case Configuration

- **Privacy notice:** "ER case details are never displayed on the Admin Dashboard. Only aggregate counts are shown."
- **Case Categories (default):** Harassment, Discrimination, Policy Violation, Workplace Safety, Other.
- **Severity Levels:** Low, Medium, High, Critical — "Critical cases are immediately escalated to HR Director."
- **Escalation Thresholds** (days overdue before escalation to management): Warning 7, Escalation 14, Critical 30.
- **Confidentiality Tiers:** Standard — All HR Team members; Sensitive — ER Specialists + HR Director; Highly Confidential — HR Director only.

HARPER uses its own list of case types when it opens a case (section 5).

### Compliance Requirements

Mandatory training, certifications and policy acknowledgments for every new hire. Fields: Requirement Name, Type (default "Mandatory Training"), Recurrence (One-Time, Quarterly, Semi-Annual or Annual; default "Annual"), Deadline (days, default 30).

- **Default:** "No compliance requirements defined yet."
- **How ONYX uses them:** "Requirements are added to each new onboarding plan, with their deadline." Each one becomes a sub-task due its Deadline days after the start date, unless the plan already has a task with that name.
- **Recurring requirements:** when a recurring requirement is marked complete through ONYX (**Update lifecycle tasks**), ONYX adds it to the plan again as a new sub-task, due one period (3, 6 or 12 months) after the completion date.

### Workforce Analytics

Settings PULSE uses.

- **Retention Risk Factor Weights:** Tenure 0.3, Performance 0.4, Engagement 0.3. They must sum to 1.0. PULSE's **Retention risk signals** combine these factors into a team score. A factor with no data for the team is left out and its weight is shared over the others.
- **Turnover Alert Threshold:** 15 %. When **Turnover analytics** reports a rate above the threshold, PULSE says so.
- **Reporting Period:** Quarterly. **Turnover analytics** uses this period unless you ask for a different one.

### Ecosystem

What HR does when other Kindo apps are installed.

- **Connected Peer Apps:** the other Kindo apps registered in the shared GOV project, read from GOV each time you open Configure, each marked Active or Inactive with when it was last seen.
- **Offboarding Cascade Rules:** Legal hold check on offboarding; Training record preservation on offboarding; Compliance deactivation on offboarding. All are **Enabled** on a new install; an existing installation keeps its settings. They act only when Kindo Governance has set up the GOV project.
- **Timing:** the tab describes these rules as running "When an employee offboarding completes", but the departure is announced to other Kindo apps as soon as the offboarding plan is created, so they have time to act before the employee's last day.

### Organization

Departments, Positions ("Each position creates a corresponding KHR issue") and Reporting Structure, which feeds the Org Chart page.

### Policy Sources

Optional. HARPER answers policy questions from the HR policies accepted in Kindo HR; here you can also choose Confluence pages, spaces or labels for HARPER to search. HARPER reads Confluence as the person asking, so Confluence page permissions apply, and each answer names the page and link it used. A Confluence page never counts as an accepted required policy: the HR Director accepts those in Jira.

- **Without Confluence:** Kindo HR works as before. To use Confluence policy pages, an organization admin connects Confluence to Kindo HR in Atlassian Administration (Apps), then chooses the pages here.

## 4. Dashboard

Open **Apps → Kindo HR** (the main app page).

| Panel | What it shows |
|---|---|
| Banner | Before the gate opens: "Limited Mode … 0/12 policies accepted … Agents operate in limited mode until all required policies are accepted", plus the pending policies with their issue keys. Afterwards: "Complete — HR Policy Framework — 12/12 required policies accepted". |
| Headcount | Active employees. |
| Positions / Vacancies | From Configure → Organization. |
| Lifecycle | Open onboarding and offboarding plans, e.g. "1 onboarding". |
| Compliance and Deadlines | Compliance tasks due in the next 7 days ("No compliance deadlines in the next 7 days." when none). |
| ER Cases | A count only — "1 open (count only - details restricted)". Never case details. |
| Recent Activity | Which agent was used and when ("Onyx — Agent activity recorded"). |

Counts come from Jira search, which can take a few minutes to catch up after a change. Use **Refresh**, and for exact figures search KHR in Jira.

## 5. Agents

Open **Ask Rovo**, click the agent name at the top of the chat panel, and type the agent's name in **Search agents**. If several Kindo apps are installed you'll see more than one KNOT. HR's is **KNOT (Kindo HR)**.

Actions that change Jira show a **Please review** card. Read it, then click **Confirm selected**. The action names below are the names Rovo shows on these cards.

If Rovo sends the same create request twice (for example, a confirmation sent again), the agent returns the record, case, plan or issue it already made instead of a copy, and answers as it did the first time. Agent replies and the KHR issues the agents write name people by their names.

### HARPER (Kindo HR)

**Role:** "Employee records manager - creates, updates, and queries employee profiles stored as Jira issues in the KHR project."

**Key actions**
- **Create employee record** — name, job title, department, location, employment type, status, start date and reporting manager. Creates `Employee Record: <name>`. Needs the policy gate open.
- **Create HR case** — case type, severity, subject employees, description and an anonymous flag. Available even before the policy gate opens. Kindo HR doesn't set an assignee; the KHR project's default assignee applies.
  - A benefits, leave or policy question becomes an **HR inquiry**: `[HR Inquiry] <question>`, labelled `hr-inquiry`. No severity or subject employee is needed.
  - A complaint, conduct issue or dispute becomes an **ER case**: `[ER Case] <type> -- <severity>`, labelled `er-case`, `severity-<level>` and `type-<type>`. HARPER asks for the severity and the employees involved.
- **Look up HR policy** and **Read KHR project issue** — answer policy questions from the `[POLICY]` issues.

**Example**
- *"Create an employee record for a new hire with no Atlassian account yet: Dana Guide, Support Specialist, Customer Support department, start date 2027-01-11, full_time, location US-CA, manager is me."* After you confirm, HARPER creates "Employee Record: Dana Guide".
- *"Open a low-severity ER case … case type complaint"* creates "[ER Case] complaint -- low" with Confidentiality Level "Standard".
- *"What does our Code of Conduct policy say, and is it accepted?"* returns a summary of the policy and its status.

**Setup:** you must be on the HR team. Records need the policy gate open.

**Tips**
- ER case types are complaint, investigation, corrective, grievance, workplace conduct, retaliation, harassment and discrimination. They are a different list from the categories in Configure → ER Case Configuration. Rovo picks the closest one from your words: "policy violation" becomes "workplace conduct". Multi-word types get hyphens in the label, for example `type-workplace-conduct`.

### ONYX (Kindo HR)

**Role:** "Lifecycle workflow agent - manages onboarding, offboarding, transitions, and leave by creating structured plans in the KHR project."

**Key actions**
- **Create onboarding plan** — employee, start date, department, manager (optional, by name), employment type and location. Creates `[ONBOARDING] <name> - <department>` with a sub-task for each compliance task, each onboarding template task and each Configure compliance requirement.
- **Create offboarding plan** — employee (an employee record key or an onboarding plan key works), departure type, last day and jurisdiction. Creates `[OFFBOARDING] …` with sub-tasks. Started from an onboarding plan, it takes the person's name and department from that plan.
- **Update lifecycle tasks** — mark a plan's tasks by name, for example "mark Create accounts and access as completed". ONYX moves the plan's Jira sub-task with that name to a matching status and adds a comment on the plan listing the change.
- **Get employee lifecycle** and **Check lifecycle compliance** — current plans and pending or overdue items.

**Example**
- *"Create an onboarding plan for Dana Guide's employee record, start date 2027-01-11, location US-CA."* creates "[ONBOARDING] Dana Guide - Customer Support". Its sub-tasks each have a due date. The California compliance tasks are: W-4 Tax Withholding; CA DE-4 State Tax Withholding; Benefits enrollment window opens; I-9 Employment Eligibility; E-Verify (if applicable); CA New Employee Report (DE-34); Benefits enrollment deadline. The onboarding template tasks follow, each due its Day number after the start date.
- *"What is Dana's lifecycle status now?"* → the overdue and pending items, with the list.
- *"Create an offboarding plan for Dana: voluntary resignation, last day 2027-03-31, jurisdiction US-CA."* creates an offboarding plan with sub-tasks including CA Final Pay - last day (voluntary); COBRA notification; Exit interview; Equipment return; Access revocation, plus the offboarding template tasks.

**Setup:** HR team membership and the policy gate open.

**Tips**
- Compliance tasks depend on the location you give. A New York plan, for example, includes "NY Wage Theft Prevention Act notice".
- Kindo HR never assumes a state. Give the state (for example "Austin, TX" or "US-NY") whenever state rules apply. With a country only ("US"), the plan has federal tasks only and says that state tasks need the state.
- A daily check marks each pending plan task that is past its due date as overdue and comments on the plan once for that task.

### PULSE (Kindo HR)

**Role:** "Workforce analytics - aggregate capacity insights, workload distribution, and team health indicators. Team-level data only."

**Key actions:** **Headcount analytics**, **Turnover analytics**.

**Example:** *"What is our current headcount by department, and what is the turnover rate?"* returns headcount by department and the turnover rate for the period. For small teams PULSE adds a warning: "Because the team size is below 5, please be aware that aggregate data may indirectly identify individuals."

**Tips**
- PULSE reports totals only, never individual issues.
- Headcount counts HARPER employee records with status Active. An onboarding plan doesn't count until an employee record exists for that person.
- An employee counts as departed once their offboarding plan exists, even if the last day is still ahead.

### KNOT (Kindo HR)

**Role:** "Your HR domain expert. Advises on people management, employee lifecycle decisions, HR compliance, and workforce planning." KNOT is also the setup guide and the link to other Kindo apps.

**Key actions**
- **Integration status** — overall health: policy gate, HR team, positions, connected apps, write access to KHR and discovered projects.
- **Create KHR issue** — summary, description and labels. Creates `[KNOT-HR] <summary>` and adds the labels `knot-hr` and `cross-app`.
- **Update KHR project issue** — add a comment, add labels or change status on a KHR issue.

**Example:** *"Show me the health of my HR setup"* → "Policy Gate: Open (12 of 12 required policies accepted)", the HR team size, positions, connected apps (for example "Kindo Governance (GOV): Active" and "Kindo Compliance (KCC): Active"), discovered projects, and next steps.

**Tips**
- Asking KNOT to create the same issue again within about 10 minutes returns the issue it already made. If the description changed, KNOT adds the new details to that issue as a comment.
- KNOT won't accept or reopen required policies (section 2).
- Requests that name an issue outside KHR are refused ("… is not in the HR project (KHR)…").

## 6. Workflows

### New hire to departure (main workflow)

1. **Open the gate** — accept all 12 `[POLICY]` issues in Jira.
2. **HARPER → Create employee record.**
3. **ONYX → Create onboarding plan** from the record. The plan and its compliance sub-tasks are created.
4. Your team works the sub-tasks in Jira. **ONYX → Check lifecycle compliance** shows what's pending or overdue.
5. **ONYX → Create offboarding plan** when the employee is leaving, with its sub-tasks.
6. If a Governance project exists and the cascade rules are on, HR announces the departure in GOV (section 7).
7. **PULSE → Headcount / Turnover analytics** reflect the change.

### Employee-relations case

1. **HARPER → Create HR case** for a complaint, conduct issue or dispute. (A benefits, leave or policy question becomes an HR inquiry instead.)
2. The case goes to the KHR project's default assignee; the Dashboard shows only the count of open cases.

### When something goes wrong

- **Gate closed:** HARPER and ONYX refuse to create records or plans. ONYX replies "Blocked (LIFECYCLE_VIOLATION)" and lists the policies still pending. Nothing is created.
- **Wrong project:** naming a non-KHR issue key is refused with "is not in the HR project (KHR)".

## 7. Ecosystem Integration

Cross-app integration needs **Kindo Governance**, which creates and owns the GOV project. Without it, Kindo HR works fully on its own, and KNOT says: "Install Kindo/Governance to enable cross-app integration."

**With other Kindo apps.** When the Kindo Governance app has created the shared `GOV` project, Kindo HR registers itself there as "App Registration: Kindo HR". It does this on install, or later from KNOT's Integration status check if Governance arrives after HR. On uninstall the registration is moved to Done with a comment ("Registration preserved for audit."), not deleted. If another installation of Kindo HR on the same site still uses the registration, uninstalling one installation leaves it in place and only adds a comment. A reinstall reuses and reopens it.

**Peer apps.** Configure → Ecosystem and KNOT's **Integration status** list the other Kindo apps from their registrations in GOV as it is now, not from a list saved at install. Get Started shows the same list, refreshed daily and whenever Configure or KNOT reads it.

**What HR sends.** When ONYX creates an offboarding plan and at least one cascade rule is enabled, HR posts **`[EVENT] employee_departure — from kindo-hr`** in GOV. The cascade rules are on by default for new installs (existing installations keep their setting), and HR posts only when Kindo Governance has created the GOV project. The event identifies the person by their Atlassian account, or by the HR record key when they don't have an Atlassian account yet, and carries their role, department and effective date — **never the employee's name**. The cascade rules match what each receiving app does: a legal hold check (Kindo Legal), training record preservation (Kindo Mentor) and compliance deactivation (Kindo Compliance).

**What HR listens for.** HR records training completions and certifications announced by Kindo Mentor in GOV.

Without a GOV project, HR installs and runs on its own and creates nothing in GOV.

## 8. Security & Permissions

Kindo HR keeps its records as issues in the **KHR** Jira project, and posts cross-app events to **GOV** when Kindo Governance is installed. Jira's permission scheme decides who can open those issues. Jira doesn't let an app change a project's permission scheme, so a Jira admin sets it once after install.

**Who should see the data.** Only the people who run HR, plus Jira admins. A new project uses your site's default permission scheme, which usually lets everyone with Jira access browse it.

**What Kindo HR does for you**

- Keeps a project role called **Kindo Team** on KHR in step with your team on **Configure → HR Team**, when you save the team and once a day: people you add are added to the role, and people you remove are removed. Kindo creates the role the first time it's needed.
- Adds the same people to the Kindo Team role on GOV. It never removes anyone there, because every Kindo app adds its own team to GOV. Remove people from GOV yourself in **Project settings → People** for GOV.
- Checks KHR's permission scheme each time you open **Get Started** and shows a **Data access** message. Green: "KHR is restricted: only the Kindo Team role, Administrators and app accounts can browse it." A warning names who else can browse it and the scheme in use.
- Writes to GOV, and reads events from it, only when Kindo Governance set it up. A GOV project that someone else created is left alone.

**Set a restricted scheme (Jira admin, once per project)**

1. Go to **Jira settings → Issues → Permission schemes** and copy the default scheme. Give it a clear name, for example "Kindo restricted".
2. On **Browse Projects**, remove broad grants such as Application access, Any logged in user and groups. Grant **Project Role: Kindo Team**, **Project Role: Administrators** and **Project Role: atlassian-addons-project-access**.
3. Give the other permissions you use (create, edit, comment, transition) to the same holders.
4. Open **Project settings → Permissions** for KHR, choose **Actions → Use a different scheme**, and pick the restricted scheme. If you use Kindo Governance, do the same for GOV.
5. Open **Get Started** and click **Refresh Checks**. The Data access message turns green.

Keep **atlassian-addons-project-access** in the scheme. Jira gives app accounts, including Kindo's, their project access through that role.

---

## 9. Troubleshooting

| What you see | Cause | Fix |
|---|---|---|
| HARPER or ONYX: "Blocked (LIFECYCLE_VIOLATION)" with policies pending | Policy gate closed | Move every `[POLICY]` issue in KHR to Done. |
| Dashboard: "No required policies found. Reinstall the app or ask KNOT to seed the policy framework." right after install, or counts that change between refreshes | Jira search hasn't caught up | Wait a few minutes and Refresh. Check the issues in KHR before reinstalling. |
| Searches say project KHR doesn't exist right after install | Same indexing delay for new projects | Wait and retry. |
| Ecosystem tab: "No peer apps detected" although other Kindo apps are installed | Peer apps are listed from their registrations in the GOV project, which Kindo Governance creates | Install Kindo Governance, then reopen Configure. |
| You chatted with the wrong KNOT | Several Kindo apps each have a KNOT | Pick **KNOT (Kindo HR)**. |
| KNOT refuses to accept or reopen a policy | By design | The HR Director changes policy status in Jira. |
| A colleague can't use the HR agents | Not listed in Configure → HR Team | Add them there. |
| An agent doesn't answer or the review card doesn't respond | Several cards stacked in one chat | Use the newest card, or start a new chat. |
