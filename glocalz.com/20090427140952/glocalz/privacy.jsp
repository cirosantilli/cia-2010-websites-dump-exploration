<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Welcome to Glocalz</title>
<link href="css/innside.css" rel="stylesheet" type="text/css" />
<style type="text/css">
<!--
.style101 {color: #CC0000}
.style103 {font-size: 16px}
-->
</style>
</head>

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
</html><body bgcolor="#FFFFFF">
<center>
  <div class="page">
    <!--top band starts here -->
    <div class="botband">
      <div class="right" style="width:750px; float: left;"  >
        <div class="rightinside" style="height:2500px; float: left;"> 
        <!--section stsrts here -->
        <div class="titleinside">
          <div class="titlebox" style="padding-top:2px"><font class="wtext"><b>Privacy Policy</b></font></div>
        </div>
        <div class="sections" style="width:910px; height: 720px;">
          <div align="left">
            <div>
              <div align="justify">
                <p class="textfield">This policy is effective as of October 16, 2008.</p>
                <div>
                  <h2 align="justify" class="gradlink style103"><span class="style101">Glocalz's</span> Privacy Policy</h2>
                  <div align="justify" class="btext">Glocalz's Privacy Policy is designed to help you understand how  we collect and use the personal information, and  help you make informed decisions when using Glocalz, located at  www.glocalz.com and its directly associated domains (collectively,  &quot;Glocalz&quot; or &quot;Website&quot;) </div>
                  <p align="justify" class="btext">By using or accessing Glocalz, you are accepting the practices described in this Privacy Policy. <br />
                  </p>
                  <h2 align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext">The Information We Collect</span></h2>
                  <p align="justify" class="btext">When  you visit Glocalz you provide us with two types of information:  personal information you knowingly choose to disclose that is collected  by us and Web Site use information collected by us as you interact with  our Web Site.</p>
                  <p align="justify" class="btext">When you register with Glocalz, you provide us with certain  personal information, such as your name, your email address, your  telephone number, your address, your gender, schools attended and any  other personal or preference information that you provide to us.</p>
                  <p align="justify" class="btext">When you enter Glocalz, we collect your browser type and IP  address. This information is gathered for all Glocalz visitors. In  addition, we store certain information from your browser using  &quot;cookies.&quot; A cookie is a piece of data stored on the user's computer  tied to information about the user. We use session ID cookies to  confirm that users are logged in. These cookies terminate once the user  closes the browser. By default, we use a persistent cookie that stores  your login ID (but not your password) to make it easier for you to  login when you come back to Glocalz. You can remove or block this  cookie using the settings in your browser if you want to disable this  convenience feature.</p>
                  <p align="justify" class="btext">When you use Glocalz, you may set up your personal profile, perform searches and queries, and transmit information  through various channels. We collect this information so that we can  provide you the service and offer personalized features. When you update  information, we usually keep a backup copy of the prior version for a  reasonable period of time to enable reversion to the prior version of  that information.</p>
                  <p align="justify" class="btext">You post User Content (as defined in the Glocalz Terms of Use)  on the Site at your own risk. We cannot control the  actions of other Users with whom you may choose to share your   information on forums/ blogs. Therefore, we cannot and do not guarantee that User  Content you post on the Site will not be viewed by unauthorized  persons. We are not responsible for circumvention of any privacy  settings or security measures contained on the Site. You understand and  acknowledge that, even after removal, copies of User Content may remain  viewable in cached and archived pages or if other Users have copied or  stored your User Content.</p>
                  <p align="justify" class="btext">Any improper collection or misuse of information provided on  Glocalz is a violation of the Glocalz Terms of Service and should be  reported to <a href="mailto:privacy@glocalz.com">privacy@glocalz.com</a> .</p>
                  <p align="justify" class="btext">If you choose to use our invitation service to tell a friend about  our site, we will ask you for information needed to send the  invitation, such as your friend's email address. We will automatically  send your friend a one-time email or instant message inviting him or  her to visit the site. Glocalz stores this information to send this  one-time invitation, to register a friend connection if your invitation  is accepted, and to track the success of our referral program. Your  friend may contact us at <a href="mailto:contact@glocalz.com">contact@glocalz.com</a> to request that we remove this information from our database.</p>
                  <p align="justify" class="btext">Glocalz may also collect information about you from other sources,  such as newspapers, blogs, instant messaging services, and other users  of the Glocalz service through the operation of the service in order to provide you with more useful information and a  more personalized experience.</p>
                  <p align="justify" class="btext">By using Glocalz, you are consenting to have your personal data transferred to and processed by Glocalz.<br />
                  </p>
                  <h2 align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext">Children Under Age 13</span></h2>
                  <p align="justify" class="btext">Glocalz  does not knowingly collect or solicit personal information from anyone  under the age of 13 or knowingly allow such persons to register. If you  are under 13, please do not attempt to register for Glocalz or send  any information about yourself to us, including your name, address,  telephone number, or email address. No one under age 13 may provide any  personal information to or on Glocalz. In the event that we learn that  we have collected personal information from a child under age 13  without verification of parental consent, we will delete that  information as quickly as possible. If you believe that we might have  any information from or about a child under 13, please contact us at <a href="mailto:contact@glocalz.com">contact@glocalz.com</a> .</p>
                  <h2 align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext">Children Between the Ages of 13 and 18</span></h2>
                  <p align="justify" class="btext">We  recommend that minors over the age of 13 ask their parents for  permission before sending any information about themselves to anyone  over the Internet.</p>
                  <h2 align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext">Use of Information Obtained by Glocalz</span></h2>
                  <p align="justify" class="btext">When  you register with Glocalz, you create your own profile. We  may occasionally use your name and email address to send you  notifications regarding new services offered by Glocalz that we think  you may find valuable. Profile information is used by Glocalz primarily to be presented  back to and edited by you when you access the service. Limited pieces of your profile information may be made  available to third party search engines.<br />
                  </p>
                  <div align="justify" class="btext">Glocalz  may use information in your profile without identifying you  as an individual to third parties. We do this for purposes such as  personalizing advertisements and promotions on  Glocalz. We believe this benefits you. You can know more about the  world around you and, where there are advertisements, they're more  likely to be interesting to you. For example, if you put your area of  interest in your profile, we might serve you an advertisement  highlighting  a seminar on a similar area of interest one in your town. </div>
                  <p align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext"><strong>Sharing Your Information with Third Parties</strong></span></p>
                  <p align="justify" class="btext">We share your information with third parties only in  limited circumstances where we believe such sharing is 1) reasonably  necessary to offer the service, 2) legally required or, 3) permitted by  you. For example:<br />
                  </p>
                  <div align="justify"><span class="btext"><br />
                      </span>
                    <ul>
                        <li class="btext">We may  provide information to service providers to help us bring you the  services we offer. Specifically, we may use third parties to facilitate  our business, such as to host the service at a co-location facility for  servers, to send out email updates about Glocalz, to offer an online admission application process, or to provide  search results or links (including sponsored links). In connection with  these offerings and business operations, our service providers may have  access to your personal information for use for a limited time in  connection with these business activities. Where we utilize third  parties for the processing of any personal information, we implement  reasonable contractual and technical protections limiting the use of  that information to the Glocalz-specified purposes.</li>
                        <li class="btext">We occasionally  provide demonstration accounts that allow non-users a glimpse into the  Glocalz world. Such accounts have only limited capabilities and passwords are changed regularly to limit  possible misuse.</li>
                        <li class="btext">We may be required to disclose user  information pursuant to lawful requests, such as subpoenas or court  orders, or in compliance with applicable laws. We do not reveal  information until we have a good faith belief that an information  request by law enforcement or private litigants meets applicable legal  standards. Additionally, we may share account or other information when  we believe it is necessary to comply with law, to protect our interests  or property, to prevent fraud or other illegal activity perpetrated  through the Glocalz service or using the Glocalz name, or to prevent  imminent bodily harm. This may include sharing information with other  companies, lawyers, agents or government agencies.</li>
                        <li class="btext">We let you choose to share information with marketers or electronic commerce providers through on-site offers.</li>
                        <li class="btext">We  may offer or provide services jointly with other companies on  Glocalz. You can tell when another company is involved in any service provided on Glocalz, and we may share customer information  with that company in connection with your use of that service.</li>
                        <li class="btext">Glocalz  Beacon is a means of sharing actions you have taken on third party  sites, such as when you make a purchase or post a review, with your  friends on Glocalz. In order to provide you as a Glocalz user with  clear disclosure of the activity information being collected on third  party sites and potentially shared with your friends on Glocalz, we  collect certain information from that site and present it to you after  you have completed an action on that site. You have the choice to have  Glocalz discard that information.<br />
                          Like  many other websites that interact with third party sites, we may  receive some information even if you are logged out from Glocalz, or  that pertains to non-Glocalz users, from those sites in conjunction  with the technical operation of the system. In cases where Glocalz  receives information on users that are not logged in, or on  non-Glocalz users, we do not attempt to associate it with individual  Glocalz accounts and will discard it.</li>
                        <li class="btext">If the ownership of all  or substantially all of the Glocalz business, or individual business  units owned by Radix Business Models Pvt. Ltd., were to change, your user information  may be transferred to the new owner so the service can continue  operations. In any such transfer of information, your user information  would remain subject to the promises made in any pre-existing Privacy  Policy.</li>
                      </ul>
                  </div>
                  <h2 align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext">Links</span></h2>
                  <p align="justify" class="btext">Glocalz  may contain links to other websites. We are of course not responsible  for the privacy practices of other web sites. We encourage our users to  be aware when they leave our site to read the privacy statements of  each and every web site that collects personally identifiable  information. This Privacy Policy applies solely to information  collected by Glocalz.</p>
                  <h2 align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext">Third Party Advertising</span></h2>
                  <p align="justify" class="btext">Advertisements  that appear on Glocalz are sometimes delivered (or &quot;served&quot;) directly  to users by third party advertisers. They automatically receive your IP  address when this happens. These third party advertisers may also  download cookies to your computer, or use other technologies such as  JavaScript and &quot;web beacons&quot; to measure the  effectiveness of their ads and to personalize advertising content.  Doing this allows the advertising network to recognize your computer  each time they send you an advertisement in order to measure the  effectiveness of their ads and to personalize advertising content. In  this way, they may compile information about where individuals using  your computer or browser saw their advertisements and determine which  advertisements are clicked. Glocalz does not have access to or control  of the cookies that may be placed by the third party advertisers. Third  party advertisers have no access to your contact information stored on  Glocalz unless you choose to share it with them.</p>
                  <p align="justify" class="btext">This privacy policy covers the use of cookies by Glocalz and does  not cover the use of cookies or other tracking technologies by any of  its advertisers.</p>
                  <h2 align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext">Changing or Removing Information</span></h2>
                  <p align="justify" class="btext">Access  and control over most personal information on Glocalz is readily  available through the profile editing tools. Glocalz users may modify  or delete any of their profile information at any time by logging into  their account. Information will be updated immediately. Individuals who  wish to deactivate their Glocalz account may do so on the My Account  page.<br />
                  </p>
                  <h2 align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext">Security</span></h2>
                  <p align="justify" class="btext">Glocalz  takes appropriate precautions to protect our users' information. Your  account information is located on a secured server behind a firewall.  When you enter sensitive information (such as credit card number or  your password), we encrypt that information using secure socket layer  technology (SSL). (To learn more about SSL, go to <a href="http://en.wikipedia.org/wiki/Secure_Sockets_Layer">http://en.wikipedia.org/wiki/Secure_Sockets_Layer</a>).  Because email and instant messaging are not recognized as secure  communications, we request that you not send private information to us  by email or instant messaging services. If you have any questions about  the security of Glocalz Web Site, please contact us at <a href="mailto:privacy@glocalz.com">privacy@glocalz.com</a> </p>
                  <h2 align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext">Terms of Use, Notices and Revisions</span></h2>
                  <p align="justify" class="btext">Your use of  Glocalz, and any disputes arising from it, is subject to this Privacy  Policy as well as our Terms of Use and all of its dispute resolution  provisions including arbitration, limitation on damages and choice of  law. We reserve the right to change our Privacy Policy and our Terms of  Use at any time. Non-material changes and clarifications will take  effect immediately, and material changes will take effect within 30  days of their posting on this site. If we make changes, we will post  them and will indicate at the top of this page the policy's new  effective date. If we make material changes to this policy, we will  notify you here, by email, or through notice on our home page. We  encourage you to refer to this policy on an ongoing basis so that you  understand our current privacy policy. Unless stated otherwise, our  current privacy policy applies to all information that we have about  you and your account.</p>
                  <h2 align="justify" class="btext"><strong class="gradlink"><img src="images/3balls.gif" width="17" height="12" /></strong><span class="bluetext">Contacting the Web Site</span></h2>
                  <p align="justify" class="btext">If you have any questions about this privacy policy, please contact us at <a href="mailto:privacy@glocalz.com">privacy@glocalz.com</a>.  You may also contact us by mail at &quot;Shree Swami Samarth&quot; Buliding, Plot  No: 64, Adhaypak Society, Aranyeshwar, Pune - 411 009, India.</p>
                </div>
              </div>
            </div>
            <div></div>
          </div>
        </div>
        
        <!--sections ends here -->
</div>
        
        
<CENTER>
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
</script></div>
  </div>
  </div>
  <!--rhs ends here -->
  </div>
</center>
</body>
</html>