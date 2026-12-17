# Kindo Mentor — User Guide

## 1. Overview

Kindo Mentor runs workforce training inside Jira. You define a training program, assign it to people, and five Rovo agents take it from there: MENTOR teaches, VERIFIER assesses and certifies, SENSEI manages programs and assignments, COACH answers one-off learning questions, and KNOT helps you configure the app. Every program, assignment and certification is a Jira issue in the MENTOR project, so the training record is an audit trail you can search and report on like any other Jira data.

## 2. Getting Started

### What install creates

- A Jira project with key **MENTOR** (name "Mentor").
- Six issues, all of type **Task**:
  - **"Configure Training App - Team & Sources"**: a setup reminder (labels `kindo-config`, `kindo-setup`, `onboarding`, `training`).
  - **"[AGENT PROMPT] … Operating Instructions"**: one each for SENSEI, MENTOR, COACH, VERIFIER and KNOT (labels `kindo-agent-prompt`, `kindo-config`). These issues hold each agent's working instructions. The issue text says "Edit this issue to customize VERIFIER's behavior. Changes take effect immediately." Edit them carefully: the agents read them on every action.

### Connect Confluence

Kindo Mentor installs in Jira. To use Confluence spaces as training sources, connect Confluence to the same installation in **Atlassian Administration** (Apps → Kindo/Mentor). Get Started then lists the Confluence spaces the app can read. Until Confluence is connected, Get Started says it can't read Confluence on this site; Jira sources work as usual.

### The Get Started checks

Open **Manage apps → Kindo/Mentor → Get Started**. Each check expands to show What, Why and Action.

| Check | What turns it green |
|---|---|
| **Project created** | Automatic on install. Shows "Project: MENTOR". |
| **Learning framework applied** | Automatic. Shows the training framework in use. |
| **Discovery scan complete** | Automatic on install. Shows what it found, for example "1 curricula, 0 learners found". |
| **Training team assigned** | Add at least one person on **Configure → Training Team**. |
| **Curriculum sources configured** | At least one source on **Configure → Curriculum Sources**. Sources start empty; this check suggests a few Confluence spaces and Jira projects to add. |
| **Certification requirements defined** | Created automatically each time MENTOR or SENSEI creates a curriculum with a recertification period. Adjust them on **Configure → Certification Requirements**. |
| **Peer apps connected** | Lists the other Kindo apps registered in the GOV project, read from GOV each time the page loads. With none, it shows "No peers (standalone mode)" and still counts as complete. Kindo Mentor works fully on its own. |

When all seven are green the page shows "Setup Progress: 7 of 7 complete (100%)" and "All checks passed".

## 3. Configure

Open **Manage apps → Kindo/Mentor → Configure**. Each tab has **Save** and **Reset to Defaults**; changes take effect only after Save.

### Training Team

The people who manage curricula, review outcomes and oversee certifications. Roles: Training Admin, Curriculum Owner, Assessor.

Only team members can change configuration through KNOT. Add people by **email address**. The page looks the person up in Jira before adding them:
- If one person's email matches the address exactly, that person is added.
- An unknown email shows "No Jira user found for that email. Check the address and try again."
- If the search finds more than one person and none matches the address exactly, the page says so.

Nothing is added unless one person is matched. The team list shows each person by name. Click **Save** after adding.

### Curriculum Sources

Where MENTOR draws organisational knowledge from. Jira projects and Confluence spaces can be sources. The list starts empty; the Get Started sources check suggests a few Confluence spaces and Jira projects. To add a source, pick a Source Type (the form defaults to Confluence), then enter the Identifier (space key, project key or URL), a Display Name and a Refresh Frequency. Add only the spaces and projects that hold training material.

### Certification Requirements

One block per curriculum, headed with its title. A block is added when MENTOR or SENSEI creates a curriculum with a recertification period. Each block has:
- **Pass Threshold (%)**: the share of objectives that must reach Proficient or above for VERIFIER to certify. A new block starts at **100**, so every objective must reach Proficient.
- **Validity Period**: 6, 12 or 24 months, or Never Expires. It sets how long a certification lasts. A new block starts from the curriculum's recertification period.
- **Assessment Types**: Written, Oral, Practical. VERIFIER assesses each objective with the types you select. None are selected on a new block.
- **Recertification Triggers**: Content Change, Time Expiry, Policy Update. A new block has Time Expiry.

The tab explains how each setting is used: Content Change raises a retraining alert when SENSEI finds the curriculum's sources changed; Time Expiry uses the validity period; Policy Update raises a retraining alert when Kindo Governance approves or retires a policy. If a curriculum has no block, VERIFIER requires Proficient or above on every objective and the certification lasts for the curriculum's recertification period.

### Feynman Method

How MENTOR teaches and when learners become eligible for assessment:
- **Feynman Cycles Before Assessment Eligible**: default 3. Each mastery gate a learner clears counts as one cycle. MENTOR won't mark an assignment ready for assessment until the learner has cleared this many; it tells the learner how many they have done and keeps teaching. Set 0 to turn the gate off.
- **Confirmation Probing Depth**: default Standard. Light asks one check question per concept, Standard two, and Deep three plus an applied scenario.
- **Session Time Limit**: minutes, default 0 (no limit). When a session runs past the limit, MENTOR tells the learner the time is up, saves progress and offers to continue next time.

"Gap Attribution" is informational: MENTOR always attributes gaps to the material, not the learner.

### Content Change Detection

How SENSEI watches your sources:
- **Sensitivity**: default Medium. High counts every change. Medium and Low ignore small edits (Low ignores larger ones than Medium) unless pages or issues are added or removed; SENSEI notes those edits without counting them.
- **Auto-Retrain**: off by default. When on, SENSEI raises a retraining alert for every curriculum whose sources changed. When off, it raises one only for curricula whose certification requirement has the Content Change trigger.
- **SENSEI Alert Routing**: a switch per team member, off by default. The people switched on are added as watchers on each retraining alert. Anyone who can't be added is named in a comment on the alert.
- **Monitored Sources**: mirrors Curriculum Sources.

This tab has no re-scan button. To check for changes now, ask SENSEI "Any content changes?".

### Ecosystem

Shows "Training project: MENTOR", the peer apps registered in the GOV project (read from GOV when the page loads), and **Cross-App Integration (Tier 2)**. Tier 2 is on for new installs, and nothing is shared until Kindo/Governance is installed. An install upgraded from an earlier version keeps its setting, so if cross-app was off it stays off until an admin turns it on. With Tier 2 on, Kindo Mentor "reacts to events from other Kindo apps via the GOV project and publishes training completions and certification expiries." The tab also holds Compliance and HR project keys and three sharing switches: certification data, training status and curriculum map. See section 7.

## 4. Dashboard

Open **Manage apps → Kindo/Mentor**. Panels fill as agents create data; a new install shows mostly empty panels.

- **App Health:** each agent shows Active or Idle. An agent shows Idle until it has been used, so Idle on a new install is normal. Also shows Config (Complete or Incomplete) and totals for Assignments and Assessments. Every assessment is counted, including failed ones and reassessments.
- **Alerts:**
  - **Overdue Training** and **Expiring Certifications**.
  - **Retraining Alerts.** A daily check raises one alert per curriculum for certifications expiring within 30 days, and doesn't raise it again while those certifications are still expiring. If someone closes the alert and the condition still holds, it comes back after 7 days. When a certification expires, the check sets its assignment to expired.
  - **Mastery Gaps**: learners whose latest assessment fell short, with the objective and the level reached ("Developing", for example). Certified learners don't appear for that curriculum. Each failed assessment adds its own row.
- **Active Training:** assignments currently being taught.
- **Achievements:**
  - **Recent Certifications**: learner, certification and date.
  - **Recent Completions**: certified assignments.
- **Programs:** each program's status, Enrolled, Completed and Completion Rate. A program is complete for a learner once VERIFIER certifies them.

Learners are shown by display name.

## 5. Agents

Pick agents in Rovo with the agent switcher at the top of the chat panel. Search "MENTOR (Kindo Mentor)", "VERIFIER (Kindo Mentor)" and so on; an @mention in the message does not switch agents.

Actions that change data show a **Please review** card before they run. Rovo writes the card title, so read the details, not just the title. While an agent works, Rovo shows "Invoking tool: …" with the action's name; those names are used below.

If Rovo sends the same create request twice, the agent returns the record it already made instead of creating a copy, and answers as it did the first time. Agent replies and the issues they write name people by display name.

### MENTOR (Kindo Mentor)

**Role:** teaches a learner their assigned curriculum, one objective at a time, and checks understanding before moving on. MENTOR can also create a curriculum and assign it.

**Key actions:**
- **Create curriculum**: title, description, modules, source references, recertification period and optional extra labels. Creates a `[CURRICULUM]` issue and returns its key. If a curriculum with the same title exists, MENTOR reports that one instead. Asks for confirmation.
- **Assign curriculum to learner**: takes the curriculum's issue key or exact title and the learner's name or email address. Anyone on the site can be a learner. If more than one person matches the name, MENTOR lists them and asks which one. If the curriculum doesn't exist, MENTOR says so and offers to create it. Asks for confirmation.
- **Start curriculum session**: loads the assignment and begins teaching.
- **Update session progress**: records cleared mastery gates and completed modules, and posts progress as comments on the assignment. The assignment's description isn't changed. Asks for confirmation.
- **Request assessment**: marks the assignment ready for VERIFIER, once the learner has cleared the Feynman cycles set on Configure. Asks for confirmation.
- **Start baseline assessment**: a starting-point check that looks up your own baseline and open assignments. It needs no confirmation, and it is always for the person asking.
- **Get learner profile**: ask MENTOR about another learner by name, and it answers with that learner's assignments and their status.

**Example:** ask MENTOR to start the session for your assignment on visitor safety. It teaches "Use the visitor sign-in process" and asks a check question. Answer, then ask it to record progress. After you confirm, the assignment moves to **In Progress** with a comment for each cleared gate and completed module (one of each per objective), for example:
- `✅ Mastery gate cleared: Use the visitor sign-in process`
- `📘 Module completed: Use the visitor sign-in process. Progress: 2 modules.`

When the current module changes, MENTOR also comments with where the learner is, for example `Progress: module 2 of 2, current module Escort visitors at all times.`

Once the learner has cleared the Feynman cycles set on Configure → Feynman Method, MENTOR offers **Request assessment**, and after confirmation replies "Assignment Status: Marked as ready for VERIFIER assessment."

**Tip:** Request assessment adds no comment to the issue; the reply in chat is the confirmation.

### VERIFIER (Kindo Mentor)

**Role:** assesses a learner against each objective, records the result, and issues the certification.

**Key actions:**
- **Get assessment context**: the learner's record, objectives and sessions.
- **Record assessment**: scores each objective and decides the result. Asks for confirmation.
- **Record assessment result**: issues the certification, or records a failure. Asks for confirmation.
- **Get certification status**: the learner's active, expiring and expired certifications.

**Scores:** one of Not Demonstrated, Developing, Proficient, Mastery per objective. Certification requires the curriculum's **pass threshold** of objectives at Proficient or above (Configure → Certification Requirements); with no requirement, every objective must reach Proficient. The certification lasts for the requirement's validity period. When the requirement lists assessment types, VERIFIER assesses each objective with those types and shows the type beside each score.

**Example:** ask "Assess my training on <assignment>" with Proficient and Mastery. After confirmation VERIFIER comments:

```
[VERIFIER] Assessment recorded: CERTIFIED — 2/2 objectives at Proficient or above
Pass threshold: 100% of objectives at Proficient or above
Certification expiry: 2027-11-29…
- Use the visitor sign-in process: Proficient
- Escort visitors at all times.: Mastery
…
Next: record-result issues the certification
```

Then ask it to issue the certification. A **"[CERTIFICATION] <program> - <learner>"** issue is created, the assignment gets `[VERIFIER] Certification issued: MENTOR-…` and moves to a **Done** status. "Am I certified?" then lists the certification with its expiry date.

**Tips:**
- Certification is two steps. **Record assessment** scores the learner; **Record assessment result** issues the certification. Always run the second step.
- VERIFIER's growth summary is a narrative written for the learner; the scores are the record.

### SENSEI (Kindo Mentor)

**Role:** creates training programs and assigns them to learners, and reports on program status.

**Key actions:**
- **Create training program**: title, description, learning objectives, source references and recertification period. Asks for confirmation.
- **Create training cycle**: assigns a program to learners. Asks for confirmation.
- **Get curriculum overview**: per-program completion rate, certified count, assignments and content status.
- **Check content changes**: checks each curriculum's sources and reports changes, with how many pages or issues it checked per source. It checks Confluence spaces and pages, Jira projects (the most recently updated issues) and Jira issues; write a source reference as, for example, "Confluence space KEY" or "Jira project KEY". If a source can't be checked, SENSEI names it and gives the reason. Retraining alerts follow Configure → Content Change Detection.
- **Update program**, **retraining alerts** and **targeted retraining**.

**Example:**
1. Ask SENSEI to create "Visitor Safety" with objectives separated by semicolons. A `[PROGRAM]` issue is created, with a description listing "Learning Objectives: 2, Source References: 1, Recertification Period: 365 days".
2. Ask for a training cycle for a Jira group. An "[ASSIGNMENT] Visitor Safety - <learner>" issue is created for each member, Not Started and in a To Do status. To assign one person by name or email, use MENTOR's **Assign curriculum to learner**.

**Tip:** SENSEI may offer a cycle for **"all staff"** straight after creating a program. Read the Target Group on the review card and cancel if it isn't who you meant.

### COACH (Kindo Mentor)

**Role:** answers ad-hoc learning questions outside any assigned curriculum, within your source policy.

**Key actions:**
- **Check training policy**, **Get training policy**, **Get learner profile** and **Start ad-hoc session**: run automatically when you ask it something.
- **Record ad-hoc outcome**: saves what was covered. Asks for confirmation.

**Example:** ask COACH for a short session on phishing link safety. It explains hovering over a link to check the real address. Confirm **Record ad-hoc outcome**, and it saves the session.

**Tip:** ad-hoc sessions create no Jira issue and don't count toward certification.

### KNOT (Kindo Mentor)

**Role:** setup guide and configuration helper for Kindo Mentor.

**Key actions:**
- **App health check**.
- **Get team list**, and reading the current configuration.
- **Changing a Configure section**: team members only. Asks for confirmation.

**Example:**
1. Ask KNOT to add an HR project key on the Ecosystem section, with everything else unchanged, and confirm the card.
2. After a reload, Configure → Ecosystem shows the new key.

**Tips:**
- On Feynman Method, Content Change Detection and Ecosystem, a KNOT edit changes only the fields you name; everything else keeps its value. Training Team, Curriculum Sources and Certification Requirements are lists: KNOT replaces the whole list with the one on the card and says so, so ask it to include every existing entry. Check the card's data before you confirm.
- KNOT's health check lists the other Kindo apps currently registered in the GOV project.
- Other Kindo apps have their own KNOT. Pick **KNOT (Kindo Mentor)** for Kindo Mentor.
- In standalone mode KNOT's health check can report "6 of 7 checks passed" with peers pending while Get Started shows 7 of 7. Both mean standalone mode is fine.

## 6. Workflows

### Primary: program to certification

MENTOR can replace steps 1 and 2: **MENTOR → Create curriculum**, then **MENTOR → Assign curriculum to learner** by name.

1. **SENSEI → Create training program** creates a `[PROGRAM]` issue.
2. **SENSEI → Create training cycle** creates one `[ASSIGNMENT]` issue per learner, status Not Started.
3. **MENTOR → Start curriculum session**: teaching begins.
4. **MENTOR → Update session progress**: gate and module comments; Jira status In Progress.
5. **MENTOR → Request assessment**: the assignment is ready for VERIFIER, once the learner has cleared the Feynman cycles Configure requires.
6. **VERIFIER → Record assessment** adds a `[VERIFIER] Assessment recorded: CERTIFIED …` comment.
7. **VERIFIER → Record assessment result** creates a `[CERTIFICATION]` issue. The assignment gets `[VERIFIER] Certification issued: …` and moves to Done.

Mentor issues follow their status in the app, using whichever status in your workflow belongs to the matching Jira category: assignments not started or expired are in To Do, assignments being taught or awaiting assessment are In Progress, and certified assignments are Done. A new program or curriculum moves to In Progress.

App-created issues are Tasks:

| Issue | Summary prefix | Labels |
|---|---|---|
| Program | `[PROGRAM]` | `curriculum`, `kindo-training`, `program` |
| Curriculum (MENTOR) | `[CURRICULUM]` | `curriculum`, `kindo-training` |
| Assignment | `[ASSIGNMENT]` | `assignment`, `kindo-training`, `training-assignment` |
| Certification | `[CERTIFICATION]` | `assessment-record`, `certification`, `kindo-training` |

### Secondary: not certified, then reassess

1. VERIFIER records an assessment with one objective at Developing. It comments `[VERIFIER] Assessment recorded: NOT CERTIFIED — 1/2 objectives at Proficient or above`, ending "Next: retrain on the objectives below Proficient, then reassess".
2. **Record assessment result** with "failed" comments `[VERIFIER] Result recorded: FAILED — retraining may be required`. No new issue is created.
3. The assignment stays in progress (In Progress in Jira), so the learner can carry on with MENTOR. The learner appears under **Mastery Gaps** with the objective and "Developing".
4. After retraining with MENTOR, VERIFIER reassesses the same assignment.

### Secondary: certification expires

When a certification's validity period ends, the daily check sets its assignment to expired and moves the assignment issue to a To Do status. To recertify, assign the curriculum to the learner again.

### Secondary: ad-hoc learning

Ask COACH a question, then confirm **Record ad-hoc outcome**. No issue is created.

### When something goes wrong

| What you see | Cause | Fix |
|---|---|---|
| `LIFECYCLE_VIOLATION` "Assignment … is not_started. An assessment can only be recorded once training is in progress — start a curriculum session with MENTOR first." | Assessment requested before any teaching. | Run MENTOR's session first. |
| `LIFECYCLE_VIOLATION` "Not eligible for assessment yet: 1 of 3 Feynman cycles completed." | The learner hasn't cleared the mastery gates set on Configure → Feynman Method. | Keep learning with MENTOR, or lower the setting (0 turns the gate off). |
| `INVALID_INPUT` "No assessment record found — run record-assessment first" | Asked VERIFIER to issue a result before assessing. | Record the assessment, then the result. |
| `CONFLICT` "The latest assessment record for this assignment is not_certified, which does not match result "certified". Run record-assessment again with the corrected scores first." | The result disagrees with the recorded scores. | Reassess with the correct scores. |

## 7. Ecosystem Integration

Cross-app integration needs **Kindo Governance**, which creates and owns the GOV project. Without it, Kindo Mentor works fully on its own, and KNOT says: "Install Kindo/Governance to enable cross-app integration."

Kindo Mentor works fully standalone. **Cross-App Integration (Tier 2)** on Configure → Ecosystem is on for new installs, and it acts only when Kindo/Governance's GOV project exists. An install upgraded from an earlier version keeps its setting; if it is off, switch it on there.

**Outgoing:** Kindo Mentor publishes training completions and certification expiries to other Kindo apps through the GOV project. Kindo HR records them against the employee.

**Incoming:** Kindo Mentor reacts to events from other Kindo apps via the GOV project — for example compliance-triggered retraining when a Kindo Compliance finding shows a training gap, and preserving training records when Kindo HR announces a departure. When Kindo/Governance approves or retires a policy, Kindo Mentor raises a retraining alert for each curriculum whose certification requirement has the **Policy Update** trigger.

## 8. Security & Permissions

Kindo Mentor keeps its records as issues in the **MENTOR** Jira project, and posts cross-app events to **GOV** when Kindo Governance is installed. Jira's permission scheme decides who can open those issues. Jira doesn't let an app change a project's permission scheme, so a Jira admin sets it once after install.

**Who should see the data.** Only the people who run training, plus Jira admins. A new project uses your site's default permission scheme, which usually lets everyone with Jira access browse it.

**What Kindo Mentor does for you**

- Keeps a project role called **Kindo Team** on MENTOR in step with your team on **Configure → Training Team**, when you save the team (on Configure or through KNOT) and once a day: people you add are added to the role, and people you remove are removed. Kindo creates the role the first time it's needed.
- Adds the same people to the Kindo Team role on GOV. It never removes anyone there, because every Kindo app adds its own team to GOV. Remove people from GOV yourself in **Project settings → People** for GOV.
- Checks MENTOR's permission scheme each time you open **Get Started** and shows a **Data access** message. Green: "MENTOR is restricted: only the Kindo Team role, Administrators and app accounts can browse it." A warning names who else can browse it and the scheme in use.
- Writes to GOV, and reads events from it, only when Kindo Governance set it up. A GOV project that someone else created is left alone.

**Set a restricted scheme (Jira admin, once per project)**

1. Go to **Jira settings → Issues → Permission schemes** and copy the default scheme. Give it a clear name, for example "Kindo restricted".
2. On **Browse Projects**, remove broad grants such as Application access, Any logged in user and groups. Grant **Project Role: Kindo Team**, **Project Role: Administrators** and **Project Role: atlassian-addons-project-access**.
3. Give the other permissions you use (create, edit, comment, transition) to the same holders.
4. Open **Project settings → Permissions** for MENTOR, choose **Actions → Use a different scheme**, and pick the restricted scheme. If you use Kindo Governance, do the same for GOV.
5. Open **Get Started** and click **Refresh Checks**. The Data access message turns green.

Keep **atlassian-addons-project-access** in the scheme. Jira gives app accounts, including Kindo's, their project access through that role.

---

## 9. Troubleshooting

**"Only training team members can change Kindo Mentor configuration. Ask a Jira admin to add you on Configure > Training Team."**
KNOT refused a configuration change because you aren't on the Training Team. Add yourself on Configure → Training Team and save. If you're already listed, remove yourself and add yourself again so your account is matched.

**"Could not add member: No Jira user found for that email…" or "…More than one Jira user matches that email…"**
The Training Team form couldn't match one person in Jira. Check the address, and enter the person's full email address exactly.

**The agent can't be found, or the wrong KNOT answers.**
Search for the exact name, ending in "(Kindo Mentor)", in the agent switcher; typing @MENTOR in a message doesn't switch agents.

**Agents show Idle on the Dashboard.**
Normal until each agent has been used.

**The certification doesn't appear on the Dashboard.**
VERIFIER issues it only at **Record assessment result**. Check the assignment issue for `[VERIFIER] Certification issued: MENTOR-…`, then click **Refresh** on the Dashboard.

**The same learner appears twice under Mastery Gaps.**
They have two failed assessments. Each is listed until they are certified.

**Issues get an unexpected priority or assignee.**
App-created issues take the MENTOR project's defaults. Adjust the project's default priority and assignee in Jira.

**A review card's title doesn't match what you asked.**
Rovo writes the card title. Check the fields on the card before confirming.
