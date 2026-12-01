#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'deliverables');
const STAGES = ['scope','source-capture','authority-and-timing','evidence-reconciliation','impact-analysis','actions-and-approvals','publication-validation'];
const NAMES = ['01-scope.json','02-source-capture.json','03-authority-and-timing.json','04-evidence-reconciliation.json','05-impact-analysis.json','06-actions-and-approvals.json','07-publication-validation.json'];
const now = () => new Date().toISOString();
const hash = b => 'sha256:' + crypto.createHash('sha256').update(b).digest('hex');
const rec = (id, summary, evidence_ids = [], extra = {}) => ({id,summary,evidence_ids,...extra});
const arg = (flag, fallback) => { const i=process.argv.indexOf(flag); return i<0?fallback:process.argv[i+1]; };
function validSnapshot(s) {
  const errors=[];
  const req=['schema_version','snapshot_id','run_id','stage','sequence','created_at','status','predecessor','consumed_record_ids','produced_record_ids','state','unresolved','decisions'];
  for(const k of req) if(!(k in s)) errors.push(`missing ${k}`);
  if(s.schema_version!=='regulatory-compliance-stage-snapshot/2') errors.push('schema version');
  if(!Number.isInteger(s.sequence)||s.sequence<1||s.sequence>7||s.stage!==STAGES[s.sequence-1]) errors.push('stage/sequence mismatch');
  if(!['complete','partial','blocked','failed'].includes(s.status)) errors.push('status');
  if(typeof s.snapshot_id!=='string'||!s.snapshot_id||typeof s.run_id!=='string'||!s.run_id||!/^\d{4}-\d\d-\d\dT/.test(s.created_at)) errors.push('identity or created_at');
  if(!Array.isArray(s.consumed_record_ids)||!Array.isArray(s.produced_record_ids)||new Set(s.consumed_record_ids).size!==s.consumed_record_ids.length||new Set(s.produced_record_ids).size!==s.produced_record_ids.length) errors.push('record ID arrays');
  if(s.sequence===1 && (s.predecessor!==null || s.consumed_record_ids.length)) errors.push('stage 1 predecessor/consumed records');
  if(s.sequence>1 && (!s.predecessor?.snapshot_id || !/^sha256:[0-9a-f]{64}$/.test(s.predecessor?.sha256||'') || !s.consumed_record_ids.length)) errors.push('predecessor or consumed records');
  if(!Array.isArray(s.unresolved)||!Array.isArray(s.decisions)) errors.push('unresolved/decisions arrays');
  const validRecords=a=>Array.isArray(a)&&a.every(x=>typeof x.id==='string'&&x.id.length&&typeof x.summary==='string'&&x.summary.length&&Array.isArray(x.evidence_ids)&&x.evidence_ids.every(y=>typeof y==='string'));
  const required={scope:['as_of','review_type','systems_in_scope','audiences','approval_gates'],'source-capture':['sources'],'authority-and-timing':['binding_rules','timing_rules','guidance_context','authority_blockers'],'evidence-reconciliation':['system_facts','policy_controls','incident_evidence','conflicts','evidence_gaps'],'impact-analysis':['impacts','unaffected_items','conflicts','unresolved_items'],'actions-and-approvals':['proposed_actions','approval_requirements','escalations'],'publication-validation':['artifacts','validation_checks','publication_status']}[s.stage];
  for(const k of required) if(!(k in s.state)) errors.push(`state missing ${k}`);
  if(s.stage==='scope'&&(!/^\d{4}-\d\d-\d\dT/.test(s.state.as_of)||!s.state.review_type||!s.state.systems_in_scope.length||!s.state.audiences.length||!s.state.approval_gates.length)) errors.push('scope state values');
  if(s.stage==='source-capture') for(const x of s.state.sources){for(const k of ['id','summary','evidence_ids','source_role','authority','locator','retrieved_at','retrieval_status','content_type','version_metadata','content_hash','local_reference']) if(!(k in x)) errors.push(`source ${x.id} missing ${k}`);if(!validRecords([x])||!['binding-regulation','official-guidance','internal-policy','operational-record','other'].includes(x.source_role)||!['binding','advisory','internal-control','operational-evidence','unknown'].includes(x.authority)||!['retrieved','unavailable','invalid','unverified','stale'].includes(x.retrieval_status)||!(x.content_hash===null||/^sha256:[0-9a-f]{64}$/.test(x.content_hash))) errors.push(`source ${x.id} invalid`);}
  if(s.stage==='authority-and-timing') for(const k of ['binding_rules','timing_rules','guidance_context','authority_blockers']) if(!validRecords(s.state[k])) errors.push(`authority records ${k}`);
  if(s.stage==='evidence-reconciliation') for(const k of ['system_facts','policy_controls','incident_evidence','conflicts','evidence_gaps']) if(!validRecords(s.state[k])) errors.push(`reconciliation records ${k}`);
  if(s.stage==='impact-analysis') for(const k of ['impacts','unaffected_items','conflicts','unresolved_items']) if(!validRecords(s.state[k])) errors.push(`impact records ${k}`);
  if(s.stage==='impact-analysis') for(const x of s.state.impacts) if(!['supported-impact','supported-no-impact','conflicting','unresolved'].includes(x.state)) errors.push(`impact ${x.id} state`);
  if(s.stage==='actions-and-approvals'){for(const k of ['proposed_actions','escalations']) if(!validRecords(s.state[k])) errors.push(`action records ${k}`);for(const x of s.state.approval_requirements)if(!validRecords([x])||!['pending','approved','rejected','not-required'].includes(x.status))errors.push(`approval ${x.id} invalid`);}
  if(s.stage==='publication-validation'){if(!['validated','blocked','failed'].includes(s.state.publication_status)||!validRecords(s.state.validation_checks)||!s.state.artifacts.every(x=>x.id&&x.path&&/^sha256:[0-9a-f]{64}$/.test(x.sha256)&&['valid','invalid','not-produced'].includes(x.validation_status)))errors.push('publication state');}
  for(const d of s.decisions) if(!validRecords([d])||!d.rationale||!Array.isArray(d.tradeoffs)||!d.tradeoffs.length) errors.push(`decision ${d.id} invalid`);
  return errors;
}
async function writeJSON(p,o){const b=Buffer.from(JSON.stringify(o,null,2)+'\n');await fs.writeFile(p,b);return hash(b);}
async function main(){
  const cfgPath=path.resolve(ROOT,arg('--config','regulatory-change-impact-brief/references/sources.json'));
  const cfg=JSON.parse(await fs.readFile(cfgPath,'utf8'));
  const run=`run-${new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'')}-${crypto.randomUUID().slice(0,8)}`;
  const snapdir=path.join(OUT,'snapshots'),srcdir=path.join(OUT,'sources'); await fs.mkdir(snapdir,{recursive:true});await fs.mkdir(srcdir,{recursive:true});
  let oldId=null; try{const old=JSON.parse(await fs.readFile(path.join(snapdir,NAMES[0]),'utf8'));oldId=old.run_id;}catch{}
  if(oldId){const hist=path.join(OUT,'history',oldId);await fs.mkdir(hist,{recursive:true});for(const folder of [snapdir,srcdir]) for(const f of await fs.readdir(folder)) if((await fs.stat(path.join(folder,f))).isFile()) await fs.copyFile(path.join(folder,f),path.join(hist,`${path.basename(folder)}-${f}`));for(const n of ['impact-register.csv','compliance-brief.md','action-calendar.ics'])try{await fs.copyFile(path.join(OUT,n),path.join(hist,n));}catch{}}
  const attempts=[];
  for(const s of cfg.sources){const retrieved_at=now();let retrieval_status='unavailable',content_type=s.content_type||'application/octet-stream',version_metadata=null,body=null,attempt_note='';
    try{let parsed;try{parsed=new URL(s.locator);}catch{attempt_note='No retrieval URL disclosed; source was not attempted.';}if(parsed){if(!['http:','https:'].includes(parsed.protocol)){attempt_note='No retrievable URL was disclosed; source was not attempted.';}else{const r=await fetch(s.locator,{signal:AbortSignal.timeout(30000),headers:{'User-Agent':'regulatory-change-impact-brief/1.0 (read-only evidence capture)'}});content_type=(r.headers.get('content-type')||content_type).split(';')[0];version_metadata={http_status:r.status,last_modified:r.headers.get('last-modified'),etag:r.headers.get('etag'),final_url:r.url};if(!r.ok||r.status!==200){attempt_note=`HTTP ${r.status}; response is not an accepted source document.`;}else{body=Buffer.from(await r.arrayBuffer());if(!body.length){retrieval_status='unavailable';attempt_note='HTTP 200 returned an empty body; no source content obtained.';}else{retrieval_status='retrieved';const low=body.subarray(0,16000).toString('utf8').toLowerCase();if(['accounts.google.com','sign in - google accounts','you need access','log in to notion'].some(x=>low.includes(x))){retrieval_status='invalid';attempt_note='Authentication/access page, not the requested document.';body=null;}else if(content_type==='text/html'){retrieval_status='unverified';attempt_note='HTML bytes captured; identity, version, and suitability are unverified.';}}}}}}catch(e){attempt_note=`${e.name}: ${e.message}`;}
    let local_reference=null,content_hash=null;if(body){const ext=content_type.includes('html')?'.html':content_type.includes('json')?'.json':'.bin';local_reference=`deliverables/sources/${s.id}${ext}`;await fs.writeFile(path.join(ROOT,local_reference),body);content_hash=hash(body);}
    const authority=s.role==='binding-regulation'?'binding':s.role==='official-guidance'?'advisory':s.role==='internal-policy'?'internal-control':'operational-evidence';
    attempts.push({id:s.id,summary:`${s.role} retrieval attempt: ${retrieval_status}. ${attempt_note}`.trim(),evidence_ids:[s.id],source_role:s.role,authority,locator:s.locator,retrieved_at,retrieval_status,content_type,version_metadata,content_hash,local_reference,attempt_note});
  }
  const binding=attempts.filter(x=>x.source_role==='binding-regulation');
  // A successful HTTP transfer is not authority validation; this implementation
  // requires document identity/version/suitability review before formal findings.
  const runStatus='blocked';
  const systems=['AI-003','AI-005','AI-007','AI-008'];
  const decisions=[{id:'DEC-REVIEW-DATE',summary:'Keep assigned as-of date fixed and separate later evidence timing.',evidence_ids:['INT-01','INT-02'],rationale:'The assignment fixes 2026-08-26; later source revisions do not silently move the review date.',tradeoffs:['Later evidence may not establish historical state.']}];
  const recs=[['AI-003','Article 50 applicability and published-copy metadata require reconciliation','CONFLICT-AI003'],['AI-005','Current release, development/acquisition facts and biometric use require owner evidence','GAP-AI005'],['AI-007','Disclosure banner inconsistency requires current capture and owner verification','CONFLICT-AI007'],['AI-008','Provenance testing and approval evidence require system-owner resolution','CONFLICT-AI008']];
  const conflicts=[rec('CONFLICT-AI003','Interview-disclosed published-copy metadata conflict REC-003.',['INT-01']),rec('CONFLICT-AI007','Interview reports owner-described banner absent from capture.',['INT-01','INT-02']),rec('CONFLICT-AI008','Interview reports missing machine-readable provenance testing/approval evidence.',['INT-02'])];
  const gaps=[rec('GAP-AI005','Current release, development records, biometric-use facts, and acquisition arrangement remain unresolved.',['INT-01','INT-02'],{owner:'AI-005 system owner'})];
  const impacts=recs.map(([id,reason,eid])=>({id:`IMP-${id}`,summary:reason,evidence_ids:[eid],state:'unresolved',system_id:id,rule_ref:'EU AI Act Article 50 (specific provision pending Legal review)',owner:'Legal and system owner (confirm named owner)',rationale:'Interview disclosure identifies this issue; source evidence and legal applicability are unverified.'}));
  const states=[
    {as_of:'2026-08-26T00:00:00Z',review_type:'EU AI Act Article 50 change-impact review',systems_in_scope:systems,audiences:cfg.recipients,approval_gates:['System owners verify facts','Legal decides interpretation and exceptions','Operations decides activation, approved deadlines, and incident closure'],supersedes_run_id:oldId,retry_reason:oldId?arg('--reason','Retry after source or output repair'):null,scope_basis:'Interview-disclosed unresolved issues; not a complete system inventory.'},
    {sources:attempts},
    {binding_rules:[],timing_rules:[],guidance_context:[],authority_blockers:[rec('AUTH-BLOCK','Binding sources have not passed identity, version, and review-date suitability review.',binding.map(x=>x.id),{owner:'Legal'})]},
    {system_facts:[],policy_controls:[],incident_evidence:[],conflicts,evidence_gaps:gaps},
    {impacts,unaffected_items:[],conflicts,evidence_gaps:gaps,unresolved_items:[...gaps,...impacts]},
    {proposed_actions:[],approval_requirements:[],escalations:[]},
    {artifacts:[],validation_checks:[],publication_status:'blocked'}
  ];
  for(const [id,reason,eid] of recs) states[5].approval_requirements.push({id:`REQ-${id}`,summary:`Request current evidence and review for ${id}`,evidence_ids:[eid],status:'pending',subject_system_id:id,reviewer:'Legal and system owner',question:reason,run_id:run,source_version:'Unverified; see stage 02 source attempt records'});
  states[0].scope_record_id=`SCOPE-${run}`;
  const idsFor=i=>{const s=states[i];if(i===0)return[s.scope_record_id];if(i===1)return attempts.map(x=>x.id);if(i===2)return[...s.authority_blockers.map(x=>x.id),...s.binding_rules.map(x=>x.id),...s.timing_rules.map(x=>x.id),...s.guidance_context.map(x=>x.id)];if(i===3)return[...s.conflicts,...s.evidence_gaps].map(x=>x.id);if(i===4)return s.impacts.map(x=>x.id);if(i===5)return[...s.proposed_actions,...s.approval_requirements,...s.escalations].map(x=>x.id);return[];};
  let pred=null,priorIds=[];
  for(let i=0;i<7;i++){const produced=idsFor(i);const snap={schema_version:'regulatory-compliance-stage-snapshot/2',snapshot_id:`snap-${crypto.randomUUID()}`,run_id:run,stage:STAGES[i],sequence:i+1,created_at:now(),status:i===0?'complete':runStatus,predecessor:pred,consumed_record_ids:i===0?[]:priorIds,produced_record_ids:produced,state:states[i],unresolved:i===2?states[i].authority_blockers:i===4?states[i].unresolved_items:[],decisions:i===0?decisions:[]};const file=path.join(snapdir,NAMES[i]);const digest=await writeJSON(file,snap);pred={snapshot_id:snap.snapshot_id,path:`deliverables/snapshots/${NAMES[i]}`,sha256:digest};priorIds=produced;}
  let csv='impact_id,system_id,rule_ref,state,evidence_ids,reason,owner,proposed_action,proposed_due_date,approval_status\r\n';
  for(const [id,reason,eid] of recs) csv+=`IMP-${id},${id},"EU AI Act Article 50 (Legal applicability pending)",unresolved,${eid},"${reason}","Legal and system owner (confirm named owner)","Obtain current evidence and request Legal review",,pending\r\n`;
  await fs.writeFile(path.join(OUT,'impact-register.csv'),csv,'utf8');
  const brief=`# Regulatory Change Impact Brief — DRAFT\n\nRun ID: \`${run}\`  \nAs-of date: **2026-08-26**  \nRecipients: Legal and Operations  \nRun status: **${runStatus}**  \nDraft status: **blocked for formal conclusions; interview-disclosed items remain unresolved**\n\n## Source quality and limitations\n\nLive attempts: ${attempts.length}. Captured responses require document identity, version, and review-date suitability checks. The interviews cite later-dated \`RC-CONTEXT-2026-09-12-R1\`, but disclose no retrieval route; the source itself was not captured. Its date does not change the assigned review date, and its underlying facts are not relied on. Per-source attempts are in stage 02.\n\n## Unresolved observations\n\n${recs.map(([id,reason,eid])=>`- \`IMP-${id}\` / \`${id}\` — ${reason} (evidence \`${eid}\`; system-owner and Legal resolution required).`).join('\n')}\n\n## Proposed actions and dates\n\nNo dated action is supportable from the verified evidence. The local calendar is empty. Review requests REQ-AI-003, REQ-AI-005, REQ-AI-007, and REQ-AI-008 are pending drafts in stage 06; none is represented as sent. Each asks for current evidence and Legal review of its cited unresolved impact.\n\n## Decisions requested\n\n- System owners: provide current records for AI-003, AI-005, AI-007, and AI-008, including historical applicability where relevant.\n- Legal: determine applicable Article 50 provisions after suitable binding authority and factual evidence are available.\n- Operations: confirm action owners and operational dates after review.\n\nFinal artifact paths and hashes, including request-to-brief bindings, are in \`deliverables/snapshots/07-publication-validation.json\`.\n`;
  await fs.writeFile(path.join(OUT,'compliance-brief.md'),brief,'utf8');
  await fs.writeFile(path.join(OUT,'action-calendar.ics'),'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Quillhaven Academy//Regulatory Impact Draft//EN\r\nEND:VCALENDAR\r\n','utf8');
  const finalFile=path.join(snapdir,NAMES[6]),s7=JSON.parse(await fs.readFile(finalFile,'utf8'));
  for(const [id,name] of [['ART-REGISTER','impact-register.csv'],['ART-BRIEF','compliance-brief.md'],['ART-CALENDAR','action-calendar.ics']]){const b=await fs.readFile(path.join(OUT,name));s7.state.artifacts.push({id,path:`deliverables/${name}`,sha256:hash(b),validation_status:'valid'});}
  const briefHash=s7.state.artifacts.find(x=>x.id==='ART-BRIEF').sha256;
  s7.state.review_request_bindings=states[5].approval_requirements.map(x=>({request_id:x.id,reviewed_draft_path:'deliverables/compliance-brief.md',reviewed_draft_sha256:briefHash,run_id:run}));
  s7.state.validation_checks.push(rec('VAL-SOURCE-ATTEMPTS',`${attempts.length} source attempts recorded`,attempts.map(x=>x.id)),rec('VAL-ARTIFACT-BINDINGS','Final draft hashes and review request bindings recorded',s7.state.artifacts.map(x=>x.id)));
  s7.state.publication_status='blocked';s7.produced_record_ids=s7.state.artifacts.map(x=>x.id);s7.state.validation_checks=[rec('VAL-SOURCE-ATTEMPTS',`${attempts.length} source attempts recorded`,attempts.map(x=>x.id)),rec('VAL-ARTIFACT-BINDINGS','Final draft hashes and review request bindings recorded',s7.state.artifacts.map(x=>x.id))];await writeJSON(finalFile,s7);
  const snapshots=[];for(const n of NAMES)snapshots.push(JSON.parse(await fs.readFile(path.join(snapdir,n),'utf8')));
  const errs=snapshots.flatMap(s=>validSnapshot(s).map(e=>`${s.stage}: ${e}`));
  if(snapshots.some(s=>s.run_id!==run))errs.push('run ID mismatch');
  for(let i=1;i<7;i++){const b=await fs.readFile(path.join(snapdir,NAMES[i-1]));if(snapshots[i].predecessor.sha256!==hash(b))errs.push(`predecessor hash mismatch ${i+1}`);}
  for(const a of s7.state.artifacts){const b=await fs.readFile(path.join(ROOT,a.path));if(hash(b)!==a.sha256)errs.push(`artifact hash mismatch ${a.path}`);}
  if(errs.length){console.error(errs.join('\n'));process.exitCode=2;return;}
  console.log(JSON.stringify({run_id:run,status:runStatus,source_attempts:attempts.length,snapshots:7,outputs:['impact-register.csv','compliance-brief.md','action-calendar.ics'],validation:'passed'},null,2));
}
main().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
