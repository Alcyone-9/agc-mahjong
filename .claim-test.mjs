import {onRequestPost} from './functions/api/room.js';
const store=new Map();
const env={ROOMS:{get:async k=>store.get(k)||null,put:async(k,v)=>store.set(k,v),list:async()=>({keys:[...store.keys()].map(name=>({name}))})}};
async function post(body){const r=await onRequestPost({request:new Request('https://x/api/room',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}),env});return r.json();}
const room='china-table-01-10000-bot-test1234';
let d=await post({room,action:'botGame',name:'Guest',balance:100000});
const me={id:d.playerId,token:d.token};const bots=d.bots;
// force start by waiting? startAt 3s, heartbeat after delay
await new Promise(r=>setTimeout(r,3100));
d=await post({room,...me,action:'heartbeat'});
console.log('phase',d.game.phase,'hand',d.myHand,'missing',d.myMissingSuit);
// discard first tile
d=await post({room,...me,action:'discard',index:0});
console.log('after discard',d.game.phase,d.game.lastDiscard);
// bot pass all
for(const b of bots){d=await post({room,id:b.id,token:b.token,action:'pass'});}
console.log('next',d.game.phase,'turn',d.game.players[d.game.turn].name);
// bot discards, then check my claim actions
const bot=bots[0];
let bd=await post({room,id:bot.id,token:bot.token,action:'heartbeat'});
console.log('bot hand',bd.myHand);
bd=await post({room,id:bot.id,token:bot.token,action:'discard',index:0});
d=await post({room,...me,action:'heartbeat'});
console.log('claim',d.game.phase,d.game.lastDiscard,'myHand',d.myHand,'actions',d.myClaimActions);
