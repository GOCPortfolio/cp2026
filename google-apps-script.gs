/* Paste into Extensions > Apps Script of a Google Sheet. Deploy as Web app, access "Anyone". */
function doPost(e){
  var d={}; try{d=JSON.parse(e.postData.contents)}catch(x){}
  var s=function(v){v=String(v==null?'':v).slice(0,500);return /^[=+\-@]/.test(v)?"'"+v:v};
  var ss=SpreadsheetApp.getActiveSpreadsheet(),sh=ss.getSheetByName('RSVPs')||ss.insertSheet('RSVPs');
  if(sh.getLastRow()===0)sh.appendRow(['Time','Name','Phone','Attending','Guests','Message','Guest link name']);
  var r=sh.getLastRow()+1;
  sh.getRange(r,3).setNumberFormat('@');
  sh.getRange(r,1,1,7).setValues([[new Date(),s(d.name),s(d.phone),s(d.attending),s(d.guests),s(d.message),s(d.guest)]]);
  return ContentService.createTextOutput('ok');
}
