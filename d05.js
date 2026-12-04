(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var day={n:5,title:'Prep: evidence output and gate',
screens:{
 g1:{kind:'web:notes',app:'Workpaper template',when:'Firefighter review',heading:'Top of the workpaper',areas:[{id:'a1',label:'Source',h:30},{id:'a2',label:'Population',h:30},{id:'a3',label:'What I tested, and how',h:50}]},
 g2:{kind:'xl:sheet',file:'FF_Review_Workpaper',tab:'Data',cols:['Session','User','Reason code','Reviewed','Exception'],rows:[['S-01','A.Rao','Job failure','Yes',''],['S-02','M.Iyer','Other','Yes','No comment'],['S-03','T.Ellis','Job failure','No','Not reviewed'],['S-04','J.Park','Lock','Yes','']],bad:['E3','E4','D4'],stat:'2 exceptions of 4 sessions'},
 g3:{kind:'web:notes',app:'Finding',when:'Five parts',heading:'Five part finding',areas:[{id:'c',label:'Condition: what I found',h:36},{id:'k',label:'Criteria: what should be',h:36},{id:'u',label:'Cause',h:30},{id:'e',label:'Effect',h:30},{id:'r',label:'Recommendation',h:36}]},
 g4:{kind:'web:talk',app:'Gate',heading:'Ready for the gate review',when:'Tell your instructor'}
},
pops:{},
steps:[
{title:'Fill in the workpaper',do:'Use the workpaper template. Fill in the source, the population, what you tested and how.',acts:[{go:'g1',say:'Day five. Present your evidence the way a reviewer expects. Start with the template.'},
 {type:{f:'a1',s:'Emergency access log, extracted 04.12.2026, request AC-05'},say:'The source: where the data came from.'},
 {type:{f:'a2',s:'All 4 sessions in the period.'},say:'The population: everything the control applies to.'},
 {type:{f:'a3',s:'Checked that each session has a reason and was reviewed by the controller.'},say:'What you tested, and how, so someone else could repeat it.'}]},
{title:'One exception per line',do:'Record each exception on its own line with the evidence that shows it: the row or record, and where it came from.',acts:[{go:'g2',say:'Now record each exception, one per line.'},
 {hl:['E3'],say:'Session two: the reason code was other, with no comment.'},
 {hl:['E4','D4'],say:'Session three was never reviewed.'},
 {say:'Each exception names the row, and where it came from. A reviewer must find your evidence in seconds.'}]},
{title:'Write the five part finding',do:'Write a five part finding for the exceptions: condition, criteria, cause, effect and recommendation.',acts:[{go:'g3',type:{f:'c',s:'Session S-03 was not reviewed and S-02 has no comment.'},say:'Condition: what you found.'},
 {type:{f:'k',s:'Policy requires every session to be reviewed within 5 days with a comment.'},say:'Criteria: what should have happened.'},
 {type:{f:'u',s:'No reminder when a review is outstanding.'},say:'Cause: why it happened.'},
 {type:{f:'e',s:'Unreviewed access could hide misuse.'},say:'Effect: why it matters.'},
 {type:{f:'r',s:'Add an automatic reminder at day 3 and require a comment.'},say:'Recommendation: a fix that addresses the cause.'}]},
{title:'Tell your instructor you are ready',do:'Complete the Firefighter review gate task. Then tell your instructor you are ready for the gate review.',acts:[{go:'g4',p:{lines:[]},add:q('You','I have completed the firefighter review task. My workpaper has the source, population, exceptions with evidence, and a five part finding. I am ready for the gate review.'),say:'Finish the gate task, then tell your instructor, with what is complete.'},
 {add:q('Instructor','Thank you. We will review it together tomorrow.'),say:'The gate is a conversation about your evidence. You pass it by showing your work.'}]}
]};
window.WD.days[5]=day;if(window.SIM)window.SIM.add(day);})();
