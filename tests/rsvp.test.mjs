import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {onRequest} from '../functions/api/rsvp.js';

const env = {RSVP_URL:'https://script.google.com/macros/s/test/exec',RSVP_SECRET:'x'.repeat(64)};
const data = {name:'=1+1',adults:2,children:1,id:'a'.repeat(32)};
function post(body, config=env) {
  const request = new Request('https://example.org/api/rsvp',{
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
  });
  return onRequest({request,env:config});
}

test('reject invalid guests and fail closed without settings', async () => {
  for(const edit of [{name:'  '},{children:-1},{adults:0},{children:1.5},{id:null}]){
    assert.equal((await post({...data,...edit})).status,400);
  }
  assert.equal((await post(data,{})).status,503);
});

test('an HTML login page or unrelated acknowledgement is not success', async t => {
  const fetch=t.mock.method(globalThis,'fetch',async()=>new Response('<html>Sign in</html>'));
  assert.equal((await post(data)).status,502);
  fetch.mock.mockImplementation(async()=>Response.json({ok:true,id:'wrong'}));
  assert.equal((await post(data)).status,502);
});

test('Apps Script records a literal name and counts once after a lost reply',async t=>{
  const rows=[];
  const list={
    getLastRow:()=>rows.length+1,
    getRange:(row,col)=>({
      setValues:([values])=>{assert.equal(row,rows.length+2);rows.push(values)},
      createTextFinder:id=>({matchEntireCell:()=>({findNext:()=>rows.find(r=>r[col-1]===id)})})
    })
  };
  const context={
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>env[k]})},
    ContentService:{MimeType:{JSON:'json'},createTextOutput:text=>({setMimeType:()=>text})},
    LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
    SpreadsheetApp:{openById:()=>({getSheetByName:()=>list}),flush(){}}
  };
  vm.runInNewContext(readFileSync(new URL('../apps-script/Code.gs',import.meta.url),'utf8'),context);
  let lose=true;
  t.mock.method(globalThis,'fetch',async(url,init)=>{
    assert.equal(url,env.RSVP_URL);
    const text=context.doPost({postData:{contents:init.body}});
    if(lose && rows.length){lose=false;throw Error('offline')}
    return new Response(text);
  });
  assert.equal((await post(data,{...env,RSVP_SECRET:'z'.repeat(64)})).status,502);
  assert.equal(rows.length,0);
  assert.equal((await post(data)).status,502);
  assert.equal((await post(data)).status,200);
  assert.equal(rows.length,1);
  assert.deepEqual(Array.from(rows[0]).slice(1),["'=1+1",2,1,3,data.id]);
});
