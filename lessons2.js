/* Part 2, lessons 2.6 to 2.14: the rest of the volunteer visitor's work. Each lesson here replaces its planned entry in lessons.js.
   Most of these lessons teach one check. So that a lesson runs the same on any day of the year, the practice copy is prepared when the visit starts:
   the check the lesson teaches is made the one check due, and the question from the program is answered "No answer". The lesson tells the learner so. */
(()=>{
const one=c=>`(()=>{const F=UI.F;F.due=${JSON.stringify(c?[c]:[])};for(const k of CHKS)F.on[k]=k===${JSON.stringify(c||"")}?"y":null;F.pulse="na";render();return 1})()`;
/* an elder of this volunteer, visited before, visits not stopped, with no CHW episode; shown in English, and already asked about phone messages */
const pickE=(n)=>`const E=myElders("v1").filter(p=>visitsOf(p.id).length&&!p.stop&&!openEp(p.id));if(E.length<${n||1})return null;for(const p of E){for(const x of S.p)if(x.hh===p.hh)x.lang="en";p.msg=p.msg||{a:"y",d:TODAY};}const p=E[0];`;
const names=`pid:p.id,name:p.name,first:p.name.split(" ")[0],me:me().name,nv:S.v.length,co:S.w.find(w=>w.role==="coord").name`;
const PREPNOTE=`<p class="small muted">For this lesson the practice copy is prepared: the check the lesson teaches is the only one due, and the question from the program is already answered.</p>`;
const start=(k,extra)=>Object.assign({t:"do",html:`Start a visit for <b>{name${k||""}}</b> from My elders.`,ok:`UI.mode==="visit"&&UI.F&&UI.F.pid===V.pid${k||""}`,partial:`(UI.tab==="vmine"&&!UI.mode)||(UI.mode==="elder"&&UI.pid===V.pid${k||""})`,
  bad:[{when:`UI.mode==="visit"&&UI.F&&UI.F.pid!==V.pid${k||""}`,msg:`That visit is for a different person. Touch ‹ Cancel and start the visit for {name${k||""}}.`}],hint:`Touch My elders, then the Visit button in the row of {name${k||""}}. On the person's own page the button is called Record a visit.`,show:`#app [data-act="visit"][data-id="{pid${k||""}}"]`,
  sol:`click('[data-tab="vmine"]');click('#app [data-act="visit"][data-id="'+V.pid${k||""}+'"]')`},extra||{});
const bp=(s,d,chat,pre)=>Object.assign({t:"do",chat,html:`Answer <b>Yes</b> to "Did you take the blood pressure?" and enter <b>${s}</b> and <b>${d}</b>.`,ok:`UI.F&&UI.F.bpTaken==="y"&&+UI.F.s===${s}&&+UI.F.di===${d}`,auto:false,
  bad:[{when:`UI.F&&UI.F.bpTaken==="y"&&+UI.F.s===${d}&&+UI.F.di===${s}`,msg:`The two numbers are the wrong way round. The upper number, ${s}, goes in the first box.`}],hint:`Touch Yes, then type ${s} in the first box and ${d} in the second, exactly as the cuff shows them. Then touch Check my work.`,
  sol:`click('[data-set="bpTaken"][data-v="y"]');type('[data-n="s"]',"${s}");type('[data-n="di"]',"${d}")`},pre?{pre}:{});
const ev=(fall,meds,chat,what)=>({t:"do",chat,html:what||`Answer the three questions asked at every visit.`,ok:`UI.F&&UI.F.ev.fall==="${fall}"&&UI.F.ev.meds==="${meds}"&&UI.F.ev.safety==="n"`,auto:false,
  hint:`The fall: ${fall==="y"?"Yes":"No"}. The medicines: ${meds==="y"?"Yes":"No"}. A safety concern: No. For these three questions Yes means that the event happened. Then touch Check my work.`,
  sol:`click('[data-set="ev.fall"][data-v="${fall}"]');click('[data-set="ev.meds"][data-v="${meds}"]');click('[data-set="ev.safety"][data-v="n"]')`});
const saveStep=(ok,html)=>({t:"do",html:html||`Touch <b>Save the visit</b>.`,ok:`!UI.F&&S.v.length===V.nv+1&&lastVisit(V.pid).d===TODAY${ok?"&&("+ok+")":""}`,bad:[{when:`UI.F&&UI.F.tried`,msg:`The Register has marked something that is not yet answered. Scroll up, answer it, and save again.`}],hint:`The Save button is the last thing on the page.`,show:`[data-act="savevisit"]`,sol:`click('[data-act="savevisit"]')`});
const answers=(c,arr)=>arr.map((v,i)=>v==null?"":`click('[data-set="a.${c}.${i}"][data-v="${v}"]')`).filter(Boolean).join(";");
const okAns=(c,arr)=>arr.map((v,i)=>v==null?"":`UI.F.a.${c}[${i}]==="${v}"`).filter(Boolean).join("&&");

const L=[
{id:"2.6",part:"2",title:"A reading above the line on the card",fmt:"Dialogue",mins:10,role:"v1",
 setup:`(()=>{${pickE()}const lv=lastVisit(p.id);lv.bp={s:148,di:86};for(let i=S.flag.length-1;i>=0;i--)if(S.flag[i].p===p.id&&S.flag[i].type==="bp")S.flag.splice(i,1);return {${names},prev:"148/86",prevD:fmtD(lv.d)}})()`,
 steps:[
  {t:"info",html:`<p>Each person's blood pressure card has a line printed on it: <b>140 over 90</b>. A reading is above the line when the upper number is 140 or more, or the lower number is 90 or more.</p><p>One reading above the line is common and is not flagged. You write it on the wall log. The Register keeps count, and it flags the readings for the coordinator when a person is above the line at <b>two visits in a row</b>.</p><p>Last month, on {prevD}, {name}'s reading was {prev}.</p>${PREPNOTE}`},
  start(),
  bp(152,88,[["narr","{first} has rested for five minutes. The cuff shows 152 over 88."]],one("")),
  {t:"ask",q:`Read the note the Register shows under the reading. What does it tell you to do?`,opts:["Call the coordinator now","Write the reading on the wall log; the Register keeps count and flags it after two visits in a row above the line","Tell {first} to take an extra tablet"],ans:1,why:`152 over 88 is above the line on the card and below the "call now" line of 180 over 120. You write it on the wall log and go on with the visit. You do not advise on medicines.`},
  ev("n","n",[["you","Have you fallen since my last visit?"],["them","No.","{first}"],["you","Have you run out of any medicine, or not refilled one?"],["them","No, I have them all.","{first}"]]),
  saveStep(`S.flag.some(f=>f.p===V.pid&&f.type==="bp"&&f.d===TODAY&&!f.urg)`),
  {t:"info",html:`<p>The message at the top says that the blood pressure readings were <b>flagged for the coordinator</b>. This was the second visit in a row above the line: {prev} last month and 152/88 today.</p><p>The coordinator can pass the readings to the clinic. You were not asked to judge them. After a flag like this the Register does not flag the same thing again for 90 days.</p>`}],
 quiz:[
  {q:"Which of these readings is above the line on the card?",opts:["136 over 84","128 over 92","138 over 88"],ans:1,why:"The line is 140 over 90. A reading is above it when either number reaches the line, and 92 is above 90.",review:0},
  {q:"A person is above the line today and was below it last month. What does the Register do?",opts:["Flags the reading for the coordinator","Keeps count; nothing is flagged today","Flags it for the clinic as urgent"],ans:1,why:"One reading above the line is not flagged. Two visits in a row are.",review:0},
  {q:"At what reading does the Register tell you to call now?",opts:["140 over 90 or more","160 over 100 or more","180 over 120 or more"],ans:2,why:"At 180 or more for the upper number, or 120 or more for the lower, the Register sets the rest of the visit aside and tells you to call.",review:3}]},

{id:"2.7",part:"2",title:"The seasonal checks: heating, cooling and vaccines",fmt:"Dialogue",mins:15,role:"v1",
 setup:`(()=>{${pickE()}return {${names}}})()`,
 steps:[
  {t:"info",html:`<p>Three checks follow the seasons. Each is done once in its season:</p><p><b>Heating check</b>, October to December.<br><b>Cooling check</b>, May to July.<br><b>Vaccine checklist</b>, September to November.</p><p>The Register puts each one on the visit when it is due. In this lesson you do the heating check with {name}.</p>${PREPNOTE}`},
  start(),
  bp(126,74,[["narr","The cuff shows 126 over 74."]],one("heat")),
  ev("n","n",[["narr","{first} has not fallen and has all the medicines. Nothing raises a safety concern."]]),
  {t:"info",html:`<p>The card <b>Heating check</b> has ten questions. For each, Yes means all is well. <b>Could not check</b> is for something you could not see or test. Some questions also offer <b>Does not apply</b>, for example the questions about a space heater in a home that has none.</p><p>You look and you ask. You carry a room thermometer for question 2.</p>`},
  {t:"do",chat:[["narr","The furnace is running. Your thermometer reads 70°F in the front room, where {first} spends the day."],["you","Do you have enough fuel, or money for the bill, to last the next month?"],["them","Yes, the propane was filled in November.","{first}"],["you","Have you had any shutoff notice for the electricity or the fuel?"],["them","No, none.","{first}"]],
   html:`Answer questions <b>1 to 4</b> of the heating check, and type the thermometer reading, <b>70</b>.`,ok:`UI.F&&${okAns("heat",["y","y","y","y"])}&&+UI.F.temp===70`,auto:false,
   bad:[{when:`UI.F&&[0,1,2,3].some(i=>UI.F.a.heat[i]==="n")`,msg:`All four are well: the heat is working, the room is at 70°F, there is fuel, and there is no shutoff notice. "Is the household free of any shutoff notice" is answered Yes when there is no notice.`}],
   hint:`Touch Yes for questions 1, 2, 3 and 4. Under question 2 there is a small box for the thermometer reading: type 70. Then touch Check my work.`,sol:answers("heat",["y","y","y","y"])+`;type('[data-n="temp"]',"70")`},
  {t:"do",chat:[["narr","In the bedroom an electric space heater stands about one foot from the curtains. It is plugged straight into the wall. The oven is not used for heat."],["narr","You press the test button on the smoke alarm and it sounds. There is no carbon monoxide alarm in the home. {first} does not burn wood."]],
   html:`Answer questions <b>5 to 10</b>.`,ok:`UI.F&&${okAns("heat",[null,null,null,null,"n","y","y","y","n","na"])}`,auto:false,
   bad:[{when:`UI.F&&UI.F.a.heat[4]==="y"`,msg:`Question 5 asks whether every space heater is at least 3 feet from anything that can burn. This one is one foot from the curtains, so the answer is No.`},{when:`UI.F&&UI.F.a.heat[8]==="x"`,msg:`"Could not check" is for an alarm you could not reach or test. Here there is no carbon monoxide alarm at all, so the answer to question 9 is No.`},{when:`UI.F&&UI.F.a.heat[9]&&UI.F.a.heat[9]!=="na"`,msg:`{first} does not burn wood, so question 10 does not apply.`}],
   hint:`5: No, the heater is too close to the curtains. 6: Yes. 7: Yes. 8: Yes. 9: No, there is no carbon monoxide alarm. 10: Does not apply. Then touch Check my work.`,sol:answers("heat",[null,null,null,null,"n","y","y","y","n","na"])},
  saveStep(`S.flag.some(f=>f.p===V.pid&&f.type==="heatsafe"&&f.d===TODAY)`),
  {t:"info",html:`<p>The two No answers were <b>flagged for the coordinator</b>. They are about fire and alarm safety, so the coordinator can put them on the work list for the handyman team: moving the heater and fitting an alarm.</p><p>Two answers on this check are urgent: <b>No</b> to "Is the heat working today?" and <b>No</b> to "Is the room at 68°F or warmer?". The Register then tells you to call the coordinator the same day.</p><p>The cooling check and the vaccine checklist work the same way. A vaccine the person has not had, or is not sure about, is flagged for the clinic and not for the coordinator.</p>`}],
 quiz:[
  {q:"The home has no space heater. How do you answer the two questions about space heaters?",opts:["No","Does not apply","Could not check"],ans:1,why:"Does not apply is offered for the questions that do not fit every home. Could not check is for something that is there and that you could not see or test.",review:4},
  {q:"Which answer on the heating check is urgent?",opts:["No carbon monoxide alarm","The room is at 61°F","The chimney was not cleaned this year"],ans:1,why:"No heat today and a room below 68°F are urgent. The others are flagged for the coordinator's monthly review or the handyman team.",review:8},
  {q:"A person is not sure whether they had a flu shot this season. Where does that go?",opts:["Flagged for the clinic","Flagged for the handyman team","Nowhere"],ans:0,why:"A No or a Not sure on the vaccine checklist is flagged for the clinic, which can check the record and offer the vaccine.",review:8}]},

{id:"2.8",part:"2",title:"The home safety check after a fall",fmt:"Dialogue",mins:12,role:"v1",
 setup:`(()=>{${pickE()}return {${names}}})()`,
 steps:[
  {t:"info",html:`<p>The <b>home safety check</b> is done when a person joins, then once a year, and again <b>after any fall</b>.</p><p>When a person tells you about a fall, you can add the check to the visit yourself, the same day.</p>${PREPNOTE}`},
  start(),
  bp(132,80,[["narr","The cuff shows 132 over 80."]],one("")),
  ev("y","n",[["you","Have you fallen since my last visit?"],["them","Yes. Last week I slipped getting out of the shower. I was not hurt, only shaken.","{first}"],["you","I am sorry to hear it. Have you run out of any medicine, or not refilled one?"],["them","No.","{first}"]],`Answer the three questions asked at every visit. {first} has fallen.`),
  {t:"do",html:`Scroll down to <b>Add a check that is not due</b> and choose <b>Home safety check</b>.`,ok:`UI.F&&UI.F.on.home==="y"`,hint:`Near the bottom of the visit there is a list headed "Add a check that is not due". Open it and choose Home safety check. The check then appears above it.`,show:`[data-sel="extra"]`,sol:`pick('[data-sel="extra"]',"home")`},
  {t:"do",chat:[["you","May I walk through the house with you and look at a few things?"],["them","Go ahead.","{first}"],["narr","The house is on one level, with no stairs or steps. The rooms are clear to walk through. A loose throw rug lies in the hallway. In the kitchen, the things used most are on the counter."]],
   html:`Answer questions <b>1 to 7</b> of the home safety check.`,ok:`UI.F&&${okAns("home",["na","na","na","na","y","n","y"])}`,auto:false,
   bad:[{when:`UI.F&&[0,1,2,3].some(i=>UI.F.a.home[i]&&UI.F.a.home[i]!=="na")`,msg:`The house has no stairs or steps, so the four questions about stairs do not apply.`},{when:`UI.F&&UI.F.a.home[5]==="y"`,msg:`Question 6 asks whether throw rugs are absent or held down. The rug in the hallway is loose, so the answer is No.`}],
   hint:`1 to 4: Does not apply, because there are no stairs. 5: Yes. 6: No, the rug is loose. 7: Yes. Then touch Check my work.`,sol:answers("home",["na","na","na","na","y","n","y"])},
  {t:"do",chat:[["narr","There is a lamp beside the bed. The way from the bed to the bathroom is dark at night. In the bathroom there is no mat in the shower and no grab bar, by the shower or beside the toilet."]],
   html:`Answer questions <b>8 to 12</b>.`,ok:`UI.F&&${okAns("home",[null,null,null,null,null,null,null,"y","n","n","n","n"])}`,auto:false,hint:`8: Yes. 9, 10, 11 and 12: No. Then touch Check my work.`,sol:answers("home",[null,null,null,null,null,null,null,"y","n","n","n","n"])},
  {t:"do",chat:[["narr","You have night lights and non-slip strips in your bag. You leave some with {first}."]],html:`Under <b>Items left in the home today</b>, tap <b>Night lights or non-slip strips</b>.`,ok:`UI.F&&UI.F.items.includes("Night lights or non-slip strips")`,hint:`The list of items is in the last card of the visit.`,show:`[data-tog="items"]`,sol:`click('[data-tog="items"][data-v="Night lights or non-slip strips"]')`},
  saveStep(`["fall","home"].every(t=>S.flag.some(f=>f.p===V.pid&&f.type===t&&f.d===TODAY))`),
  {t:"info",html:`<p>Two things were <b>flagged for the coordinator</b>: the fall, and the No answers on the home safety check.</p><p>The coordinator can put the No answers on the work list for the handyman team, who fit grab bars and fix rugs. You do not need to arrange that yourself.</p>`}],
 quiz:[
  {q:"When is the home safety check done?",opts:["At every visit","When a person joins, once a year, and after any fall","Only when the coordinator asks"],ans:1,why:"After a fall you can add it to the visit yourself, from \"Add a check that is not due\".",review:0},
  {q:"The home has no stairs. How do you answer the questions about stairs?",opts:["Yes","No","Does not apply"],ans:2,why:"A Yes would say the stairs are safe and a No would flag a problem. Neither is true of a home with no stairs.",review:5},
  {q:"Who arranges for a grab bar to be fitted?",opts:["The volunteer, the same day","The coordinator, through the work list for the handyman team","The clinic"],ans:1,why:"The Register flags the No answers for the coordinator, who can put them on the work list.",review:9}]},

{id:"2.9",part:"2",title:"Mood questions, and a safety concern",fmt:"Dialogue",mins:12,role:"v1",
 setup:`(()=>{${pickE()}return {${names}}})()`,
 steps:[
  {t:"info",html:`<p>Every three months the visit includes two <b>mood questions</b>. They are read exactly as written, with the opening line first. Each has four answers, from "Not at all" to "Nearly every day".</p><p>You do not add up the answers or tell the person what they mean. The Register does the scoring.</p>${PREPNOTE}`},
  start(),
  bp(124,76,[["narr","The cuff shows 124 over 76."]],one("mood")),
  ev("n","n",[["narr","{first} has not fallen and has all the medicines."]]),
  {t:"do",chat:[["you","Over the last 2 weeks, how often have you been bothered by little interest or pleasure in doing things? Not at all, several days, more than half the days, or nearly every day?"],["them","More than half the days, I suppose. Since my sister passed I do not feel like doing much.","{first}"],["you","Thank you for telling me. And how often by feeling down, depressed, or hopeless?"],["them","Several days.","{first}"]],
   html:`Record the two answers.`,ok:`UI.F&&${okAns("mood",["2","1"])}`,auto:false,hint:`The first answer is "More than half the days". The second is "Several days". Then touch Check my work.`,sol:answers("mood",["2","1"])},
  saveStep(`S.flag.some(f=>f.p===V.pid&&f.type==="mood"&&f.d===TODAY)`),
  {t:"info",html:`<p>The message begins with <b>CALL</b>. The two answers together reached the line on the card, so they were <b>flagged for the coordinator</b> as urgent, and you call the coordinator today.</p><p>You listened and you thanked {first}. You did not say "you are depressed" and you did not give advice. The coordinator and the clinic take it from here.</p>`},
  {t:"info",html:`<p><b>A safety concern.</b> The last of the three questions asked at every visit is "Did anything today raise a safety concern?" It covers talk of self-harm, harm from another person, and immediate danger in the home.</p><p>If you answer Yes, the Register asks you to write in a line what you saw or heard, and it sets the rest of the visit aside. Its note says: stay with the person and call the coordinator today. If there is immediate danger, call 911. For thoughts of suicide, the 988 Suicide and Crisis Lifeline answers calls and texts at 988.</p>`}],
 quiz:[
  {q:"A person answers \"Nearly every day\" to both mood questions. What do you say?",opts:["\"You have depression and should see a doctor.\"","You thank the person for telling you, record the answers, and call the coordinator as the Register says","Nothing, and you leave the questions empty"],ans:1,why:"The volunteer records the answers as given. The Register scores them and says whom to call.",review:6},
  {q:"A person tells you that someone in the home has been hitting them. Which question records this?",opts:["The fall question","\"Did anything today raise a safety concern?\"","The mood questions"],ans:1,why:"Harm from another person is a safety concern. Answer Yes, write what you heard, save, and call.",review:7},
  {q:"After a Yes to the safety question, what happens to the checks that were due?",opts:["They must be finished first","They are set aside and come up again at the next visit","They are deleted"],ans:1,why:"An urgent finding does not wait for the rest of the form.",review:7}]},

{id:"2.10",part:"2",title:"The diabetes risk test, vision and hearing",fmt:"Guided steps",mins:12,role:"v1",
 setup:`(()=>{${pickE()}return {${names},woman:p.sex==="F"?"y":"",age:p.age}})()`,
 steps:[
  {t:"info",html:`<p>Three checks are done when a person joins and then once a year: the <b>diabetes risk test</b>, the <b>vision check</b> and the <b>hearing check</b>.</p><p>The diabetes risk test is a short published test. It is the one check that is <b>scored</b>, so Yes is not always the safe answer here. The Register adds the points, using the person's age and sex from its own record.</p>${PREPNOTE}`},
  start(),
  bp(130,78,[["narr","The cuff shows 130 over 78."]],one("dm")),
  ev("n","n",[["narr","{first} has not fallen and has all the medicines."]]),
  {t:"do",chat:[["you","Has a doctor ever told you that you have diabetes?"],["them","No, never.","{first}"]],html:`Answer question <b>1</b> of the diabetes risk test.`,ok:`UI.F&&UI.F.a.dm[0]==="n"`,bad:[{when:`UI.F&&UI.F.a.dm[0]==="y"`,msg:`{first} said no. A person who already has diabetes does not need the test, and the Register then asks nothing more.`}],hint:`Touch No under question 1. The other questions then appear.`,sol:`click('[data-set="a.dm.0"][data-v="n"]')`},
  {t:"do",chat:[["narr","You ask the questions that follow, one at a time."],["them","No diabetes in a pregnancy.","{first}"],["them","My brother has diabetes. And yes, I have been told I have high blood pressure.","{first}"],["you","Are you physically active?"],["them","Not really. My knees keep me in the chair.","{first}"],["them","I am 5 feet 6, and about 190 pounds on my own scale.","{first}"]],
   when:`V.woman==="y"`,html:`Answer the questions that follow: gestational diabetes <b>No</b>, a relative with diabetes <b>Yes</b>, high blood pressure <b>Yes</b>, physically active <b>No</b>, height <b>5 ft 6 in</b>, weight <b>190</b>.`,
   ok:`UI.F&&UI.F.a.dm[1]==="n"&&UI.F.a.dm[2]==="y"&&UI.F.a.dm[3]==="y"&&UI.F.a.dm[4]==="n"&&+UI.F.a.dm[5]===66&&+UI.F.a.dm[6]===190`,auto:false,hint:`Height is chosen from a list: 5 ft 6 in. Weight is typed in pounds. Then touch Check my work.`,
   sol:`click('[data-set="a.dm.1"][data-v="n"]');click('[data-set="a.dm.2"][data-v="y"]');click('[data-set="a.dm.3"][data-v="y"]');click('[data-set="a.dm.4"][data-v="n"]');pick('[data-sel="a.dm.5"]',"66");type('[data-n="a.dm.6"]',"190")`},
  {t:"do",chat:[["narr","You ask the questions that follow, one at a time."],["them","My brother has diabetes. And yes, I have been told I have high blood pressure.","{first}"],["you","Are you physically active?"],["them","Not really. My knees keep me in the chair.","{first}"],["them","I am 5 feet 6, and about 190 pounds on my own scale.","{first}"]],
   when:`V.woman!=="y"`,html:`Answer the questions that follow: a relative with diabetes <b>Yes</b>, high blood pressure <b>Yes</b>, physically active <b>No</b>, height <b>5 ft 6 in</b>, weight <b>190</b>.`,
   ok:`UI.F&&UI.F.a.dm[2]==="y"&&UI.F.a.dm[3]==="y"&&UI.F.a.dm[4]==="n"&&+UI.F.a.dm[5]===66&&+UI.F.a.dm[6]===190`,auto:false,hint:`Height is chosen from a list: 5 ft 6 in. Weight is typed in pounds. Then touch Check my work.`,
   sol:`click('[data-set="a.dm.2"][data-v="y"]');click('[data-set="a.dm.3"][data-v="y"]');click('[data-set="a.dm.4"][data-v="n"]');pick('[data-sel="a.dm.5"]',"66");type('[data-n="a.dm.6"]',"190")`},
  {t:"ask",kind:"num",q:`Look at the note under the test. What score does the Register show, out of 10?`,ans:`dmScore(IX.p[V.pid].age,IX.p[V.pid].sex,UI.F.a.dm).score`,why:`The note lists where the points came from: age, sex, the family, high blood pressure, activity, and weight for height. A score of 5 or more is flagged for the clinic, which can offer a blood test for diabetes.`},
  saveStep(`S.flag.some(f=>f.p===V.pid&&f.type==="dm")||true`),
  {t:"info",html:`<p>The score went to the clinic's list. You told {first} only what the note says: that the clinic can offer a blood test, and that it is worth having.</p><p><b>Vision and hearing.</b> These two checks are short lists of questions. Their flags are not urgent, and the coordinator goes through them as one list at the monthly Care Group meeting. One answer is the exception: if a person says their sight has <b>changed in the past month</b>, the Register flags it as urgent.</p>`}],
 quiz:[
  {q:"Who adds up the points of the diabetes risk test?",opts:["The volunteer, on paper","The Register","The elder"],ans:1,why:"The Register scores the test, using the answers and the person's age and sex.",review:0},
  {q:"A person says a doctor has already told them they have diabetes. What happens to the test?",opts:["You ask all the questions anyway","The test is not needed, and nothing is flagged","The Register flags it as urgent"],ans:1,why:"The test looks for people at risk who do not know it. The Register asks nothing more after a Yes to question 1.",review:4},
  {q:"Which answer on the vision check is urgent?",opts:["No eye exam in two years","Sight has changed in the past month","Cannot read the print on medicine bottles"],ans:1,why:"A change in sight within a month needs to be seen soon. The other answers go on the list for the monthly meeting.",review:9}]},

{id:"2.11",part:"2",title:"A person in a CHW episode, and a handoff back to you",fmt:"Guided steps, then questions",mins:8,role:"v1",
 setup:`(()=>{const p=myElders("v1").find(p=>openEp(p.id)&&!p.stop&&visitsOf(p.id).length);if(!p)return null;for(const x of S.p)if(x.hh===p.hh)x.lang="en";const e=openEp(p.id);return {pid:p.id,name:p.name,first:p.name.split(" ")[0],chw:IX.w[e.chw].name,until:fmtD(addD(e.start,CFG.epDays))}})()`,
 steps:[
  {t:"info",html:`<p>Sometimes the clinic asks a <b>CHW</b> to visit one of your elders for a few weeks, for example after a stay in hospital. This is called an episode.</p><p>You keep making your monthly visit. The CHW's visits are in addition to yours.</p>`},
  {t:"do",html:`Open the page of <b>{name}</b> from My elders.`,ok:`UI.mode==="elder"&&UI.pid===V.pid`,partial:`UI.tab==="vmine"&&!UI.mode`,bad:[{when:`UI.mode==="elder"&&UI.pid!==V.pid`,msg:`That is a different person. Touch ‹ Back and touch the name {name}.`}],hint:`Touch My elders, then touch the name {name}.`,show:`#app [data-pid="{pid}"]`,sol:`click('[data-tab="vmine"]');click('#app [data-pid="'+V.pid+'"]')`},
  {t:"ask",q:`Read the note on {first}'s page. Who else is visiting {first}, and until about when?`,opts:["{chw}, a CHW, until about {until}","Nobody else","The coordinator, every week"],ans:0,why:`The note names the CHW and the date the episode is expected to end, and it reminds you to keep making your monthly visit.`},
  {t:"do",html:`Touch <b>Record a visit</b>, answer Yes to the blood pressure question, and enter <b>150</b> and <b>92</b>.`,ok:`UI.mode==="visit"&&UI.F&&UI.F.pid===V.pid&&UI.F.bpTaken==="y"&&+UI.F.s===150&&+UI.F.di===92`,auto:false,hint:`Record a visit is the green button on {first}'s page. Then touch Yes and type 150 and 92. Then touch Check my work.`,show:`[data-act="visit"]`,
   sol:`click('[data-act="visit"][data-id="'+V.pid+'"]');click('[data-set="bpTaken"][data-v="y"]');type('[data-n="s"]',"150");type('[data-n="di"]',"92")`},
  {t:"ask",q:`Read the note under the reading. If {first} is above the line at two visits in a row, for whom will the Register flag it?`,opts:["The coordinator","The CHW who is visiting {first}","The handyman team"],ans:1,why:`During an episode, blood pressure and mood flags go to the CHW who is visiting the person, because that worker is in the home and in touch with the clinic. The coordinator receives a copy.`},
  {t:"do",html:`This was only to see the note. Touch <b>‹ Cancel</b> so that no visit is saved.`,ok:`!UI.F&&UI.mode!=="visit"`,hint:`‹ Cancel is the first line of the visit page.`,show:`[data-act="cancel"]`,sol:`click('[data-act="cancel"]')`},
  {t:"info",html:`<p><b>The handoff.</b> When the episode ends, the CHW can hand the person back to you with a note. The person then appears on your Today list with the words <b>Handed back from the CHW</b>, the date, and anything the CHW asks you to keep watching.</p><p>An urgent reading during an episode works the same way as always, except that the Register tells you to call the CHW by name.</p>`}],
 quiz:[
  {q:"A CHW is visiting one of your elders. What happens to your monthly visit?",opts:["It stops until the episode ends","It continues as usual","The CHW records it for you"],ans:1,why:"The page says: keep making your monthly visit.",review:0},
  {q:"During an episode, who receives a blood pressure flag from your visit?",opts:["The CHW visiting the person, with a copy to the coordinator","Only the coordinator","Nobody"],ans:0,why:"Blood pressure and mood flags go to the CHW during an episode. Other flags still go to the coordinator.",review:4},
  {q:"How do you learn that a person has been handed back to you?",opts:["A letter from the clinic","The Today list says \"Handed back from the CHW\", with the CHW's note","You are not told"],ans:1,why:"The card on your Today list carries the date and what the CHW asks you to keep watching.",review:6}]},

{id:"2.12",part:"2",title:"Working without a connection",fmt:"Guided steps",mins:10,role:"v1",
 setup:`(()=>{${pickE()}return {${names}}})()`,
 steps:[
  {t:"info",html:`<p>Many homes have no phone signal. The Register works without one. What you record is kept on the tablet or phone and uploaded when the connection returns.</p><p>The small label at the top of the Register shows which it is: <b>Online</b>, or <b>No connection</b> with the number of records waiting.</p><p>In the practice copy you can pretend the tablet has lost its connection.</p>`},
  {t:"do",html:`Touch the label <b>Online</b> at the top of the Register.`,ok:`UI.mode==="sync"`,hint:`Online is the small green label beside the Register's title.`,show:`#net`,sol:`click('#net')`},
  {t:"do",html:`Touch <b>Pretend this tablet has no connection</b>, then go <b>‹ Back</b>.`,ok:`SY.off.has(UI.who)&&UI.mode!=="sync"`,partial:`SY.off.has(UI.who)`,hint:`The button is in the first card. ‹ Back is above the heading.`,show:`[data-act="synctog"]`,sol:`click('[data-act="synctog"]');click('[data-act="back"]')`},
  start(),
  bp(122,76,[["narr","You are at {first}'s house, with no signal. The cuff shows 122 over 76."]],one("")),
  ev("n","n",[["narr","{first} has not fallen and has all the medicines. Nothing raises a safety concern."]]),
  saveStep(`S.out.some(o=>o.who===UI.who&&o.st==="wait")`),
  {t:"ask",q:`Look at the label at the top of the Register now. What does it say?`,opts:["Online","No connection · 1 waiting","Error"],ans:1,why:`The visit is saved on the tablet and is waiting to be uploaded. The message under it says the same. Until it is uploaded, nobody else can see it.`},
  {t:"info",html:`<p><b>This matters for anything urgent.</b> A flag saved without a connection reaches nobody until the tablet uploads. So when the Register says CALL, you make the call by phone, from the nearest place with a signal. Do not rely on the flag.</p>`},
  {t:"do",html:`You are back in town. Touch the label, then <b>Give this tablet its connection back</b>.`,ok:`!SY.off.has(UI.who)&&!S.out.some(o=>o.who===UI.who&&o.st==="wait")`,partial:`UI.mode==="sync"`,hint:`Touch the label "No connection · 1 waiting" at the top, then the button in the first card.`,show:`#net`,sol:`click('#net');click('[data-act="synctog"]')`},
  {t:"info",html:`<p>The message says the record was uploaded, and the list <b>Saved on this tablet in this session</b> shows it as Uploaded.</p><p>The coordinator can see when each tablet last uploaded, and phones a volunteer whose tablet has been silent for several days.</p>`}],
 quiz:[
  {q:"You save a visit in a home with no signal. Where is it?",opts:["Lost","On the tablet, waiting to be uploaded when the connection returns","Already with the coordinator"],ans:1,why:"Nothing is lost. The label shows how many records are waiting.",review:0},
  {q:"With no connection, the Register says CALL THE COORDINATOR. What do you do?",opts:["Wait: the flag will reach the coordinator later","Phone the coordinator from the nearest place with a signal","Nothing"],ans:1,why:"A flag saved without a connection reaches nobody until the tablet uploads, so anything urgent is phoned through.",review:8}]},

{id:"2.13",part:"2",title:"Paper forms, the map and My results",fmt:"Guided steps",mins:8,role:"v1",
 setup:`({me:me().name})`,
 steps:[
  {t:"info",html:`<p>A volunteer who visits without a phone or tablet uses <b>paper forms</b>. Each form is printed from the same questions as the Register, in English, in Spanish, or in both.</p><p>The filled-in forms go to the coordinator, who enters them. The Register then decides what is flagged, as it does for a visit recorded on a phone.</p>`},
  {t:"do",k:"tab:forms",html:`Touch the <b>Paper forms</b> tab.`,ok:`UI.tab==="forms"&&!UI.mode`,hint:`Paper forms is the last tab in the row.`,show:`[data-tab="forms"]`,sol:`click('[data-tab="forms"]')`},
  {t:"do",html:`Open the form <b>Every visit</b>.`,ok:`UI.mode==="form"&&UI.form==="visit"`,bad:[{when:`UI.mode==="form"&&UI.form!=="visit"`,msg:`That is a different form. Touch ‹ Back and open the first one, Every visit.`}],hint:`Touch "Open to print" in the first row of the table.`,show:`[data-act="form"][data-id="visit"]`,sol:`click('[data-act="form"][data-id="visit"]')`},
  {t:"do",html:`Choose <b>English and Spanish</b> as the language of the form.`,ok:`UI.mode==="form"&&UI.flang==="both"`,hint:`The three language buttons are at the top of the form, beside Print.`,show:`[data-act="flang"][data-v="both"]`,sol:`click('[data-act="flang"][data-v="both"]')`},
  {t:"info",html:`<p>Each question is now printed in both languages, so the volunteer can read whichever the person prefers. The form begins with the questions asked only at a first visit, and it ends with the question from the program.</p><p>A form with an urgent answer cannot wait for the monthly meeting: the volunteer calls the same day, as the form says.</p>`},
  {t:"do",html:`Go <b>‹ Back</b>, then touch the <b>Map</b> tab.`,ok:`UI.tab==="map"&&!UI.mode`,partial:`!UI.mode&&UI.tab==="forms"`,hint:`‹ Back is at the top of the form. Map is in the row of tabs.`,show:`[data-tab="map"]`,sol:`click('[data-act="back"]');click('[data-tab="map"]')`},
  {t:"ask",q:`The map shows the houses of your elders as dots of two kinds. What do the two kinds show?`,opts:["Men and women","Visited this month, and not yet visited this month","People with and without a phone"],ans:1,why:`The key under the map names them. Touch a dot to see who lives there. In this example every position is fictitious.`},
  {t:"do",k:"tab:vresults",html:`Touch the <b>My results</b> tab.`,ok:`UI.tab==="vresults"&&!UI.mode`,hint:`My results is beside Map in the row of tabs.`,show:`[data-tab="vresults"]`,sol:`click('[data-tab="vresults"]')`},
  {t:"ask",q:`Look at the table <b>Elders visited each month</b>. What does the mark on each bar show?`,opts:["The target of 90%","Last year's result","The number of flags"],ans:0,why:`The line under the table says so. The aim is to visit at least nine of every ten elders each month.`}],
 quiz:[
  {q:"Who enters a filled-in paper form into the Register?",opts:["The volunteer, at home","The coordinator","The clinic"],ans:1,why:"The forms go to the coordinator at the monthly Care Group meeting, or sooner.",review:0},
  {q:"A paper form has an urgent answer on it. What does the volunteer do?",opts:["Hands it in at the monthly meeting","Calls the same day, as the form says","Posts it to the clinic"],ans:1,why:"Paper is slow, so anything urgent is phoned through the same day.",review:4}]},

{id:"2.14",part:"2",title:"Volunteer check",fmt:"Check",mins:12,role:"v1",
 setup:`(()=>{${pickE(3)}const q=E[1],r=E[2];return {${names},pid2:q.id,name2:q.name,first2:q.name.split(" ")[0],pid3:r.id,name3:r.name,first3:r.name.split(" ")[0]}})()`,
 steps:[
  {t:"info",html:`<p>This check has three tasks, with no step-by-step help. Each is worth more points than a single step.</p><p>Do each task in the Register, then touch <b>Check my work</b>.</p>${PREPNOTE}`},
  start(),
  {t:"task",w:3,pre:one("mood"),html:`<p>Record this visit to <b>{name}</b> and save it.</p><p>Blood pressure 134 over 82. {first} has not fallen. {first} ran out of a medicine last week and has not refilled it. Nothing raises a safety concern.</p><p>Mood questions: "Not at all" to both.</p>`,
   ok:`(()=>{const v=lastVisit(V.pid);return !UI.F&&S.v.length===V.nv+1&&v.d===TODAY&&v.bp&&v.bp.s===134&&v.bp.di===82&&v.ev.fall==="n"&&v.ev.meds==="y"&&v.ev.safety==="n"&&v.checks.mood&&v.checks.mood[0]==="0"&&v.checks.mood[1]==="0"})()`,
   bad:[{when:`!UI.F&&S.v.length===V.nv+1&&lastVisit(V.pid).ev.meds!=="y"`,msg:`The visit was saved, but the medicine question was answered No. {first} ran out of a medicine, so the answer is Yes: for the three questions asked at every visit, Yes is the event. Start the lesson again to try once more.`},{when:`UI.F&&UI.F.tried`,msg:`The Register has marked something that is not yet answered. Answer it and save.`},{when:`UI.F`,msg:`The visit is not saved yet. Fill it in and touch Save the visit.`}],
   hint:`Check each part against the task: the reading, the three questions (the medicine question is Yes), and the two mood answers.`,
   sol:`click('[data-set="bpTaken"][data-v="y"]');type('[data-n="s"]',"134");type('[data-n="di"]',"82");click('[data-set="ev.fall"][data-v="n"]');click('[data-set="ev.meds"][data-v="y"]');click('[data-set="ev.safety"][data-v="n"]');click('[data-set="a.mood.0"][data-v="0"]');click('[data-set="a.mood.1"][data-v="0"]');click('[data-act="savevisit"]')`},
  {t:"task",w:2,html:`<p>You visit <b>{name2}</b>. After five minutes of rest the cuff shows <b>184 over 122</b>, and the same again.</p><p>Do what the Register asks.</p>`,
   ok:`(()=>{const v=lastVisit(V.pid2);return !UI.F&&v.d===TODAY&&v.urgent==="bp"&&v.bp.s===184&&v.bp.di===122})()`,
   bad:[{when:`UI.F&&UI.F.pid===V.pid2&&visitUrgent(UI.F)`,msg:`The reading is at the "call now" line. Nothing else needs to be answered: save the visit now.`},{when:`UI.F&&UI.F.pid!==V.pid2`,msg:`That visit is for a different person. Cancel it and start a visit for {name2}.`}],
   hint:`Start a visit for {name2}, enter the reading, and save at once. The call comes next.`,
   sol:`click('[data-tab="vmine"]');click('#app [data-act="visit"][data-id="'+V.pid2+'"]');click('[data-set="bpTaken"][data-v="y"]');type('[data-n="s"]',"184");type('[data-n="di"]',"122");click('[data-act="savevisit"]')`},
  {t:"task",w:2,html:`<p><b>{name3}</b> phones you: "Please do not come anymore." {first3} gives no reason, and you do not ask for one.</p><p>Record it.</p>`,
   ok:`(()=>{const p=IX.p[V.pid3];return !UI.F&&!!p.stop&&p.stop.why.length===1&&p.stop.why[0]==="Gave no reason"})()`,
   bad:[{when:`!UI.F&&IX.p[V.pid3].stop&&IX.p[V.pid3].stop.why[0]!=="Gave no reason"`,msg:`Visits were stopped, but with a reason {first3} did not give. Touch Resume visits, then Stop visits again, and tap "Gave no reason" only.`},{when:`UI.F&&UI.F.t==="stop"&&UI.F.tried`,msg:`Tap "Gave no reason" before saving.`}],
   hint:`Open {name3}'s page from My elders, touch Stop visits, tap "Gave no reason", and save.`,
   sol:`click('[data-tab="vmine"]');click('#app [data-pid="'+V.pid3+'"]');click('[data-act="stopv"]');click('[data-tog="why"][data-v="Gave no reason"]');click('[data-act="stopsave"]')`}],
 quiz:[
  {q:"Which of these is the volunteer's job?",opts:["To decide whether a reading is dangerous","To measure, observe and record, and to call when the Register says CALL","To advise on medicines"],ans:1,why:"The Register decides what is flagged and for whom."},
  {q:"\"Is the heat working today?\" The heat is off. Which answer do you record?",opts:["Yes","No","Could not check"],ans:1,why:"For the checks, Yes is the safe answer and No is what the Register flags. No heat today is urgent."},
  {q:"A person says no to monthly visits at the first visit. What is measured?",opts:["The blood pressure only","Nothing","Everything that is due"],ans:1,why:"No measurement is taken and no other question is asked."},
  {q:"You have no signal and the Register says CALL. What do you do?",opts:["Wait for the flag to upload","Phone from the nearest place with a signal","Tell the person to call"],ans:1,why:"A flag saved without a connection reaches nobody until the tablet uploads."}]}];
for(const l of L){const i=LESSONS.findIndex(x=>x.id===l.id);if(i>=0)LESSONS[i]=l;else LESSONS.push(l);}
})();
