// Replays every built lesson the way a learner who gets each step right would do it, in a real browser, and reports any step the manual does not accept.
// It also checks that a step is not already "done" before the learner acts, that a wrong answer to a question is handled, and that nothing overflows.
// Usage: serve the folder that holds both repositories (for example `python3 -m http.server 8765` in their parent folder), then
//   PW=<path to playwright> node tests/replay.js http://localhost:8765/silver-register-nm-training-/?reg=../silver-register-nm/
const {chromium}=require(process.env.PW||"playwright");
(async()=>{const url=process.argv[2];if(!url){console.error("Give the address of the training page.");process.exit(2);}
  const b=await chromium.launch(),errs=[];let bad=0;const fail=m=>{bad++;console.log("FAIL "+m);};
  for(const W of [[1280,800],[390,780]]){
    const pg=await b.newPage({viewport:{width:W[0],height:W[1]}});pg.on("pageerror",e=>errs.push(String(e)));pg.on("console",m=>{if(m.type()==="error"&&!/favicon|fonts\.g/.test(m.text()))errs.push(m.text());});
    await pg.goto(url);await pg.waitForFunction(()=>typeof R!=="undefined"&&R.ready(),null,{timeout:30000});
    const overflow=async where=>{const o=await pg.evaluate(()=>{const v=document.getElementById("view");return v.scrollWidth>v.clientWidth+2?[...v.querySelectorAll("*")].filter(e=>e.getBoundingClientRect().right>v.getBoundingClientRect().right+2&&!e.closest(".tw")).slice(0,3).map(e=>e.tagName+"."+e.className+":"+e.textContent.slice(0,40)):[];});if(o.length)fail(W[0]+" "+where+" overflows: "+JSON.stringify(o));};
    for(const g of ["home","map","board"]){await pg.click('header.top [data-go="'+g+'"]');await overflow(g);}
    for(const role of await pg.evaluate(()=>Object.keys(ROLES))){await pg.click('header.top [data-go="home"]');await pg.click('[data-role="'+role+'"]');await pg.click('header.top [data-go="map"]');await overflow("map/"+role);if(["admin","coord"].includes(role)){await pg.click('header.top [data-go="team"]');await overflow("team/"+role);}}
    const ids=await pg.evaluate(()=>LESSONS.filter(l=>l.steps).map(l=>l.id));
    for(const id of ids){
      await pg.evaluate(id=>startLesson(id),id);await pg.waitForFunction(()=>RUN&&RUN.state!=="loading",null,{timeout:40000});
      let st=await pg.evaluate(()=>RUN.state);if(st==="noreg"||st==="nodata"){fail(W[0]+" "+id+" did not start: "+st);continue;}
      // helpers inside the Register for the "sol" of a step
      const helpers=()=>pg.evaluate(()=>{const w=FR().contentWindow,d=w.document;w.click=s=>{const e=d.querySelector(s);if(!e)throw new Error("not on the screen: "+s);e.scrollIntoView({block:"center"});e.click();};
        w.type=(s,v)=>{const e=d.querySelector(s);if(!e)throw new Error("not on the screen: "+s);e.value=v;e.dispatchEvent(new w.Event("input",{bubbles:true}));e.dispatchEvent(new w.Event("change",{bubbles:true}));};w.pick=(s,v)=>{const e=d.querySelector(s);if(!e)throw new Error("not on the screen: "+s);e.value=v;if(e.value!==v)throw new Error("no such choice: "+v);e.dispatchEvent(new w.Event("change",{bubbles:true}));};});
      for(let guard=0;guard<80;guard++){
        const s=await pg.evaluate(()=>({state:RUN.state,i:RUN.i,qi:RUN.qi,t:RUN.steps[RUN.i]&&RUN.steps[RUN.i].t,sol:RUN.steps[RUN.i]&&RUN.steps[RUN.i].sol,auto:RUN.steps[RUN.i]&&RUN.steps[RUN.i].t==="do"&&RUN.steps[RUN.i].auto!==false,show:RUN.steps[RUN.i]&&RUN.steps[RUN.i].show,fb:RUN.fb&&RUN.fb.good,q:RUN.q&&{kind:RUN.q.kind,num:RUN.q.num,ans:RUN.q.ans,n:RUN.q.opts&&RUN.q.opts.length,multi:RUN.q.multi}}));
        await overflow(id+" step "+s.i+" "+s.state);
        if(s.state==="done")break;
        if(/\{\w+\}/.test(await pg.evaluate(()=>document.getElementById("view").innerText)))fail(W[0]+" "+id+" step "+s.i+": a {name} was not filled in");
        if(s.state==="info"){await pg.click('[data-act="next"]');continue;}
        if(s.state==="ask"||s.state==="quizq"){const where=id+(s.state==="ask"?" step "+s.i:" quiz "+s.qi);
          if(s.q.kind==="num"){if(!(s.q.num>=0))fail(W[0]+" "+where+": the number could not be worked out");await pg.fill("#numans",String(s.q.num+1));await pg.click('[data-act="answer"]');await pg.fill("#numans",String(s.q.num));await pg.click('[data-act="answer"]');}
          else{if(!(s.q.ans>=0&&s.q.ans<s.q.n))fail(W[0]+" "+where+": the right answer is not among the choices");const wrong=(s.q.ans+1)%s.q.n;await pg.click('[data-opt="'+wrong+'"]');await pg.click('[data-act="answer"]');await pg.click('[data-opt="'+s.q.ans+'"]');await pg.click('[data-act="answer"]');}
          if(!await pg.evaluate(()=>RUN.fb&&RUN.fb.good&&RUN.fb.done))fail(W[0]+" "+where+": the right answer was not accepted");await pg.click('[data-act="next"]');continue;}
        // a task in the Register
        if(s.fb){await pg.click('[data-act="next"]');continue;}
        if(!s.sol){fail(W[0]+" "+id+" step "+s.i+" has no sol");break;}
        if(await pg.evaluate(()=>{const s=RUN.steps[RUN.i];return R.ev(s.ok,RUN.V,RUN.A)===true;})){fail(W[0]+" "+id+" step "+s.i+" is already done before the learner acts");}
        if(s.show&&!await pg.evaluate(()=>R.show(fillRaw(RUN.steps[RUN.i].show,RUN.V)))&&!/;/.test(s.sol))fail(W[0]+" "+id+" step "+s.i+': "Show me where" finds nothing');
        await helpers();
        const er=await pg.evaluate(()=>{const s=RUN.steps[RUN.i];try{FR().contentWindow.eval("(()=>{const V="+JSON.stringify(RUN.V)+";"+s.sol+"})()");return"";}catch(e){return String(e.message||e);}}).catch(e=>String(e));
        if(!s.auto)await pg.click('[data-act="check"]').catch(()=>{});
        try{await pg.waitForFunction(()=>RUN.fb&&RUN.fb.good,null,{timeout:4000});}catch(e){fail(W[0]+" "+id+" step "+s.i+": not accepted. "+(await pg.evaluate(()=>RUN.fb?RUN.fb.t+" "+RUN.fb.sub:"no feedback"))+(er&&!/not on the screen/.test(er)?" ["+er+"]":""));break;}
        if(await pg.evaluate(()=>RUN.miss>0))fail(W[0]+" "+id+" step "+s.i+": counted a wrong try on the way");
        await pg.click('[data-act="next"]');}
      const res=await pg.evaluate(()=>RUN&&RUN.state==="done"?[RUN.pts,RUN.max,RUN.pc]:null);
      if(!res)fail(W[0]+" "+id+" did not finish");else console.log(W[0],id,"finished",res[0]+"/"+res[1]);
      await overflow(id+" result");}
    await pg.click('header.top [data-go="board"]');await overflow("board after");await pg.close();}
  if(errs.length){bad++;console.log("page errors:",[...new Set(errs)].slice(0,8));}
  await b.close();console.log(bad?bad+" problems":"all lessons replayed");process.exit(bad?1:0);})();
