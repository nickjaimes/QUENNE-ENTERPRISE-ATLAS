const test=require('node:test'),assert=require('node:assert/strict'),P=require('../dist/privacy.js'),E=require('../dist/coordination.js');
const base=()=>({org:'Demo',tasks:[],agents:[],decisions:[],notes:[],activity:[]});
test('legacy backup without missions is accepted',()=>assert(P.validBackup(base(),E.validMission)));
test('null activity entries and malformed task records are rejected',()=>{assert(!P.validBackup({...base(),activity:[null]},E.validMission));assert(!P.validBackup({...base(),tasks:[{id:'a',title:'A',dept:'sales',status:'Done',priority:{bad:true}}]},E.validMission))});
test('duplicate workflow ids rejected',()=>{const t={id:'same',title:'Work',dept:'sales',status:'Done',priority:'Medium'};assert(!P.validBackup({...base(),tasks:[t,t]},E.validMission))});
test('valid mission preserved but invalid department rejected',()=>{const m=E.newMission('m','Plan','Goal',['finance']);assert(P.validBackup({...base(),missions:[m]},E.validMission));m.departments=['invalid'];assert(!P.validBackup({...base(),missions:[m]},E.validMission))});
test('public app sets restrictive script and connection policy',()=>{const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'../dist/index.html'),'utf8');assert(html.includes("script-src 'self'"));assert(html.includes("connect-src 'none'"));assert(html.indexOf('privacy.js')<html.indexOf('app.js'))});
