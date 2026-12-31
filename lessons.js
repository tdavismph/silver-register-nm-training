/* The course: parts, roles and lessons.
   A lesson with "steps" is built. One without is listed as planned ("being written").
   In a step, ok / bad / partial / setup / pre are small expressions run inside the Register. V holds the values the lesson's setup returned;
   A is the action of the last button touched in the Register during the step. Text may use {name} to show a value from V.
   "sol" is used only by tests/replay.js: it is what a learner who gets the step right would do (click, type, pick), so that every lesson can be replayed. */
const PARTS={
 "1":{title:"Starting out",who:"Everyone",c:"var(--p1)"},
 "2":{title:"The monthly visit",who:"Volunteer visitor",c:"var(--p2)"},
 "3":{title:"Supporting the volunteers",who:"Volunteer coordinator",c:"var(--p3)"},
 "4":{title:"CHW episodes",who:"CHW",c:"var(--p4)"},
 "5":{title:"Setting up and running the program",who:"Administrator",c:"var(--p5)"},
 "C":{title:"Clinic staff",who:"Clinic staff",c:"var(--pC)"},
 "E":{title:"Census and survey",who:"Enumerators",c:"var(--pE)"}};
const ROLES={
 vol:{name:"Volunteer visitor",parts:["1","2"]},
 coord:{name:"Volunteer coordinator",parts:["1","2","3"]},
 chw:{name:"CHW",parts:["1","4"]},
 clinic:{name:"Clinic staff",parts:["1","C"]},
 admin:{name:"Administrator",parts:["1","2","3","4","5","C","E"]},
 enum:{name:"Enumerator",parts:["1","E"]}};

/* One of the volunteer's own elders, already visited before, with no CHW episode and visits not stopped. Visits are shown in English during the training. */
const ELDER=`const p=myElders("v1").find(p=>visitsOf(p.id).length&&!p.stop&&!openEp(p.id));if(!p)return null;for(const x of S.p)if(x.hh===p.hh)x.lang="en";`;
const NAMES=`pid:p.id,name:p.name,first:p.name.split(" ")[0],me:me().name`;

const LESSONS=[
/* ---------------- Part 1 ---------------- */
{id:"1.1",part:"1",title:"How this manual works",fmt:"Guided steps",mins:5,role:"v1",
 setup:`(()=>{${ELDER}return {${NAMES}}})()`,
 steps:[
  {t:"info",html:`<p>The directions are on this side. The Register is on the other side. It is the real SILVER Register, working on example data.</p><p>Drag the gray bar between the two to make either one bigger. On a narrow screen the directions are above the Register, and the bar moves up and down.</p><p>For practice you are <b>{me}</b>, a volunteer visitor in the example data. Every person in it is fictitious. Nothing you enter is saved or sent anywhere, and it is cleared when a lesson starts again.</p>`},
  {t:"info",html:`<p><b>How your score works.</b> Each task in the Register is worth 10 points when you do it right the first time. Each wrong try takes 3 points off that task, down to 2. A wrong try is never the end: the manual explains what to do, and you try again.</p><p>Each lesson ends with a few questions. A right first answer earns 10 points and a right second answer 5.</p><p>A finished lesson earns one, two or three stars. You may repeat any lesson, and your best result is the one kept.</p>`},
  {t:"do",k:"tab:vmine",html:`Touch the <b>My elders</b> tab in the Register.`,ok:`UI.tab==="vmine"&&!UI.mode`,hint:`The tabs are the row of words under the Register's title: Today, My elders, Map and so on. Touch the words My elders.`,show:`[data-tab="vmine"]`,sol:`click('[data-tab="vmine"]')`},
  {t:"do",html:`Open the page of <b>{name}</b> by touching the name.`,ok:`UI.mode==="elder"&&UI.pid===V.pid`,bad:[{when:`UI.mode==="elder"&&UI.pid!==V.pid`,msg:`That is a different person. Touch ‹ Back, then touch the name {name}.`},{when:`UI.mode==="visit"`,msg:`That button starts a visit. Touch ‹ Cancel, then touch the name {name} itself, not the Visit button.`}],hint:`Each name in the list is a link. Touch {name}.`,show:`#app [data-pid="{pid}"]`,sol:`click('#app [data-pid="'+V.pid+'"]')`},
  {t:"do",html:`Go back to the list with <b>‹ Back</b>.`,ok:`!UI.mode&&UI.tab==="vmine"`,hint:`‹ Back is the first line of the page, above the name.`,show:`[data-act="back"]`,sol:`click('[data-act="back"]')`}],
 quiz:[
  {q:"Where do the entries you make during this training go?",opts:["Into the program's real records","They stay in the example data on this device, and are cleared when a lesson starts again","To the clinic"],ans:1,why:"The training uses the Register's example data. The people are fictitious and nothing is saved or sent, so you can practice freely.",review:0},
  {q:"You do a step wrong the first time and right the second time. What happens to your score?",opts:["Nothing: only the final result counts","You earn fewer points for that step than if it had been right the first time","You lose all the points for the lesson"],ans:1,why:"Each task is worth 10 points when it is right the first time. Each wrong try takes 3 points off that task, down to 2.",review:1}]},

{id:"1.2",part:"1",title:"The words the Register uses",fmt:"Reading, then questions",mins:6,role:"v1",
 setup:`({me:me().name})`,
 steps:[
  {t:"info",html:`<p><b>Two tiers of home visits.</b> A <b>volunteer visitor</b> visits about eight older neighbors once a month. A <b>CHW</b> is a paid worker who visits a patient for a short period, called an episode, when the clinic asks for it.</p><p>In the Register, <b>CHW</b> means a certified community health worker, a promotora or a tribal Community Health Representative (CHR). The small line at the top of every screen of the Register says so.</p>`},
  {t:"info",html:`<p><b>"Flagged for …"</b> When a visit finds something that another person needs to see, the Register sends it on by itself. It says who receives it: <b>Flagged for the coordinator</b>, <b>Flagged for the CHW</b> or <b>Flagged for the clinic</b>.</p><p>A volunteer measures, observes and records. A volunteer does not interpret a result and does not advise on medicines. The Register decides what is flagged.</p>`},
  {t:"info",html:`<p><b>Yes is the safe answer.</b> The checks are worded so that Yes means all is well: "Is the heat working today?" A No is what the Register flags.</p><p>Three questions asked at every visit are the exception, because they ask about an event: a fall, a medicine that has run out, and a safety concern. For these three, Yes is the event.</p><p>Each question asks one thing. Read it as it is written.</p>`},
  {t:"info",html:`<p>Look at the top of the Register on the other side. The line under the title reads <b>Volunteer visitor: {me} · example data</b>.</p><p>Beside it is a small label, <b>Online</b>. The Register also works with no connection: what you record is kept on the device and sent later. A later lesson shows how.</p>`}],
 quiz:[
  {q:"In the Register, who does \"CHW\" include?",opts:["Only certified community health workers","Certified community health workers, promotoras and tribal Community Health Representatives","Volunteer visitors"],ans:1,why:"CHW is used for all three kinds of paid Tier 2 worker. Volunteer visitors are Tier 1.",review:0},
  {q:"The room thermometer shows 61°F on a winter visit. What does the volunteer do?",opts:["Record the answer as the question asks; the Register flags it","Tell the person to see the doctor about the cold","Leave the question unanswered, because it is bad news"],ans:0,why:"The volunteer records what is seen. The Register flags what another person needs to see, and says who receives it.",review:1},
  {q:"\"Has the person fallen since your last visit?\" For this question, which answer does the Register flag?",opts:["No","Yes","Neither"],ans:1,why:"The fall, medicine and safety questions ask about an event, so Yes is the event. For the checks, Yes is the safe answer.",review:2}]},

/* ---------------- Part 2: the volunteer visitor ---------------- */
{id:"2.1",part:"2",title:"The Today list",fmt:"Guided steps, then questions",mins:5,role:"v1",
 setup:`(()=>{const ts=volTasks("v1"),n=myElders("v1").find(p=>!visitsOf(p.id).length&&!p.stop);if(!n)return null;return {n:ts.length,newName:n.name,newPid:n.id,all:myElders("v1").filter(p=>!p.stop).length,me:me().name}})()`,
 steps:[
  {t:"info",html:`<p>The <b>Today</b> tab is where a volunteer starts. It lists the people who still need this month's visit. Every line says why the person is on the list.</p><p>A person leaves the list when this month's visit is saved. A person who has asked for visits to stop is not on the list.</p>`},
  {t:"do",k:"tab:vtoday",html:`Touch the <b>Today</b> tab.`,ok:`UI.tab==="vtoday"&&!UI.mode`,hint:`Today is the first tab in the row under the Register's title.`,show:`[data-tab="vtoday"]`,sol:`click('[data-tab="vtoday"]')`},
  {t:"ask",kind:"num",q:`Look at the tile <b>Still to visit</b>. How many people are still to be visited this month?`,ans:`volTasks("v1").length`,why:`The tile counts the cards below it. It goes down by one each time you save a visit.`},
  {t:"ask",q:`Find the card for <b>{newName}</b>. Why is this person on the list?`,opts:["The last visit was more than 45 days ago","The person is new on your list and the first visit has not been made","A CHW handed the person back to you"],ans:1,why:`The card says "New on your list. The first visit has not been made." It is marked Priority, and so is anyone not visited for more than 45 days.`},
  {t:"info",html:`<p>The card also lists the checks that are due at this visit, such as the heating check or the mood questions. The Register works out which checks are due from the season and from when each was last done. You do not need to remember them.</p>`}],
 quiz:[
  {q:"When does a person leave the Today list?",opts:["When you open their page","When this month's visit is saved","At the end of the month only"],ans:1,why:"The list shows who is still to be visited this month. Saving the visit takes the person off it.",review:0},
  {q:"Who decides which checks are due at a visit?",opts:["The volunteer, from memory","The Register, from the season and from when each check was last done","The elder"],ans:1,why:"Each check has its own timing. The Register lists the ones due on the card and in the visit.",review:4}]},

{id:"2.2",part:"2",title:"A monthly visit from start to finish",fmt:"Dialogue",mins:15,role:"v1",
 setup:`(()=>{${ELDER}delete p.msg;const P=pulseNow();if(!P)return null;return {${NAMES},pq:P.q.en,pa:P.opts[1].en,nv:S.v.length}})()`,
 steps:[
  {t:"info",html:`<p>You are visiting <b>{name}</b>, one of the eight people on your list. The visit follows the screen from top to bottom: the blood pressure, three questions asked at every visit, and then any checks that are due.</p><p>In this lesson one check is due, the two food questions.</p>`},
  {t:"do",html:`Touch <b>My elders</b>, then touch the <b>Visit</b> button in the row of {name}. (If you open {first}'s page instead, the same button there is called <b>Record a visit</b>.)`,ok:`UI.mode==="visit"&&UI.F&&UI.F.pid===V.pid`,
   bad:[{when:`UI.mode==="visit"&&UI.F&&UI.F.pid!==V.pid`,msg:`That visit is for a different person. Touch ‹ Cancel and start the visit for {name}.`}],partial:`(UI.tab==="vmine"&&!UI.mode)||(UI.mode==="elder"&&UI.pid===V.pid)`,hint:`In the My elders list, each row ends with a Visit button. Touch the one in the row of {name}. On {first}'s own page the button is called Record a visit.`,show:`#app [data-act="visit"][data-id="{pid}"]`,
   sol:`click('[data-tab="vmine"]');click('#app [data-act="visit"][data-id="'+V.pid+'"]')`},
  {t:"do",chat:[["you","Good morning, {first}. May I take your blood pressure first, as usual?"],["them","Yes, come in. I have been sitting here a while.","{first}"],["narr","{first} has been seated for more than five minutes. The cuff shows 128 over 78."]],
   pre:`(()=>{const F=UI.F;F.due=["food"];for(const c of CHKS)F.on[c]=c==="food"?"y":null;render();return 1})()`,
   html:`Answer <b>Yes</b> to "Did you take the blood pressure?" and enter the reading: <b>128</b> and <b>78</b>.`,ok:`UI.F&&UI.F.bpTaken==="y"&&+UI.F.s===128&&+UI.F.di===78`,auto:false,
   bad:[{when:`UI.F&&UI.F.bpTaken==="y"&&+UI.F.s===78&&+UI.F.di===128`,msg:`The two numbers are the wrong way round. The upper number, 128, goes in the first box.`}],hint:`Touch Yes under "Did you take the blood pressure?". Two boxes appear. Type 128 in the first and 78 in the second, exactly as the cuff shows them. Then touch Check my work.`,
   sol:`click('[data-set="bpTaken"][data-v="y"]');type('[data-n="s"]',"128");type('[data-n="di"]',"78")`},
  {t:"info",html:`<p>Under the reading the Register says <b>128/78 is below the line on the card</b>. You write the reading on the person's wall log and go on. You do not need to say whether it is good or bad.</p>`},
  {t:"do",chat:[["you","Have you fallen since my last visit?"],["them","No, I have been steady.","{first}"],["you","Have you run out of any medicine, or not refilled one?"],["them","No. My daughter picked them up on Friday.","{first}"],["narr","Nothing you see or hear today raises a safety concern."]],
   html:`Answer the three questions asked at every visit: the fall, the medicines and the safety concern.`,ok:`UI.F&&UI.F.ev.fall==="n"&&UI.F.ev.meds==="n"&&UI.F.ev.safety==="n"`,auto:false,
   bad:[{when:`UI.F&&(UI.F.ev.fall==="y"||UI.F.ev.meds==="y"||UI.F.ev.safety==="y")`,msg:`For these three questions Yes means that the event happened. {first} has not fallen and has not run out of medicine, and there is no safety concern. Answer No to each.`}],hint:`Each of the three questions has a Yes and a No button. {first}'s answers are all No.`,
   sol:`for(const k of ["ev.fall","ev.meds","ev.safety"])click('[data-set="'+k+'"][data-v="n"]')`},
  {t:"do",chat:[["you","The program would like to send you a message on the phone now and then, for example to remind you of a visit. Do you agree to that?"],["them","Yes, that is fine.","{first}"]],
   html:`Record the answer under <b>Phone messages</b>.`,ok:`UI.F&&UI.F.msg==="y"`,bad:[{when:`UI.F&&UI.F.msg==="n"`,msg:`{first} agreed. Touch Yes.`}],hint:`The card Phone messages is just below the three questions. This question is asked once. The answer can be changed later on the person's page.`,show:`[data-set="msg"]`,sol:`click('[data-set="msg"][data-v="y"]')`},
  {t:"do",chat:[["narr","The next card is \"A question from the program\". The Administrator has set one question to be asked of everyone for a few weeks."],["you","{pq}"],["them","{pa}, I would say.","{first}"]],
   html:`Tap the answer {first} gave.`,ok:`UI.F&&String(UI.F.pulse)==="1"`,bad:[{when:`UI.F&&UI.F.pulse!=null&&String(UI.F.pulse)!=="1"`,msg:`{first} said "{pa}". Touch that answer.`}],hint:`Read the question and all of its answers aloud, then touch the answer given. If a person does not want to answer, touch No answer.`,show:`[data-set="pulse"]`,sol:`click('[data-set="pulse"][data-v="1"]')`},
  {t:"do",chat:[["narr","The food questions are due. You read the opening line on the screen, then each statement."],["you","Within the past 12 months, did you worry whether your food would run out before you got money to buy more? Was that often true, sometimes true or never true?"],["them","Sometimes, toward the end of the month.","{first}"],["you","And did the food you bought just not last, and you didn't have money to get more?"],["them","No, never.","{first}"]],
   html:`Leave "Do this check today?" at <b>Yes</b> and record the two answers: <b>Sometimes true</b>, then <b>Never true</b>.`,ok:`UI.F&&UI.F.on.food==="y"&&UI.F.a.food[0]==="s"&&UI.F.a.food[1]==="n"`,auto:false,
   bad:[{when:`UI.F&&UI.F.on.food==="n"`,msg:`The check is due and {first} is willing, so do it today. Touch Yes under "Do this check today?".`}],hint:`The card "Due at this visit: Food questions" has two numbered statements. Touch Sometimes true for the first and Never true for the second.`,
   sol:`click('[data-set="a.food.0"][data-v="s"]');click('[data-set="a.food.1"][data-v="n"]')`},
  {t:"do",html:`Nothing was left in the home today. Touch <b>Save the visit</b> at the bottom.`,ok:`!UI.F&&S.v.length===V.nv+1&&lastVisit(V.pid).d===TODAY`,bad:[{when:`UI.F&&UI.F.tried`,msg:`The Register has marked something that is not yet answered. Scroll up, answer it, and save again.`}],hint:`The Save button is the last thing on the page.`,show:`[data-act="savevisit"]`,sol:`click('[data-act="savevisit"]')`},
  {t:"info",html:`<p>The Register shows what it did with the visit. The answer "Sometimes true" to a food question was <b>flagged for the coordinator</b>, for the monthly review. You were not asked to decide that.</p><p>It also tells you that you do not need to do anything else.</p>`}],
 quiz:[
  {q:"The reading is 128 over 78. What does the volunteer say about it?",opts:["\"That is a good reading.\"","Nothing about whether it is good or bad: the volunteer records it and writes it on the wall log","\"You should ask the doctor to change your medicine.\""],ans:1,why:"A volunteer measures, observes and records. The Register says whether a reading is above or below the line on the card and flags what needs to be seen.",review:3},
  {q:"A person does not want to answer the question from the program. What do you do?",opts:["Leave it empty and save","Touch No answer","Choose the answer you think is true"],ans:1,why:"No answer is always the last choice. The Register asks for one of the choices so that the question is never passed over by accident.",review:6},
  {q:"Who decided that the food answer should go to the coordinator?",opts:["The volunteer","The Register","The elder"],ans:1,why:"The Register flags an answer of Sometimes true or Often true for the coordinator's monthly review.",review:9}]},

{id:"2.3",part:"2",title:"An urgent reading: save and call",fmt:"Dialogue",mins:8,role:"v1",
 setup:`(()=>{${ELDER}return {${NAMES},nv:S.v.length,co:S.w.find(w=>w.role==="coord").name}})()`,
 steps:[
  {t:"info",html:`<p>Most visits are routine. Now and then a visit finds something that cannot wait. The Register then puts the rest of the visit aside, so that nothing slows the call.</p><p>This happens for two things: a blood pressure at or above the "call now" line, and a safety concern.</p>`},
  {t:"do",html:`Start a visit for <b>{name}</b> from My elders.`,ok:`UI.mode==="visit"&&UI.F&&UI.F.pid===V.pid`,partial:`(UI.tab==="vmine"&&!UI.mode)||(UI.mode==="elder"&&UI.pid===V.pid)`,bad:[{when:`UI.mode==="visit"&&UI.F&&UI.F.pid!==V.pid`,msg:`That visit is for a different person. Touch ‹ Cancel and start the visit for {name}.`}],hint:`Touch My elders, then the Visit button in the row of {name}. On {first}'s own page the button is called Record a visit.`,show:`#app [data-act="visit"][data-id="{pid}"]`,sol:`click('[data-tab="vmine"]');click('#app [data-act="visit"][data-id="'+V.pid+'"]')`},
  {t:"do",chat:[["narr","{first} has rested for five minutes. The cuff shows 186 over 98. You take it once more, as the card says, and it shows the same."]],
   html:`Answer Yes to "Did you take the blood pressure?" and enter <b>186</b> and <b>98</b>.`,ok:`UI.F&&UI.F.bpTaken==="y"&&+UI.F.s===186&&+UI.F.di===98`,auto:false,hint:`Touch Yes, then type 186 in the first box and 98 in the second. Then touch Check my work.`,sol:`click('[data-set="bpTaken"][data-v="y"]');type('[data-n="s"]',"186");type('[data-n="di"]',"98")`},
  {t:"ask",q:`Look at the Register now. What has happened to the checks that were due at this visit?`,opts:["They are still on the screen and must all be answered","They are no longer shown: the Register says to save the visit now and make the call","They were deleted for good"],ans:1,why:`With an urgent finding the Register hides the other cards. The fall, medicine and safety questions may be left unanswered too. Checks not done stay on the list for the next visit.`},
  {t:"do",html:`Touch <b>Save the visit</b>.`,ok:`!UI.F&&S.v.length===V.nv+1&&lastVisit(V.pid).urgent==="bp"`,hint:`The Save button is at the bottom. Nothing else needs to be answered first.`,show:`[data-act="savevisit"]`,sol:`click('[data-act="savevisit"]')`},
  {t:"info",html:`<p>The message at the top of the page tells you whom to call. It begins with <b>CALL</b>, in capital letters.</p><p>You call the coordinator, {co}. The reading was flagged for the coordinator as urgent, and it is at the top of the coordinator's list.</p><p>The note under the reading also said this: if the person has chest pain, weakness on one side, trouble speaking or a severe headache, call 911.</p>`}],
 quiz:[
  {q:"The cuff shows 186 over 98. What do you do first?",opts:["Finish every check that is due, then save","Save the visit and make the call the Register names","Come back tomorrow and measure again"],ans:1,why:"An urgent finding must not wait for the rest of the form. Save, then call.",review:0},
  {q:"What happens to the checks that were due and not done?",opts:["They are lost until next year","They stay on the list and come up again at the next visit","The coordinator does them by phone"],ans:1,why:"The Register sets them aside and lists them as due at the next visit.",review:3},
  {q:"You type 18 over 98 by mistake. What does the Register do?",opts:["Saves it as a very low reading","Asks you to check the reading, because 18 is outside the range a cuff can show","Flags it for the clinic"],ans:1,why:"The Register refuses an upper number outside 60 to 300 or a lower number outside 30 to 200, so that a typing slip cannot raise or hide a flag."}]},

{id:"2.4",part:"2",title:"A first visit: are monthly visits welcome?",fmt:"Dialogue",mins:10,role:"v1",
 setup:`(()=>{const p=myElders("v1").find(p=>!visitsOf(p.id).length&&!p.con&&!p.stop);if(!p)return null;p.lang="en";return {${NAMES},nv:S.v.length}})()`,
 steps:[
  {t:"info",html:`<p><b>{name}</b> is new on your list. The household census found {first}, and the first visit has not been made.</p><p>At a first visit the Register asks one thing before anything else: whether monthly visits are welcome. No measurement is taken until the person has said Yes.</p>`},
  {t:"do",html:`Touch the <b>Today</b> tab and touch <b>Start visit</b> on the card of {name}.`,ok:`UI.mode==="visit"&&UI.F&&UI.F.pid===V.pid`,partial:`UI.tab==="vtoday"&&!UI.mode`,bad:[{when:`UI.mode==="visit"&&UI.F&&UI.F.pid!==V.pid`,msg:`That visit is for a different person. Touch ‹ Cancel and start the visit for {name}.`}],hint:`{name} is on the Today list, marked Priority. Touch Start visit on that card.`,show:`#app [data-act="visit"][data-id="{pid}"]`,sol:`click('[data-tab="vtoday"]');click('#app [data-act="visit"][data-id="'+V.pid+'"]')`},
  {t:"ask",q:`Look at the visit screen. What does it show?`,opts:["The blood pressure boxes and all the checks","One card only: a few words to read aloud and the question \"Are monthly visits welcome?\"","A list of {first}'s medicines"],ans:1,why:`Until the person has said Yes, the Register shows nothing else. Read the words in bold aloud as they are written: they say what a visit is and that the person can stop the visits at any time.`},
  {t:"do",chat:[["you","I would like to visit you once a month. At each visit I check your blood pressure and ask a few questions. You can stop the visits at any time. Are monthly visits welcome?"],["them","Thank you, but no. My son comes by every day and I would rather not have visits.","{first}"]],
   html:`Record {first}'s answer.`,ok:`UI.F&&UI.F.con==="n"`,bad:[{when:`UI.F&&UI.F.con==="y"`,msg:`{first} said no. Touch No. The person's answer is recorded as given, and it is respected.`}],hint:`Touch No under "Are monthly visits welcome?".`,show:`[data-set="con"]`,sol:`click('[data-set="con"][data-v="n"]')`},
  {t:"do",html:`{first} gave a reason without being asked. Tap the reason that fits best, then touch <b>Save</b>.`,ok:`!UI.F&&!!IX.p[V.pid].stop&&IX.p[V.pid].stop.first===true&&IX.p[V.pid].stop.why.includes("Does not feel the need for visits")&&S.v.length===V.nv`,auto:false,
   bad:[{when:`UI.F&&UI.F.tried&&!UI.F.conWhy.length`,msg:`Tap a reason first. If a person gives none, tap "Gave no reason". Do not press for one.`},{when:`!UI.F&&IX.p[V.pid].stop&&!IX.p[V.pid].stop.why.includes("Does not feel the need for visits")`,msg:`It was saved with a different reason. {first} said a son comes by every day, so "Does not feel the need for visits" fits best. Start the lesson again to try once more.`}],
   hint:`{first} has family close by and does not feel the need. Tap "Does not feel the need for visits", then Save. Then touch Check my work.`,sol:`click('[data-tog="conWhy"][data-v="Does not feel the need for visits"]');click('[data-act="savevisit"]')`},
  {t:"info",html:`<p>You thank {first} and leave. No blood pressure was taken and no visit was recorded.</p><p>The Register has stopped the visits: {first} is no longer on your Today list, and the coordinator can see the reason. If {first} asks for visits later, you or the coordinator can touch <b>Resume visits</b> on this page.</p><p>When the answer is Yes, the rest of the visit appears. At a first visit the fall question reads "Has the person fallen in the past month?", because there has been no earlier visit.</p>`}],
 quiz:[
  {q:"A person says no to monthly visits and gives no reason. What do you do?",opts:["Ask again until they give a reason","Tap \"Gave no reason\" and save","Record Yes, so that the coordinator can try later"],ans:1,why:"A person does not owe the program a reason. Record the answer as it was given.",review:4},
  {q:"After a No at the first visit, what is measured?",opts:["The blood pressure only","Nothing","Everything that is due"],ans:1,why:"No measurement is taken and no other question is asked.",review:2},
  {q:"At a first visit, how is the fall question worded?",opts:["Has the person fallen since your last visit?","Has the person fallen in the past month?","Has the person ever fallen?"],ans:1,why:"There has been no earlier visit, so the Register asks about the past month.",review:5}]},

{id:"2.5",part:"2",title:"When a person wants visits to stop",fmt:"Guided steps, then questions",mins:8,role:"v1",
 setup:`(()=>{${ELDER}return {${NAMES}}})()`,
 steps:[
  {t:"info",html:`<p>A person you have visited for months may one day say that they want no more visits. That is their right, and it was promised at the first visit.</p><p>You record it on the person's page. Nothing is deleted, and it can be reversed if the person asks.</p>`},
  {t:"do",html:`Open the page of <b>{name}</b> from My elders.`,ok:`UI.mode==="elder"&&UI.pid===V.pid`,partial:`UI.tab==="vmine"&&!UI.mode`,bad:[{when:`UI.mode==="elder"&&UI.pid!==V.pid`,msg:`That is a different person. Touch ‹ Back and touch the name {name}.`}],hint:`Touch My elders, then touch the name {name}.`,show:`#app [data-pid="{pid}"]`,sol:`click('[data-tab="vmine"]');click('#app [data-pid="'+V.pid+'"]')`},
  {t:"do",chat:[["them","I am moving to my daughter's in Arizona next month. Please do not come anymore.","{first}"],["you","Thank you for telling me. I will note it today. I wish you well with the move."]],
   html:`Touch <b>Stop visits</b>, tap the reason, and save.`,ok:`!UI.F&&!!IX.p[V.pid].stop&&IX.p[V.pid].stop.why.includes("Moving away, or away for a long time")`,auto:false,partial:`UI.mode==="stop"`,
   bad:[{when:`UI.F&&UI.F.t==="stop"&&UI.F.tried&&!UI.F.why.length`,msg:`Tap a reason before saving. If a person gives none, tap "Gave no reason".`}],hint:`Stop visits is in the card that shows Monthly visits and Phone messages. On the next screen tap "Moving away, or away for a long time", then the Stop visits button. Then touch Check my work.`,show:`[data-act="stopv"]`,
   sol:`click('[data-act="stopv"]');click('[data-tog="why"][data-v="Moving away, or away for a long time"]');click('[data-act="stopsave"]')`},
  {t:"ask",q:`Look at {first}'s page now. Which button has replaced "Record a visit" and "Stop visits"?`,opts:["Delete this person","Resume visits","Send to the clinic"],ans:1,why:`The page shows when the visits stopped, who recorded it and the reason. Resume visits is for the day the person asks for visits again.`},
  {t:"do",chat:[["narr","Three weeks later {first} phones you. The move is off, and {first} would like the visits again."]],html:`Touch <b>Resume visits</b>.`,ok:`!IX.p[V.pid].stop&&IX.p[V.pid].stopLog&&IX.p[V.pid].stopLog.length>0`,hint:`Resume visits is under the note that says the visits stopped.`,show:`[data-act="resume"]`,sol:`click('[data-act="resume"]')`},
  {t:"info",html:`<p>{first} is back on the list of visits due. The page keeps a line saying when the visits were stopped and when they were resumed.</p><p>The coordinator can stop and resume visits in the same way. When the person is also a clinic patient, the clinic is told that the volunteer visits have stopped.</p>`}],
 quiz:[
  {q:"What happens to a person's earlier visits when visits are stopped?",opts:["They are deleted","Nothing: they are kept","They are sent to the clinic"],ans:1,why:"Stopping visits deletes nothing. It takes the person off the due lists.",review:0},
  {q:"When should you touch Resume visits?",opts:["After a month, to try again","Only when the person has asked for visits again","When the coordinator needs higher numbers"],ans:1,why:"The person decided to stop, so only the person's own request restarts the visits.",review:4}]},

{id:"2.6",part:"2",title:"A reading above the line on the card",fmt:"Dialogue",mins:10},
{id:"2.7",part:"2",title:"The seasonal checks: heating, cooling and vaccines",fmt:"Dialogue",mins:15},
{id:"2.8",part:"2",title:"The home safety check after a fall",fmt:"Dialogue",mins:10},
{id:"2.9",part:"2",title:"Mood questions, and a safety concern",fmt:"Dialogue",mins:12},
{id:"2.10",part:"2",title:"The diabetes risk test, vision and hearing",fmt:"Guided steps",mins:12},
{id:"2.11",part:"2",title:"A person in a CHW episode, and a handoff back to you",fmt:"Guided steps, then questions",mins:8},
{id:"2.12",part:"2",title:"Working without a connection",fmt:"Guided steps",mins:8},
{id:"2.13",part:"2",title:"Paper forms, the map and My results",fmt:"Guided steps",mins:8},
{id:"2.14",part:"2",title:"Volunteer check",fmt:"Check",mins:10},

/* ---------------- Part 3: the volunteer coordinator ---------------- */
{id:"3.1",part:"3",title:"Flags: urgent first",fmt:"Guided steps, then questions",mins:8,role:"co1",
 setup:`(()=>{const open=S.flag.filter(f=>f.to==="coord"&&f.status==="open"&&!batched(f)).sort((a,b)=>(b.urg-a.urg)||cmp((a.d,b.d))),f=open[0];if(!f)return null;const p=IX.p[f.p],first=p.name.split(" ")[0],by=IX.w[f.by].name;
   return {fid:f.id,name:p.name,first,what:FLAGS[f.type][0],by,act:f.urg?CACT[0]:CACT[3],story:f.urg?"You phone "+first+", and then the clinic, which gives "+first+" an appointment.":"It is not urgent. You ask "+by+" to look at it again at the next visit."}})()`,
 steps:[
  {t:"info",html:`<p>As the volunteer coordinator you open the Register on the <b>Flags</b> tab. It holds everything the volunteers' visits have flagged for you.</p><p><b>Urgent</b> flags need action the same day. The rest wait for the monthly Care Group meeting, where you go through them with the volunteers.</p>`},
  {t:"do",k:"tab:cflags",html:`Touch the <b>Flags</b> tab.`,ok:`UI.tab==="cflags"&&!UI.mode`,hint:`Flags is the first tab in the row under the Register's title.`,show:`[data-tab="cflags"]`,sol:`click('[data-tab="cflags"]')`},
  {t:"ask",kind:"num",q:`Look at the first tile. How many flags are <b>Urgent</b> today?`,ans:`S.flag.filter(f=>f.to==="coord"&&f.status==="open"&&!batched(f)&&f.urg).length`,why:`Urgent flags are listed first, and their cards say Urgent in the heading.`},
  {t:"do",chat:[["narr","The first card is for {name}: {what}. It was flagged by {by}. {story}"]],
   html:`On the card of <b>{name}</b>, choose <b>{act}</b> and touch <b>Record</b>.`,ok:`(()=>{const f=S.flag.find(x=>x.id===V.fid);return (f.status!=="open"||f.to!=="coord")&&f.cact===V.act})()`,auto:false,
   bad:[{when:`UI.note&&/Choose what you did/.test(UI.note[0]||"")`,msg:`Choose what you did from the list on the card before touching Record.`}],hint:`Each card ends with a list that reads "Choose what you did" and a Record button. Open the list on the card of {name}, choose "{act}", then touch Record. Then touch Check my work.`,show:`#ca_{fid}`,
   sol:`pick('#ca_'+V.fid,V.act);click('[data-act="cflag"][data-id="'+V.fid+'"]')`},
  {t:"info",html:`<p>The card has left your list. A flag you pass to the clinic appears on the clinic's own list, and the tile <b>Passed to the clinic, still open</b> counts it until the clinic closes it.</p><p>Vision and hearing flags are not urgent. They are gathered in one table lower down, for the monthly meeting.</p>`}],
 quiz:[
  {q:"When must an urgent flag be acted on?",opts:["At the monthly Care Group meeting","The same day","Within a week"],ans:1,why:"Urgent flags need action the same day. The volunteer has already been told to call you.",review:0},
  {q:"Where do vision and hearing flags go?",opts:["To the clinic at once","Into one list for the monthly Care Group meeting","Nowhere"],ans:1,why:"They are not urgent. You go through the list with the volunteers at the meeting and record what was decided for each person.",review:4}]},

{id:"3.2",part:"3",title:"Reports: stopped visits and the question from the program",fmt:"Questions",mins:8,role:"co1",
 setup:`(()=>{const st=S.p.filter(p=>p.enr&&p.enr<=TODAY&&p.stop),P=pulseNow();if(!st.length||!P)return null;return {n:st.length,pq:P.q.en}})()`,
 steps:[
  {t:"do",k:"tab:creports",html:`Touch the <b>Reports</b> tab and scroll down to section <b>8. Agreement to visits and to phone messages</b>.`,ok:`UI.tab==="creports"&&!UI.mode`,hint:`Reports is near the end of the row of tabs. The sections are numbered; section 8 is near the bottom.`,show:`[data-tab="creports"]`,sol:`click('[data-tab="creports"]')`},
  {t:"ask",kind:"num",q:`In the row <b>Visits stopped at the person's request</b>, how many people have stopped visits?`,ans:`S.p.filter(p=>p.enr&&p.enr<=TODAY&&p.stop).length`,why:`The row gives the number of people whose visits are stopped now, out of everyone enrolled.`},
  {t:"info",html:`<p>Below the table are the reasons people gave, and then a list of the people themselves. Only the coordinator sees the names; the Administrator sees the counts.</p><p>A reason in bold, <b>Would like a different volunteer</b>, is one you can act on: you can offer the person another volunteer.</p>`},
  {t:"ask",q:`Section <b>9. Pulse survey</b> shows the question being asked now: "{pq}" Who answers it?`,opts:["Each volunteer, about their own work","Each elder, at the monthly visit","The clinic staff"],ans:1,why:`The volunteer reads the question at each visit for a set number of days and taps the answer given. The Administrator writes the question.`}],
 quiz:[
  {q:"A person stopped visits and said they would like a different volunteer. What can you do?",opts:["Nothing: the decision is final","Offer the person another volunteer, and resume visits if they agree","Ask the first volunteer to go back and apologize"],ans:1,why:"This is the one reason the coordinator can act on directly. Visits resume only if the person agrees.",review:2}]},

{id:"3.3",part:"3",title:"The monthly Care Group meeting",fmt:"Guided steps",mins:12},
{id:"3.4",part:"3",title:"The work list for the handyman teams",fmt:"Guided steps",mins:8},
{id:"3.5",part:"3",title:"Entering a paper form",fmt:"Guided steps",mins:10},
{id:"3.6",part:"3",title:"Care Groups compared, and the map",fmt:"Questions",mins:8},
{id:"3.7",part:"3",title:"Coordinator check",fmt:"Check",mins:10},

/* ---------------- Part 4: the CHW ---------------- */
{id:"4.1",part:"4",title:"Today and My patients",fmt:"Guided steps, then questions",mins:8},
{id:"4.2",part:"4",title:"A home visit in an episode",fmt:"Dialogue",mins:20},
{id:"4.3",part:"4",title:"The time log and what can be billed",fmt:"Guided steps, then questions",mins:12},
{id:"4.4",part:"4",title:"A barrier found at a visit",fmt:"Dialogue",mins:10},
{id:"4.5",part:"4",title:"Ending an episode and the handoff to the volunteer",fmt:"Guided steps",mins:10},
{id:"4.6",part:"4",title:"CHW check",fmt:"Check",mins:10},

/* ---------------- Part C: clinic staff ---------------- */
{id:"C.1",part:"C",title:"When a patient stops volunteer visits",fmt:"Guided steps, then questions",mins:6,role:"pa1",
 setup:`(()=>{const p=stopNew()[0];if(!p)return null;return {pid:p.id,name:p.name,first:p.name.split(" ")[0],n:stopNew().length}})()`,
 steps:[
  {t:"info",html:`<p>Some of the clinic's patients are visited each month by a volunteer. A patient may tell the volunteer that they want no more visits.</p><p>The clinic is told, so that nobody routes that patient to a volunteer again without asking first.</p>`},
  {t:"do",k:"tab:todo",html:`Touch the <b>To do</b> tab.`,ok:`UI.tab==="todo"&&!UI.mode`,hint:`To do is the first tab in the row under the Register's title.`,show:`[data-tab="todo"]`,sol:`click('[data-tab="todo"]')`},
  {t:"ask",kind:"num",q:`Look at the tile <b>Volunteer visits stopped</b>. How many patients are new on it?`,ans:`stopNew().length`,why:`Each has a card lower down headed "Volunteer visits stopped at the person's request", with the reasons the person gave.`},
  {t:"do",html:`Open the page of <b>{name}</b> from that card.`,ok:`UI.mode==="person"&&UI.pid===V.pid`,bad:[{when:`UI.mode==="person"&&UI.pid!==V.pid`,msg:`That is a different patient. Touch ‹ Back and touch the name {name}.`}],hint:`Touch the name {name} on the card.`,show:`#app .task [data-pid="{pid}"]`,sol:`click('#app .task [data-pid="'+V.pid+'"]')`},
  {t:"info",html:`<p>The page carries the same notice near the top. The routing step of the referral checklist shows it too, with the words <b>Ask the person again before choosing a volunteer route</b>.</p><p>A CHW episode is still open to this patient: the patient declined the volunteer's visits, not the clinic's care.</p>`},
  {t:"do",html:`Go <b>‹ Back</b> to To do and touch <b>I have seen this</b> on the card of {name}.`,ok:`!UI.mode&&!!IX.p[V.pid].stop.ack`,partial:`!UI.mode&&UI.tab==="todo"`,hint:`‹ Back is the first line of the page. The button I have seen this is on the card of {name}.`,show:`[data-act="stopack"][data-id="{pid}"]`,sol:`click('[data-act="back"]');click('[data-act="stopack"][data-id="'+V.pid+'"]')`}],
 quiz:[
  {q:"A patient has stopped volunteer visits. Can the clinic still route the patient to a CHW episode?",opts:["No","Yes: the patient declined the volunteer's visits, not the clinic's care","Only after a year"],ans:1,why:"The notice concerns the volunteer route. A CHW episode is a separate decision, made with the patient.",review:4},
  {q:"What does \"I have seen this\" do?",opts:["It resumes the visits","It takes the card off the To do list; the notice stays on the patient's page","It deletes the patient"],ans:1,why:"Only the patient's own request resumes visits. The button records that the clinic has seen the notice.",review:4}]},

{id:"C.2",part:"C",title:"The referral checklist",fmt:"Dialogue",mins:20},
{id:"C.3",part:"C",title:"Routing: CHW episode, volunteer or clinic action",fmt:"Guided steps, then questions",mins:10},
{id:"C.4",part:"C",title:"Barriers to review, and flags from volunteers",fmt:"Guided steps",mins:10},
{id:"C.5",part:"C",title:"Billing: Medicare and New Mexico Medicaid",fmt:"Questions",mins:12},

/* ---------------- Part 5: the Administrator ---------------- */
{id:"5.1",part:"5",title:"The pulse survey",fmt:"Guided steps",mins:10,role:"adm",
 setup:`(()=>{const P=pulseNow();return {n:S.pulse.length,old:P?P.q.en:""}})()`,
 steps:[
  {t:"info",html:`<p>A <b>pulse survey</b> is one question, with three or four answers, that every volunteer asks at the monthly visit for a set number of days. It tells the program something about all the elders at once.</p><p>The volunteer who asks is in the room. A question about the volunteer's own work will be answered kindly, so ask about services, needs and experiences instead.</p>`},
  {t:"do",k:"tab:pulse",html:`Touch the <b>Pulse survey</b> tab.`,ok:`UI.tab==="pulse"&&!UI.mode`,hint:`Pulse survey is in the row of tabs, between Survey and Workers.`,show:`[data-tab="pulse"]`,sol:`click('[data-tab="pulse"]')`},
  {t:"info",html:`<p>The first card shows the question being asked now and the answers so far: "{old}"</p><p>The second card is where you write a new one. Write one question that asks one thing, in plain words, in English and in Spanish.</p>`},
  {t:"do",html:`Type this question in the box <b>Question, in English</b>:<br><b>Do you have a way to get to the grocery store?</b><br>and in the box <b>The same question in Spanish</b>:<br><b>¿Tiene cómo llegar a la tienda de comestibles?</b>`,ok:`UI.F&&UI.F.t==="pulse"&&/grocery store\\??$/i.test(UI.F.en.trim())&&UI.F.es.trim().length>10`,auto:false,hint:`Touch each box and type the words shown. Then touch Check my work. If the Spanish is left empty, people who prefer Spanish are asked in English.`,show:`[data-n="en"]`,
   sol:`type('[data-n="en"]',"Do you have a way to get to the grocery store?");type('[data-n="es"]',"¿Tiene cómo llegar a la tienda de comestibles?")`},
  {t:"do",html:`Type three answers, each in English and in Spanish:<br><b>Always</b> / <b>Siempre</b><br><b>Sometimes</b> / <b>A veces</b><br><b>No</b> / <b>No</b><br>Leave Answer 4 empty.`,ok:`UI.F&&UI.F.t==="pulse"&&[0,1,2].every(i=>UI.F.o[i].en.trim()&&UI.F.o[i].es.trim())&&!UI.F.o[3].en.trim()`,auto:false,hint:`Each answer has two boxes side by side: English on the left, Spanish on the right. Then touch Check my work.`,show:`[data-n="o.0.en"]`,
   sol:`[["Always","Siempre"],["Sometimes","A veces"],["No","No"]].forEach((a,i)=>{type('[data-n="o.'+i+'.en"]',a[0]);type('[data-n="o.'+i+'.es"]',a[1]);})`},
  {t:"do",html:`Set <b>Days to ask it</b> to <b>30</b> and touch <b>Start asking this question</b>.`,ok:`S.pulse.length===V.n+1&&/grocery/i.test(pulseNow().q.en)&&pulseNow().opts.length===3`,bad:[{when:`UI.F&&UI.F.tried`,msg:`The Register has marked a box that is still empty or a number of days outside 1 to 120. Fill it in and touch the button again.`}],hint:`Thirty days reaches every elder once, because each is visited once a month. The button is at the bottom of the card.`,show:`[data-act="pulsesave"]`,
   sol:`type('[data-n="days"]',"30");click('[data-act="pulsesave"]')`},
  {t:"info",html:`<p>The new question is now asked at every visit, and it is printed on the "Every visit" paper form. The earlier question ended today; its answers are kept under <b>Earlier questions</b>.</p><p>The question is not asked at a visit with an urgent finding.</p>`}],
 quiz:[
  {q:"Which of these is a good pulse question?",opts:["Is your volunteer doing a good job?","Do you have a way to get to the grocery store?","Are you happy with the visits and with the clinic?"],ans:1,why:"The first is about the person asking, so the answer will be kind and tell you little. The third asks two things. The second asks one thing about a need.",review:0},
  {q:"Why is 30 days the usual length?",opts:["The Register allows nothing else","Each elder is visited once a month, so 30 days reaches everyone once","Volunteers are paid monthly"],ans:1,why:"The Register allows 1 to 120 days. Thirty days asks each elder once.",review:5}]},

{id:"5.2",part:"5",title:"Settings: ages, the blood pressure lines and costs",fmt:"Guided steps",mins:12},
{id:"5.3",part:"5",title:"Workers and their communities",fmt:"Guided steps",mins:8},
{id:"5.4",part:"5",title:"Reports and the share of CHW cost covered",fmt:"Questions",mins:12},
{id:"5.5",part:"5",title:"The household survey: sample and results",fmt:"Guided steps",mins:15},
{id:"5.6",part:"5",title:"Tablets and records waiting to upload",fmt:"Guided steps",mins:8},

/* ---------------- Part E: enumerators ---------------- */
{id:"E.1",part:"E",title:"At the door: the household census",fmt:"Dialogue",mins:12},
{id:"E.2",part:"E",title:"Call-backs, refusals and empty houses",fmt:"Guided steps",mins:8},
{id:"E.3",part:"E",title:"How to treat the person you interview",fmt:"Reading, then questions",mins:12},
{id:"E.4",part:"E",title:"A survey interview on the Register",fmt:"Dialogue",mins:25},
{id:"E.5",part:"E",title:"A very high reading during the survey",fmt:"Dialogue",mins:8}];
