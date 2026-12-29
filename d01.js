(function(){window.WD=window.WD||{days:{}};
var HD=['EmpID','Name','HireDate','Dept','Status'];
var RAW=[['E1001',' Amit Rao','2021-03-15','Finance','Active'],['E1002','Meera Iyer ','15/04/2020','Procurement','Active'],['E1003','Joel Park','2022-11-02','IT','Active'],['E1004','Sana Khan  ','2019-07-30','Finance','Leaver'],['E1005',' Tom Ellis','2023-01-09','HR','Active'],['E1002','Meera Iyer ','15/04/2020','Procurement','Active'],['E1006','Lena Ortiz','2018-05-21','IT','Active'],['E1007','Raj Patel ','2021-09-13','Sales','Active'],['E1003','Joel Park','2022-11-02','IT','Active'],['E1008','Nina Cole','2020-02-27','Finance','Active']];
var CLEAN=[['E1001','Amit Rao','15/03/2021','Finance','Active'],['E1002','Meera Iyer','15/04/2020','Procurement','Active'],['E1003','Joel Park','02/11/2022','IT','Active'],['E1004','Sana Khan','30/07/2019','Finance','Leaver'],['E1005','Tom Ellis','09/01/2023','HR','Active'],['E1006','Lena Ortiz','21/05/2018','IT','Active'],['E1007','Raj Patel','13/09/2021','Sales','Active'],['E1008','Nina Cole','27/02/2020','Finance','Active']];
var AL=['l','l','l','l','l'],ALR=['l','l','r','l','l'];
var day={n:1,title:'Prep: plan and Excel handling',
screens:{
 x1plan:{kind:'web:notes',app:'Block Plan',when:'Course document',heading:'The 25 day plan, and the two routes for getting data',static:[['Route 1','You extract the data yourself from the system.'],['Route 2','The client extracts it and sends you the file.'],['Both routes','End with a file. You must prove the file is complete before you test anything.']],areas:[{id:'rt',label:'Your notes: which route will you use for your first test, and why?',h:60}]},
 x2a:{kind:'nw:grid',app:'File Explorer',when:'Practice files',heading:'Folder: Practice Files',sel:false,cols:['Name','Type','Modified'],rows:[{v:['P1_Employee_Extract.csv','CSV file','03.12.2026']},{v:['P2_Joiners.csv','CSV file','03.12.2026']}],btns:[{id:'cp',label:'Copy'},{id:'rn',label:'Rename'}]},
 x2b:{kind:'nw:grid',app:'File Explorer',when:'Practice files',heading:'Folder: My Work',sel:false,cols:['Name','Type','Modified'],rows:[{v:['P1_Employee_Extract_MYCOPY.csv','CSV file','04.12.2026']}]},
 x3a:{kind:'xl:sheet',file:'Book1',tab:'Data',btns:[{id:'bt-txt',label:'From Text/CSV'},{id:'bt-dup',label:'Remove Duplicates'}],cols:HD,rows:[],sheet:'Sheet1',stat:'Example data, not your file. Ready'},
 x3b:{kind:'xl:sheet',file:'P1_Employee_Extract_MYCOPY',tab:'Data',btns:[{id:'bt-txt',label:'From Text/CSV'},{id:'bt-dup',label:'Remove Duplicates'}],cols:HD,rows:RAW,align:AL,bad:['C2','C4','C5','C6','B2','B3','B5','B6','B7','B9'],stat:'Example data, not your file. Count: 10 shown of 487 rows'},
 x4a:{kind:'xl:sheet',file:'P1_Employee_Extract_MYCOPY',tab:'Formulas',btns:[{id:'bt-tr',label:'TRIM / DATEVALUE'}],cols:HD,rows:RAW,align:AL,bad:['C2','C3','C4'],stat:'Example data, not your file. Dates are left aligned: they are text'},
 x4b:{kind:'xl:sheet',file:'P1_Employee_Extract_MYCOPY',tab:'Formulas',btns:[],cols:HD,rows:CLEAN.slice(0,5),align:ALR,stat:'Example data, not your file. Dates right aligned: real dates. Spaces trimmed'},
 x5a:{kind:'xl:sheet',file:'P1_Employee_Extract_MYCOPY',tab:'Data',btns:[{id:'bt-dup',label:'Remove Duplicates'}],cols:HD,rows:RAW,align:ALR,bad:['A7','A10'],stat:'Example data, not your file. Count before: 487 rows'},
 x5b:{kind:'xl:sheet',file:'P1_Employee_Extract_MYCOPY',tab:'Data',btns:[],cols:HD,rows:CLEAN,align:ALR,stat:'Example data, not your file. Count after: 475 rows'},
 x5w:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Count before and after',areas:[{id:'w1',label:'Records before cleaning',h:30},{id:'w2',label:'Duplicates removed and records after',h:30}]},
 x6:{kind:'web:notes',app:'Workpaper',when:'Proof of completeness',heading:'Record count proof',static:[['Source reported','475 records'],['My file','475 rows']],areas:[{id:'p1',label:'Conclusion',h:50}]}
},
pops:{
 x3imp:{title:'Text Import: P1_Employee_Extract_MYCOPY.csv',lines:['Delimiter: Comma','EmpID: set to Text, so IDs do not change','HireDate: set to Date','Other columns: Text'],buttons:[{id:'ld',label:'Load'},{id:'cn',label:'Cancel'}]},
 x5dlg:{title:'Remove Duplicates',lines:['Columns checked: EmpID, Name, HireDate, Dept, Status','My data has headers: ticked'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]},
 x5res:{title:'Microsoft Excel',lines:['12 duplicate values found and removed; 475 unique values remain.'],buttons:[{id:'ok2',label:'OK'}]}
},
steps:[
{title:'Choose your route',do:'Read the Block Plan. Write in your notes which route you will use for your first test, and why.',acts:[{go:'x1plan',say:'Day one. Prepare the plan, and learn to handle a data file without damaging it. Start with the Block Plan.'},
 {hl:['s0'],say:'Route one: you extract the data yourself from the system.'},
 {hl:['s1'],say:'Route two: the client extracts it and sends you the file.'},
 {hl:['s2'],say:'Both end with a file, and you must prove it is complete before you test.'},
 {type:{f:'rt',s:'Route 2 first: the client sends the file. I will check it is complete.'},say:'Write which route you will use for your first test, and one sentence on why.'}]},
{title:'Make your own copy',do:'Make your own copy of P1_Employee_Extract.csv. Never work on the original.',acts:[{go:'x2a',say:'Open the practice files folder.'},
 {hl:['r0'],say:'This is the original. It is your evidence, so you never change it.'},
 {click:'cp',then:{},say:'Copy it.'},
 {go:'x2b',hl:['r0'],say:'Name your copy clearly and work only on that. Never work on the original.'}]},
{title:'Load with the import tool',do:'Load the file into Excel with the import tool, not by double-clicking, so dates and ID numbers are not changed on the way in.',acts:[{go:'x3a',say:'Open a blank workbook. Do not double click the file, because Excel will guess the formats and may change them.'},
 {hl:['rib-Data'],say:'Go to the Data tab.'},
 {click:'bt-txt',then:{popup:'x3imp'},say:'Choose From Text or CSV.'},
 {hl:['pl1','pl2'],say:'Set the ID column to text, so IDs do not lose their leading zeros, and set the date column to date.'},
 {click:'ld',then:{go:'x3b'},say:'Load.'},
 {hl:['col-C','col-B'],say:'The data is in. Notice the dates are text, and some names have extra spaces. We fix that next.'}]},
{title:'Fix dates and trim text',do:'Fix the dates so Excel treats them as real dates. Trim extra spaces in text columns.',acts:[{go:'x4a',hl:['col-C'],say:'These dates are on the left of the cell. That means Excel sees them as text, so you cannot sort or subtract them.'},
 {type:{f:'F2',s:'=DATEVALUE(C2)'},say:'Convert with a formula next to the column, then paste the values back.'},
 {type:{f:'G2',s:'=TRIM(B2)'},say:'And trim the extra spaces from text columns the same way.'},
 {go:'x4b',hl:['col-C'],say:'Now the dates sit on the right. They are real dates, which you can sort and subtract. The names are clean.'}]},
{title:'Remove duplicates, with counts',do:'Remove duplicates, but first write down how many records you had. Record the count before and after.',acts:[{go:'x5a',hl:['A7','A10'],say:'These screens use example data. Your practice file has forty records, two duplicates and thirty eight users. Here, some records repeat. The same employee ID appears twice.'},
 {hl:['stat'],say:'First write the count before: four hundred eighty seven records. Always before.'},
 {click:'bt-dup',then:{popup:'x5dlg'},say:'Data, Remove Duplicates.'},
 {click:'ok',then:{popup:'x5res'},say:'Run it.'},
 {hl:['pl0'],say:'Twelve duplicates removed. Four hundred seventy five remain.'},
 {go:'x5w',type:{f:'w1',s:'487'},say:'Write the count before.'},
 {type:{f:'w2',s:'12 removed, 475 remain'},say:'And the duplicates removed and the count after.'}]},
{title:'Prove the record count',do:'Prove the record count: the rows in the file must equal the number the source reported. Write the proof on your workpaper.',acts:[{go:'x6',hl:['s0'],say:'The source system reported four hundred seventy five records.'},
 {hl:['s1'],say:'Your cleaned file has four hundred seventy five rows. They match.'},
 {type:{f:'p1',s:'Complete: file rows equal source count, 475. Original unchanged.'},say:'Write the proof on your workpaper. If they do not match, you stop and find out why before you test anything.'}]}
]};
/*SAPSRC: where the file comes from in SAP*/(function(d){var S={"x_easy": {"kind": "shot","tag":"Where this file comes from in SAP", "src": "SX-02_193_start"}, "x_16t": {"kind": "shot","tag":"Where this file comes from in SAP", "src": "SX-01_191_type_tcode", "box": [56, 50, 232, 40]}, "x_16": {"kind": "shot","tag":"Where this file comes from in SAP", "src": "SX-01_192_stop_screen", "box": [252, 202, 388, 40]}, "x_pa0": {"kind": "shot","tag":"Where this file comes from in SAP", "src": "R5-01_PA0000"}, "x_pa1": {"kind": "shot","tag":"Where this file comes from in SAP", "src": "R5-02_PA0001"}},A={"2": {"t": "Load with the import tool", "a": [{"go": "x_easy", "say": "First, where does a file like this come from? In SAP, employee data is held in the H R tables. Start on SAP Easy Access."}, {"go": "x_16t", "say": "In the command field, type slash n S E sixteen N, and press Enter."}, {"go": "x_16", "say": "In Table, type P A, and four zeros, and press Enter. That is the H R actions table, which records hires and leavers."}, {"go": "x_pa0", "say": "These are its fields. Set the dates you need, execute, and export the list to a file."}, {"go": "x_pa1", "say": "The department comes from a second table, P A zero zero zero one, opened the same way. The two are joined on the personnel number. Now, to Excel."}]}};for(var k in S){if(d.screens[k])throw new Error("screen clash "+k);d.screens[k]=S[k]}for(var i in A){var st=d.steps[i];if(st.title!==A[i].t)throw new Error("step moved "+i);st.acts=A[i].a.concat(st.acts)}})(day);
window.WD.days[1]=day;if(window.SIM)window.SIM.add(day);})();
