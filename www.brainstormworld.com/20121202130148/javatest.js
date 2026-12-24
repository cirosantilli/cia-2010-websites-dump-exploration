// JavaScript Document
var fl_name="Nothing";
var get_name = 0;

function c()
{

while (get_name == 0 || get_name < 100)
{
get_name = Math.floor(Math.random()*1000);
}
get_name = 1000 + get_name;
document.getElementById("codefield2").value = get_name;
}

function w()
{

while (get_name == 0 || get_name < 100)
{
get_name = Math.floor(Math.random()*1000);
}
get_name = 1000 + get_name;
document.getElementById("codefield").value = get_name;
}

function d()
{

while (get_name == 0 || get_name < 100)
{
get_name = Math.floor(Math.random()*1000);
}
get_name = 1000 + get_name;

document.getElementById("codefield").value = get_name;
document.getElementById("codefield2").value = get_name;
}

function txtvalid(obj)
{
	if (obj.name2.value=="")
	{
		alert("Please enter your Name.");
		obj.name2.focus();
		return false;
	}
	if (obj.phone2.value=="")
	{
		alert("Please enter your Phone.");
		obj.phone2.focus();
		return false;
	}
    if (obj.mail2.value=="")
	{
		alert("Please enter your Email.");
		obj.mail2.focus();
		return false;
	}
	if (!validEmail(obj.mail2))
	{
		return false;
	}
	if (obj.codeans2.value!=get_name)
	{
		alert("Please type the correct code.");
		obj.codeans2.focus();
		return false;
	}
	else
	{
		return true;
	}
}
function txtvalid2(obj)
{
	if (obj.name.value=="")
	{
		alert("Please enter your Name.");
		obj.name.focus();
		return false;
	}
	if (obj.mail.value=="")
	{
		alert("Please enter your Email.");
		obj.mail.focus();
		return false;
	}
	if (!validEmail(obj.mail))
	{
		return false;
	}	
	if (obj.phone.value=="")
	{
		alert("Please enter your Phone.");
		obj.phone.focus();
		return false;
	}
	if (obj.speciality.value=="Nothing")
	{
		alert("Please select one of the options.");
		obj.speciality.focus();
		return false;
	}
	if (obj.codeans.value!=get_name)
	{
		alert("Please type the correct code.");
		obj.codeans.focus();
		return false;
	}
	else
	{
		return true;
	}
}
//========================================================================
function validEmail(thisis){
	if (!isEmail(thisis.value))
	{	
		alert("Enter a valid e-mail address");
		thisis.focus();
		return false;			
	}
	else
		return true;			
}

function isEmail(thestr){

var atIndex = thestr.indexOf('@');
var dotIndex = thestr.indexOf('.',atIndex);

var flag=true;

theSub = thestr.substring(0,dotIndex+1)

	if ( (atIndex < 1 ) || (atIndex != thestr.lastIndexOf('@') ) || (dotIndex < atIndex + 2) || (thestr.length <= theSub.length))
		flag = false;
	else
		flag = true;
		
	return(flag);	
} 
function bookmark(url, sitename)
{
  ns="Netscape and FireFox users, use CTRL+D to bookmark this site."
  if ((navigator.appName=='Microsoft Internet Explorer') &&
    (parseInt(navigator.appVersion)>=4))
  {
    window.external.AddFavorite(url, sitename);
  }
  else if (navigator.appName=='Netscape')
  {
    alert(ns);
  }
}
/***********************************************
***********************************************/
		
var horizontal_offset="9px" //horizontal offset of hint box from anchor link

/////No further editting needed

var vertical_offset="0" //horizontal offset of hint box from anchor link. No need to change.
var ie=document.all
var ns6=document.getElementById&&!document.all

function getposOffset(what, offsettype){
var totaloffset=(offsettype=="left")? what.offsetLeft : what.offsetTop;
var parentEl=what.offsetParent;
while (parentEl!=null){
totaloffset=(offsettype=="left")? totaloffset+parentEl.offsetLeft : totaloffset+parentEl.offsetTop;
parentEl=parentEl.offsetParent;
}
return totaloffset;
}

function iecompattest(){
return (document.compatMode && document.compatMode!="BackCompat")? document.documentElement : document.body
}

function clearbrowseredge(obj, whichedge){
var edgeoffset=(whichedge=="rightedge")? parseInt(horizontal_offset)*-1 : parseInt(vertical_offset)*-1
if (whichedge=="rightedge"){
var windowedge=ie && !window.opera? iecompattest().scrollLeft+iecompattest().clientWidth-30 : window.pageXOffset+window.innerWidth-40
dropmenuobj.contentmeasure=dropmenuobj.offsetWidth
if (windowedge-dropmenuobj.x < dropmenuobj.contentmeasure)
edgeoffset=dropmenuobj.contentmeasure+obj.offsetWidth+parseInt(horizontal_offset)
}
else{
var windowedge=ie && !window.opera? iecompattest().scrollTop+iecompattest().clientHeight-15 : window.pageYOffset+window.innerHeight-18
dropmenuobj.contentmeasure=dropmenuobj.offsetHeight
if (windowedge-dropmenuobj.y < dropmenuobj.contentmeasure)
edgeoffset=dropmenuobj.contentmeasure-obj.offsetHeight
}
return edgeoffset
}

function showhint(menucontents, obj, e, tipwidth){
if ((ie||ns6) && document.getElementById("hintbox")){
dropmenuobj=document.getElementById("hintbox")
dropmenuobj.innerHTML=menucontents
dropmenuobj.style.left=dropmenuobj.style.top=-500
if (tipwidth!=""){
dropmenuobj.widthobj=dropmenuobj.style
dropmenuobj.widthobj.width=tipwidth
}
dropmenuobj.x=getposOffset(obj, "left")
dropmenuobj.y=getposOffset(obj, "top")
dropmenuobj.style.left=dropmenuobj.x-clearbrowseredge(obj, "rightedge")+obj.offsetWidth+"px"
dropmenuobj.style.top=dropmenuobj.y-clearbrowseredge(obj, "bottomedge")+"px"
dropmenuobj.style.visibility="visible"
obj.onmouseout=hidetip
}
}

function hidetip(e){
dropmenuobj.style.visibility="hidden"
dropmenuobj.style.left="-500px"
}

function createhintbox(){
var divblock=document.createElement("div")
divblock.setAttribute("id", "hintbox")
document.body.appendChild(divblock)
}

if (window.addEventListener)
window.addEventListener("load", createhintbox, false)
else if (window.attachEvent)
window.attachEvent("onload", createhintbox)
else if (document.getElementById)
window.onload=createhintbox
