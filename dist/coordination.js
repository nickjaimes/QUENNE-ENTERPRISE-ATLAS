/* QUENNE Enterprise Atlas GEN II — deterministic coordination engine */
(function(root){
'use strict';
const clean=s=>String(s??'').trim();
const tokenize=s=>[...new Set(clean(s).toLowerCase().match(/[a-z0-9]{3,}/g)||[])];
const council=[{name:'MUSE',role:'Institutional coordination'},{name:'ChatGPT',role:'Engineering and implementation'},{name:'Gemini',role:'Research and independent evaluation'},{name:'DeepSeek',role:'Reasoning and technical review'}];
function recommend(task,agents,tasks){
 const words=tokenize(task.title+' '+(task.detail||''));
 return agents.filter(a=>a.availability!=='Paused').map(a=>{
  const own=a.dept===task.dept, terms=tokenize(a.name+' '+(a.detail||'')), matches=words.filter(w=>terms.includes(w));
  const open=tasks.filter(t=>t.id!==task.id&&t.owner===a.name&&t.status!=='Done').length;
  const assigned=a.availability==='Assigned';
  const score=(own?60:0)+Math.min(matches.length,5)*6+(assigned?10:0)-Math.min(open,10)*4;
  return {id:a.id,name:a.name,dept:a.dept,score,open,reason:[own?'Same department':'Cross-department role',matches.length?'Keyword overlap: '+matches.join(', '):'No keyword overlap',assigned?'Role assigned':'Role planned',open+' other open tasks'].join(' · ')};
 }).sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name)||a.id.localeCompare(b.id));
}
function newMission(id,title,objective,depts,taskIds=[]){return {id,title:clean(title),objective:clean(objective),departments:[...new Set(depts)],taskIds:[...new Set(taskIds)],stage:'Draft',evidence:[],reviews:[],history:[],createdAt:new Date().toISOString()}}
function addReview(m,review){if(m.stage==='Closed'||m.stage==='Approved')throw Error('Reopen the mission before adding evidence or reviews.');if(!council.some(c=>c.name===review.partner)||!clean(review.summary)||!['Ready','Revise','Blocked'].includes(review.verdict))throw Error('A valid council role, verdict and summary are required.');m.reviews.push({partner:review.partner,verdict:review.verdict,summary:clean(review.summary),source:'Manual entry / not independently verified',at:new Date().toISOString()});return m}
function addEvidence(m,entry){if(['Closed','Approved'].includes(m.stage))throw Error('Reopen mission first.');if(!clean(entry.title)||!clean(entry.detail))throw Error('Evidence title and details are required.');m.evidence.push({title:clean(entry.title),detail:clean(entry.detail),at:new Date().toISOString()});return m}
function gate(m,tasks){const blockers=[];if(!m.evidence.length)blockers.push('Add at least one evidence record.');const latest=new Map();for(const r of m.reviews)latest.set(r.partner,r);if(!latest.size)blockers.push('Record at least one council review.');for(const r of latest.values())if(r.verdict!=='Ready')blockers.push(r.partner+': '+r.verdict);for(const id of m.taskIds){const t=tasks.find(t=>t.id===id);if(!t)blockers.push('Linked workflow is missing: '+id);else if(t.status!=='Done')blockers.push('Incomplete workflow: '+t.title)}return blockers}
function transition(m,next,tasks,actor='',reason=''){const from=m.stage,who=clean(actor),why=clean(reason);if(!who||!why)throw Error('Reviewer or operator name and rationale are required.');const allowed={Draft:['Review'],Review:['Draft','Approved'],Approved:['Review','Closed'],Closed:['Review']};if(!allowed[from]?.includes(next))throw Error('Invalid mission transition.');if(['Approved','Closed'].includes(next)){const blockers=gate(m,tasks);if(blockers.length)throw Error(blockers.join(' '));}m.stage=next;m.history.push({from,to:next,actor:who,reason:why,at:new Date().toISOString()});return m}
function packet(m,tasks){return {schema:'quenne.atlas.quin.manual-handoff.v1',createdAt:new Date().toISOString(),mission:{id:m.id,title:m.title,objective:m.objective,departments:m.departments,stage:m.stage},workflows:tasks.filter(t=>m.taskIds.includes(t.id)).map(t=>({id:t.id,title:t.title,dept:t.dept,owner:t.owner,status:t.status,detail:t.detail})),evidence:m.evidence,reviews:m.reviews,requestedResponses:council.map(c=>({partner:c.name,role:c.role,requested:'Independent review with Ready / Revise / Blocked verdict and supporting rationale'})),notice:'Manual transfer only. No live QUIN connection or automatic messaging. Review contents before sharing.'}}
function validMission(m){return !!(m&&typeof m.id==='string'&&typeof m.title==='string'&&typeof m.objective==='string'&&['Draft','Review','Approved','Closed'].includes(m.stage)&&Array.isArray(m.departments)&&m.departments.every(x=>typeof x==='string')&&Array.isArray(m.taskIds)&&m.taskIds.every(x=>typeof x==='string')&&Array.isArray(m.evidence)&&m.evidence.every(e=>e&&typeof e.title==='string'&&typeof e.detail==='string')&&Array.isArray(m.reviews)&&m.reviews.every(r=>r&&council.some(c=>c.name===r.partner)&&['Ready','Revise','Blocked'].includes(r.verdict)&&typeof r.summary==='string')&&Array.isArray(m.history)&&m.history.every(h=>h&&typeof h.from==='string'&&typeof h.to==='string'&&typeof h.actor==='string'&&typeof h.reason==='string'))}
const api={council,recommend,newMission,addReview,addEvidence,gate,transition,packet,validMission};
if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasCoordination=api;
})(globalThis);
