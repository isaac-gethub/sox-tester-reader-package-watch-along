(function(){window.WD=window.WD||{days:{}};
var q=function(who,text){return {who:who,text:text,me:who==='You'}};
var UH=['User','Role','Dept','Status','','Check','Result'];
var UR=[['U101','AP Clerk','Finance','Active','','',''],['U102','AP Clerk','Finance','Leaver','','',''],['U103','Buyer','Procurement','Active','','',''],['U104','Buyer','Procurement','Leaver','','',''],['U105','Admin','IT','Active','','',''],['U106','AP Clerk','Finance','Leaver','','',''],['U107','Analyst','Finance','Active','','','']];
var LH=['HR leaver','Leave date','','System user','Locked on','Match'];
var LR=[['U102','2026-09-30','','U101','','' ],['U104','2026-10-15','','U102','2026-10-02',''],['U106','2026-10-31','','U104','2026-11-20',''],['U108','2026-10-20','','U106','2026-11-03','']];
var CH=['Change','Approved','Released','Working days'];
var CR=[['CHG-701','2026-10-01','2026-10-08',''],['CHG-702','2026-10-05','2026-10-05',''],['CHG-703','2026-10-09','2026-10-20','']];
var day={n:2,title:'Prep: Excel testing formulas',
screens:{
 c1:{kind:'xl:sheet',file:'Day2_Drill',tab:'Formulas',cols:UH,rows:UR,stat:'Practice data, invented'},
 c1b:{kind:'xl:sheet',file:'Day2_Drill',tab:'Formulas',cols:LH,rows:LR,sheet:'Leavers',stat:'Match HR leavers to system lock dates'},
 c2:{kind:'xl:sheet',file:'Day2_Drill',tab:'Formulas',cols:CH,rows:CR,sheet:'Changes',stat:'Approval to release, working days only'},
 c3:{kind:'nw:grid',app:'PivotTable',when:'Summary by department',heading:'PivotTable: count of users by Dept',sel:false,cols:['Dept','Count of User'],rows:[{v:['Finance','4']},{v:['IT','1']},{v:['Procurement','2']},{v:['Grand Total','7'],cls:'hl'}]},
 c3n:{kind:'web:notes',app:'Workpaper',when:'Check',heading:'Pivot total against record count',static:[['Record count in the data','7'],['Pivot grand total','7']],areas:[{id:'pc',label:'Conclusion',h:40}]},
 c4:{kind:'nw:grid',app:'Drill workbook',when:'11 tasks',heading:'Work every task, write the formula next to the answer',sel:false,cols:['Task','Answer','Formula used'],rows:[{v:['1 Leavers in the list','3','COUNTIF']},{v:['2 Finance leavers','2','COUNTIFS']},{v:['3 Days from approval to release','5','NETWORKDAYS']},{v:['4 to 11','...','Write the formula for each']}]}
},
pops:{},
steps:[
{title:'Counts and lookups',do:'Practise COUNTIF and COUNTIFS to count records that meet a condition, and a lookup to match one list against another.',acts:[{go:'c1',say:'Day two. The formulas a tester uses all the time. First, counting records that meet a condition.'},
 {type:{f:'G2',s:'=COUNTIF(D2:D8,"Leaver")'},say:'Count how many users have the status Leaver.'},
 {fill:{G2:'3'},hl:['G2'],say:'Three leavers.'},
 {type:{f:'G3',s:'=COUNTIFS(D2:D8,"Leaver",C2:C8,"Finance")'},say:'Add a second condition with COUNTIFS: leavers in Finance.'},
 {fill:{G3:'2'},hl:['G3'],say:'Two.'},
 {go:'c1b',say:'Now match one list against another. HR says who left, the system says when they were locked.'},
 {type:{f:'F2',s:'=XLOOKUP(A2,$D$2:$D$5,$E$2:$E$5,"Not found")'},say:'Look up each leaver in the system list.'},
 {fill:{F2:'2026-10-02'},hl:['A2','D3','E3','F2'],say:'The lookup finds the first leaver in the system list and returns the lock date, two days after the leave date.'},
 {fill:{F3:'2026-11-20',F4:'2026-11-03',F5:'Not found'},hl:['A5','F5'],say:'Fill the formula down. The last leaver returns not found, because there is no match in the system list. That is a result you must follow up, not ignore.'}]},
{title:'Business days',do:'Calculate working days between two dates, for example between a change approval and its release.',acts:[{go:'c2',say:'Tests often ask how long something took, in working days. Weekends do not count.'},
 {type:{f:'D2',s:'=NETWORKDAYS(B2,C2)-1'},say:'Use NETWORKDAYS between the approval date and the release date, then take off one, because it counts both the start day and the end day.'},
 {fill:{D2:'5',D3:'0',D4:'7'},hl:['D2','D3','D4'],say:'Five, zero and seven working days. The second change was released the same day it was approved, which may be a point to check.'}]},
{title:'PivotTable',do:'Summarise the drill data by one field, then check that the pivot total equals your record count.',acts:[{go:'c3',say:'A pivot table summarises data by one field. Here, users by department.'},
 {hl:['r3'],say:'The grand total is seven.'},
 {go:'c3n',hl:['s0','s1'],say:'Always check the pivot total against your record count. Seven and seven agree.'},
 {type:{f:'pc',s:'Pivot total 7 equals record count 7. No records lost.'},say:'Write the conclusion. If they differ, find out why before going further.'}]},
{title:'Work the 11 tasks',do:'Work the 11 tasks in the drill workbook. Write the formula you used next to each answer.',acts:[{go:'c4',say:'Now work the drill workbook, eleven tasks.'},
 {hl:['r0','r1','r2'],say:'For each task, give the answer and write the formula you used next to it. A reviewer must be able to repeat your work.'},
 {hl:['r3'],say:'Work the rest, then keep the workbook with your notes.'}]}
]};
window.WD.days[2]=day;if(window.SIM)window.SIM.add(day);})();
