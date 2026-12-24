//time and date

function displayDate() {
  var now = new Date();
  var today = now.getDate();
  var month = now.getMonth();
    var monthName = new Array(12)
      monthName[0]="1/";
      monthName[1]="2/";
      monthName[2]="3/";
      monthName[3]="4/";
      monthName[4]="5/";
      monthName[5]="6/";
      monthName[6]="7/";
      monthName[7]="8/";
      monthName[8]="9/";
      monthName[9]="10/";
      monthName[10]="11/";
      monthName[11]="12/";
  var year = now.getFullYear();

  document.write(monthName[month]+today+ "/"+year);
}

function clock() {
if (!document.layers && !document.all) return;
var digital = new Date();
var hours = digital.getHours();
var minutes = digital.getMinutes();
var seconds = digital.getSeconds();
var amOrPm = "AM";
if (hours > 11) amOrPm = "PM";
if (hours > 12) hours = hours - 12;
if (hours == 0) hours = 12;
if (minutes <= 9) minutes = "0" + minutes;
if (seconds <= 9) seconds = "0" + seconds;
dispTime = hours + ":" + minutes + ":" + seconds;
if (document.layers) {
document.layers.pendule.document.write(dispTime);
document.layers.pendule.document.close();
}
else
if (document.all)
pendule.innerHTML = dispTime;
setTimeout("clock()", 1000);
}

