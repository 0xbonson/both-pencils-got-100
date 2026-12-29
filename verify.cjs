const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const game=fs.readFileSync(process.argv[2]||'index.html','utf8');
const math=game.split('<script>')[1].split('function pencil(')[0];
const {first,followups,read,check,moves,fresh}=vm.runInNewContext(math+';({first,followups,read,check,moves,fresh})');
const bank=[];
for(let a=1;a<9;a++) for(let b=a+1;b<=9;b++)bank.push([a,b]);
let pairs=0,pip=0,dot=0,both=0;
for(const [i,[a,b]] of bank.entries()) for(const [c,d] of bank.slice(i+1)){
 const q=[a,b,c,d],r=read(q)
 if(a/b===c/d||a===c||b-a===d-c){assert.equal(typeof r,'string');continue;}
 pairs++;
 assert.equal(r.key,a/b>c/d);assert.equal(r.pip,a>c);assert.equal(r.dot,b-a<d-c);
 assert.ok(r.pip===r.key||r.dot===r.key);
 if(r.pip!==r.key)pip++;else if(r.dot!==r.key)dot++;else both++;
}
assert.deepEqual([pairs,both,pip,dot],[448,336,56,56])
console.log({pairs,both,pip,dot})
for(let d=0;d<=11;d++) if(!d||d>9)assert.equal(read([1,2,3,d]),'proper');
for(const [i,qs] of followups.entries())for(const q of qs){
 const r=read(q);
 assert.equal(typeof r,'object');assert.equal(r.key!==r.pip,i===0);assert.equal(r.key!==r.dot,i===1)
}
function quiz(qs){
 assert.equal(qs.length,4);assert.equal(new Set(qs.map(q=>q.join())).size,4)
 let targets=qs.map(q=>{
  const r=read(q)
  assert.equal(typeof r,'object');assert.equal(r.pip,r.key);assert.equal(r.dot,r.key);
  const ms=moves(q);assert.ok(ms.length>0)
  return new Set(ms.map(m=>m.who))
 })
 for(let i=0;i<4;i++)for(const w of targets[i]){
  const other=w==='pip'?'dot':'pip'
  assert.ok(targets.some((s,j)=>j!==i&&s.has(other)))
 }
}
quiz(first)
let count=0,solutions=0
for(const [i,q] of first.entries()){
 for(let x=0;x<4;x++)for(let n=1;n<=9;n++){
  if(q[x]===n)continue;
  count++;let edit=q.slice();edit[x]=n;
  const [a,b,c,d]=edit,pass=a<b&&c<d&&a!==c&&b-a!==d-c&&a/b!==c/d&&(a/b>c/d)===read(q).key;
  const w=check(q,edit)
  assert.equal(['pip','dot','both'].includes(w),pass)
  if(pass){
   const expected=(a>c)!==(a/b>c/d)?'pip':(b-a<d-c)!==(a/b>c/d)?'dot':'both'
   assert.equal(w,expected)
   if(w==='pip') for(const [j,row] of first.entries())if(j!==i)solutions+=moves(row).filter(m=>m.who==='dot').length;
  }
 }
}
assert.equal(count,128);assert.equal(solutions,17);
console.log({count,solutions})
assert.equal(check(first[0],[2,3,3,5]),'pip');assert.equal(check(first[1],[2,3,5,7]),'dot')
for(let i=0;i<1000;i++)quiz(fresh())
console.log('Passed 1000 generated quizzes and all six follow-ups.')
const pilot=[[3,5,4,8],[2,4,4,7],[5,9,4,6],[5,8,2,4]];
const seen=[...first,...followups.flat(),...first.flatMap(q=>moves(q).map(m=>m.row))];
for(const [i,q] of pilot.entries()){
 const r=read(q);
 assert.equal(typeof r,'object');
 assert.equal(r.key!==r.pip,i%2===0);
 assert.equal(r.key!==r.dot,i%2===1);
 assert.ok(!seen.some(t=>t.join()===q.join()||[t[2],t[3],t[0],t[1]].join()===q.join()),q.join());
}
console.log('Pilot pairs are distinct from the opening quiz, accepted edits and follow-ups.')
