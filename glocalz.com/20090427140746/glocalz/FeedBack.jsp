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
<table width="950px" cellpadding="0" cellspacing="0" border="0">
	<tr>
		<td colspan="100%"><html>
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
					<a href="/glocalz/Login.action;jsessionid=EAAA881A30DDA6BCC5D71D6F355E471C"><font class="textfield" style="cursor:pointer;cursor:hand;"><u>Login</u></font></a></div>
        </td>
	</tr>
	<tr class="rhtbluheadband" align="right" valign="top">
		<td valign="middle" width="200px" align="left">
			<a href="./gExplorer" style="cursor:pointer;cursor:hand;"><font class="txtonband" style="FONT-SIZE: 14px;"><B>&nbsp;&nbsp;&nbsp;&nbsp;<u>gExplore</u></B></font></a></td>
		<td width="750px" valign="top">	
			<table border="0" style="margin-top:8px" width="550px"  cellpadding="0" cellspacing="0">
				<tr>
								
<form id="GFind" name="glocalz_search" onsubmit="return true;" action="/glocalz/GFind.action;jsessionid=EAAA881A30DDA6BCC5D71D6F355E471C" method="post"><td width="124" align="left" valign="top">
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
		<td colspan="100%">
			<div style="float: left;">
	        <div class="titleinside">
	          <div class="bluebox" style="padding-top:2px; border-right: 0px;"><font class="wtext" ><b>Suggestions</b></font></div>
	        </div>
		</td>
	</tr>
	<tr>
		<td colspan="100%" align="center"><span class="btext" style="COLOR:RED"></span></td>
	</tr>
	<tr>
		<td colspan="100%">
		<div class="titleinside" style="height:20px; margin-top:15px; width: 930px;">
		  <div align="left" class="bluetext"><strong>Please Enter Following Information</strong></div>
		</div>
		</td>
	</tr>
	<tr>
		<td height="10px" colspan="100%">&nbsp;
		</td>
	</tr>
				
<form id="feedback" name="feedback" onsubmit="return true;" action="/glocalz/feedback.action;jsessionid=EAAA881A30DDA6BCC5D71D6F355E471C" method="post"><tr>
		<td align="left" width="180px">
			  <font class="btext">Email :</font><span class="redtexts"></span> <span class="redtexts">*</span>
		</td>
		<td align="left">
			<input type="text" name="email" value="" id="feedback_email" class="textfield"/></td>
	</tr>
	<tr>
		<td height="10px" colspan="100%">&nbsp;
		</td>
	</tr>
	<tr>
		<td align="left" valign="top" width="20%">
			  <font class="btext">Your comments please :</font><span class="redtexts"></span> <span class="redtexts">*</span>
		</td>
		<td align="left">
			<textarea name="comment" cols="40" rows="10" id="feedback_comment" class="textfield"></textarea></td>
	</tr>
	<tr>
		<td height="10px" colspan="100%">&nbsp;
		</td>
	</tr>
	<tr>
		<td align="center" colspan="100%">
			<div class="line"></div>
		</td>
	</tr>
	<tr>
		<td height="10px" colspan="100%">&nbsp;
		</td>
	</tr>
	<tr>
		<td height="60px" align="left" width="180px">
			  <font class="btext"></font>
		</td>
		<td align="left">
			<input name="button" type="submit" class="textfield" id="button" style="cursor:pointer"  value="Submit" />
		</td>
	</tr>
	</form>



<tr>
		<td align="center" colspan="100%">
			<div class="titleinside"></div>
		</td>
	</tr>
	<tr>
		<td height="25px" colspan="100%"><CENTER>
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
</center>
</body>
</html>