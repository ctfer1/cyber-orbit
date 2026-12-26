import type { EnterpriseLesson } from './lessonTypes'

export const siem: EnterpriseLesson = {
  id: 'siem',
  number: '04',
  title: 'SIEM & XDR: Connect the clues',
  tagline: 'Play detective with sign-in, computer and network clues—no jumping to conclusions!',
  duration: '10 min',
  organization: 'Northstar Logistics — Security Operations Center',
  caseTitle: 'One account, several signals',
  context: 'In this fictional case, Northstar’s security team gets an alert about a finance computer. Two tools help gather the clues: a SIEM brings together records from different systems, while XDR adds computer activity details. Can you work out what is known—and what is not? All times are UTC (a shared world time), the domains are reserved examples and the IP address is for documentation. An alert is a starting clue, not proof of a break-in. This is a simulation: never visit suspicious links or take real response actions. Ask a trusted adult if you need help with a real concern.',
  objectives: [
    'Connect sign-in, computer and web records using times, accounts and device IDs (labels).',
    'Separate observed events from guesses and spot missing records.',
    'Pick a careful investigation and check how well the alert system sees activity.',
  ],
  concepts: [
    {
      title: 'Two helpful clue collectors',
      body: 'SIEM (security information and event management) gathers and connects security records from different sources. XDR (extended detection and response) combines and examines security activity, often including computer and account signals. Their abilities can overlap and vary between setups.',
      analystTip: 'The team checks the original records, when events happened, when records arrived and what activity the tools could see—not just the alert label.',
    },
    {
      title: 'Match the right clues',
      body: 'A matching account, device ID and close timing connect events more reliably than an IP address (a network address) alone. Shared devices, web proxies, VPNs (private network connections) and clocks that differ can still make a match uncertain.',
      analystTip: 'The team checks that the account and device match across records and checks how the web proxy identified the device and whether clocks agree.',
    },
    {
      title: 'Together does not mean caused by',
      body: 'Failed sign-ins, then a success and an unusual program may deserve a closer look. MFA (multi-factor authentication) adds another sign-in check, but a successful check does not tell us who approved it. The clues do not alone prove who signed in, whether the program was harmful or whether data was stolen.',
      analystTip: 'The team asks the user about the sign-in, checks which program started the process (running program) and looks for transfer records before claiming harm. A web proxy records web requests; GET is a request for something, not proof of an upload.',
    },
    {
      title: 'Check the detective tools',
      body: 'Alerts depend on which systems send records, how records are read, clock accuracy and the rule’s thresholds (trigger levels). Missing events might mean recording was off or records arrived late, not that nothing happened.',
      analystTip: 'The team checks record collection and tests the rule against known harmless and simulated suspicious activity. It documents changes so useful alerts are not accidentally hidden.',
    },
  ],
  evidence: [
    { time: '2026-05-12 09:10 UTC', source: 'Identity provider', title: 'Repeated sign-in failures', detail: 'Account=maya.chen@northstar.example; source IP=203.0.113.42; result=failure; count=5 between 09:10 and 09:13 UTC. The logs do not identify the person behind the attempts.' },
    { time: '2026-05-12 09:14 UTC', source: 'Identity provider', title: 'Successful sign-in', detail: 'Account=maya.chen@northstar.example; source IP=203.0.113.42; device ID=FIN-042; result=success; MFA result=success. A successful MFA event does not explain who initiated or approved it.' },
    { time: '2026-05-12 09:17 UTC', source: 'XDR endpoint telemetry', title: 'Unusual script interpreter', detail: 'Device ID=FIN-042; user=maya.chen@northstar.example; process=powershell.exe; parent=explorer.exe. XDR flags unusual script activity; the alert excerpt does not show the full command line or establish malicious intent.' },
    { time: '2026-05-12 09:18 UTC', source: 'Web proxy', title: 'Outbound request', detail: 'Device ID=FIN-042; destination=fileshare-review.example; action=allowed; method=GET. The request shows contact with the destination, not an upload or data theft.' },
    { time: '2026-05-12 09:20 UTC', source: 'SIEM correlation rule', title: 'Combined alert', detail: 'Rule joins repeated failures followed by a successful sign-in with an XDR process alert on the same account and device within 10 minutes. Proxy context is attached separately; the rule is an investigation lead, not a verdict.' },
  ],
  questions: [
    {
      prompt: 'Which clues best connect the sign-in and computer records?',
      choices: [
        { text: 'The same account and device ID appear in both records within minutes.', correct: true, feedback: 'Exactly! The account, FIN-042 device ID and times support the connection. The team should still check the IDs and clock accuracy.' },
        { text: 'Both systems use a label saying how serious an alert might be.', correct: false, feedback: 'A seriousness label helps decide what to review first, but does not identify the same user or device. Compare account, device ID and times.' },
        { text: 'The web record shows a GET request, so the sign-in must be harmful.', correct: false, feedback: 'The GET shows a request from FIN-042, not the sign-in’s intent. The account and device IDs better connect the sign-in and computer records.' },
      ],
    },
    {
      prompt: 'What does the web proxy record actually tell us?',
      choices: [
        { text: 'FIN-042 made an allowed request to fileshare-review.example; we do not know that data was stolen.', correct: true, feedback: 'Nice work! The GET shows contact with the destination, not an upload or the contents of any transfer.' },
        { text: 'Private files were uploaded to the destination.', correct: false, feedback: 'The record shows an allowed GET, not an upload or file contents. The team needs relevant transfer and app records before claiming data theft.' },
        { text: 'The destination is definitely harmful because its name is unusual.', correct: false, feedback: 'A name alone cannot prove a site is harmful. The team should check its purpose and reputation alongside the other clues.' },
      ],
    },
    {
      prompt: 'What should the fictional team do next after getting the combined alert?',
      choices: [
        { text: 'Check the original records and any gaps, inspect the program details, and contact the user through a trusted channel.', correct: true, feedback: 'Exactly. These steps check the connection between clues and investigate the sign-in and computer activity. The team can escalate or limit risk under its rules if the evidence calls for it.' },
        { text: 'Turn the alert rule off forever because harmless activity can trigger it.', correct: false, feedback: 'A possible false alarm calls for checking and careful adjustment, not immediately removing the rule. The team should check coverage and test changes first.' },
        { text: 'Declare a confirmed break-in and immediately wipe FIN-042.', correct: false, feedback: 'The alert deserves investigation but does not prove a break-in. Wiping could destroy clues and interrupt work; the team follows approved procedures.' },
      ],
    },
  ],
  takeaways: [
    'Connect clues using account, device and time, and check that the matches are reliable.',
    'An alert and an allowed web request are leads, not proof of harm or data theft.',
    'The team checks for missing or delayed records and tests alert rules before adjusting or closing an alert. Ask a trusted adult about real concerns.',
  ],
  references: [
    { title: 'NIST SP 800-92: Guide to Computer Security Log Management', url: 'https://csrc.nist.gov/pubs/sp/800/92/final' },
    { title: 'MITRE ATT&CK: PowerShell (T1059.001)', url: 'https://attack.mitre.org/techniques/T1059/001/' },
    { title: 'Microsoft: What is Microsoft Sentinel?', url: 'https://learn.microsoft.com/en-us/azure/sentinel/overview' },
    { title: 'Microsoft: Microsoft Defender XDR overview', url: 'https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender' },
  ],
}

export const response: EnterpriseLesson = {
  id: 'response',
  number: '05',
  title: 'Incident response: The teamwork plan',
  tagline: 'Help a team protect its work, save clues and recover carefully.',
  duration: '12 min',
  organization: 'Harborline Manufacturing — Incident Response Team',
  caseTitle: 'A production workstation under investigation',
  context: 'In this fictional story, Harborline’s team investigates unusual activity on a computer that schedules shipments. Restricting its network connections could delay work, so the incident commander (the person leading the response) talks with the production owner and follows the team’s plan. Times are UTC (a shared world time); the domain and IP address are reserved for examples. The clues do not prove a company-wide break-in or data theft. This is a simulation: never visit suspicious links or take real response actions. Tell a trusted adult about a real concern.',
  objectives: [
    'Keep evidence and record who handled it while choosing an authorized way to limit risk.',
    'Consider the effect on work and investigate which systems may be involved.',
    'Check that recovery works and pass remaining tasks to people responsible for them.',
  ],
  concepts: [
    {
      title: 'Save clues before changing things',
      body: 'The team records what happened, when, where evidence came from and who collected it. It saves relevant records with approved tools. A hash is a digital fingerprint for a file; a chain of custody records who handled evidence. Temporary information can disappear during isolation or shutdown.',
      analystTip: 'The team balances quick evidence collection with urgent safety, without waiting to collect everything. It follows privacy, legal and retention rules (how long records are kept).',
    },
    {
      title: 'A team decision to limit risk',
      body: 'Containment means limiting further harm, but it can disrupt important work. The incident commander follows the response plan and consults the system owner about impacts and alternatives. Emergency authority applies only when the rules allow it.',
      analystTip: 'The team records who decided, what was affected, when and why. Approved network isolation (restricting connections) can be less destructive than wiping or switching off a device.',
    },
    {
      title: 'How far does the mystery reach?',
      body: 'The team checks available computer, account and network records for related clues over a sensible time window. No match does not prove everything is safe if some records are missing or too old.',
      analystTip: 'The team notes where and when it searched, any gaps and what needs follow-up. A matching clue can also have a harmless explanation.',
    },
    {
      title: 'Recover and pass the baton',
      body: 'After limiting risk and investigating, the team removes the cause using approved steps and restores from a verified clean source. It checks the system with its owner, watches for a repeat and assigns remaining risks and tasks.',
      analystTip: 'A handoff names responsible people, current status, evidence location, decisions and next checks. Recovery takes more than switching a computer back on; players should not try real response actions.',
    },
  ],
  evidence: [
    { time: '2026-06-03 08:41 UTC', source: 'XDR endpoint alert', title: 'Suspicious process on scheduling workstation', detail: 'Device=PLANT-SCHED-07; user=ops.lee@harborline.example; unsigned process launched from a user-writable folder. The process requires investigation; this excerpt alone does not prove malware.' },
    { time: '2026-06-03 08:43 UTC', source: 'Network proxy', title: 'Outbound connection recorded', detail: 'Device=PLANT-SCHED-07; destination=sync-portal.example (198.51.100.24); action=allowed. The record does not show transferred content or establish exfiltration.' },
    { time: '2026-06-03 08:48 UTC', source: 'Production owner', title: 'Business impact assessed', detail: 'The workstation schedules shipments; isolation would delay scheduling. A separate manual scheduling procedure is available, but production needs notice to activate it.' },
    { time: '2026-06-03 08:52 UTC', source: 'Incident commander decision log', title: 'Containment authorized', detail: 'The incident commander authorizes XDR network isolation of PLANT-SCHED-07 under the response plan after notifying the production owner. The owner activates the manual scheduling procedure.' },
    { time: '2026-06-03 08:54 UTC', source: 'Response team evidence log', title: 'Evidence preserved and isolation applied', detail: 'The responder captures available volatile evidence and exports relevant XDR and proxy records using approved tools, records collection times and custody, hashes the collected files, then applies the authorized isolation. Collection may alter the live system; those actions are documented.' },
    { time: '2026-06-03 09:15 UTC', source: 'Scope review', title: 'Initial search has limits', detail: 'The team searches available endpoint and proxy records for the process and destination on other monitored devices since 2026-06-02 08:41 UTC; no additional matches are found. Two legacy devices lack endpoint telemetry and proxy retention before the search window is unavailable.' },
    { time: '2026-06-03 11:30 UTC', source: 'Recovery and handoff record', title: 'Service restored with follow-up', detail: 'After investigation and approved eradication, IT rebuilds the workstation from a verified clean image. The production owner validates scheduling, the SOC enables monitoring, and the incident commander hands off legacy-device checks and telemetry gaps to named owners. Data theft remains unconfirmed.' },
  ],
  questions: [
    {
      prompt: 'At 08:48 UTC, what is the best next move for the fictional team?',
      choices: [
        { text: 'Work with the incident commander and production owner, save available evidence and use an authorized way to limit risk.', correct: true, feedback: 'Exactly! The owner can switch to manual scheduling while the commander authorizes containment. The team saves clues promptly without delaying urgent safety action when needed.' },
        { text: 'Immediately wipe the computer without telling anyone.', correct: false, feedback: 'Wiping destroys useful clues and could interrupt scheduling. The team should consider urgency and work impacts, involve the authorized decision maker and save evidence where possible.' },
        { text: 'Leave the computer connected until every possible clue has been collected.', correct: false, feedback: 'Waiting to collect everything can extend the risk. The team should gather important clues promptly and use authorized containment under the plan.' },
      ],
    },
    {
      prompt: 'How should the team describe its 09:15 search for related activity?',
      choices: [
        { text: 'No other matches were found in the records searched, but older devices and earlier activity remain gaps.', correct: true, feedback: 'Good detective work! That is a limited finding, not proof everything is safe. The team records what it searched, what it could not see and who will follow up.' },
        { text: 'Every computer in the company is confirmed unaffected.', correct: false, feedback: 'Two older devices lack computer activity records and older proxy records are unavailable. No matches in the searched data cannot rule out activity in those gaps.' },
        { text: 'The network connection proves all customer data was stolen.', correct: false, feedback: 'The proxy record shows a connection, not what was transferred or the size of any theft. More investigation is needed.' },
      ],
    },
    {
      prompt: 'Which handoff best supports a safe recovery and continued investigation?',
      choices: [
        { text: 'Record the clean rebuild and owner’s checks, watch for new activity and assign people to check older devices and missing records.', correct: true, feedback: 'Exactly. The handoff connects recovery evidence to responsible people, monitoring and unanswered questions instead of treating a working computer as the end of the story.' },
        { text: 'Put the original computer back to work and close the case without checking it.', correct: false, feedback: 'Returning it without approved removal of the cause, checks or monitoring risks a repeat. The team needs to verify a clean recovery and assign remaining work.' },
        { text: 'Send only the alert title to the next shift and assume they know the rest.', correct: false, feedback: 'A helpful handoff includes status, where evidence is stored, decisions, open risks, responsible people and next checks. A title alone leaves out too much.' },
      ],
    },
  ],
  takeaways: [
    'The team saves and documents clues while balancing urgent safety, authorization and the effect on work.',
    'Report what was actually searched and any gaps; no match is not proof that nothing happened.',
    'The team restores from a verified clean source, checks with the owner, monitors and assigns remaining work. For a real concern, tell a trusted adult instead of taking response actions yourself.',
  ],
  references: [
    { title: 'NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations', url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final' },
    { title: 'NIST SP 800-86: Integrating Forensic Techniques into Incident Response', url: 'https://csrc.nist.gov/pubs/sp/800/86/final' },
    { title: 'CISA: Cybersecurity Incident and Vulnerability Response Playbooks', url: 'https://www.cisa.gov/resources-tools/resources/federal-government-cybersecurity-incident-and-vulnerability-response-playbooks' },
  ],
}
