(function(){window.WD=window.WD||{days:{}};
var day={n:3,title:'Prep: Route 1, extract it yourself',
screens:{
 e1:{kind:'web:notes',app:'Extraction request',when:'Route 1',heading:'Data request for test AC-02: user list with lock dates (how to extract: PRQ-01)',static:[['System','Practice system, production copy'],['Report','User master list'],['Selection','All users, status Active or Locked'],['Output','CSV file, no changes after export']]},
 x_easy:{kind:'shot',src:'SX-02_193_start'},x_sa38t:{kind:'shot',src:'SX-04_204_type_tcode',box:[56,50,232,40]},x_usrt:{kind:'shot',src:'SX-05_206_type_program',box:[163,207,375,31]},x_usel:{kind:'shot',src:'SX-05_207_stop_screen'},
 e1s:{kind:'nw:grid',app:'SAP report RSUSR002 (course data)',when:'User master list',heading:'Report parameters and result',sel:false,cols:['Parameter','Value'],rows:[{v:['Status','Active, Locked']},{v:['Valid on','04.12.2026']},{v:['Records returned','212']}],btns:[{id:'ex',label:'Export to CSV'}]},
 e2:{kind:'nw:grid',app:'File Explorer',when:'My Work',heading:'Saved with a clear name and date',sel:false,cols:['Name','Note'],rows:[{v:['AC02_UserList_2026-12-04.csv','Never edited after export']},{v:['AC02_Parameters_2026-12-04.png','Screenshot of the selection used']}]},
 e3:{kind:'web:notes',app:'IPE checks',when:'Information produced by the entity',heading:'Is the data reliable?',areas:[{id:'i1',label:'Complete?',h:34},{id:'i2',label:'Accurate?',h:34},{id:'i3',label:'Produced by a reliable report?',h:34}]},
 e4:{kind:'web:notes',app:'Extraction log',when:'One line per extraction',heading:'Extraction log',areas:[{id:'l1',label:'Who and when',h:30},{id:'l2',label:'System and report or table',h:30},{id:'l3',label:'Selection',h:30},{id:'l4',label:'Records',h:30}]}
},
pops:{},
steps:[
{title:'Follow the request',do:'Read the extraction request and its navigation steps. Follow them to produce the data file. Do not alter the file after it is produced.',acts:[{go:'e1',say:'Day three. Route one: you extract the data yourself. Read the request first.'},
 {hl:['s0','s1','s2'],say:'It names the system, the report, and the selection. Follow it exactly, so someone else would get the same result.'},
 {hl:['s3'],say:'And the output: a file, with no changes after export.'},
 {go:'x_easy',say:'Now do it in SAP. Start on SAP Easy Access.'},
 {go:'x_sa38t',say:'In the command field, type slash n S A three eight, and press Enter.'},
 {go:'x_usrt',say:'In Program, type R S U S R zero zero two, and execute.'},
 {go:'x_usel',say:'This is the selection screen for the user list.'},
 {go:'e1s',hl:['r0','r1'],say:'Enter the selection.'},
 {hl:['r2'],say:'Two hundred twelve records come back. Note the number.'},
 {click:'ex',then:{status:['s','Exported: 212 records']},say:'Export to a file. Do not alter it afterwards.'}]},
{title:'Save it clearly',do:'Save the file with a clear name and date. Keep a copy of the screen or parameters you used, so someone else could repeat it.',acts:[{go:'e2',hl:['r0'],say:'A clear name: the request, what it is, and the date.'},
 {hl:['r1'],say:'And a screenshot of the selection you used. With it, someone else can repeat your extraction and get the same file.'}]},
{title:'Record the IPE checks',do:'Record the IPE checks: is the data complete, is it accurate, and was it produced by a reliable report? Write one line for each.',acts:[{go:'e3',say:'IPE means information produced by the entity. Before relying on data, check three things.'},
 {type:{f:'i1',s:'Yes: 212 records exported equals 212 on the report screen.'},say:'Complete: does the file hold everything the report showed?'},
 {type:{f:'i2',s:'Yes: 5 sampled rows agree to the screen.'},say:'Accurate: do sampled rows agree to the system?'},
 {type:{f:'i3',s:'Yes: standard report, run by me, parameters saved.'},say:'And a reliable report: standard, not a one off query nobody can explain.'}]},
{title:'Complete the extraction log',do:'Complete the extraction log: who, when, which system, which report or table, which selection, how many records.',acts:[{go:'e4',type:{f:'l1',s:'Trainee, 04.12.2026 10:15'},say:'Who ran it, and when.'},
 {type:{f:'l2',s:'Practice system, User master list'},say:'Which system, and which report or table.'},
 {type:{f:'l3',s:'Status Active or Locked, valid 04.12.2026'},say:'The selection.'},
 {type:{f:'l4',s:'212'},say:'And the number of records. The log is the proof of how you got the data.'}]}
]};
window.WD.days[3]=day;if(window.SIM)window.SIM.add(day);})();
