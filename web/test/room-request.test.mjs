import { test } from 'node:test';
import assert from 'node:assert/strict';
import {roomRequestGate, applyToOriginRoom} from '../src/lib/roomRequest.ts';
function deferred() { let release; const promise = new Promise(r => { release=r; }); return {promise,release}; }
function syntheticRooms() {
  let state={place:'table',sid:'a',turns:[],journal:['saved earlier']};
  let busy=false;
  const gate=roomRequestGate(state.place);
  function enter(place,sid) {
    if (!gate.changeRoom(place)) return;
    busy=false;
    state={...state,place,sid,turns:[]};
  }
  function send(...lines) {
    const origin=state, ctrl=gate.start('speak');
    busy=true;
    const task=(async()=>{
      try {
        for (const line of lines) {
          const text=await line.promise;
          if (!gate.owns(ctrl)) return;
          state=applyToOriginRoom(state,origin,s=>({...s,turns:[...s.turns,text],journal:[...s.journal,text]}));
        }
      } finally {
        if (gate.finish(ctrl)) busy=false;
      }
    })();
    return {task,ctrl};
  }
  return {enter,send,get state(){return state;},get busy(){return busy;}};
}
test('late response and finally after room change cannot append or clear a newer request',async()=>{
  const app=syntheticRooms(), old=deferred(), next=deferred();
  const a=app.send(old);
  app.enter('city:paris','b');
  assert.ok(a.ctrl.signal.aborted);
  const b=app.send(next);
  old.release('late table'); await a.task;
  assert.equal(app.busy,true);
  assert.deepEqual(app.state.journal,['saved earlier']);
  next.release('new city'); await b.task;
  assert.deepEqual(app.state.turns,['new city']);
  assert.deepEqual(app.state.journal,['saved earlier','new city']);
  assert.equal(app.busy,false);
});
test('same room does not cancel; switch between group speakers preserves only accepted history',async()=>{
  const app=syntheticRooms(), first=deferred(), second=deferred();
  const request=app.send(first,second);
  app.enter('table','unused');
  assert.equal(request.ctrl.signal.aborted,false);
  first.release('heard first'); await Promise.resolve();
  app.enter('city:beijing','b');
  second.release('late second'); await request.task;
  assert.deepEqual(app.state.turns,[]);
  assert.deepEqual(app.state.journal,['saved earlier','heard first']);
});
test('queued append is scoped to the original thread even after return to same room',()=>{
  const state={place:'table',sid:'b',journal:['retained']};
  assert.equal(applyToOriginRoom(state,{place:'table',sid:'a'},()=>({journal:['wrong']})),state);
});
