const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const game=fs.readFileSync(process.argv[2]||'index.html','utf8');
const math=game.split('<script>')[1].split('function pencil(')[0];
const {first,followups,read,check,moves,fresh,challenge,samePieces}=vm.runInNewContext(math+';({first,followups,read,check,moves,fresh,challenge,samePieces})');
const bank=[];
for(let a=1;a<9;a++) for(let b=a+1;b<=9;b++)bank.push([a,b]);
let pairs=0,max=0,dot=0,both=0;
for(const [i,[a,b]] of bank.entries()) for(const [c,d] of bank.slice(i+1)){
 const q=[a,b,c,d],r=read(q)
 if(a/b===c/d||a===c||b-a===d-c){assert.equal(typeof r,'string');continue;}
 pairs++;
 assert.equal(r.key,a/b>c/d);assert.equal(r.max,a>c);assert.equal(r.dot,b-a<d-c);
 assert.ok(r.max===r.key||r.dot===r.key);
 if(r.max!==r.key)max++;else if(r.dot!==r.key)dot++;else both++;
}
assert.deepEqual([pairs,both,max,dot],[448,336,56,56])
console.log({pairs,both,max,dot})
for(let d=0;d<=11;d++) if(!d||d>9)assert.equal(read([1,2,3,d]),'proper');
for(const [i,qs] of followups.entries())for(const q of qs){
 const r=read(q);
 assert.equal(typeof r,'object');assert.equal(r.key!==r.max,i===0);assert.equal(r.key!==r.dot,i===1)
}
function quiz(qs){
 assert.equal(qs.length,4);assert.equal(new Set(qs.map(q=>q.join())).size,4)
 let targets=qs.map(q=>{
  const r=read(q)
  assert.equal(typeof r,'object');assert.equal(r.max,r.key);assert.equal(r.dot,r.key);
  const ms=moves(q);assert.ok(ms.length>0)
  return new Set(ms.map(m=>m.who))
 })
 for(let i=0;i<4;i++)for(const w of targets[i]){
  const other=w==='max'?'dot':'max'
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
  assert.equal(['max','dot','both'].includes(w),pass)
  if(pass){
   const expected=(a>c)!==(a/b>c/d)?'max':(b-a<d-c)!==(a/b>c/d)?'dot':'both'
   assert.equal(w,expected)
   if(w==='max') for(const [j,row] of first.entries())if(j!==i)solutions+=moves(row).filter(m=>m.who==='dot').length;
  }
 }
}
assert.equal(count,128);assert.equal(solutions,17);
console.log({count,solutions})
assert.equal(check(first[0],[2,3,3,5]),'max');assert.equal(check(first[1],[2,3,5,7]),'dot')
for(let i=0;i<1000;i++)quiz(fresh())
console.log('Passed 1000 generated quizzes and all six follow-ups.')
const pilot=[[3,5,4,8],[2,4,4,7],[5,9,4,6],[5,8,2,4]];
const seen=[...first,...followups.flat(),...first.flatMap(q=>moves(q).map(m=>m.row))];
for(const [i,q] of pilot.entries()){
 const r=read(q);
 assert.equal(typeof r,'object');
 assert.equal(r.key!==r.max,i%2===0);
 assert.equal(r.key!==r.dot,i%2===1);
 assert.ok(!seen.some(t=>t.join()===q.join()||[t[2],t[3],t[0],t[1]].join()===q.join()),q.join());
}
console.log('Pilot pairs are distinct from the opening quiz, accepted edits and follow-ups.')
// A writer can enter four digits. Independently verify both target pencils
// and every subdivision rendered for a legal comparison.
let arrangements=0,traps=0;
for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)
for(let c=1;c<=9;c++)for(let d=1;d<=9;d++){
 const q=[a,b,c,d];
 const issue=a>=b||c>=d?'proper':a/b===c/d?'equal':a===c?'top':b-a===d-c?'gap':null;
 const key=a/b>c/d;
 for(const [target,pick] of [['max',a>c],['dot',b-a<d-c]]){
  const actual=challenge(q,target,[]);
  assert.equal(actual,issue||(pick!==key?'ready':(a>c)===(b-a<d-c)?'agree':'other'));
  if(actual==='ready')traps++;
 }
 arrangements++;
 if(issue)continue;
 assert.equal(challenge(q,'dot',[[c,d,a,b]]),'repeat');
 const {total,left,right}=samePieces(q);
 let n=1;
 while(n%b||n%d)n++;
 assert.equal(total,n);assert.equal(left*b,a*n);assert.equal(right*d,c*n);
 assert.equal(left>right,key);
}
assert.equal(arrangements,6561);assert.equal(traps,224);
assert.equal(moves([6,8,3,7]).length,0);
assert.equal(challenge([2,5,1,3],'dot',first),'ready');
console.log('Verified all 6,561 entries for both targets, including 224 ordered traps before excluding repeats.')
