(function(){window.WB=window.D30P||{};window.WB_MAP={1:[0,1,1,2,2,3],2:[0,1,2,3],3:[0,1,2,3],4:[0,1,2,3],5:[0,1,2,3],6:[0,1,2,3],7:[0,1,2,3,4],8:[0,0,1,2,3,3,4],9:[0,0,1,2,3,4,4,4],10:[0,0,1,2,3,4,5,5,5],11:[0,0,0,1,2,3],12:[1,0,1,2,2,3],13:[0,0,1,1,2],14:[1,0,1,2,2,3],15:[0,0,1,1,2,3],16:[0,0,1,2,2,3],17:[0,0,1,2,3],18:[0,1,2,2,3],19:[0,0,1,1,3],20:[0,1,3],21:[0,2,2,1,3],22:[0,0,0,2,3],23:[0,0,0,1,1,3],24:[1,1,2,3,3],25:[1,1,0,2,2,3,3]};
function applyBrief(d){var b=window.WB[d.n];if(d.briefed||!b)return;d.briefed=true;var SIM=window.SIM,id='bf'+d.n,L=['The picture','Why it matters','What to keep in mind'];
 var map=(window.WB_MAP||{})[d.n];
 d.steps.forEach(function(s,i){s.aud=i+1;var k=map?map[i]:Math.min(b.plan.length-1,Math.floor(i*b.plan.length/d.steps.length));var p=b.plan[k];if(p){s.whyT=p[0];s.why=p[1]}});
 SIM.screens[id+'a']={kind:'web:notes',app:'Before you start',heading:(window.dlabel?dlabel(d.n):'Day '+d.n)+': what today is about',when:'Read this first',static:b.what.map(function(t,i){return [L[i]||'Background',t]})};
 var terms=(b.terms||[]).slice(0,5);
 SIM.screens[id+'b']={kind:'web:notes',app:'Before you start',heading:'Words you will hear today',when:'Key terms',static:terms.map(function(t){return [t[0],t[1]]})};
 SIM.screens[id+'c']={kind:'web:notes',app:'Before you start',heading:'Mistakes to avoid, and how you know you are done',when:'Last check',static:(b.watch||[]).map(function(t,i){return ['Avoid '+(i+1),t]}).concat((b.proof||[]).map(function(t,i){return ['Done when '+(i+1),t]}))};
 var acts=[];
 b.what.forEach(function(t,i){var a={hl:['s'+i],say:t};if(i===0){a.go=id+'a';}acts.push(a)});
 terms.forEach(function(t,i){var a={hl:['s'+i],say:t[0]+'. '+t[1]};if(i===0){a.go=id+'b';a.say='First, the words you will hear today. '+a.say}acts.push(a)});
 (b.watch||[]).forEach(function(t,i){var a={hl:['s'+i],say:t};if(i===0){a.go=id+'c';a.say='Now the mistakes to avoid. '+a.say}acts.push(a)});
 (b.proof||[]).forEach(function(t,i){acts.push({hl:['s'+((b.watch||[]).length+i)],say:(i===0?'You know you are finished when: ':'')+t})});
 d.steps.unshift({aud:0,title:'Before you start: the background',do:'Read or listen to the background first. Pause anywhere to take notes. Nothing to do on the system yet.',acts:acts});}
window.applyBrief=applyBrief;})();