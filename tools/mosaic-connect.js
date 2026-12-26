/* Course connection for the Teaching Mosaic. Planning data stays in the existing browser working copy. */
(async()=>{
 if(!window.GC?.data)return;
 await GC.ready;
 const C=GC,E=C.el,B=C.button;
 if(C.work.mosaic){Object.assign(state,C.clone(C.work.mosaic));$('level').value=state.level;render()}
 else{state.level=C.work.config.band;state.active=Math.floor(((C.work.config.initialCycle||1)-1)/3);state.month=((C.work.config.initialCycle||1)-1)%3;$('level').value=state.level;render()}
 const savebar=E('section',null,'course-connection mosaic-savebar');savebar.dataset.courseAdded='';
 const bar=E('div',null,'connect-bar'),msg=E('p','','small save-msg');msg.setAttribute('role','status');
 bar.append(B('Save roadmap to course',async()=>{await C.mutate(x=>x.mosaic=C.clone(state));dirty=false;msg.textContent='Roadmap saved to the working course.';$('status').textContent='Roadmap saved to the working course.'},'primary'),C.link('Teacher Workspace','../workspace.html'));
 savebar.append(bar,msg);$('roadmap-view').after(savebar);
 const panel=E('section',null,'course-connection mosaic-comparison');panel.dataset.courseAdded='';
 const d=E('details');d.append(E('summary','Compare roadmap, prepared materials and planned sessions'));
 d.append(E('p','Counts use planned content, not confirmed learning. Mock exams are counted under Run-through.','small'));
 const cycle=C.select(C.cycleOpts(),String(state.active*3+Math.min(state.month,2)+1)),group=C.select(C.groups().map(g=>[g.id,g.name]),C.groups()[0].id),wrap=E('div',null,'comparison-scroll');
 const selectors=E('div',null,'connect-bar');selectors.append(C.label('Planning cycle',cycle),C.label('Group (planned sessions)',group));d.append(selectors,wrap);panel.append(d);$('matrix').after(panel);
 function calc(){
  wrap.replaceChildren();let n=Number(cycle.value),t=Math.floor((n-1)/3),m=(n-1)%3,road=state.terms[t].checks[m]||{},packs=C.work.packs.filter(p=>p.cycle===n),sessions=C.work.sessions.filter(s=>s.cycle===n&&s.group===group.value),table=E('table'),h=E('tr');
  for(let s of ['Area','Roadmap sessions','Prepared items','Planned sessions'])h.append(E('th',s));table.append(h);
  for(let [k,label] of Object.entries(C.cats)){if(['lab','wheel'].includes(k))continue;let r=E('tr');let target=(road[k]||[]).filter(Boolean).length,prepared=packs.flatMap(C.prepared).filter(x=>x.cat===k).length,planned=sessions.filter(s=>C.lessonCat(s).includes(k)).length;for(let v of [label,target,prepared,planned])r.append(E('td',v));table.append(r)}
  wrap.append(E('p',packs.length+' pack(s) · '+sessions.length+' saved session(s).','small'),table);
 }
 cycle.onchange=calc;group.onchange=calc;$('matrix').addEventListener('change',calc);d.addEventListener('toggle',()=>{if(d.open)calc()});
 for(const id of ['term0','term1','term2','month0','month1','month2','overview'])$(id).addEventListener('click',()=>{cycle.value=String(state.active*3+Math.min(state.month,2)+1);if(d.open)calc()});
 calc();
})();
