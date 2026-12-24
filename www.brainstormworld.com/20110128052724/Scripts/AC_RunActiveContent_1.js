// JavaScript Document
var fl_name="Nothing";
var get_name = 0;
function c()
{
//  Testimonial switching text
	var digit = Math.floor(Math.random()*4);
	
	if ( digit == 0 )
	{
		document.getElementById('myPicture').src = "images/george_tellam.jpg";
		var text = document.getElementById('myText');
		text.innerHTML = "&rdquo;We are very satisfied with the service provided, the turn around time and especially the quickness in response...&rdquo;<br /><b>George S. Tellam, MD</b>";
	}
	
	if ( digit == 1)
	{
		document.getElementById('myPicture').src = "images/saud_anwar.jpg";
		var text = document.getElementById('myText');
					text.innerHTML = "&rdquo;Our office has been using Brainstorm Transcription Services for the past 7 years now. Of all the clinicians working with us I found them to be efficient...&rdquo;<br /><b>Saud Anwar, MD</b>";
	}
	
	if ( digit == 2)
	{
		document.getElementById('myPicture').src = "images/william_muuse.jpg";
		var text = document.getElementById('myText');
		text.innerHTML = "&rdquo;I have used your service for a number of years now and we have been very happy with the quality and timeliness...&rdquo;<br /><b>William Muuse, MD</b>";
	}
	
	if ( digit == 3)
	{
		document.getElementById('myPicture').src = "images/eric_yeager.jpg";
		var text = document.getElementById('myText');
		text.innerHTML = "&rdquo;Brainstorm Transcription Services has provided an extremely valuable service to my clinic. Requirements of expedient report turnaround time and verified...&rdquo;<br /><b>Eric Yeager, MD</b>";
	}
// End Testimonial switching text

while (get_name == 0 || get_name < 100)
{
get_name = Math.floor(Math.random()*1000);
}
get_name = 1000 + get_name;
document.getElementById("codefield2").value = get_name;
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
* Show Hint script- © Dynamic Drive (www.dynamicdrive.com)
* This notice MUST stay intact for legal use
* Visit http://www.dynamicdrive.com/ for this script and 100s more.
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
