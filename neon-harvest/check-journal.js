// Checks patch-journal.json before it goes live. Run: node check-journal.js
const fs=require("fs"), path=require("path"), bad=[];
const j=JSON.parse(fs.readFileSync(path.join(__dirname,"patch-journal.json"),"utf8")), ids=new Set();
if(j.v!==1||!Array.isArray(j.entries)||!j.entries.length) bad.push("needs v:1 and a non-empty entries list");
if((j.entries||[]).length>40) bad.push("keep at most 40 entries (drop the oldest)");
(j.entries||[]).forEach((e,i)=>{ const at=`entry ${i} (${e&&e.id})`, S=(k,n)=>{ if(typeof e[k]!=="string"||!e[k].trim()||e[k].length>n) bad.push(`${at}: ${k} missing or over ${n} characters`); };
  if(!/^[a-z0-9-]{3,40}$/.test(e.id||"")) bad.push(`${at}: id must be 3-40 of a-z 0-9 -`); if(ids.has(e.id)) bad.push(`${at}: id used twice`); ids.add(e.id);
  if(!/^\d{4}-\d\d-\d\d$/.test(e.date||"")||isNaN(new Date(e.date))) bad.push(`${at}: date must be YYYY-MM-DD`); S("title",60); S("text",900);
  if(!Array.isArray(e.say)||e.say.length<1||e.say.length>4||e.say.some(s=>typeof s!=="string"||!s.trim()||s.length>220)) bad.push(`${at}: say needs 1-4 lines, each 220 characters or less`);
  if(/https?:|www\.|@\w|[<>]/.test(JSON.stringify([e.title,e.text,e.say]))) bad.push(`${at}: no links, @names or HTML`);
  if(i&&j.entries[i-1].date<e.date) bad.push(`${at}: newest entries go first`); });
if(bad.length){ console.error(bad.join("\n")); process.exit(1); } console.log(`Journal OK: ${j.entries.length} entries, newest ${j.entries[0].date}`);
