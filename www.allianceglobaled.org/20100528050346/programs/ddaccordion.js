<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<meta http-equiv="Content-type" value="text/html; charset=utf-8">

<head>

<script  type="text/javascript">
var menu1=new Array()
menu1[0]='<a href="../../programs/pune_india/">Pune, India</a>'
menu1[1]='<a href="../../programs/beijing_china/">Beijing, China</a>'
menu1[2]='<a href="../../programs/shanghai_china">Shanghai, China</a>'
menu1[3]='<a href="../../programs/xian_china">Xian, China</a>'
   
//Contents for menu 2, and so on
var menu2=new Array()
menu2[0]='<a href="../../sending_institutions/list_of_sending_institutions">List of sending institutions</a>'
menu2[1]='<a href="../../sending_institutions/credit_grades_and_transcripts">Credit, Grades, and Transcripts</a>'
menu2[2]='<a href="../../sending_institutions/visit_an_alliance_program_overseas">Visit an Alliance program overseas</a>'
menu2[3]='<a href="../../sending_institutions/have_an_alliance_staff_member_visit_your_campus">Have an Alliance staff member visit your campus</a>'

//Contents for menu 3, and so on
var menu3=new Array()
menu3[0]='<a href="../../application_and_financial_info/apply_now">Apply Now</a>'
menu3[1]='<a href="../../application_and_financial_info/program_fees">Program Fees</a>'
menu3[2]='<a href="../../application_and_financial_info/multiple_term_discounts">Multiple Term Discounts</a>'
menu3[3]='<a href="../../application_and_financial_info/scholarships">Scholarships</a>'
menu3[4]='<a href="../../application_and_financial_info/financial_aid">Financial Aid</a>'
menu3[5]='<a href="../../application_and_financial_info/payment_information_and_options">Payment Information and Options</a>'
menu3[6]='<a href="../../application_and_financial_info/refund_and_withdrawal_policies">Refund and Withdrawal Policies</a>'
//Contents for menu 4, and so on
var menu4=new Array()
menu4[0]='<a href="../../pre_departure/pre_departure_china">China</a>'
menu4[1]='<a href="../../pre_departure/pre_departure_india">India</a>'
//Contents for menu 5, and so on
var menu5=new Array()
menu5[0]='<a href="../../about/about_the_alliance">About the Alliance/Mission</a>'
menu5[1]='<a href="../../about/china_advisory_board">China Advisory Board</a>'
menu5[2]='<a href="../../about/india_advisory_board">India Advisory Board</a>'
menu5[3]='<a href="../../about/management_committee">Management Committee</a>'
menu5[4]='<a href="../../about/staff">Staff</a>'
menu5[5]='<a href="../../about/contact_us">Contact Us</a>'
menu5[6]='<a href="../../about/employment_opportunities">Employment Opportunities</a>'
//Contents for menu 6, and so on
var menu6=new Array()
menu6[0]='<a href="../../policies/health_and_safety">Health and Safety</a>'
menu6[1]='<a href="../../policies/student_behavior_and_disciplinary_procedures">Student Behavior and Disciplinary Procedures</a>'
menu6[2]='<a href="../../policies/academic_integrity">Academic Integrity</a>'
menu6[3]='<a href="../../policies/sexual_harassment">Sexual Harassment</a>'
menu6[4]='<a href="../../policies/forum_standards">Forum Standards</a>'
menu6[5]='<a href="../../policies/code_of_ethics">Code of Ethics</a>'
  
var menuwidth='135px' //default menu width
var menubgcolor=''  //menu bgcolor
var disappeardelay=250  //menu disappear speed onMouseout (in miliseconds)
var hidemenu_onclick="yes" //hide menu when user clicks within menu?
/////No further editting needed
var ie4=document.all
var ns6=document.getElementById&&!document.all
if (ie4||ns6)
document.write('<div id="dropmenudiv" style="visibility:hidden;width:'+menuwidth+';background-color:'+menubgcolor+'" onMouseover="clearhidemenu()" onMouseout="dynamichide(event)"></div>')
function getposOffset(what, offsettype){
var totaloffset=(offsettype=="left")? what.offsetLeft : what.offsetTop;
var parentEl=what.offsetParent;
while (parentEl!=null){
totaloffset=(offsettype=="left")? totaloffset+parentEl.offsetLeft : totaloffset+parentEl.offsetTop;
parentEl=parentEl.offsetParent;
}
return totaloffset;
}

function showhide(obj, e, visible, hidden, menuwidth){
if (ie4||ns6)
dropmenuobj.style.left=dropmenuobj.style.top="-500px"
if (menuwidth!=""){
dropmenuobj.widthobj=dropmenuobj.style
dropmenuobj.widthobj.width=menuwidth
}
if (e.type=="click" && obj.visibility==hidden || e.type=="mouseover")
obj.visibility=visible
else if (e.type=="click")
obj.visibility=hidden
}
function iecompattest(){
return (document.compatMode && document.compatMode!="BackCompat")? document.documentElement : document.body
}
function clearbrowseredge(obj, whichedge){
var edgeoffset=0
if (whichedge=="rightedge"){
var windowedge=ie4 && !window.opera? iecompattest().scrollLeft+iecompattest().clientWidth-15 : window.pageXOffset+window.innerWidth-15
dropmenuobj.contentmeasure=dropmenuobj.offsetWidth
if (windowedge-dropmenuobj.x < dropmenuobj.contentmeasure)
edgeoffset=dropmenuobj.contentmeasure-obj.offsetWidth
}
else{
var topedge=ie4 && !window.opera? iecompattest().scrollTop : window.pageYOffset
var windowedge=ie4 && !window.opera? iecompattest().scrollTop+iecompattest().clientHeight-15 : window.pageYOffset+window.innerHeight-18
dropmenuobj.contentmeasure=dropmenuobj.offsetHeight
if (windowedge-dropmenuobj.y < dropmenuobj.contentmeasure){ //move up?
edgeoffset=dropmenuobj.contentmeasure+obj.offsetHeight
if ((dropmenuobj.y-topedge)<dropmenuobj.contentmeasure) //up no good either?
edgeoffset=dropmenuobj.y+obj.offsetHeight-topedge
}
}
return edgeoffset
}
function populatemenu(what){
if (ie4||ns6)
dropmenuobj.innerHTML=what.join("")
}

function dropdownmenu(obj, e, menucontents, menuwidth){
if (window.event) event.cancelBubble=true
else if (e.stopPropagation) e.stopPropagation()
clearhidemenu()
dropmenuobj=document.getElementById? document.getElementById("dropmenudiv") : dropmenudiv
populatemenu(menucontents)
if (ie4||ns6){
showhide(dropmenuobj.style, e, "visible", "hidden", menuwidth)
dropmenuobj.x=getposOffset(obj, "left")
dropmenuobj.y=getposOffset(obj, "top")
dropmenuobj.style.left=dropmenuobj.x-clearbrowseredge(obj, "rightedge")+"px"
dropmenuobj.style.top=dropmenuobj.y-clearbrowseredge(obj, "bottomedge")+obj.offsetHeight+"px"
}
return clickreturnvalue()
}
function clickreturnvalue(){
if (ie4||ns6) return false
else return true
}
function contains_ns6(a, b) {
while (b.parentNode)
if ((b = b.parentNode) == a)
return true;
return false;
}
function dynamichide(e){
if (ie4&&!dropmenuobj.contains(e.toElement))
delayhidemenu()
else if (ns6&&e.currentTarget!= e.relatedTarget&& !contains_ns6(e.currentTarget, e.relatedTarget))
delayhidemenu()
}
function hidemenu(e){
if (typeof dropmenuobj!="undefined"){
if (ie4||ns6)
dropmenuobj.style.visibility="hidden"
}
}
function delayhidemenu(){
if (ie4||ns6)
delayhide=setTimeout("hidemenu()",disappeardelay)
}
function clearhidemenu(){
if (typeof delayhide!="undefined")
clearTimeout(delayhide)
}
if (hidemenu_onclick=="yes")
document.onclick=hidemenu

</script> <script type="text/javascript">
  //set active tab
 function setPage()
  {
         
    hrefString = document.location.href ? document.location.href : document.location;
    var arr1 = hrefString.split('/');
          var ddd=  (arr1.length<2) ? hrefString : arr1[arr1.length-2].toLowerCase();  
           if (document.getElementById(ddd) != null)
    {document.getElementById(ddd).className="navmaincurrent";}
  }
</script> 

<script type="text/javascript" src="../../jquery-1.2.2.pack.js"></script>
<script type="text/javascript" src="../../ddaccordion.js">
/***********************************************
* Accordion Content script- (c) Dynamic Drive DHTML code library (www.dynamicdrive.com)
* Visit http://www.dynamicDrive.com for hundreds of DHTML scripts
* This notice must stay intact for legal use
***********************************************/
</script>
<script type="text/javascript">
ddaccordion.init({
	headerclass: "submenuheader", //Shared CSS class name of headers group
	contentclass: "submenu", //Shared CSS class name of contents group
	revealtype: "click", //Reveal content when user clicks or onmouseover the header? Valid value: "click" or "mouseover
	collapseprev: true, //Collapse previous content (so only one open at any time)? true/false 
	defaultexpanded: [], //index of content(s) open by default [index1, index2, etc] [] denotes no content
	onemustopen: false, //Specify whether at least one header should be open always (so never all headers closed)
	animatedefault: false, //Should contents open by default be animated into view?
	persiststate: true, //persist state of opened contents within browser session?
	toggleclass: ["", ""], //Two CSS classes to be applied to the header when it's collapsed and expanded, respectively ["class1", "class2"]
	togglehtml: ["suffix", "<img src='../../images/plus.gif' class='statusicon' />", "<img src='../../images/minus.gif' class='statusicon' />"], //Additional HTML added to the header when it's collapsed and expanded, respectively  ["position", "html1", "html2"] (see docs)
	animatespeed: "normal", //speed of animation: "fast", "normal", or "slow"
	oninit:function(headers, expandedindices){ //custom code to run when headers have initalized
		//do nothing
	},
	onopenclose:function(header, index, state, isuseractivated){ //custom code to run whenever a header is opened or closed
		//do nothing
	}
})
</script>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<link rel="stylesheet" href="../../style.css" type="text/css">
<title>The Alliance for Global Education</title>
</head>
<body bgcolor="#FFFFFF" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0" style="top-margin:0px; margin-top:0px;">
<table id="Main Alliance" width="996" border="0" cellpadding="0" cellspacing="0" align="center">
	<tr><td colspan="2"><img src="../../images/index_01.jpg" width="996" height="4" alt=""></td></tr>
	<tr><td style="background-color:#cccccc;" valign="top"><img src="images/spacer.gif" width="1" height="79"></td>		
	    <td class="mainnav" style="border-right:#CCCCCC solid 1px; height:79px; background-color:#FFFFFF;">
			<div style="padding:0px 5px 0px 10px;">
			<A href="../../" class="menu">Home</A> | <A href="javascript:;" class="menu" onMouseover="dropdownmenu(this, event, menu1, '150px')" onMouseout="delayhidemenu()" id="nav">Programs</A> |  <A href="javascript:;" class="menu" onMouseover="dropdownmenu(this, event, menu2, '320px')" onMouseout="delayhidemenu()" id="nav">Sending Institutions</A> |  <A href="javascript:;" class="menu" onMouseover="dropdownmenu(this, event, menu3, '250px')" onMouseout="delayhidemenu()" id="nav">Application & Financial Info</A> |  <A href="javascript:;" class="menu" onMouseover="dropdownmenu(this, event, menu4, '150px')" onMouseout="delayhidemenu()" id="nav">Pre Departure</A> |  <A href="javascript:;" class="menu" onMouseover="dropdownmenu(this, event, menu5, '200px')" onMouseout="delayhidemenu()" id="nav">About Us</A> | <A href="javascript:;" class="menu" onMouseover="dropdownmenu(this, event, menu6, '325px')" onMouseout="delayhidemenu()" id="nav">Policies</A>
			</div>
		</td>
	</tr>
	<tr>
		<td>
			<a href="../../"><img src="../../images/logo.jpg" width="276" height="250" alt="Alliance for Global Education Logo" border="0"></a></td>
		<td><img src="../../images/sendinginstitutions.jpg" width="720" height="250" alt=""></td>
	</tr>
	<tr>
		<td valign="top" style="background-color:#CCCCCC;">
			<table cellpadding="0" cellspacing="0" width="100%">			
				<tr>
								<td style="background-color:#CCCCCC;" valign="top" align="center"> 
									<br>
									
									
									
									
								
									
									
									
									
									
									
									
									

											
										
									
									
									
									
									
										
									
									
									
								
									
										
									
									
														
								
								<div class="glossymenu" align="left">
																
									
									
									
										
									
																	
										
										
										<a href="../../sending_institutions/list_of_sending_institutions" class="menuitem"> <ul class="ulclass"><li class="liclass">List of sending institutions</li></ul></a>
										
																	
									
									
									
										
									
																	
										
										
										<a href="../../sending_institutions/credit_grades_and_transcripts" class="menuitem"> <ul class="ulclass"><li class="liclass">Credit, Grades, and Transcripts</li></ul></a>
										
																	
									
									
									
										
									
																	
										
										
										<a href="../../sending_institutions/visit_an_alliance_program_overseas" class="menuitem"> <ul class="ulclass"><li class="liclass">Visit an Alliance program overseas</li></ul></a>
										
																	
									
									
									
										
									
																	
										
										
										<a href="../../sending_institutions/have_an_alliance_staff_member_visit_your_campus" class="menuitem"> <ul class="ulclass"><li class="liclass">Have an Alliance staff member visit your campus</li></ul></a>
										
									
								</td>
							</tr>
						 
						 
				
				
						
			
			
			
			
			
			
			
			
			<tr>
				<td style="background-color:#CCCCCC;" valign="top">
					<div style="padding:10px 5px 10px 2px" align="center"><img src="../../images/india1.png" ></div>
					<div style="padding:10px 5px 5px 2px" align="center"><img src="../../images/china2.png" ></div>
					<div style="padding:10px 5px 5px 2px" align="center"><img src="../../images/xian3.png"></div>
				</td>
			</tr>
			
			
			
			</table>
		</td>
		<td style="background-color:#FFFFFF; border-right:solid 1px #cccccc;" valign="top">
			<div align="right" style="padding:5px 20px 0px 0px;"><a href="../../sitemap" class="othernav">Site Map</a> | <a href="../../about/contact_us/" class="othernav">Contact Us</a> | <a href="../../application_and_financial_info/apply_now/" class="othernav">Apply Now</a> | <a href="http://alliancechina.blogspot.com/" class="othernav" target="_blank">Blog</a> </div>
			<div style="padding:10px 10px 10px 20px;">
			<h1>Sorry, but you've reached this page in error.</h1>
			<p>Please <a href="/about/contact_us">contact us</a> and provide details of what lead you here.</p>
			<p>Thank you, Alliance for Global Education Staff</p>
			 
 
		        			
			</div>
			</td>
			</tr>
	<tr>
		<td colspan="2" style="border-right:solid 1px #999999;">
			<div style="padding:10px 0px 0px 0px;"><img src="../../images/index_01.jpg" width="996" height="4" alt=""></div>
		</td>
	</tr>
</table>
</body>
</html>


