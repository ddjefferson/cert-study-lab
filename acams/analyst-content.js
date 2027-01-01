/* AML Analyst track: study content, career pages and workshop material.
   Everything here is original. Synthetic data only. Rules, prices and dates change: confirm with official sources. */
window.ANALYST_CONTENT={

// CAMS exam domains and weights as printed in the ACAMS Candidate Handbook (footer VCL26.04), checked 2027-01-01.
DOMAINS:{
 A:{n:'A',t:'Risks and methods of financial crime',w:30},
 B:{n:'B',t:'Global AFC frameworks, governance and regulations',w:20},
 C:{n:'C',t:'Building an AFC compliance program',w:30},
 D:{n:'D',t:'Tools and technologies',w:20}
},

// How the existing 8 AML Prep Lab sections line up with the 4 CAMS domains. This is my own mapping, so confirm it against the ACAMS study guide.
MAP:[
 ['s1','Money laundering and terrorist financing basics','A','Core definitions and the stages. Underpins every other domain.'],
 ['s2','Laws, standards and who does what','B','FATF standards, U.S. law, regulators and international cooperation.'],
 ['s3','AML program and the risk-based approach','C','Program pillars, risk assessment, governance, independence.'],
 ['s4','KYC, CIP and customer due diligence','C','Identifying customers and beneficial owners, building a risk profile.'],
 ['s5','Enhanced due diligence and higher-risk customers','C','PEPs, correspondent banking, MSBs, private banking.'],
 ['s6','Monitoring and red flags','A and D','Typologies (A) and how monitoring systems find them (D).'],
 ['s7','Reporting, recordkeeping and information sharing','B and C','Reporting rules (B) and case documentation and quality (C).'],
 ['s8','Sanctions, screening and investigations','B','Sanctions programs, screening, and the investigation process.']
],

GLOSSARY:[
 ['AML','Anti-money laundering: the laws, controls and practices that prevent criminals from disguising the origin of illegal money.'],
 ['AFC','Anti-financial crime: the wider field that includes AML, sanctions, fraud, bribery and corruption and related risks. ACAMS uses this framing for CAMS.'],
 ['Predicate offense','The underlying crime that generated the money, such as fraud, drug trafficking or corruption.'],
 ['Placement','Getting illicit funds into the financial system.'],
 ['Layering','Moving funds through many transactions to hide their origin.'],
 ['Integration','Returning laundered funds to the criminal as apparently legitimate wealth.'],
 ['Structuring','Breaking cash into smaller amounts to stay under a reporting threshold. Also called smurfing.'],
 ['KYC','Know your customer: learning who the customer is and what they do so you can judge whether activity makes sense.'],
 ['CIP','Customer identification program: the steps to collect and verify basic identity information when an account is opened.'],
 ['CDD','Customer due diligence: understanding the customer, the purpose of the account and the expected activity, plus ongoing monitoring.'],
 ['EDD','Enhanced due diligence: deeper review for higher-risk customers, such as source of wealth checks and senior approval.'],
 ['Beneficial owner','The real person who ultimately owns or controls a legal entity, not just the name on paper.'],
 ['PEP','Politically exposed person: a senior public official, usually also including family and close associates, treated as higher risk because of corruption exposure.'],
 ['Source of funds','Where the money for a particular transaction came from.'],
 ['Source of wealth','How the customer built their overall wealth.'],
 ['Risk-based approach','Applying more scrutiny where risk is higher and less where it is lower, and documenting why.'],
 ['Transaction monitoring','Rules and models that review account activity to flag unusual patterns for analysts.'],
 ['Alert','A system-generated flag that something might be unusual. Most alerts are not suspicious.'],
 ['Case','One or more alerts grouped for deeper investigation.'],
 ['False positive','An alert that turns out to be explainable and not suspicious.'],
 ['SAR','Suspicious activity report: the report a financial institution files with the authorities when it detects possible financial crime. Its existence is confidential.'],
 ['SAR narrative','The written part of a SAR that explains who, what, when, where, why and how.'],
 ['Continuing activity','Suspicious activity that carries on after an earlier report and may need a follow-up report.'],
 ['Tipping off','Revealing to a customer or third party that a report was or might be filed. Prohibited.'],
 ['CTR','Currency transaction report: a report about large cash transactions, required regardless of suspicion. Confirm the current rule in your program.'],
 ['FinCEN','The U.S. Treasury bureau that administers the Bank Secrecy Act and receives SARs.'],
 ['BSA','Bank Secrecy Act: the main U.S. law requiring AML records and reports.'],
 ['FATF','Financial Action Task Force: the international body that sets AML and counter-terrorist-financing standards.'],
 ['OFAC','The U.S. Treasury office that administers and enforces economic and trade sanctions.'],
 ['Sanctions screening','Checking customers and payments against sanctions lists to find matches.'],
 ['Potential match','A screening result that might be a listed person and must be resolved before the payment or relationship continues.'],
 ['Shell company','A company with no real operations, often used to hide ownership or move money.'],
 ['Front company','A business with real appearance that mixes illicit funds with legitimate revenue.'],
 ['Money mule','A person who moves money for criminals, sometimes knowingly and sometimes as a victim of a scam.'],
 ['Trade-based money laundering','Disguising or moving value through trade, often by misstating price, quantity or quality.'],
 ['Correspondent banking','A bank providing services to another bank, often in another country. Higher risk because the correspondent cannot see the respondent\'s customers.'],
 ['Nested account','Where a respondent bank lets its own customers (other banks or payment firms) use the correspondent relationship.'],
 ['MSB','Money services business, such as a money transmitter or check casher.'],
 ['Virtual asset','A digital representation of value, such as a cryptocurrency, that can be traded or transferred.'],
 ['Blockchain analytics','Software that traces cryptoasset flows and labels wallets tied to exchanges, scams or sanctioned entities.'],
 ['Link analysis','Mapping relationships between accounts and people through shared identifiers such as devices, addresses or phone numbers.'],
 ['Below-the-line testing','Testing how a rule behaves on activity just below its threshold to decide whether a change is justified.'],
 ['Model governance','Controls over how monitoring models and rules are built, tested, changed and approved.'],
 ['Three lines of defense','Business units own risk (first line), compliance and risk oversee it (second), internal audit independently checks it (third).'],
 ['Independent testing','A review of the AML program by someone independent of those who run it.'],
 ['De-risking','Exiting entire customer categories or regions rather than managing their risk.'],
 ['Adverse media','Negative news about a customer that may signal crime or integrity risk.']
],

REDFLAGS:[
 ['Cash and structuring',[
  'Deposits repeatedly just under a reporting threshold, or spread across branches',
  'Cash volumes far above what the stated business would produce or what peers show',
  'Deposits on days the business was closed',
  'Customer reluctant to provide information when asked about cash transactions']],
 ['Movement of funds',[
  'Funds enter and leave within hours or days with little balance kept',
  'Wires to and from places with no connection to the customer\'s business',
  'Round-number transfers with vague descriptions',
  'Many unrelated senders paying one account, then forwarding funds']],
 ['Customer and ownership',[
  'Refusal or reluctance to identify beneficial owners',
  'Layered ownership through secrecy jurisdictions',
  'Documents that look altered, inconsistent or missing',
  'A third party answers for the customer or controls the account']],
 ['Profile mismatch',[
  'Activity far above the onboarding profile',
  'Sudden change in a long-standing pattern',
  'Lifestyle or business type that does not match the flows',
  'New account with large volumes right away']],
 ['Trade and sanctions',[
  'Prices far from market, or documents inconsistent with the story',
  'Transshipment through third countries to restricted end-users',
  'Blank or unclear end-user information',
  'Name matches with missing identifiers that cannot be cleared']],
 ['Digital and crypto',[
  'Many accounts linked to one device or address',
  'Fast cash-out to prepaid cards or virtual assets',
  'Transfers involving wallets linked to scams or sanctioned services',
  'Vague answers about the purpose of crypto trading']],
 ['Insurance and securities',[
  'Early surrender of a large policy despite penalties',
  'Policy funded by or refunded to an unrelated third party',
  'Unexplained trading patterns with little regard for profit or loss',
  'Frequent changes of beneficiary or payee without reason']],
 ['Insider and control red flags',[
  'Staff override of alerts without evidence',
  'Customers who avoid specific employees or branches',
  'Repeated exceptions to policy for one client',
  'Gaps or tampering in case records']]
],

// Sample answers are built from your stated background. EXAMPLE only: edit them so every claim is true for you. No metrics are invented.
INTERVIEW:[
 ['Why do you want to work in anti-money laundering?',
  'EXAMPLE: "I have spent years in insurance verifying who a customer is and whether a product fits their situation, and I want to apply that same discipline to protecting institutions from financial crime. My degree included a risk management minor, and I am now finishing an MBA with concentrations in business analytics and cybersecurity. AML combines investigation, writing and controls, which is the work I enjoy most."'],
 ['Explain the three stages of money laundering.',
  'EXAMPLE: "Placement is getting illicit cash into the system, for example through many small deposits. Layering is moving it around through transfers, shell companies and borders to hide the trail. Integration is bringing it back as apparently legitimate wealth, for example by buying property. Real cases overlap, so I look at the pattern as a whole."'],
 ['What is KYC and why does it matter?',
  'EXAMPLE: "KYC is knowing who the customer is, what they do and what activity to expect. Without that baseline an analyst cannot tell what is unusual. In my insurance work I verified identity and licensing details and documented needs before recommending anything, so collecting and recording accurate information is familiar to me."'],
 ['Walk me through how you would review an alert.',
  'EXAMPLE: "I would read the alert reason, look at the customer profile and expected activity, review the transaction history around the alert, compare it with peers where useful, and look for an explanation in the file. Then I would decide whether it is explained, needs more information, or should be escalated, and write down the reasoning so someone else could follow it."'],
 ['What belongs in a SAR narrative?',
  'EXAMPLE: "The who, what, when, where and why of the activity, plus how it was carried out, in clear chronological order with amounts and dates. It should state facts and observed behavior, avoid speculation and legal conclusions, and be readable by someone who has never seen the case."'],
 ['A senior manager asks you to close an alert because the client is important. What do you do?',
  'EXAMPLE: "I would explain that I need evidence to close it, document the request, and escalate through the designated channel if the pressure continues. Compliance decisions have to be independent of revenue."'],
 ['How would you handle a customer who asks why their account is restricted?',
  'EXAMPLE: "I would use approved language, not confirm or deny any report, and tell compliance about the call. Revealing a report would be tipping off."'],
 ['Describe a time you found a discrepancy and what you did.',
  'EXAMPLE (replace with a real story): "As a supply sergeant in the Army Reserve I was responsible for accountability of equipment. When counts did not match records I traced the paperwork to find where the discrepancy began, corrected the record through the proper process and reported it up the chain instead of hiding it." Only use this if it is accurate for you, and add the real specifics.'],
 ['How does your cybersecurity background help in financial crime work?',
  'EXAMPLE: "Many financial crimes today are cyber-enabled: account takeover, phishing, mule networks. I hold the Google and IBM cybersecurity credentials and worked with AWS IAM during an apprenticeship, so I understand access control and how attackers abuse accounts. I am also preparing for Security+."'],
 ['What tools have you used for data analysis?',
  'EXAMPLE: "I use Excel for analysis and Tableau for visualization. In AML I expect to learn the employer\'s case management and monitoring systems, and I practice with synthetic data on my own study site."'],
 ['What do you know about risk-based approaches?',
  'EXAMPLE: "You match the level of scrutiny to the level of risk and document why. A first-time small wire from a long-standing customer gets a light review. A new shell company moving money across borders gets a deeper one."'],
 ['What is a PEP and how do you treat one?',
  'EXAMPLE: "A politically exposed person is a senior public official, and relatives and close associates are often included. It is a risk factor, not a reason to refuse. You apply enhanced due diligence, document source of wealth and funds, get senior approval as policy requires, and monitor closely."'],
 ['How do you handle a high volume of repetitive work without losing accuracy?',
  'EXAMPLE: "I use checklists, work in focused blocks, and keep notes consistent. In previous roles I managed many applications with detailed requirements. I also flag process problems, for example when a rule creates noise, instead of just closing alerts quickly."'],
 ['Why are you leaving insurance sales?',
  'EXAMPLE: "I value the client-protection side of insurance, and I want a role focused on investigation and controls rather than sales. My background in compliance-heavy licensing and my analytics and cybersecurity training fit financial crime work better."'],
 ['What is your plan for the CAMS certification?',
  'EXAMPLE: "I am following a 12-week study plan using the official ACAMS materials and practice, and I will sit the exam once I am consistently scoring well. I know CAMS is often listed as a plus rather than a requirement for entry-level roles, so I am also focused on building practical skills."'],
 ['Do you have any questions for us?',
  'EXAMPLE questions to ask: "What does training look like in the first 90 days? How are alerts prioritized? Do you support professional certifications such as CAMS, and how? What does a strong analyst do differently from an average one?"']
],

BRIDGE:[
 ['Insurance licensing and sales (Dave Insures)','Customer identification, needs analysis, documentation, regulatory awareness across many states.','KYC and CDD: collecting and verifying information, understanding purpose, documenting.','Does not prove: AML or transaction-monitoring experience. Say "I have done customer due diligence style work in insurance", not "I have AML experience".'],
 ['Army Reserve supply sergeant (92A)','Accountability for equipment, record accuracy, audit trails, reporting discrepancies.','Reconciliation, controls and evidence. Comfort with documentation and chain of custody.','Does not prove: financial investigation skills. Use it for integrity and discipline.'],
 ['Guard duty and quick reaction force','Vigilance, following procedures, escalating correctly under pressure.','Alert handling and escalation.','Does not prove: analytic skill. It shows reliability.'],
 ['Held a SECRET clearance (expired)','Trust with confidential information.','Confidentiality, which matters for SARs and tipping-off rules.','Do not claim it is active. Say it expired after service ended.'],
 ['AWS apprenticeship (IAM, documentation, test cases)','Access control, least privilege, writing procedures, testing.','Model governance and rule testing; segregation of duties; writing clear procedures.','Does not prove: AML work. Keep it as a technology bridge.'],
 ['Google, IBM cybersecurity certificates; Security+ in progress','Threats, account takeover, incident thinking.','Cyber-enabled fraud, mule networks, digital red flags.','Security+ is in progress: describe it that way until you pass.'],
 ['Excel and Tableau','Data analysis, trends and dashboards.','Alert trends, peer analysis, management reporting.','Only claim skills you can demonstrate in a work sample.'],
 ['BBA with risk management minor; MBA in business analytics and cybersecurity (Summer 2027)','Risk concepts, analytics, security.','Risk-based approach, models, data quality.','State the MBA as in progress with the graduation date you have.']
],

// SAR workshop: fully synthetic case files.
SARCASES:[
 {id:'sar1',sc:'sc01',t:'Acme Trading LLC: structured cash deposits',
  facts:[
   'Subject: Acme Trading LLC (invented), a furniture importer, account opened at Lakeview Community Bank on 2026-03-02.',
   'Stated expected activity at opening: about $15,000 per month in deposits.',
   'Between 2026-03-16 and 2026-03-20: 14 cash deposits, each between $9,200 and $9,800, at five branches. Total $133,400.',
   'Between 2026-03-17 and 2026-03-22: three wires totaling $128,000 to Harbor Supply Ltd, an overseas trading company.',
   'When the relationship manager asked about the deposits on 2026-03-24, the owner said "customers pay in cash" but gave no invoices.',
   'No other accounts or prior alerts.']},
 {id:'sar2',sc:'sc04',t:'Student account used as a pass-through',
  facts:[
   'Subject: Dana Whitfield (invented), 20, student. Personal checking account open since 2024.',
   'Usual activity: small payroll deposits and everyday purchases.',
   'From 2026-05-04 to 2026-05-15: eight incoming transfers from eight unrelated individuals totaling $21,600.',
   'Within hours of each, the same amount minus 8% was sent to two individuals at other banks. Total sent $19,872.',
   'Customer told branch staff she was "doing a remote job for an online company".',
   'No prior SARs on the customer.']},
 {id:'sar3',sc:'sc03',t:'Elder customer and international wires',
  facts:[
   'Subject: Harlan Boyd (invented), 78. Customer for 30 years, steady low-volume activity.',
   'On 2026-06-01 a person introducing himself as a friend, "Corey Lane", began attending branch visits with Mr. Boyd.',
   'From 2026-06-03 to 2026-06-24: five international wires totaling $86,500 to two recipients in a foreign country.',
   'Teller noted that Mr. Boyd seemed unsure of the purpose and deferred to Mr. Lane.',
   'Mr. Boyd\'s historical largest single withdrawal was $4,000.']},
 {id:'sar4',sc:'sc23',t:'Single-premium policy and early surrender',
  facts:[
   'Subject: Orion Holdings Ltd (invented) and its representative Mara Ellison (invented).',
   'On 2026-08-05 a $250,000 single-premium life policy was funded by wire from Valen Trade Co. in another country, not the policyholder.',
   'On 2026-08-28 the policyholder requested surrender. The surrender penalty reduced the value by about 6%.',
   'The request asked the refund to be paid to Jonas Petrov (invented), an individual with no documented relationship to the policyholder.',
   'Source of funds explanation: "business proceeds", no documents supplied.']}
],
SARCHECK:[
 'Who: every subject is named with role and relationship, and the primary subject is clear.',
 'What: the suspicious activity is described in plain factual terms (for example, structured cash deposits followed by wires).',
 'When: dates and the time span are stated, in chronological order.',
 'Where: branches, accounts, institutions and countries involved are identified.',
 'Why: you explain why it is suspicious compared with the expected profile.',
 'How: you explain how the activity was conducted (instruments, channels, steps).',
 'Amounts are stated and add up.',
 'Facts, not conclusions: no accusing anyone of a crime or guessing at motives without evidence.',
 'No tipping-off language and no mention of contacting the customer about a report.',
 'Someone who has never seen the case could follow it in one read.'
],
SAREXAMPLE:'EXAMPLE narrative for the Acme case (a model to compare with, not to copy):\n\n'
 +'Lakeview Community Bank is reporting structured cash activity and rapid movement of funds by Acme Trading LLC, a furniture importer whose account was opened on 2026-03-02 with an expected monthly deposit volume of about $15,000.\n\n'
 +'From 2026-03-16 through 2026-03-20, the account received 14 cash deposits of between $9,200 and $9,800 at five branches, totaling $133,400. Each deposit was below the cash reporting threshold, and the pattern across branches suggests an effort to avoid reporting. The total is about nine times the monthly volume stated at account opening.\n\n'
 +'Between 2026-03-17 and 2026-03-22, three wires totaling $128,000 were sent to Harbor Supply Ltd, an overseas trading company. Almost all of the deposited funds left the account within days.\n\n'
 +'On 2026-03-24 the relationship manager asked the owner about the deposits. The owner said customers pay in cash but provided no invoices or supporting documents. The activity is inconsistent with the account\'s stated purpose and expected volume, and the bank could not identify a legitimate explanation. Supporting transaction records are attached.',

// Study plan. Dates: warm-up 2027-01-01..2027-01-10, then 12 weeks starting Monday 2027-01-11. Security+ exam 2027-01-09.
PLAN:{
 warm:{t:'Light start (Jan 1 to Jan 10)',note:'Security+ comes first. About 2 to 3 hours in total, spread out. No cramming.',tasks:[
  'Run the free ACAMS eligibility calculator and write down your credit total',
  'Read the CAMS Candidate Handbook once (about 30 minutes). Note the four domains',
  'Skim the FFIEC BSA/AML manual contents page so you know where things live',
  'Do 3 scenarios in the Analyst track (Scenarios tab)',
  'Learn 10 glossary terms',
  'Jan 8: rest. Security+ is Jan 9, so no AML study that day']},
 weeks:[
  ['2027-01-11','Domain A: basics','Read Lab sections 1. Learn the stages, predicate offenses and how terrorist financing differs. Scenarios sc22, sc02.'],
  ['2027-01-18','Domain A: typologies','Lab section 6. Structuring, mules, shells, cash-intensive businesses, trade-based laundering. Scenarios sc01, sc04, sc06, sc12.'],
  ['2027-01-25','Domain A: fraud, trafficking, crypto, insurance','Scenarios sc03, sc05, sc19, sc20, sc23. Note where fraud and laundering overlap.'],
  ['2027-02-01','Domain B: frameworks','Lab section 2. FATF, U.S. law and regulators, international cooperation. Scenario sc11.'],
  ['2027-02-08','Domain B: sanctions and reporting','Lab sections 7 and 8. Screening, potential matches, SAR basics, tipping off. Scenarios sc09, sc10, sc17.'],
  ['2027-02-15','Domain C: the program','Lab section 3. Risk assessment, governance, independence, training. Scenario sc24.'],
  ['2027-02-22','Domain C: KYC, CDD and EDD','Lab sections 4 and 5. Beneficial ownership, PEPs, MSBs, correspondent banking. Scenarios sc07, sc08, sc13, sc21.'],
  ['2027-03-01','Domain C: monitoring, cases and SARs','Lab sections 6 and 7. Case quality, continuing activity. Scenarios sc16, sc18. Start the SAR workshop.'],
  ['2027-03-08','Domain D: tools and technologies','Monitoring systems, screening tools, analytics, blockchain analytics, data quality, governance. Scenarios sc14, sc15, sc25.'],
  ['2027-03-15','Review and first timed practice','First full timed practice set. List your weakest two topics and re-study them. Decide whether to book the exam.'],
  ['2027-03-22','Second timed practice and SAR polish','Second full timed practice. Finish three SAR drafts and export your portfolio.'],
  ['2027-03-29','Final review','Light review of notes and flashcards, and rest. Book the exam only if you are consistently scoring around 80% or better in every domain and the funding and eligibility questions are settled.']
 ]},

// Part 6: readiness gap analysis.
GAP:{
 titles:[
  ['Financial Crime Investigator / AML Investigator (entry level)','Seen in postings (AML RightSource, Bank of America GFC Investigations Analyst). Best first target.'],
  ['KYC Analyst','Onboarding and periodic review. Good fit for your customer due diligence background.'],
  ['Financial Crimes Compliance Analyst','Seen in postings (Guidehouse, MUFG program).'],
  ['BSA/AML Analyst (junior)','Seen in postings (community banks such as Inwood National Bank).'],
  ['Compliance Analyst, AML','Seen in postings (Frost).'],
  ['Transaction Monitoring Analyst','Alert review. Matches the alert scenarios in this track.'],
  ['Sanctions Screening Analyst','Potential-match resolution. Pair with the sanctions scenarios.'],
  ['Client Onboarding / CDD Analyst','Onboarding and beneficial ownership work.'],
  ['Fraud or Financial Crime Operations Analyst (fintech)','Many require 1 to 2 years. Stretch target after first experience.'],
  ['Insurance SIU or insurance compliance analyst','Uses your insurance background directly. Not researched in detail: verify openings.']
 ],
 keywords:['KYC','CDD','EDD','CIP','BSA/AML','alert review','transaction monitoring','sanctions screening','OFAC','beneficial ownership','SAR narrative','case documentation','risk-based approach','red flags','escalation','regulatory compliance','Excel','Tableau','data analysis','access controls'],
 keywordNote:'Use a keyword only if you can back it up in an interview. After the simulator you can honestly say "practiced alert review and SAR narrative writing on synthetic cases". You cannot say "AML experience".',
 strengths:[
  'Customer due diligence style work in insurance and experience documenting decisions',
  'Security and access-control background (IAM, Google and IBM cybersecurity certificates, Security+ in progress)',
  'Analytics tools (Excel, Tableau) and an MBA in business analytics and cybersecurity finishing Summer 2027',
  'Veteran with a record of accountability, and a clearance history that shows trust with confidential information',
  'Discipline: you are building your own study tools'],
 gaps:[
  ['No direct AML or financial-crimes work experience','Main gap. Mitigate with the simulator portfolio, entry-level roles that train, and CAMS-aligned knowledge.'],
  ['No SAR writing samples yet','Fix with the SAR workshop and export three drafts.'],
  ['No hands-on case management or monitoring system experience','Learn the concepts now. The employer teaches the system.'],
  ['CAMS not held; may be listed as a plus','Do not delay applications for it. Employers may fund it.'],
  ['Resume currently reads as insurance sales plus cyber','Rewrite a financial-crime-focused version that leads with due diligence, documentation and controls.'],
  ['Short job stints in the last few years','Prepare a short, honest explanation and emphasize the consistent independent agency work. Do not hide dates.']],
 plan90:[
  ['Days 1 to 10 (Jan 1 to Jan 10)',['Pass Security+ on Jan 9','Run the ACAMS eligibility calculator','Ask VR&E and VA about certification funding and any GI Bill entitlement','Finish the light-start tasks']],
  ['Days 11 to 30 (to about Feb 9)',['Publish an AML-focused resume','Apply to 5 to 8 entry-level roles a week, excluding Globe Life and AFLAC','Complete study weeks 1 to 4','Export first portfolio with 10 scenarios']],
  ['Days 31 to 60 (to about Mar 11)',['Complete study weeks 5 to 8','Finish three SAR drafts and add them to the portfolio','Practice 5 interview answers out loud','Join the ACAMS North Texas chapter events if you have membership']],
  ['Days 61 to 90 (to about Apr 10)',['Complete study weeks 9 to 12 and two timed practices','Decide on CAMS booking with funding settled','Follow up on applications and ask employers about certification support','Update the resume with the completed portfolio']]
 ]}
};
