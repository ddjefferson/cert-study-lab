// Content for the ServiceNow CSA prep track. All data below is invented practice data. Nothing here is real company or person data.
window.SN={};

// Domains. The weights are from the sources listed on the Exam page and MAY differ from the current official blueprint. Verify before booking.
SN.domains=[
 {id:'nav',name:'Platform Overview and Navigation',w:'about 7%'},
 {id:'inst',name:'Instance Configuration',w:'about 10%'},
 {id:'collab',name:'Configuring Applications for Collaboration',w:'about 20%'},
 {id:'auto',name:'Self Service and Automation',w:'about 20%'},
 {id:'db',name:'Database Management and Platform Security',w:'about 27%'},
 {id:'mig',name:'Data Migration and Integration',w:'about 15%'}
];
// Relative weights used to build the timed mock (they only shape the mix of practice questions, they are not official).
SN.mockMix={nav:4,inst:6,collab:12,auto:12,db:16,mig:10};

// Exam facts with sources. Checked 2027-01-02.
SN.facts=[
 {k:'Format',v:'90 minutes and 60 questions per the official CSA exam blueprint. The blueprint recommends three to six months of experience using or maintaining an instance.',src:'ServiceNow Now Learning: CSA exam blueprint (KB0011554)',url:'https://nowlearning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554',st:'checked'},
 {k:'Fee',v:'A ServiceNow community reply gives $300 USD plus local taxes when you register on your own. Third-party sites list $150 or $300, so treat the price as UNVERIFIED until you see it in the booking page. Fees are non-refundable.',src:'ServiceNow Community posts and the exam blueprint',url:'https://nowlearning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554',st:'unverified'},
 {k:'Booking',v:'Registration goes through Now Learning (ServiceNow University) with Pearson VUE. Community posts say the old voucher system was retired in late 2025. After you register, you have 90 days to take the exam.',src:'ServiceNow Community (Pearson VUE transition posts)',url:'https://www.servicenow.com/community/',st:'checked'},
 {k:'Passing score',v:'ServiceNow does not publish a passing score. You will see "70%" in study guides, but do not count on it. This site aims for steady results in every domain instead.',src:'Exam blueprint and community discussion',url:'https://nowlearning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554',st:'unverified'},
 {k:'Release covered',v:'The exam is tied to a platform release. Community threads in mid-2026 talk about a move from Zurich to Australia, with no clear official cut-over date. Check the blueprint for the release when you book, and study that release.',src:'ServiceNow Community threads',url:'https://www.servicenow.com/community/',st:'unverified'},
 {k:'Retake policy',v:'Not found in an official source.',src:'-',url:'',st:'unverified'},
 {k:'Free training',v:'The on-demand System Administration Fundamentals course on Now Learning is free. The exam itself is not free. Instructor-led courses include one exam attempt.',src:'ServiceNow Now Learning',url:'https://nowlearning.servicenow.com/',st:'checked'},
 {k:'Free practice instance',v:'The Personal Developer Instance (PDI) at developer.servicenow.com is free. A forum banner said some PDIs were temporarily unavailable, so check it works before you plan labs around it.',src:'ServiceNow Developer site',url:'https://developer.servicenow.com/',st:'checked'},
 {k:'RiseUp program',v:'A community reply points to ServiceNow RiseUp, which offers free training and an exam for eligible people. Eligibility was not checked.',src:'ServiceNow RiseUp application page',url:'https://learning.servicenow.com/apply',st:'unverified'},
 {k:'Paid practice tests',v:'Several Udemy CSA practice-test courses exist. Prices and release coverage were not verified, and you may not need one after using this site.',src:'Udemy search results',url:'https://www.udemy.com/',st:'unverified'},
 {k:'Veteran benefit',v:'No ServiceNow veteran-specific exam benefit was found. Ask your VA counselor whether your program could cover it. Not verified.',src:'-',url:'',st:'unverified'}
];

// Study guide per domain. Concepts only. Menu names can change between releases, so check the current docs for exact paths.
SN.guide={
nav:{intro:'Know your way around the platform and speak its vocabulary. This is a small part of the exam, but it is the language of every other domain.',pts:[
 ['Instance','Your own separate environment at a name like yourname.service-now.com. Companies usually have development, test and production instances. You will have a free Personal Developer Instance (PDI) for learning.'],
 ['Application navigator','The menu on the left. Applications contain modules. The filter box narrows the menu. Favorites are personal, and History shows recent pages.'],
 ['Lists and forms','A list shows many records. A form shows one record. You can filter, sort, group and personalize lists without changing data. Right-click a column header or a form header for useful options.'],
 ['Records and tables','A table holds records of one kind. Every record has a unique 32-character sys_id. Numbers such as INC0010001 are extra fields on some tables.'],
 ['Roles and elevation','admin is the broad administrator role. To change ACLs you must elevate to security_admin for the session.'],
 ['Impersonate User','Lets an admin see the platform exactly as another user does. It is the best way to test what a normal user can see.'],
 ['Scoped applications','An application can live in its own scope, which keeps its tables and scripts separate from other apps.'],
 ['Workspaces, dashboards, reports','Workspaces are role-focused user interfaces. Dashboards gather reports into a single view.']]},
inst:{intro:'Configuration is changing how the platform behaves without writing much code. Think: who, what, when, and how to move the change safely.',pts:[
 ['Core people tables','Users are in sys_user, groups in sys_user_grmember and sys_user_group, companies, departments and locations have their own tables. Assign roles to groups instead of people when you can.'],
 ['Update sets','A bundle of configuration changes that can be moved between instances. Process: retrieve, preview, resolve problems, commit. Always check which update set is current before you start. Do not build in the Default set.'],
 ['Forms and fields','Form layout decides which fields show. Field types include string, choice, reference, date, journal and glide list.'],
 ['UI policy vs client script','UI policies make fields mandatory, read-only or visible based on conditions and need no code. Client scripts run in the browser and are for cases a UI policy cannot do. Prefer configuration over code.'],
 ['Notifications','Defined by when to send (event or condition), who receives it, and what it says. Check email logs if one does not arrive.'],
 ['Inbound email actions','Process incoming mail to create or update records.'],
 ['System properties','Settings that change behavior instance-wide without code.'],
 ['Clones and environments','A clone copies data and configuration from a source instance over a target, typically a non-production instance. Test before production.'],
 ['UI actions','Buttons, links and context menu items on forms and lists.']]},
collab:{intro:'This domain is the IT service management core: tasks, priority, assignment, SLAs, approvals, knowledge. Many questions use Incident, Problem and Change.',pts:[
 ['Task table','Incident, Problem, Change Request, catalog tasks and more all extend the task table. They share fields such as assignment group, state and work notes.'],
 ['Priority','Derived from impact and urgency using a lookup. Changing impact or urgency changes priority.'],
 ['Work notes vs additional comments','Work notes are internal. Additional comments are visible to the caller.'],
 ['Incident lifecycle','New, In Progress, On Hold, Resolved, Closed, Canceled. Resolved requires resolution information. Resolved incidents close after confirmation or a set time.'],
 ['Problem','Root cause work across incidents. Can produce a known error and a permanent fix.'],
 ['Change types','Standard (pre-approved, low risk, repeatable), Normal (reviewed and approved, may go to CAB), Emergency (urgent fix, expedited approvals).'],
 ['Assignment','Assignment rules and data lookup rules can route tasks automatically. Groups are the usual target.'],
 ['SLAs','An SLA definition says when the timer starts, pauses and stops and the target time. Schedules define working hours. OLAs are between internal teams; SLAs are with customers.'],
 ['Approvals','Approval records wait for decisions. Users work from their approvals list. Approval rules decide who must approve.'],
 ['Knowledge','Articles live in knowledge bases. Lifecycle is draft, review, published, retired. User criteria decide who can read or contribute.'],
 ['Collaboration features','Watch list, tags, activity stream, live feed and visual task boards help people work together.']]},
auto:{intro:'Self service is what employees use. Automation is what runs behind the scenes. Learn both the catalog and Flow Designer.',pts:[
 ['Service catalog','Catalog items are orderable. A request contains requested items, which generate catalog tasks. Variables collect information. Variable sets are reusable. Order guides bundle items. Record producers create records in any table.'],
 ['Catalog availability','Controlled by user criteria. Catalog UI policies and catalog client scripts change variable behavior.'],
 ['Portals','Service Portal and related portals give users a friendly way to order, search knowledge and track requests.'],
 ['Flow Designer','Low-code automation. A flow has one trigger and actions. Data pills pass information between steps. Subflows are reusable. Spokes bundle integration actions. Test flows before activating.'],
 ['Business rules','Server-side scripts tied to table operations. Timing: before (can change or stop the save), after (related work), async (later), display (prepare data for the form).'],
 ['Events and scheduled jobs','Events decouple when something happens from what responds. Scheduled jobs run on a timetable.'],
 ['Virtual Agent and surveys','Virtual Agent offers conversation-based help. Surveys collect feedback.'],
 ['Reports and dashboards','Reports summarize table data as lists and charts. Dashboards arrange them.']]},
db:{intro:'The largest domain. Understand tables, fields, inheritance and security. If you only study one domain hard, study this one.',pts:[
 ['Tables and dictionary','sys_dictionary holds field definitions. Fields have types and attributes such as mandatory and unique. A dictionary override changes a field for a child table only.'],
 ['Table extension','Child tables inherit fields from the parent. Incident extends Task.'],
 ['References and dot-walking','A reference field points to a record on another table. Dot-walking follows references, for example caller_id.department.name.'],
 ['Glide list and journal fields','A glide list holds many references. Journal fields keep comment history.'],
 ['ACLs','Protect tables and fields for read, write, create and delete. Deny by default. A matching rule must pass on role, condition and script where defined. Both table and field rules apply. Elevate to security_admin to edit.'],
 ['Roles and groups','Roles grant permissions. Groups organize users and can hold roles. Roles can contain other roles. Use least privilege.'],
 ['Data policy vs UI policy','Data policies are server-side and apply to imports and web services. UI policies run in the browser on forms.'],
 ['CMDB','Configuration items (cmdb_ci and child classes) and their relationships support impact analysis. Discovery can populate it.'],
 ['Audit and history','Auditing records field changes over time. History shows who changed what.'],
 ['Domain separation','Separates data and configuration between groups inside one instance.'],
 ['Authentication','Single sign-on and multi-factor authentication protect logins.']]},
mig:{intro:'Bringing data in, sending data out, and connecting to other systems.',pts:[
 ['Import flow','Data source, then load into an import set (staging) table, then transform map to the target table. Always test a small load first (the data source has a test load option).'],
 ['Transform maps','Field maps connect staging columns to target fields. Transform scripts (for example onBefore) adjust rows. The import log shows inserted, updated, skipped and error rows.'],
 ['Coalesce','Matches incoming rows to existing records using a field, so rows update rather than duplicate. With no coalesce field you get new records every time.'],
 ['Data sources','File (CSV, Excel, XML), JDBC, LDAP, and web service sources. LDAP is commonly used for users and groups.'],
 ['Exports','Lists can be exported to CSV, Excel, PDF and XML.'],
 ['REST Table API','External systems can create, read, update and delete records with POST, GET, PUT/PATCH and DELETE, subject to ACLs.'],
 ['MID Server','Runs inside a customer network so the instance can reach internal systems without exposing them. Used by Discovery and many integrations.'],
 ['Integration Hub','Adds actions and spokes to Flow Designer for connecting external services.'],
 ['Moving config vs data','Configuration moves with update sets. Data moves with import sets.']]}
};

// 30-day plan (light start: first nudge Mon Jan 11 2027, after the Security+ exam Jan 9). Checkbox state is stored in the browser.
SN.plan30=[
 ['Days 1-3','Create your free Personal Developer Instance. Log in, find the navigator, filter it, make a favorite. Do Lab 1.'],
 ['Days 4-7','Read the Platform Overview and Instance Configuration study notes. Do 20 practice questions in each domain. Do Lab 2.'],
 ['Days 8-12','Study Configuring Applications for Collaboration. Do Labs 3 and 4 (incident, priority, SLA). Read scenarios 1-6.'],
 ['Days 13-17','Study Self Service and Automation. Do Labs 5 and 6 (catalog item, simple flow). Read scenarios 7-12.'],
 ['Days 18-22','Study Database Management and Platform Security. Do Labs 7 and 8 (table, ACL). Read scenarios 13-16.'],
 ['Days 23-26','Study Data Migration and Integration. Do Labs 9 and 10 (import and REST). Read scenarios 17-20.'],
 ['Days 27-28','Take a timed mock exam. Review every wrong answer in the study notes.'],
 ['Days 29-30','Redo your weakest domain drill. Check the current blueprint for release and weights. Decide whether you are ready to book.']];
SN.plan90=[
 ['Month 1 (days 1-30)','Follow the 30-day plan. Goal: understand every domain and finish all labs.'],
 ['Month 2 (days 31-60)','Repeat each lab without looking at the steps. Take a timed mock each week. Write three portfolio entries from your labs. Practice saying the 15 interview answers out loud.'],
 ['Month 3 (days 61-90)','Book the exam (Pearson VUE via Now Learning) once the readiness score is steady. Build one small custom application on your PDI for the portfolio. Start applying to junior admin, support analyst and GRC or IRM roles.']];

// Labs on a Personal Developer Instance. Use invented data only. Each lab: steps, what you should see, and an example deliverable.
SN.labs=[
 {t:'Lab 1. Create your instance and find your way around',time:'30 min',skill:'Navigation, PDI setup',
  steps:['Open developer.servicenow.com in your browser and create a free account. Use any email address you control.','Request a Personal Developer Instance. Wait until it says it is ready, then open it.','In the application navigator filter box type "incident". Click the star next to "All" under Incident to make it a favorite.','Open Incident > All. Right-click the Number column header and choose Group By. Then remove the grouping with the breadcrumb.','Open your profile menu and find Preferences. Note where the time zone setting is.'],
  see:'You can find Incident > All, your favorite shows under Favorites, and you grouped and ungrouped a list.',
  why:'Everything else builds on confident navigation.',
  ex:'EXAMPLE notes: "Created a PDI on 2027-01-12. Practiced list filtering, grouping and favorites. Found where time zone preferences live."'},
 {t:'Lab 2. Users, groups and roles',time:'45 min',skill:'Users, groups, roles, impersonation',
  steps:['Open Organization > Users (use the navigator filter for "Users"). Create a user called "Alex Rivera" with user ID "alex.rivera". This is an invented person.','Open Groups and create a group called "Service Desk Team". Add Alex Rivera as a member.','Give the group the role "itil". Save.','Click your profile menu and choose Impersonate User. Pick Alex Rivera. Open Incident > All. Then stop impersonating.','Try to open System Security > Users and Groups as Alex. Notice what you cannot see.'],
  see:'Alex can open incidents through the group role. Alex cannot see admin-only menus.',
  why:'Roles on groups and impersonation are core administration skills.',
  ex:'EXAMPLE note: "Created invented user alex.rivera, group Service Desk Team with role itil. Impersonated Alex and confirmed incident access but no admin menus."'},
 {t:'Lab 3. Incident, priority and assignment',time:'45 min',skill:'Incident, impact, urgency, assignment',
  steps:['Open Incident > Create New. Caller: Alex Rivera. Short description: "Test - laptop will not start (practice)". Set Impact to 1 and Urgency to 1. Notice the Priority.','Change Urgency to 3. Watch the Priority change.','Assign the incident to the Service Desk Team group and save.','Add a Work note and an Additional comment. Then view the activity stream.','Set the state to Resolved. Notice which fields become required.'],
  see:'Priority follows impact and urgency. Resolving requires resolution information. Work notes and comments show differently.',
  why:'This is the basis for many exam questions.',
  ex:'EXAMPLE note: "Impact 1 and urgency 1 produced priority 1. Urgency 3 lowered it. Resolution code and notes were required to resolve."'},
 {t:'Lab 4. A simple SLA',time:'60 min',skill:'SLA definitions',
  steps:['Open Service Level Management > SLA Definitions and create a definition called "Practice incident response". Table: Incident. Duration: 1 hour.','Set the start condition to Priority is 1. Set the stop condition to State is Resolved. Set the pause condition to State is On Hold.','Create a new incident with priority 1 (invented data) and open its SLA related list.','Put the incident On Hold and watch the SLA pause. Then resolve it.'],
  see:'A task SLA record appears on the incident, pauses on hold and stops on resolve.',
  why:'SLAs combine start, pause and stop conditions. Exam questions test exactly this.',
  ex:'EXAMPLE note: "Built a one-hour SLA on incidents. It started at priority 1, paused on hold, stopped on resolve."'},
 {t:'Lab 5. A service catalog item',time:'60 min',skill:'Catalog items, variables, request flow',
  steps:['Open Service Catalog > Catalog Definition > Maintain Items and create "Practice headset request". Add a category, a short description and a price-free item.','Add two variables: a Select Box called "Headset type" and a Single Line Text called "Business reason".','Add a catalog UI policy that makes "Business reason" mandatory when type equals "Premium".','Open the catalog as Alex Rivera (impersonate) and order it.','View the request, the requested item and the catalog task that were created.'],
  see:'One order produces a request, requested item and a catalog task.',
  why:'Shows the request hierarchy you are asked about on the exam.',
  ex:'EXAMPLE note: "Created a headset request item with two variables and a UI policy. Ordering it created REQ, RITM and a catalog task."'},
 {t:'Lab 6. A first Flow Designer flow',time:'60 min',skill:'Flow Designer',
  steps:['Open Flow Designer and create a new flow called "Practice - notify on priority 1".','Trigger: Record, created or updated, table Incident, condition Priority is 1.','Action: Create Task or Update Record to add a work note saying "Priority 1 detected (practice)".','Click Test and choose an invented incident. Read the execution details.','Activate the flow. Create a priority 1 incident and verify the work note.'],
  see:'The flow runs when the trigger matches and the work note appears.',
  why:'Flow Designer is the modern automation tool.',
  ex:'EXAMPLE note: "Built and tested a flow triggered on priority 1 incidents that adds a work note."'},
 {t:'Lab 7. A custom table and fields',time:'60 min',skill:'Tables, fields, extension, references',
  steps:['Open System Definition > Tables and create a table "Practice Asset Loan" (u_practice_asset_loan). Extend nothing.','Add fields: Borrower (reference to Users), Item name (string), Due date (date), Status (choice: Out, Returned).','Create the module, then add three invented records.','Open a record and dot-walk to Borrower > Department in a list column using the list layout.','Create another table that extends Task and compare the inherited fields.'],
  see:'Custom tables, fields, inheritance and dot-walking work as described.',
  why:'Database Management is the largest domain.',
  ex:'EXAMPLE note: "Created a loan table with a reference field and a choice field. Confirmed an extended table inherits Task fields."'},
 {t:'Lab 8. Your first ACL',time:'60 min',skill:'ACLs and roles',
  steps:['Elevate your role to security_admin from your profile menu.','Open System Security > Access Control (ACL) and create a read ACL on your practice loan table field "Item name". Require a role you create called "loan_viewer".','Impersonate Alex Rivera. Open the table. Confirm the field is hidden.','Give Alex the loan_viewer role and impersonate again. Confirm the field is visible.','Stop impersonating and drop security_admin.'],
  see:'Users without the role cannot read the field. Users with the role can.',
  why:'ACL questions appear all over the exam.',
  ex:'EXAMPLE note: "Protected a field with a read ACL requiring a custom role. Verified with impersonation before and after granting the role."'},
 {t:'Lab 9. Import a CSV with coalesce',time:'60 min',skill:'Import sets and transform maps',
  steps:['On your computer create a CSV named practice_users.csv with columns first_name, last_name, user_name and email. Add three invented people.','On the instance, create a data source for a file, attach the CSV and use "Load all records".','Create a transform map to the User table. Map the four columns. Set user_name as the coalesce field.','Run the transform. Check the import log.','Edit one last name in the CSV, reload and transform again. Confirm the record updated and did not duplicate.'],
  see:'Three users inserted, then one updated with no duplicates.',
  why:'Coalesce and the staging process are classic exam topics.',
  ex:'EXAMPLE CSV:\nfirst_name,last_name,user_name,email\nJamie,Lee,jamie.lee,jamie.lee@example.com\nSam,Ortiz,sam.ortiz,sam.ortiz@example.com\nRiley,Chen,riley.chen,riley.chen@example.com'},
 {t:'Lab 10. Call the REST Table API from iTerm2',time:'45 min',skill:'REST integration',
  steps:['Open iTerm2 on your Mac.','Type this and press Return, replacing the address with your own PDI address. curl will ask for the password, so type it at the prompt and never paste it into chat or into a file.','curl -u admin "https://YOURINSTANCE.service-now.com/api/now/table/incident?sysparm_limit=3&sysparm_fields=number,short_description"','Read the JSON that comes back. Each record is one object inside "result".','Now create one with POST. Use invented text:','curl -u admin -X POST -H "Content-Type: application/json" -d \'{"short_description":"API practice incident (invented)"}\' "https://YOURINSTANCE.service-now.com/api/now/table/incident"','Open Incident > All and find the record.'],
  see:'GET returns records as JSON. POST creates a new record that appears in the list.',
  why:'Shows you understand REST integration without needing to build anything large.',
  ex:'EXAMPLE note: "Used curl to read three incidents and create one with POST. Confirmed it in the list."'}
];

// 20 junior-admin scenarios: choose the best first move.
SN.scenarios=[
 {s:'A manager asks you to hide the "Caller" field from everyone except the service desk team on a custom table.',o:['Create a field-level read ACL that requires a service desk role','Delete the field','Rename the field','Email everyone not to look at it'],a:0,e:'Field-level ACLs control read and write access to a field by role.'},
 {s:'Users complain that a required field on the incident form is annoying when the category is "Inquiry".',o:['Use a UI policy to make it mandatory only when the category is not Inquiry','Remove the field from the table','Make every field optional','Write a business rule that deletes the record'],a:0,e:'UI policies change mandatory status conditionally without code.'},
 {s:'Your team built a new form layout in development. You need it in test.',o:['Make sure it is in an update set, then retrieve and commit it in test','Recreate it by hand in production','Clone production onto development','Email a screenshot'],a:0,e:'Update sets move configuration between instances.'},
 {s:'Two hundred users must be loaded from a CSV and some already exist.',o:['Import through a transform map and set a coalesce field such as user name','Type them by hand','Load into the incident table','Use a UI policy'],a:0,e:'Coalescing updates existing records and inserts new ones.'},
 {s:'Priority 1 incidents must notify the on-call group by email.',o:['Create a notification triggered by the condition Priority is 1','Ask users to call','Add a tag to each incident','Create a report'],a:0,e:'Notifications fire when conditions or events occur.'},
 {s:'A catalog item needs a second question only if the user picks "Other".',o:['Add a catalog UI policy or client script on that variable','Create two items','Add an ACL','Edit the dictionary'],a:0,e:'Catalog UI policies control variable behavior.'},
 {s:'Someone says they cannot see a report that everyone else sees.',o:['Impersonate them and check the report sharing and the table ACLs','Delete the report','Give them admin','Restart the instance'],a:0,e:'Impersonation shows the real access problem.'},
 {s:'An SLA should not count time while an incident waits on the customer.',o:['Add a pause condition for the On Hold state in the SLA definition','Delete the SLA','Change the time zone','Close the incident'],a:0,e:'Pause conditions stop the timer.'},
 {s:'A business unit wants a standard way to order a new-hire laptop, phone and badge at once.',o:['Build an order guide','Three incidents','An email','A dashboard'],a:0,e:'Order guides bundle related catalog items.'},
 {s:'You must copy production data into a test instance to reproduce a bug.',o:['Request a clone of production onto the test instance','Copy rows by hand','Use update sets to move data','Export the schema map'],a:0,e:'Clones copy data and configuration to a target instance.'},
 {s:'A flow needs to run every time a change request is approved.',o:['Use a Flow Designer trigger on a record update with a condition on approval','Ask the approver to email','Create a report','Use a favorite'],a:0,e:'Record triggers with conditions start flows.'},
 {s:'A new colleague wants to edit ACLs but cannot see the menu.',o:['They must elevate to security_admin (if authorized)','Give them every role','Clone the instance','Change the browser'],a:0,e:'ACL editing requires the elevated security_admin role.'},
 {s:'Your integration partner wants to read incident data from outside the company.',o:['Provide a dedicated integration user and use the REST Table API, with least privilege','Share your own admin password','Export a CSV every day by hand','Make incidents public'],a:0,e:'Use a dedicated least-privilege account, never a personal admin account.'},
 {s:'An internal system behind a firewall must be queried by the instance.',o:['Install and configure a MID Server in that network','Open the firewall to the world','Email the data','Use a UI policy'],a:0,e:'MID Servers bridge the instance and internal systems.'},
 {s:'Nightly at 2 a.m. a cleanup script must run.',o:['Create a scheduled job','Ask someone to click a button','Use a UI action','Use a favorite'],a:0,e:'Scheduled jobs run tasks at set times.'},
 {s:'Agents keep putting internal notes where callers can see them.',o:['Train them to use work notes for internal text and comments only for the caller','Remove notes','Delete the caller field','Disable email'],a:0,e:'Work notes are internal; additional comments are visible to the caller.'},
 {s:'A knowledge article is out of date.',o:['Move it to retired or update and re-publish through the knowledge workflow','Delete all knowledge','Hide the homepage','Change roles'],a:0,e:'Knowledge has a lifecycle with review and retirement.'},
 {s:'Approvals are slowing a routine low-risk change type.',o:['Use standard changes with templates and pre-approval where policy allows','Skip all approvals for every change','Close every change','Use emergency changes for everything'],a:0,e:'Standard changes are pre-authorized for routine low-risk work.'},
 {s:'Users say a script that runs in the browser is slow and can be replaced with configuration.',o:['Replace it with a UI policy when possible','Add more client scripts','Make it a business rule','Remove the form'],a:0,e:'Prefer configuration over code.'},
 {s:'You need to find which tables a CI class relates to before changing it.',o:['Use the Schema Map and CMDB relationships','Guess','Delete the CI','Ask the user to read the table'],a:0,e:'The schema map shows tables and their relationships.'}
];

// 15 interview questions. The EXAMPLE answers are templates to adapt. Use only things you actually did.
SN.interview=[
 ['Tell me about your ServiceNow experience.','EXAMPLE: "I have hands-on practice on a Personal Developer Instance where I built a catalog item, a flow, a custom table with ACLs and a CSV import with coalescing. I am studying for the CSA. I do not have production experience yet, and I can show you my lab portfolio."'],
 ['What is the difference between a UI policy and a business rule?','EXAMPLE: "A UI policy runs in the browser and changes forms, like making a field mandatory. A business rule runs on the server when data is saved or read. I would use a UI policy first for simple form changes and a business rule for server-side logic."'],
 ['How would you move a change from development to production?','EXAMPLE: "I would capture it in a named update set, retrieve and preview it in test, fix problems, test, then retrieve, preview and commit it in production, following the change process."'],
 ['How do ACLs work?','EXAMPLE: "Access is denied unless a matching ACL allows it. The role, condition and script requirements must all pass. Table and field rules both apply. I practiced this by hiding a field from a user without a custom role and verifying with impersonation."'],
 ['Explain the request, requested item and catalog task.','EXAMPLE: "An order creates one request. Each item is a requested item. Fulfillment steps become catalog tasks assigned to groups. I created a catalog item and saw all three records."'],
 ['How do you stop duplicate records during an import?','EXAMPLE: "I load into a staging table, then use a transform map with a coalesce field like user name or email, so existing rows update instead of duplicating. I tested this with a small CSV of invented users."'],
 ['What is Flow Designer and when would you use it?','EXAMPLE: "It is a low-code tool for automation. A trigger starts a flow and actions do the work. I built one that adds a work note to priority 1 incidents and tested it before activating."'],
 ['Walk me through how priority is set on an incident.','EXAMPLE: "Priority is derived from impact and urgency through a lookup. Changing either changes the priority, which I verified in my practice instance."'],
 ['What would you do if a user cannot see a record they should?','EXAMPLE: "I would impersonate them, check ACLs on the table and fields, check their roles and group memberships, and check any query business rules or domain settings."'],
 ['What is a MID Server?','EXAMPLE: "A Java application in a customer network that lets the instance communicate with internal systems, for example for Discovery or integrations, without opening the network to the internet. I understand the concept from study, I have not installed one."'],
 ['How do you keep your work safe while learning or changing configuration?','EXAMPLE: "Use a named update set, work in development, test with impersonation, and document changes. Use invented data in practice instances."'],
 ['Tell me about a time you learned a technical tool quickly.','EXAMPLE: "In my AWS apprenticeship I learned new tools quickly by reading documentation, testing, and writing down what I learned. I used the same approach for ServiceNow." (Use only what is true for you.)'],
 ['Why ServiceNow?','EXAMPLE: "It connects IT service, security and compliance work on a single platform. My background in insurance compliance and security studies gives me a reason to be interested in GRC and IRM work."'],
 ['What is an SLA and how is it built?','EXAMPLE: "An SLA definition has start, pause and stop conditions and a target duration. I built one on priority 1 incidents that pauses on hold."'],
 ['What is your weakness with ServiceNow right now?','EXAMPLE: "I do not have production experience. I am closing that gap with labs on my own instance, practice on realistic scenarios and certification study."']
];

// Portfolio template and resume bullets (honest, no invented numbers)
SN.portfolio='# ServiceNow Practice Portfolio\n\nHands-on practice on a free ServiceNow Personal Developer Instance (PDI). All data is invented.\n\n## About me\nYour name. Short, true summary. EXAMPLE: "Insurance and compliance background, studying for the ServiceNow Certified System Administrator exam."\n\n## Labs completed\n| Lab | What I built | What I learned |\n|---|---|---|\n| Users and roles | EXAMPLE: invented user, group and role | Roles on groups, impersonation |\n| Incident and SLA | EXAMPLE: priority 1 SLA with pause | Start, pause, stop conditions |\n| Catalog item | EXAMPLE: headset request with variables | Request, item, task |\n| Flow Designer | EXAMPLE: notify on priority 1 | Triggers and actions |\n| Custom table and ACL | EXAMPLE: loan table with field ACL | Table design and security |\n| Import and REST | EXAMPLE: CSV import with coalesce, curl GET and POST | Staging, transform, API |\n\n## Screenshots\nAdd screenshots of your own work. Hide anything private.\n\n## What I would do next\nYour goals.\n';
SN.bullets=[
 'Configured incident, SLA, catalog and approval practice scenarios on a ServiceNow Personal Developer Instance, including a priority-based SLA with pause conditions and a multi-variable catalog item.',
 'Built and tested a Flow Designer automation that responds to high-priority incidents, and protected custom table fields with role-based ACLs verified through impersonation.',
 'Practiced data imports with staging tables, transform maps and coalescing, and called the REST Table API from the command line to read and create records.'];

// Reminder dates (America/Chicago). The matching scheduled notifications are set up separately. Never book the exam automatically.
SN.reminders=[
 ['Mon Jan 11, 2027','First nudge: create your free Personal Developer Instance and do Lab 1. This is after your Security+ exam on Jan 9.'],
 ['Weekly (Mondays)','Study nudge: do the next step of the 30-day plan.'],
 ['Mon Jan 25, 2027','Check-in: labs 1-4 done? Take one domain drill.'],
 ['Mon Feb 1, 2027','Take a timed mock exam. Note your readiness score.'],
 ['Mon Feb 8, 2027','Check the current blueprint (release and weights) and the exam fee on the booking page. Decide whether to book.'],
 ['Mid to late Feb 2027','Your target window for the exam. You book it yourself through Now Learning and Pearson VUE. Reminders never book it for you.']];
