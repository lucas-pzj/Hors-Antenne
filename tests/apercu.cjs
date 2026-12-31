'use strict';
const assert=require('node:assert/strict');
const game=require('../apercu/vie.js');
let paths=0;
function play(s){
  if(s.m===12){
    paths++;
    assert.equal(s.coins,30);
    assert.equal(s.history.length,13);
    assert.equal(s.choices.length,12);
    assert.ok(s.logs.at(-1).body.includes(s.choices[0]?'doigt':'chanson'));
    assert.equal(game.next(s),false);
    assert.equal(game.act(s,0),false);
    return;
  }
  assert.equal(game.next(s),false);
  for(const [i] of game.scenes[s.m][2].entries()){
    const branch=JSON.parse(JSON.stringify(s));
    assert.ok(game.decide(branch,i));
    assert.equal(game.decide(branch,i),false);
    assert.ok(game.next(branch));
    play(branch);
  }
}
play(game.create());
assert.equal(paths,6144);
const s=game.create(),other=game.create();
while(s.m<12){
  assert.deepEqual(s.used,{});
  for(const [i,[,min]] of game.actions.entries()){
    if(min>s.m){assert.equal(game.act(s,i),false);continue}
    for(let n=0;n<3;n++)assert.equal(game.act(s,i),true);
    const before=JSON.stringify(s);
    assert.equal(game.act(s,i),false);
    assert.equal(JSON.stringify(s),before);
  }
  assert.ok(game.decide(s,0));
  assert.ok(game.next(s));
  assert.ok(s.values.every(v=>v>=0&&v<=100));
}
assert.deepEqual(other,game.create());
console.log(paths+' parcours validés, compteurs, âges, univers et anniversaire OK');
