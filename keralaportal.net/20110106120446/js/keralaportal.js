function startrad(radname,winname){
window.open (radname, winname,'width=500,height=200,Top=99,left=99,scrollbars=yes,location=no,directories=no,status=no,menubar=no,toolbar=no,resizable=yes');}

function clickIE() {if (document.all) {(message);return false;}}
function clickNS(e) {if (document.layers||(document.getElementById&&!document.all)) {if (e.which==2||e.which==3) {(message);return false;}}}
if (document.layers) {document.captureEvents(Event.MOUSEDOWN);document.onmousedown=clickNS;}
else{document.onmouseup=clickNS;document.oncontextmenu=clickIE;}
document.oncontextmenu=new Function("return false")
document.write("<meta http-equiv='imagetoolbar' content='no'>")

if (document.layers)
document.captureEvents(Event.MOUSEOVER | Event.MOUSEOUT)
document.onmouseover=hidestatus
document.onmouseout=hidestatus

function hidestatus(){
window.status='Keralites Net'
self.status="Keralites Net"
return true
}

function showtime(){
  var dte = new Date();
  dte.setTime(dte.getTime() + (dte.getTimezoneOffset()+330)*60*1000); 
  var currTime = dte.toLocaleString();
  if (document.getElementById&&!document.all)   {
    document.getElementById("showtimer").innerHTML="<b>IST::"+currTime;
  } else if (document.all) {
    document.all("showtimer").innerHTML="<b>IST::"+currTime;
  }
}
function convertToLocalTime(sTime){
  sTime = sTime.substring(0, sTime.length-2) + " " + sTime.substring(sTime.length-2, sTime.length);
  var dte = new Date(sTime);
  dte.setTime(dte.getTime() - dte.getTimezoneOffset()*60*1000); 
  document.write(dte.toLocaleString());
}
function getQString(){
	sLink=location.search.substring(1);
	return sLink;
}

function HideLoader () {
var obj = document.layers ? document.layers["Loader"] :
document.getElementById ?  document.getElementById("Loader").style :
document.all["Loader"].style;
obj.visibility = document.layers ?  "hide" : "hidden";}

function changeType () {
	val1= document.getElementById("sel_val").value;
    if (val1=='status'){
	//document.getElementById("createUser_id").style.display = "block"; 
	document.getElementById("status_Check").style.display = "block"; 
	document.getElementById("createUser_id").style.display = "none"; 
	//alert(document.getElementById("status_Check").className);
} else if (val1=='create') {
	document.getElementById("profile_create").style.display = "block"; 
	document.getElementById("createUser_id").style.display = "none"; 
}
	
}
function checkVal(val){
	document.getElementById("sel_val").value=val;
	
}

function validate(form_id,email) {
	   var reg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
	   var address = document.forms[form_id].elements[email].value;
	   if(reg.test(address) == false) {
	      alert('Invalid Email Address');
	      return false;
	      
	   }
	   
	   return checkPass();
	}
function checkPass(){
	var pass = document.getElementById("password_id").value;
	var cpass = document.getElementById("cpassword_id").value;
	var name = document.getElementById("name_id").value;
	if (pass=="" || cpass=="" )  {
		alert ("Enter your password.");
		return false;
	}else {
		if (name==""){
			alert ("Please enter your name.");
			return false;
		}
		if (pass!=cpass){
			alert ("Please confirm the password correctly.");
			return false;
		}else{
			return true;
		}
	}

}
function checkUser() {

		var email = document.getElementById('mail_id').value;
        //alert(email);
	    document.getElementById("load").style.display="";
	    		if (window.XMLHttpRequest) { // Non-IE browsers
			      req = new XMLHttpRequest();
			      var url = "submit.ajax?email="+email;
			      req.onreadystatechange = processStateChange;
			      try {
			        req.open("GET", url, true);
			      } catch (e) {
			        alert(e);
			      }
			      req.send(null);
	    	   } else if (window.ActiveXObject) { // IE
			      req = new ActiveXObject("Microsoft.XMLHTTP");
			      var url = "submit.ajax?email="+email;
			      if (req) {
			    	 // alert(url);
			    	  req.onreadystatechange = processStateChange;
			          req.open("GET", url, true);
			          req.send();
			  }
	       }
  }
/*
 * Ajax  Function checkProduct() Response function - Added by Arun Mohan
 */
  function processStateChange() {
    if (req.readyState == 4) { // Complete
      if (req.status == 200) { // OK response
       document.getElementById("load").style.display="none";
       var resp = req.responseText;
       if (resp=='exist') {
    	   document.getElementById("profile_sta_err").style.display="none";
    	   document.getElementById("profile_status").style.display="";

       }
       if (resp=='notexist') {
    	   document.getElementById("profile_status").style.display="none";
    	   document.getElementById("profile_sta_err").style.display="";

       }     
      } else {
        alert("Problem: " + req.statusText);
      }
    }
  }
  
  
  function checkVals() {

		var login = document.getElementById("login_id").value;
		var pass = document.getElementById("pass_id").value;
		if (login=="" || pass=="" )  {
			alert ("Enter your Username/password.");
			return false;
		}
  }
