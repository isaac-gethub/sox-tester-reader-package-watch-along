(function(){window.WD=window.WD||{days:{}};
var HD=['EmpID','Name','HireDate','Dept','Status'];
var RECV=[['E2001','Ana Ruiz','2021-03-15','Finance','Active'],['E2002','Ben Hill','2020-04-15','Sales','Active'],['E2002','Ben Hill','2020-04-15','Sales','Active'],['','','','',''],['E2004','Cara Dunn','2031-09-30','IT','Active'],['E2005','Dev Shah','2022-11-02','HR','Active']];
var day={n:4,title:'Prep: Route 2, client-supplied data',
screens:{
 f1:{kind:'web:notes',app:'Data request',when:'To the client',heading:'Write it so it cannot be misread',areas:[{id:'q1',label:'What data, from which system',h:40},{id:'q2',label:'Period',h:30},{id:'q3',label:'Format and by when',h:40}]},
 f2:{kind:'xl:sheet',file:'Client_File_Received',tab:'Data',cols:HD,rows:RECV,bad:['A4','A5','A6','A3','C6'],stat:'Client said 500 records. Count: 487'},
 f2c:{kind:'nw:grid',app:'Validation',when:'Before any test',heading:'Four checks on the file received',sel:false,cols:['Check','Expected','Found','Result'],rows:[{v:['Record count','500','487','Does not match'],cls:'bad'},{v:['Date range','Jan to Dec 2026','One date in 2031','Problem'],cls:'bad'},{v:['Columns','5','5','OK']},{v:['Blank or duplicate rows','None','1 blank, 1 duplicate','Problem'],cls:'bad'}]},
 f3:{kind:'web:notes',app:'Issues list',when:'Back to the client',heading:'What I found, and what I ask them to fix',areas:[{id:'p1',label:'Problems and the fix I ask for',h:110}]},
 f4:{kind:'nw:grid',app:'Day 4 practice workbook',when:'Complete it',heading:'Workbook sections',sel:false,cols:['Section','Status'],rows:[{v:['Data request written','Done']},{v:['Validation of the file','Done']},{v:['Issues list','Done']},{v:['Instructor review','Next']}]}
},
pops:{},
steps:[
{title:'Write the data request',do:'Write a data request: what data you need, from which system, for which period, in which format, by when. Be specific so the client cannot misread it.',acts:[{go:'f1',say:'Day four. Route two: the client sends the data. A vague request gets the wrong file.'},
 {type:{f:'q1',s:'Employee list from the SAP production system: every employee with hire date, department and status.'},say:'What data, and from which system.'},
 {type:{f:'q2',s:'1 January to 31 December 2026.'},say:'The period.'},
 {type:{f:'q3',s:'Excel file, one sheet, with column headings. Please send by Friday 11 December.'},say:'The format, and a date. Be specific so the client cannot misread it.'}]},
{title:'Validate before testing',do:'Receive the practice file. Before testing, validate it: check the record count against what the client said, the date range, the columns, and blank or duplicate rows.',acts:[{go:'f2',say:'The file arrives. Do not start testing yet.'},
 {hl:['A4','A3'],say:'Look at it. A duplicate row.'},
 {hl:['A5'],say:'A blank row.'},
 {hl:['C6'],say:'And a hire date in the year twenty thirty one, which cannot be right.'},
 {go:'f2c',say:'Four checks, in a fixed order.'},
 {hl:['r0'],say:'The count: the client said five hundred, the file has four hundred eighty seven.'},
 {hl:['r1','r3'],say:'The date range, and blank and duplicate rows.'},
 {hl:['r2'],say:'The columns are fine.'}]},
{title:'List the problems',do:'List every problem you find and what you would ask the client to fix.',acts:[{go:'f3',type:{f:'p1',s:'1 Count is 487, not 500: please confirm or resend. 2 One duplicate row, E2002. 3 One blank row. 4 A hire date in 2031: please confirm.'},say:'Write every problem, and what you ask the client to fix.'},
 {say:'Send it back. Do not fix the client file yourself, because then the file is no longer what the client gave you.'}]},
{title:'Complete the practice workbook',do:'Complete the Day 4 practice workbook.',acts:[{go:'f4',hl:['r0','r1','r2'],say:'Complete the workbook: the request, the validation, and the issues list.'},
 {hl:['r3'],say:'Then show it to your instructor.'}]}
]};
/*SAPSRC: where the file comes from in SAP*/(function(d){var S={"x_easy": {"kind": "shot","tag":"Where this file comes from in SAP", "src": "SX-02_193_start"}, "x_16t": {"kind": "shot","tag":"Where this file comes from in SAP", "src": "SX-01_191_type_tcode", "box": [56, 50, 232, 40]}, "x_16": {"kind": "shot","tag":"Where this file comes from in SAP", "src": "SX-01_192_stop_screen", "box": [252, 202, 388, 40]}, "x_usr": {"kind": "shot","tag":"Where this file comes from in SAP", "src": "R5-01_PA0000"}},A={"1": {"t": "Validate before testing", "a": [{"go": "x_easy", "say": "Before the file arrives, know where the client gets it. In SAP, an employee list comes from the H R tables. Start on SAP Easy Access."}, {"go": "x_16t", "say": "In the command field, type slash n S E sixteen N, and press Enter."}, {"go": "x_16", "say": "In Table, type P A, and four zeros, and press Enter. That is the H R actions table, which records hires and leavers."}, {"go": "x_usr", "say": "It holds the personnel number, the dates and the status. The department comes from a second table, P A zero zero zero one. The client executes, and exports the list. If you know the source, you can tell when a file is not what you asked for."}]}};for(var k in S){if(d.screens[k])throw new Error("screen clash "+k);d.screens[k]=S[k]}for(var i in A){var st=d.steps[i];if(st.title!==A[i].t)throw new Error("step moved "+i);st.acts=A[i].a.concat(st.acts)}})(day);
window.WD.days[4]=day;if(window.SIM)window.SIM.add(day);})();
