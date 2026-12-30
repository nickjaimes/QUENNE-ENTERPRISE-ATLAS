/* Apache-2.0 | Copyright 2026 QUENNE Research Institute */
(function(root){
'use strict';
const MAX_BYTES=5*1024*1024, MAX_RECORDS=5000, MAX_TEXT=200000;
const text=(v,max=MAX_TEXT)=>typeof v==='string'&&v.length<=max;
const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const list=(v,p)=>Array.isArray(v)&&v.length<=MAX_RECORDS&&v.every(p);
const unique=v=>new Set(v.map(r=>r.id)).size===v.length;
const departmentIds=['sales','deals','marketing','customer','operations','finance','intelligence','knowledge'];
const dept=x=>departmentIds.includes(x);
const opt=(v,max=MAX_TEXT)=>v===undefined||text(v,max);
const base=(r,name)=>obj(r)&&text(r.id,200)&&r.id.length>0&&text(r[name],500)&&dept(r.dept)&&opt(r.detail);
function validBackup(s,validMission){
 if(!obj(s)||!text(s.org,500)||!list(s.activity,a=>obj(a)&&text(a.title,500)&&opt(a.detail))||
 !list(s.tasks,r=>base(r,'title')&&['Planned','In progress','Review','Blocked','Done'].includes(r.status)&&['Low','Medium','High','Critical'].includes(r.priority)&&opt(r.owner,500)&&opt(r.due,30))||
 !list(s.agents,r=>base(r,'name')&&text(r.platform,100)&&['Planned','Assigned','Paused'].includes(r.availability))||
 !list(s.decisions,r=>base(r,'title')&&['Pending','Approved','Rejected','Deferred'].includes(r.status))||
 !list(s.notes,r=>base(r,'title')))return false;
 if(s.missions!==undefined&&!list(s.missions,m=>validMission(m)&&text(m.id,200)&&text(m.title,500)&&text(m.objective)&&list(m.departments,dept)&&list(m.taskIds,x=>text(x,200))&&list(m.evidence,e=>text(e.title,500)&&text(e.detail)&&opt(e.at,100))&&list(m.reviews,r=>text(r.summary)&&opt(r.at,100))&&list(m.history,h=>text(h.actor,500)&&text(h.reason)&&opt(h.at,100))))return false;
 return [s.tasks,s.agents,s.decisions,s.notes,s.missions||[]].every(unique);
}
const api={MAX_BYTES,validBackup};
if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasPrivacy=api;
})(globalThis);
