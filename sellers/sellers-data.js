/* Kindo seller enablement — content.
   Edit this file to change what sellers see. No build step: save and reload.

   PENDING items (pricing, incentive, quota credit) show a "Pending" marker
   until they are filled in. Set DRAFT to false once Kindo has confirmed them. */

window.SELLER_DATA = {
  DRAFT: true,
  draftNote: 'Draft: pricing details are still being confirmed by Kindo. Don\'t quote them to customers yet.',

  // The three pillars. `pending: true` marks a claim that still needs confirming.
  pillars: [
    {
      title: 'Valuable on day one',
      points: [
        { text: 'Works on the Jira site the customer already has. No data migration.' },
        { text: 'Each app sets up its own Jira project at install, and agents are ready in Rovo chat the same day.' },
        { text: 'A visible result in week one, from install alone.' },
      ],
    },
    {
      title: 'Easy to sell',
      points: [
        { text: 'Earns you a SPIFF on deals over $20K ARR. One Kindo app at a customer with more than 250 users clears that on its own.' },
        { text: 'Drives Rovo usage: every Kindo agent runs in Rovo.' },
        { text: 'Opens new buyers beyond IT: HR, Legal, Compliance, Learning.' },
        { text: 'Kindo supports the deal: bring Kindo in when you need a demo or a technical answer.' },
      ],
    },
    {
      title: 'Easy to buy',
      points: [
        { text: 'Installed from the Atlassian Marketplace and billed through Atlassian.' },
        { text: 'No implementation project and no services contract.' },
        { text: 'Built on Atlassian Forge: data stays in the customer\'s Atlassian site, with no outside servers.' },
      ],
    },
  ],

  // App cards. Names, keys, agents and status match the Help Center home page (tools/site.mjs).
  // arr: { low, high } in USD per year, or null until pricing is confirmed.
  // incentive: true / false, or null until confirmed.
  apps: [
    {
      id: 'change', name: 'Kindo/Change', short: 'Change', dir: 'change-setup', key: 'KCM', status: 'live',
      agents: ['MARSHAL', 'BLAST', 'QUORUM', 'REWIND', 'KNOT'],
      buyer: 'VP of IT Operations', buyerAlt: 'Head of IT Service Management',
      pitch: 'Kindo/Change runs a full change-approval process inside the Jira the customer already uses: request, impact review, CAB approval and post-change review. AI agents do the paperwork, and people still make every approval.',
      dayOne: [
        'A change project with an ITIL process, three change windows and a seven-tier approval matrix, all set up at install.',
        'Six of seven setup checks pass on a fresh install. The only task is naming the change board on the Team tab.',
        'Teams log their first change the same day by asking MARSHAL in Rovo chat.',
      ],
      talk: [
        'Change requests, impact assessment, approvals and post-change reviews all live in Jira, so there\'s no second tool to buy or learn.',
        'Every agent action is a comment on the change\'s Jira issue, so the audit trail already exists when auditors ask for it.',
        'Agents assess and route, but only signed-in change-board members record decisions. The approval matrix sets how many approvals each change needs, and agents never vote for anyone.',
        'A change freeze blocks scheduling and starting changes, and only an Emergency change with a written reason can override it. A change can\'t close without a post-implementation review when the PIR rules call for one.',
      ],
      discovery: [
        'How do you approve production changes today, and where is that record kept?',
        'When an auditor asks for last quarter\'s change approvals, how long does it take to pull them together?',
      ],
      video: { file: 'change-hero', title: 'Kindo/Change in 60 seconds: request, risk, approval, freeze' },
      arr: null, incentive: null,
    },
    {
      id: 'governance', name: 'Kindo/Governance', alt: 'WALDO', short: 'Governance', dir: 'governance-setup', key: 'GOV', status: 'live',
      agents: ['CENSUS', 'EMBER', 'DECREE', 'VISTA', 'WALDO'],
      buyer: 'CISO', buyerAlt: 'Head of AI Governance',
      pitch: 'Kindo/Governance keeps one register in Jira of the Kindo agents, the AI agents the customer registers, and the projects and apps on their site, with a risk tier, an owner and a trust score for each. It gives the customer a starting point for AI governance without buying a separate platform.',
      dayOne: [
        'At install it scans the site and lists the Jira projects and Forge apps it finds.',
        'A governance framework is applied and six starter draft policies are created at install, ready to adapt.',
        'Owners and risk tiers are assigned by asking CENSUS in Rovo chat, and VISTA reports on risk posture.',
      ],
      talk: [
        'Customers adopting Rovo and AI get asked "which AI agents do we use, and who owns them?" Governance gives them one register in Jira to answer that for the agents they govern.',
        'Each system in the register has an owner, a trust score and a risk tier from T1 (low scrutiny) to T4 (critical), and the tier sets how often it is reviewed.',
        'Policies take effect only when a person with the Admin or Reviewer role approves them. Agents never approve.',
        'EMBER flags an agent whose trust score drops sharply (15 points in 7 days by default), and VISTA builds a board report with agents by tier, trust trends, drift flags and policy coverage.',
        'Governance hosts the shared GOV project that lets the other Kindo apps work together, which makes it the anchor for the suite.',
      ],
      discovery: [
        'Do you have a current list of the apps and AI tools connected to your Atlassian site, and who owns each one?',
        'If your board asked how you govern AI use today, what would you show them?',
      ],
      video: { id: 'q3idWNxyyTjbZGZM5XE449', title: 'Using WALDO' },
      arr: null, incentive: null,
    },
    {
      id: 'mentor', name: 'Kindo/Mentor', short: 'Mentor', dir: 'mentor-setup', key: 'MENTOR', status: 'live',
      agents: ['MENTOR', 'VERIFIER', 'SENSEI', 'COACH', 'KNOT'],
      buyer: 'VP of Learning & Development', buyerAlt: 'Head of People Development',
      pitch: 'Kindo/Mentor runs workforce training inside Jira. AI agents teach, test and certify employees, and every certification is a Jira record, so the customer can prove training happened without a separate learning platform.',
      dayOne: [
        'At install it creates the training project, and Get Started suggests Jira projects and Confluence spaces to teach from.',
        'MENTOR builds a curriculum from that material and assigns it to an employee by name, in one Rovo conversation.',
        'A certification is recorded as a Jira issue the day someone passes.',
      ],
      talk: [
        'Employees learn by explaining the topic back to MENTOR (the Feynman method), not by clicking through slides.',
        'VERIFIER assesses and certifies, and every certification is a searchable Jira record ready for an audit.',
        'With Compliance and Governance installed, a certification is recorded as evidence on the controls its curriculum is mapped to.',
      ],
      discovery: [
        'How do you prove today that people finished their required training?',
        'Which training do you have to repeat every year for compliance?',
      ],
      video: { id: 'aJzN4VucTA1Dh6N9hUD184', title: 'Training session with COACH' },
      arr: null, incentive: null,
    },
    {
      id: 'hr', name: 'Kindo/HR', short: 'HR', dir: 'hr-setup', key: 'KHR', status: 'live',
      agents: ['HARPER', 'ONYX', 'PULSE', 'KNOT'],
      buyer: 'VP of HR', buyerAlt: 'Chief People Officer',
      pitch: 'Kindo/HR runs onboarding, offboarding, employee records and employee-relations cases in Jira, with US federal compliance tasks built in, plus California and New York state tasks. HR operations get a structured, auditable home next to the HR system the customer already has.',
      dayOne: [
        'At install it seeds 12 standard HR policies for the HR Director to review and accept.',
        'Once they\'re accepted, ONYX builds onboarding and offboarding plans with US federal compliance tasks plus California and New York state tasks.',
        'PULSE reports workforce numbers at the team level, and hides the figures for any group under 5 people.',
      ],
      talk: [
        'HARPER answers policy questions from the company\'s own HR policies. A benefits or leave question becomes an HR inquiry, not an employee-relations case.',
        'Onboarding and offboarding become repeatable Jira plans with dated tasks, including US federal compliance tasks and California and New York state tasks.',
        'Starter onboarding, offboarding and role-change templates come filled in at install, ready for HR to edit on the Configure page.',
        'Nothing starts until HR leadership has accepted the policies. That policy gate is a strong story for regulated customers.',
        'It doesn\'t replace the HRIS. It runs the operational work around it, in the place where IT, security and legal already work.',
      ],
      discovery: [
        'When someone leaves, how do IT, security and legal find out, and how do you know every step got done?',
        'How many people touch a new hire\'s first week, and where is that tracked?',
      ],
      video: { id: 'fbYETyt94WEefqeAT7dbww', title: 'Managing the employee lifecycle with ONYX' },
      arr: null, incentive: null,
    },
    {
      id: 'compliance', name: 'Kindo/Compliance', short: 'Compliance', dir: 'compliance-setup', key: 'KCC', status: 'live',
      agents: ['CANON', 'VIGIL', 'RELIC', 'GAUGE', 'KNOT'],
      buyer: 'Chief Compliance Officer', buyerAlt: 'Head of GRC',
      pitch: 'Kindo/Compliance runs frameworks, evidence, control tests, audits and corrective actions inside Jira. Compliance teams get audit-ready records where the work already happens, without a separate GRC tool.',
      dayOne: [
        'SOC 2 Type II, ISO 27001:2022, the HIPAA Security Rule and PCI-DSS v4.0 come built in, ready to activate.',
        'Once a framework is active, CANON runs a gap analysis on request. It shows the gaps first; creating the gap issues in Jira is a separate step the team confirms.',
        'GAUGE shows a compliance dashboard and risk score.',
      ],
      talk: [
        'Four major frameworks are built in, and turning one on is a single step.',
        'Audits, findings and corrective actions are Jira issues, each with one timeline an auditor can follow, and evidence is recorded on each control with an expiry date.',
        'GAUGE measures and reports but never certifies compliance. People stay accountable, which is what auditors want to hear.',
      ],
      discovery: [
        'Which frameworks are you audited against, and how do you collect evidence today?',
        'How much of your audit prep is spreadsheets and screenshots?',
      ],
      video: { file: 'compliance-hero', title: 'Kindo/Compliance in about a minute: gap analysis, evidence with an expiry date, an audit finding and its corrective action, risk score' },
      arr: null, incentive: null,
    },
    {
      id: 'legal', name: 'Kindo/Legal', short: 'Legal', dir: 'legal-setup', key: 'KLG', status: 'live',
      agents: ['ATTICUS', 'CLAUSE', 'SENTINEL', 'LEDGER', 'BENCH'],
      buyer: 'General Counsel', buyerAlt: 'Head of Legal Operations',
      pitch: 'Kindo/Legal gives an in-house legal team one place in Jira for matters, contract reviews, litigation holds, regulatory deadlines and outside counsel spend. The agents track and flag, and the lawyers make the decisions.',
      dayOne: [
        'A legal project with four matter types and default response times, set up at install.',
        'Matters, contract reviews and litigation holds are logged by asking an agent in Rovo chat.',
        'SENTINEL tracks filing deadlines and sends reminders before each one is due.',
      ],
      talk: [
        'Requests to legal move out of email and into a tracked queue the business already knows how to use.',
        'LEDGER logs outside-counsel invoices and reports spend by firm, and flags invoices well above a firm\'s usual level.',
        'When a detail is missing, such as the counterparty or the law firm, the agents ask for it instead of guessing.',
        'With Change and Governance installed, a litigation hold freezes changes to the systems it covers until Legal releases it.',
        'Custodians acknowledge a litigation hold themselves in Rovo chat, and SENTINEL follows up with anyone outstanding until everyone has acknowledged.',
      ],
      discovery: [
        'How does the business ask legal for help today, and how do you see the backlog?',
        'When you issue a litigation hold, how do you make sure IT doesn\'t change or retire the systems involved?',
      ],
      video: { file: 'legal-hero', title: 'Kindo/Legal in about a minute: matter intake, outside counsel, NDA terms and approval level, filing deadlines, a litigation hold, an invoice check' },
      arr: null, incentive: null,
    },
  ],

  // Cross-app flows shown in the Ecosystem Story. List only flows that the apps' user guides
  // document; every flow needs Kindo/Governance (it creates the shared GOV project).
  flows: [
    { from: 'hr', to: 'governance', what: 'An employee leaves', result: 'Governance flags the components they own so someone else can take them over.' },
    { from: 'hr', to: 'change', what: 'An employee leaves', result: 'Change labels the open changes they own so they get handed over.' },
    { from: 'hr', to: 'mentor', what: 'An employee leaves or changes role', result: 'Mentor pauses their training, or assigns the training for the new role.' },
    { from: 'hr', to: 'compliance', what: 'A new hire starts', result: 'Compliance opens the onboarding control checklist.' },
    { from: 'hr', to: 'legal', what: 'An employee leaves', result: 'Legal checks whether they\'re a custodian on any litigation hold.' },
    { from: 'legal', to: 'change', what: 'A litigation hold is issued', result: 'Change freezes changes to the systems under hold, and lifts the freeze when Legal releases the hold.' },
    { from: 'legal', to: 'hr', what: 'A litigation hold is issued', result: 'HR flags each custodian\'s record and offboarding, and clears the flag on release.' },
    { from: 'legal', to: 'compliance', what: 'A vendor contract is signed or ended', result: 'Compliance records it as vendor evidence on the relevant controls, or retires that evidence.' },
    { from: 'legal', to: 'mentor', what: 'A regulation needs new training', result: 'Mentor assigns the matching training to the affected team.' },
    { from: 'governance', to: 'change', what: 'A security incident or risk change on a system', result: 'Change flags the changes that touch that system.' },
    { from: 'governance', to: 'compliance', what: 'A security incident, risk change or new policy', result: 'Compliance flags the controls in scope, or records the policy as evidence.' },
    { from: 'governance', to: 'hr', what: 'A security incident', result: 'HR flags offboardings of people who have access to the affected system.' },
    { from: 'governance', to: 'legal', what: 'A critical security incident or new policy', result: 'Legal opens a breach assessment, or links the policy to its regulatory alerts.' },
    { from: 'mentor', to: 'governance', what: 'An owner completes training', result: 'Governance raises the trust score of the components they own.' },
    { from: 'compliance', to: 'governance', what: 'An audit finding is opened', result: 'Governance lowers the trust score of the affected component.' },
    { from: 'compliance', to: 'mentor', what: 'A finding shows a training gap', result: 'Mentor assigns the matching training to the people concerned, or opens retraining alerts.' },
    { from: 'compliance', to: 'legal', what: 'An audit starts', result: 'Legal flags open matters in the same practice area for document preservation.' },
    { from: 'change', to: 'legal', what: 'A change is implemented', result: 'Legal checks it against active litigation holds.' },
    { from: 'change', to: 'governance', what: 'A change is implemented or rejected', result: 'Governance records it in the trust history of the system it touched.' },
  ],

  // "If they have X, the natural next conversation is…"
  expand: {
    change: [
      { to: 'legal', why: 'litigation holds freeze changes to the systems involved, so nothing gets changed by accident' },
      { to: 'governance', why: 'security incidents and risk changes flag the changes that touch those systems' },
    ],
    governance: [
      { to: 'compliance', why: 'incidents, risk changes and policies feed straight into the controls an auditor looks at' },
      { to: 'change', why: 'risky changes to governed systems get flagged automatically' },
    ],
    mentor: [
      { to: 'hr', why: 'new roles get the right training assigned, and leavers\' training is paused' },
    ],
    hr: [
      { to: 'mentor', why: 'onboarding and role changes drive training, so every role\'s training is tracked' },
      { to: 'compliance', why: 'every new hire starts the onboarding control checklist, giving an audit-ready workforce' },
    ],
    compliance: [
      { to: 'mentor', why: 'findings that show a training gap open retraining automatically' },
      { to: 'governance', why: 'findings and audits show up in each system\'s trust score and risk picture' },
    ],
    legal: [
      { to: 'change', why: 'a litigation hold freezes changes to the systems it covers' },
      { to: 'hr', why: 'custodians are flagged on their employee records and offboardings' },
    ],
  },

  objections: [
    {
      q: 'We already have ServiceNow / Workday / SAP.',
      a: 'Kindo works inside Jira, so there\'s no migration and no integration project. It doesn\'t ask the customer to replace their system of record. It runs the day-to-day work (approvals, plans, reviews, evidence) in the place their teams already work.',
      say: '"Keep the system you have. Kindo runs the work around it inside the Jira you already pay for."',
    },
    {
      q: 'My customer won\'t pay for another app.',
      a: 'STATUS_SENTENCE Each app installs in minutes, is billed through Atlassian, and needs no services engagement or implementation project.',
      say: '"There\'s no project to fund. Install it, and you see results in the first week."',
    },
    {
      q: 'AI governance sounds scary.',
      a: 'The agents do the work and people make every decision. Agents ask for confirmation before they change anything, every action is a comment on a Jira issue, and the apps run on Atlassian Forge with data kept in the customer\'s Atlassian site.',
      say: '"The agents do the paperwork, your people make the calls, and Jira keeps the receipts."',
    },
    {
      q: 'Who can see the data?',
      a: 'The data stays in the customer\'s own Atlassian site: the apps run on Atlassian Forge, and every record is an issue in that app\'s Jira project. Jira permissions decide who can open those issues. Each app keeps a Kindo Team project role in step with the team the customer lists on its Configure page, and its Get Started page warns the admin if the project is open to everyone. A Jira admin sets a restricted permission scheme once after install; the user guides walk through it. Apps share events only through the GOV project that Kindo Governance creates, and those events identify people by Atlassian account ID, never by name.',
      say: '"It stays in your Jira, behind your Jira permissions. Kindo tells your admin if a project is too open, and the guide shows the five-minute fix."',
    },
    {
      q: 'They\'re a small team.',
      a: 'Kindo is built for small teams. One person can run compliance, change or HR because the agents do the heavy lifting: drafting, routing, tracking and reporting.',
      say: '"It\'s like adding a coordinator to the team, without the headcount."',
    },
    {
      q: 'What if they want customization?',
      a: 'Every app has a Configure page in Jira for its settings: teams, approval rules, frameworks, templates. No code is needed, and Kindo doesn\'t need to be involved.',
      say: '"They set it up their way on the Configure page. No code, and no ticket to us."',
    },
  ],

  helpdesk: 'https://missinglinkthag.github.io/KindoAppHelpdesk/',
};
