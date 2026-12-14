const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync('grade1-olympiad-math.html','utf8');
const code=html.split('<script>')[1].split('let topicIndex')[0];
const make=vm.runInNewContext(code+fs.readFileSync('fox-stories.js','utf8')+';story');
for(let t=0;t<12;t++)for(let l=0;l<5;l++){
  const seen=new Set();
  for(let j=0;j<300;j++){
    const {question,scene,answer,options,explain,hint}=make(t,l);
    seen.add(question+scene);
    assert.equal(new Set(options).size,4);
    assert(options.includes(answer));
    assert(!/undefined|NaN|null/.test(question+scene+answer+explain+hint));
    const n=Number(answer);
    if(Number.isFinite(n))assert(n>=0&&Number.isInteger(n));
    const count=regex=>(scene.match(regex)||[]).length;
    const nums=(question.match(/\d+/g)||[]).map(Number);
    if(t===0&&l===2)assert.equal(n+count(/<button/g),nums[0]);
    if(t===1)assert.equal(n,nums[0]-nums[1]);
    if(t===4)assert.equal(answer,[...scene.matchAll(/>([^<>]+)<\/button>/gu)][count(/<button/g)%[2,3,3,4,5][l]][1]);
    if(t===6&&l>0)assert.equal(n,l===4?nums[0]%nums[1]:nums[0]/nums[1]);
    if(t===7)assert.equal(n,count(/<path /g));
    if(t===8)assert.equal(n,nums[0]-nums[1]*Number(scene.match(/每杯 (\d+)/)[1])-Number(scene.match(/每個 (\d+)/)[1]));
    if(t===10){
      const possible=options.map(Number).filter(x=>l<2?!nums.includes(x):[...question.matchAll(/比 (\d+) (大|小)/g)].every(([,i,op])=>op==='大'?x>+i:x<+i)&&x!==nums[2]);
      assert.deepEqual([...possible],[n]);
    }
    if(t===11)assert.equal(n,count(/<button/g)-Number(l>=3));
  }
  assert(seen.size>1,[t,l]);
}
console.log('PASS 18000 random stories, 60 station / difficulty combinations');
