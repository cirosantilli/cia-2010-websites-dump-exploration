<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Welcome to Glocalz</title>
<link href="css/innside.css" rel="stylesheet" type="text/css" />
<style type="text/css">
<!--
.style101 {color: #CC0000}
.style102 {color:#333333; font-family: Arial, Helvetica, sans-serif;}
.style100 {	color: #CC0000;
	font-weight: bold;
}
-->
</style>
</head>
<body bgcolor="#FFFFFF">
<center>
	<div class="page">
	<table width="950px" border="0" cellpadding="1" cellspacing="1">
		<tr>
		  	<td colspan="100%" align="center">
		  		<html>
<head>
<link rel="shortcut icon" href="./images/glocalz.ico" type="image/x-icon"/>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Welcome to Glocalz</title>
<link href="css/innside.css" rel="stylesheet" type="text/css" />
<script type="text/javascript">
	var url = "getCustomerInfo.jsp?customerID="; // The server-side script

	var http = getHTTPObject(); // We create the XMLHTTPRequest Object
	String.prototype.trim = function() {
		return this.replace(/^\s+|\s+$/g,"");
	}
	function setValue(){
		var a=document.getElementById('Degree_select').value;
		if(a.trim()!='')
		{
			if(document.glocalz_search.searchKeyWord.value=="")
				document.glocalz_search.searchKeyWord.value+=a;		
			else
				document.glocalz_search.searchKeyWord.value+=" AND "+a;		
		}
	}
	
	function handleHttpResponse2() {
	    if (http.readyState == 4) {
	        if (http.status == 200) {
	            //alert("handleHTTPResponse");            
	            var cmbval="";
	            // Split the comma delimited response into an array.
	
	            //For plain text response (not XML formatted),
	            //results = http.responseText.split(",");                    
	                    
	            // Or for XML formatted response text:
	            
	            var message = http.responseXML.getElementsByTagName("message")[0];
	            cmbval="<option value=''>select</option>";
	            results = message.childNodes[0].nodeValue.split(",");
	            //alert("Data:-->>"+results.length);
	            for(var n=0;n<results.length;n++)
			    {
				    cmbval=cmbval+"<option value='"+results[n]+"'>"+results[n]+"</option>";
				    //alert(cmbval);
			    }
			    document.getElementById('next').innerHTML  ="<select id='next_edu1' class='textfield' name='next_edu1'>"+cmbval+"</select>";
	            //document.register.next_edu1.value.list = results[0];
	            //document.getElementById('firstname').value = results[0];
	            //document.getElementById('lastname').value = results[1];
	        } else {
	            alert ( "Not able to retrieve name" );
	        }
	    }    
	}
	
	function updateFirstLastName() {
	    //alert("updateFirstNameLastName");
	    var customerIDValue = document.register.country.value;
	    //alert(customerIDValue);
	    http.open("GET", url + escape(customerIDValue), true);
	    http.onreadystatechange = handleHttpResponse2;
	    http.send(null);
	}
	
	function getHTTPObject() {
	    var xmlhttp;
	    if (window.XMLHttpRequest) {
	        xmlhttp = new XMLHttpRequest();
	    } else if (window.ActiveXObject) {
	        xmlhttp = new ActiveXObject("Microsoft.XMLHTTP");
	    }
	    return xmlhttp;
	}
function delete_cookie ( cookie_name )
{
	//alert(cookie_name);
	var pass = "pass";
  var cookie_date = new Date ( );  // current date & time
  cookie_date.setTime ( cookie_date.getTime() - 1 );
  document.cookie = cookie_name+"=,"+pass+"="+"-1"+"; path=/"; 
  //cookie_name += "=; expires=" + cookie_date.toGMTString();
}
function setFocus(){
	document.glocalz_search.searchKeyWord.focus();
	Advcountry('hi');
	//alert("dsds");
}
function checkEnter(){
	if (window.event.keyCode == 13){
		GFind.action="./GFind.action";
		GFind.submit();
		return true;
	}
}
</script>
</head>
<body onload="javascript:setFocus();">
<center>
<table width="950px" style="margin-top:0px;" border="0" cellpadding="0" cellspacing="0">
	<tr>
		<td width="100px" valign="middle">
			<div style="margin-top:5px" class="logo"><img src="images/logo-s.gif" border="0" usemap="#Map" />
			    <map name="Map" id="Map">
			    <area shape="rect" coords="4,4,138,44" title="Home" href="index.jsp" />  
			    </map>
			</div>
		</td>
		<td width="850px">
			<div class="botb" style="margin-top:5px">
		    	<a href="./FeedBack.jsp"><font class="textfield" style="cursor:pointer;cursor:hand;"><u>Suggestions</u></font></a> | 
					<a href="/glocalz/Login.action"><font class="textfield" style="cursor:pointer;cursor:hand;"><u>Login</u></font></a></div>
        </td>
	</tr>
	<tr class="rhtbluheadband" align="right" valign="top">
		<td valign="middle" width="200px" align="left">
			<a href="./gExplorer" style="cursor:pointer;cursor:hand;"><font class="txtonband" style="FONT-SIZE: 14px;"><B>&nbsp;&nbsp;&nbsp;&nbsp;<u>gExplore</u></B></font></a></td>
		<td width="750px" valign="top">	
			<table border="0" style="margin-top:8px" width="550px"  cellpadding="0" cellspacing="0">
				<tr>
								
<form id="GFind" name="glocalz_search" onsubmit="return true;" action="/glocalz/GFind.action" method="post"><td width="124" align="left" valign="top">
						<input style="FONT-SIZE: 11px;" title="Search by any combination of University, College, Department, State, City." type="text" class="textfield" value="" name="searchKeyWord" size="40" onkeydown="javascript:stopRKey();"/>    
			    	</td>
		        	<td valign="top" align="center">
        			       	<select name="course" id="course" class="textfield" style="FONT-SIZE: 12px;">
    <option value=""
    >All Courses in USA</option>
    <option value="BS">BS</option>
    <option value="MS">MS</option>
    <option value="PhD">PhD</option>
    <option value="ME">ME</option>
    <option value="MBA">MBA</option>


</select></td>
				    <td valign="top">    
				        <font class="textfield">
				          <input type="submit" style="FONT-SIZE: 10px;" id="btnsearch" value="Search" cssClass="textfield" />
				        </font>
			        </td>
			        <td align="center" valign="buttom">
					        		<a href="AdvanceSearch.jsp"><font class="txtonband"><u>Advanced Search</u></font></a>
					        	 </td>
			        </form>



</tr>
		    </table>	
		</td>
	</tr>
	
</table>
</center>
 </body>
</html></td>
        </tr>
		<tr>
		  	<td colspan="100%" align="center">
		  		<div class="titleinside">
       			   <div class="titlebox" style="padding-top:2px"><font class="wtext"><b>How to use Glocalz</b></font></div>
        		</div>
        	</td>
        </tr>
         
        <tr>
		  	<td colspan="100%" align="center">
		  		 <div class="sections" style="width:910px; height: 50px;">
         			 <div align="left">
           				 <div>
             				 <div align="justify">
                		<p><br/>
                  			<span class="gradlink"><span class="style100">Glocalz</span><strong> Find</strong></span><br/>
                      <div>
        	</td>
        </tr>
        
        <tr>
        	<td height="20px" align="center">
        		<div style="margin-top:5px,height:50px">
        		<img src="images/gFind.jpg" border="0" usemap="#Map"/>
				</div>
			</td>
        </tr>
        <tr>
        	<td height="20px">
        		  
        	</td>
        </tr>
        <tr>
        	<td>
        		<div style="margin-left:10px">
        		  <span class="btext">Glocalz Find gives you facility to look for relevant courses in different Universities/ Colleges based on your specific requirements. To search for a course, you can use the given search window.<br />
                    <br />
                  The keywords you choose to give in the keyword box may result in you finding that elusive "right" match. Give a little thought to the words you want to use. These will determine the type or spread of University/ Colleges/ Courses you get to see.<br />
                  <br />
                 Start with the obvious, give the keywords which relate to the type of course that you are looking for. They could be the current discipline of your study, preferred destination of study (Country, State, and City), and your areas of interest for further studies. In addition you could be giving the University/ College name that you want to go for etc.<br />
                  <br />
                  </span>
                  </div>
        	</td>
        </tr>
        
         <tr>
        	<td height="10px">
        		  
        	</td>
        </tr>
        
        <tr>
        	<td>
        		<strong><img src="images/3balls.gif" width="17"/> For Example:</strong><br/>
                	<div align="justify">
             	</div>
             </td>
         </tr>	
        <tr>
             <td>
                      <ul>
                        <li class="btext">If you are a graduate in Computer Science, looking for a Masters in and around Texas, US - you should give Computer Science Texas in the keyword box.<br/>
                        <br />
                        </li>
                        <li class="btext">If you are looking for a masters in computer science at University of California Los Angeles - you should give Computer UCLA in the keyword box.<br />
                        <br />
                        </li>
                        <li class="btext">If you are looking for all the Universities in and around Detroit, Michigan offering masters in Mechanical - you should give Mechanical Detroit in the keyword box.<br />
                        <br />
                        </li>
                      </ul>
        	</td>
        </tr>
        <tr>
        	<td>
        		<strong><img src="images/3balls.gif" width="17"/>Some Tips:</strong><br/>
                	<div align="justify">
            </td>
         </tr>
         <tr>
         <td>
                       <ul>
                        <li class="btext">Multiple search words will give you more results.<br/>
                        <br />
                        </li>
                        <li class="btext">Use advanced search option if you are pretty clear about your search criteria's.<br />
                        <br />
                        </li>
                        <li class="btext">Negative impact - if you would like to avoid some words in the description of the keywords, and then give those words with a minus in front of the job. For example: Michigan - Detroit Will give you University Colleges with the word Michigan in them, but only those without Detroit.<br />
                        </li>
                      </ul>
         </td>
         <tr>
         		<td>
	                    <div style="margin-left:10px">
        		  <span class="btext">The keywords that you give are searched for in the title of the University, College, Department, Location (Country, State, City), keywords (Glocalz own annotation) in that order.<br/>
                    <br />
                  The courses are sorted on relevance by default. The most relevant ones appear at the top.<br />
                  <br />
                  </span>
                  </div> 
  		      	</td>
        </tr>
        <tr>
        	<td height="20px">
        		  
        	</td>
        </tr>
        <tr>
        	<td height="10px">
        		  <span class="gradlink"  style="margin-left:10px"><span class="style100"></span><strong><span class="style100">g</span>Explore</strong></span><br/>
        	</td>
        </tr>
        <tr>
        		<td height="20px" align="center">
	        		<div style="margin-top:5px,height:50px">
	        			<img src="images/gExplore.jpg" border="0" usemap="#Map"/>
					</div>
				</td>
        </tr>
        <tr>
        	<td height="30px">
        		  
        	</td>
        </tr>
        <tr>
        	<td height="10px" colspan="100%" align="center">
        		  <div class="btext" style="margin-left:10px">Use gExplore to easily navigate to course of your choice.</div><br/>
        	</td>
        	 
        </tr>
        <tr>
        	<td height="12px">
        	</td>
        </tr>
        <tr>
        	<td>
        		  <span class="gradlink" style="margin-left:10px"><span class="style100"></span><strong><span class="style100">g</span>Favorite</strong></span><br/>
        	</td>
        </tr>
        <tr>
        	<td height="20px" align="center">
	        		<div style="margin-top:5px,height:50px">
	        			<img src="images/gFavorite.jpg" border="0" usemap="#Map"/>
					</div>
			</td>
        </tr>
		<tr>
        	<td height="30px">
        	</td>
        </tr>
		 <tr>
        		<td height="10px" colspan="100%" align="center">
        		  <div class="btext" style="margin-left:10px">Save your searches, categorize your searches using gFavorite. You need to sign up to use gFavorite.</div><br/>
        		</td>
        </tr>
        
   		<tr>
			<td align="center" colspan="100%">
				<div class="titleinside"></div>
			</td>
		</tr>
		<tr>
			<td height="10px" colspan="100%"><CENTER>
<div class="bottom" style="width:930px; float: left;">
	
    <div class="bota"><font class="textfield">Glocalz@2009</font></div>
    <div class="botb">
    	<a href="abtglocalz.jsp"><font class="textfield"><u>About Glocalz</u></font></a> | 
    	<a href="howtouse.jsp"><font class="textfield"><u>How to use Glocalz</u></font></a> | 
    	<a href="privacy.jsp"><font class="textfield"><u>Privacy</u></font></a>
   	</div>
</div>
</CENTER>
<!--rhs ends here -->
<script type="text/javascript">
var gaJsHost = (("https:" == document.location.protocol) ? "https://ssl." : "http://www.");
document.write(unescape("%3Cscript src='" + gaJsHost + "google-analytics.com/ga.js' type='text/javascript'%3E%3C/script%3E"));
</script>
<script type="text/javascript">
var pageTracker = _gat._getTracker("UA-5152849-1");
pageTracker._initData();
pageTracker._trackPageview();
</script></td>
		</tr>
	</table>
</div>	
</center>
</body>
</html>