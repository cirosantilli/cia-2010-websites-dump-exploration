function hideDiv_a() { //alert("dfds");
if (document.getElementById) { // DOM3 = IE5, NS6 
document.getElementById('hideshow_a').style.visibility = 'hidden'; 
} 
else { 
if (document.layers) { // Netscape 4 
document.hideshow.visibility = 'hidden'; 
} 
else { // IE 4 
document.all.hideshow.style.visibility = 'hidden'; 
} 
} 
//document.getElementById("fr").src="";
}



function showDiv_a(did,mid,yid) { //alert(id);
if (document.getElementById) { // DOM3 = IE5, NS6 
document.getElementById('hideshow_a').style.visibility = 'visible'; 
document.getElementById('start_date').value=mid+"/"+did+"/"+ yid ;
document.getElementById('start_date_1').innerHTML=mid+"/"+did+"/"+ yid ;

 
//alert(document.frmnews.hdmday.value);
} 
else { 
if (document.layers) { // Netscape 4 
document.hideshow.visibility = 'visible'; 
} 
else { // IE 4 
document.all.hideshow.style.visibility ='visible'; 
} 
}
	//document.getElementById("fr").src="https://test.com"+id;
} 

function showDiv_2(id,invoice_id) {  // alert(id); alert(invoice_id);
if (document.getElementById) { // DOM3 = IE5, NS6 
document.getElementById('hideshow_'+id).style.visibility = 'visible'; 

var formname='frminvoice_'+id;
//alert(formname);
eval("document."+formname+".hidden_invid.value=invoice_id");

//alert(eval("document."+formname+".hidden_invid.value"));

//document.formname.hidden_invid.value=invoice_id;
//alert(document.formname.hidden_invid.value);
} 
else { 
if (document.layers) { // Netscape 4 
document.hideshow.visibility = 'visible'; 
} 
else { // IE 4 
document.all.hideshow.style.visibility ='visible'; 
} 
}
	//document.getElementById("fr").src="https://test.com"+id;
} 

function hideDiv_2(id) { //alert(invoice_id);
if (document.getElementById) { // DOM3 = IE5, NS6 
document.getElementById('hideshow_'+id).style.visibility = 'hidden'; 

} 
else { 
if (document.layers) { // Netscape 4 
document.hideshow.visibility = 'hidden'; 
} 
else { // IE 4 
document.all.hideshow.style.visibility = 'hidden'; 
} 
} 
//document.getElementById("fr").src="";
}


function showDivnew_1() { //alert(id);
if (document.getElementById) { // DOM3 = IE5, NS6 
document.getElementById('hideshow_a').style.visibility = 'visible'; 

//document.getElementById('start_date').value=mid+"/"+did+"/"+ yid ;

//alert(document.frmnews.hdmday.value);
} 
else { 
if (document.layers) { // Netscape 4 
document.hideshow.visibility = 'visible'; 
} 
else { // IE 4 
document.all.hideshow.style.visibility ='visible'; 
} 
}
	//document.getElementById("fr").src="https://test.com"+id;
} 


//oncalendar page send an to facility and staff/user

function showDiv_email(uname, emailid) {
if (document.getElementById) { // DOM3 = IE5, NS6 
document.getElementById('hideshow_email').style.visibility = 'visible'; 

var formname='frmsendemail';
//alert(formname);
eval("document."+formname+".hide_emailid.value=emailid");
eval("document.getElementById('div_email_uname').innerHTML=uname");
eval("document.getElementById('username').value=uname");

} 
else { 
if (document.layers) { // Netscape 4 
document.hideshow_email.visibility = 'visible'; 
} 
else { // IE 4 
document.all.hideshow_email.style.visibility ='visible'; 
} 
}
} 

function hideDiv_email() {
if (document.getElementById) { // DOM3 = IE5, NS6 
document.getElementById('hideshow_email').style.visibility = 'hidden'; 

} 
else { 
if (document.layers) { // Netscape 4 
document.hideshow_email.visibility = 'hidden'; 
} 
else { // IE 4 
document.all.hideshow_email.style.visibility = 'hidden'; 
} 
} 
}


 
