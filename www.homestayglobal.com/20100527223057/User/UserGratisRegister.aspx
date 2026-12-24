
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>
	Register: Homestay Shanghai, Home Hotel Shanghai, Home Exchange Shanghai, Shanghai Expo Accommodation, Shanghai Travel, Chinese and other language learning, world travel, China travel...
</title><meta name="description" content="To register at homestayglobal.com for home stay, home exchange, home hotel, bed and breakfast, Chinese and other languages learning, China travel..." /><meta name="keywords" content="Homestay Shanghai, Home Hotel Shanghai, Home Exchange Shanghai, Shanghai Expo Accommodation, Shanghai Travel, homestay, home hotel, home exchange, bed and breakfast, Shanghai Expo, 2010 Expo, Chinese learning, China travel, Shanghai travel, Beijing travel" /><link href="../css/page2.css" rel="stylesheet" type="text/css" />
    <style type="text/css">
        .STYLE4
        {
            color: #8b8b8b;
        }
        .style1
        {
            width: 77px;
        }
        .style2
        {
            height: 10px;
            width: 77px;
        }
    </style>
    <link href="../css/Public.css" rel="stylesheet" type="text/css" />

    <script src="../js/CreateImage.js" type="text/javascript"></script>

    <script language="javascript" type="text/javascript">

var xmlHttp=false;
 
function CheckUserName()
{
var username=document.getElementById("TxtUserName").value;
var reg=/^\s*[.A-Za-z0-9_-]{5,15}\s*$/;

if(!reg.test(username))
{
 
document.getElementById("TxtUserName").value="";

document.getElementById("lbshow").innerHTML="Use 5-15 characters（A-Za-z0-9 _ - .),no spaces.";
return;
}


//function checkUserName()
//{
var tbUserName= document.getElementById("TxtUserName").value;
if(tbUserName==""||tbUserName==null)
return;
try
{
xmlHttp= new ActiveXObject("Msxml2.XMLHTTP");
}
catch(e)
{
 try
 {
 xmlHttp= new ActiveXObject("Microsoft.XMLHTTP");
 }
 catch(e2)
 {xmlHttp=false;}
}
if(!xmlHttp && typeof XMLHttpRequest !='undefined')
{
xmlHttp=new XMLHttpRequest();
}
var url="UserEmailHandler.ashx?UserName="+document.getElementById("TxtUserName").value+"&ISDel=1";   
xmlHttp.open("GET",url,true);
       
xmlHttp.onreadystatechange=callBack_CheckUserName;
xmlHttp.send(null);
}


function callBack_CheckUserName()
{
if(xmlHttp.readyState==4)
{
var isValid=xmlHttp.responseText;
var checkResult=document.getElementById("lbshow");
//checkResult.innerHTML=(isValid=="true")?"you can use it":"Please choose another name!";
if(isValid=="false")
{
checkResult.innerHTML="<span style=color:Red>This user name has been registered!</span>";
document.getElementById("TxtUserName").value="";
}
else
{
checkResult.innerHTML="<span style=color:Green>Congratulations, this user name can be registered!</span>";
}
}
}


function CheckEmail()
{
var username=document.getElementById("TxtEmail").value;
var reg=/^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/
if(!reg.test(username))
{
 
document.getElementById("TxtEmail").value="";
document.getElementById("labEmail").innerHTML="(Please enter a valid information, we will confirm your registration information to send to this E-mail)!";
return;
}
var tbUserName= document.getElementById("TxtEmail").value;
if(tbUserName==""||tbUserName==null)
return;
try
{
xmlHttp= new ActiveXObject("Msxml2.XMLHTTP");
}
catch(e)
{
 try
 {
 xmlHttp= new ActiveXObject("Microsoft.XMLHTTP");
 }
 catch(e2)
 {xmlHttp=false;}
}
if(!xmlHttp && typeof XMLHttpRequest !='undefined')
{
xmlHttp=new XMLHttpRequest();
}
var url="UserEmailHandler.ashx?UserName="+document.getElementById("TxtEmail").value+"&ISDel=2";   
xmlHttp.open("GET",url,true);
       
xmlHttp.onreadystatechange=callBack_CheckEmail;
xmlHttp.send(null);
}
function callBack_CheckEmail()
{
if(xmlHttp.readyState==4)
{
var isValid=xmlHttp.responseText;
var checkResult=document.getElementById("labEmail");
 
if(isValid=="false")
{

checkResult.innerHTML="<span style=color:Red>This mailbox has been registered!</span>";
document.getElementById("TxtEmail").value="";

}
else
{
checkResult.innerHTML="<span style=color:Green>Congratulations, this mailbox can be used!</span>";
}
}
}
    </script>

</head>
<body>
    <form name="form1" method="post" action="UserGratisRegister.aspx" id="form1">
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="/wEPDwUKMTU5NjYxMDkwMA9kFgICAw9kFgQCAQ9kFgQCAQ8PFgIeBFRleHRlZGQCBA8PFgIeB1Zpc2libGVoZGQCAw9kFgICBw8QDxYGHg1EYXRhVGV4dEZpZWxkBQxHcm91b3BFTk5hbWUeDkRhdGFWYWx1ZUZpZWxkBQdHcm91cElEHgtfIURhdGFCb3VuZGdkEBUCCkluZGl2aWR1YWwHQ29tcGFueRUCATEBMhQrAwJnZ2RkGAEFHl9fQ29udHJvbHNSZXF1aXJlUG9zdEJhY2tLZXlfXxYDBRJUb3AxJEltZ0J1dFNlbGVjY3QFCUNoZWNrQm94MQUFQnV0T0s4Plvcap+CAHtOvk3QP4JWA9nwyg==" />


<script src="/ScriptResource.axd?d=3z8ZMwz_ldQpwYPeERf53EE8GyE8H8AF1DbLUWoRdlP2LqGQhDwS6D51mqi2qfvLGt8pR7d42HeWIFhtU6HrJM-B75oegS6fkNKH9wcJki81&amp;t=634061714542968750" type="text/javascript"></script>
<script type="text/javascript">
//<![CDATA[
if (typeof(Sys) === 'undefined') throw new Error('ASP.NET Ajax client-side framework failed to load.');
//]]>
</script>

    <div class="bj">
        

<script src="/js/aircity.js" type="text/javascript"></script>

<script src="/js/jquery.js" type="text/javascript"></script>

<script src="/js/j.suggest.js" type="text/javascript"></script>

<script src="/js/j.dimensions.js" type="text/javascript"></script>

<link href="/css/Aptitude.css" rel="stylesheet" type="text/css" />
<script src="/js/Jspublic.js" type="text/javascript"></script>
<script type="text/javascript">
		
		function SendXinxi()
			{
			         window.open("/UserBackAdmin/Default.aspx","发布");
			}	

</script>

<div id="top">
    <div class="head">
        <div class="head_1">
            Hello, 
            <span id="Top1_LabUserName"></span> Welcome to Homestayglobal!</div>
        <div class="head_2">
            <a href="/User/UserLogin.aspx" target="_blank">
                <span id="Top1_LabLog">&nbsp;&nbsp;[Login]</span></a></div>
        <div class="head_3"  style="width:120px">
            <a href="/User/UserGratisRegister.aspx" target="_blank">
                <span id="Top1_Labreg">[Register for Free]</span></a>
            
        </div>
        
           <div class="head_3">
            <a href="/Pay/CarList.aspx">your shopping basket has <span id="Top1_spanNumber"> 0 </span> products</a>
           </div>
          <div class="head_4">
            <div class="head_4left">
                <a href="#"></a><a href="/Home/Questions.html">
                    <img src="/images/display_07.gif" border="0" /></a></div>
            <div class="head_4Rig">
                 <a href="/Home/Questions.html" style="">FAQ</a></div>
        </div>
        <div class="head_5">
            <div class="head_5left">
                <a href="http://www.homestayglobal.com/bbsEN/default.aspx" target="_blank">
                    <img src="/images/index_1.jpg" border="0" /></a></div>
            <div class="head_5Rig">
                   <a href="http://www.homestayglobal.com/bbsEN/default.aspx" target="_blank" style="">Community</a></div>
        </div>
        <div class="head_5">
            <div class="head_5left">
                <a href="#"></a><a href="/UserBackAdmin/Default.aspx">
                    <img src="/images/index_2.jpg" width="12" height="13" border="0" /></a></div>
            <div class="head_5Rig">
                <a href="/Home/selfservice.html" style="">HSG Service</a></div>
        </div>
        <div class="head_5">
            <div class="head_5left">
                <a href="#"></a><a href="/Home/selfservice.html">
                    <img src="/images/index_3.jpg" width="12" height="13" border="0" /></a></div>
            <div class="head_5Rig">
                <a href="/UserBackAdmin/Default.aspx" style="">HSG DIY</a></div>
        </div>
    </div>
    <div class="Navigation">
        <div class="logo">
            <a href="/Default.html">
                <img src="/images/display_19.gif" width="332" height="71" border="0" /></a></div>
        <div class="menu">
            <div class="menu_1">
                <ul>
                    <li><a href="/Default.html" target="_blank">HSG Home</a></li>
                    <li><a href="/UserBackAdmin/PersonaData.aspx" target="_blank">HSG File</a></li>
                    <li><a href="/UserBackAdmin/Default.aspx" target="_blank">HSG DIY</a></li>
                    <li><a href="/UserBackAdmin/ReceiveEmail.aspx" target="_blank">HSG Email</a></li>
                    <li><a href="/Home/selfservice.html">HSG Service</a></li>
                </ul>
            </div>
            <div class="menu_2">
                <div class="menu_2Left">
                    <img src="/images/display_22.gif" /></div>
                <div class="menu_2Cen">
                    <div class="menu_2Cen1">
                        <div class="MCen1L">
                            Search：</div>
                        <div class="MCen1L2">
                            <label>
                                 
                                <select name="Top1$DropType" id="Top1_DropType">
	<option value="1">Host</option>
	<option value="2">Guest</option>
	<option value="3">Agency</option>

</select>
                                
                            </label>
                        </div>
                        <div class="MCen1L">
                            By：</div>
                        <div class="MCen1L2">
                            <label>
                                <input   id="TxtTop_country" name="TxtTop_country"   type="text" onfocus="if(this.value=='Country') this.value=''"
                                    onblur="if(this.value=='') this.value='Country'" size="4"  onchange="javascript:search('TxtTop_country');" value="Country" />
                                <div id='suggest4'>
                                </div> 
                            </label>
                        </div>
                        <div class="MCen1L2">
                            <label>
                                <input  id="TxtTop_city" name="TxtTop_city"  type="text" size="4" onfocus="if(this.value=='City') this.value=''"
                                    onblur="if(this.value=='') this.value='City'" onchange="javascript:search('TxtTop_city');" value="City" />
                                <div id='suggest6'>
                                </div>
                            </label>
                        </div>
                        <div class="MCen1L3" >
                            <label>
                                <input   type="text" id="Textkey" name="Textkey" onfocus="if(this.value=='Keyword: east, west, home best!') this.value=''"
                                    onblur="if(this.value=='') this.value='Keyword: east, west, home best!'" onchange="javascript:search('Textkey');" value="Keyword: east, west, home best!" size="17" />
                            </label>
                        </div>
                        <div class="MCen1L4">
                            
                             
                            <input type="image" name="Top1$ImgButSelecct" id="Top1_ImgButSelecct" src="../images/display_28.gif" onclick="javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions(&quot;Top1$ImgButSelecct&quot;, &quot;&quot;, true, &quot;&quot;, &quot;&quot;, false, false))" border="0" />   </div>
                        <div class="MCen1L5">
                            <a href="#" onclick="SendXinxi()">
                                <img src="/images/display_30.gif" width="79" height="21" border="0" /></a> </div>
                    </div>
                </div>
                <div class="menu_2Rig">
                    <img src="/images/display_25.gif" /></div>
            </div>
        </div>
    </div>
</div>

        <div id="Content">
            <div class="ConTop">
            </div>
            <div class="ConCenter">
                <div class="ConCenter1">
                    <div id="Pan1">
	
                        <div class="ConCenRight8">
                            <div class="ConCenRight8_1">
                                Registration is free
                            </div>
                            <div class="ConCenRight8_2">
                                <table align="left" border="0" cellpadding="0" cellspacing="0" height="306" 
                                    width="428">
                                    <tr>
                                        <td align="left" valign="middle" class="style1">
                                            Username:
                                        </td>
                                        <td align="left" valign="middle" width="140">
                                            <label>
                                            &nbsp;<label><input name="TxtUserName" type="text" id="TxtUserName" title="Allow 4-15 bytes, allowing alphanumeric characters and underscores!" onblur="CheckUserName()" />
                                            </label>
                                            </label>
                                        </td>
                                        <td align="left" valign="middle" width="182">
                                            &nbsp;
                                        </td>
                                        <td align="left" valign="middle" width="5">
                                            &nbsp;</td>
                                    </tr>
                                    <tr>
                                        <td align="left" height="30" valign="middle" class="style1">
                                            &nbsp;</td>
                                        <td align="left" colspan="2" valign="middle">
                                            <span style="color: #00cc00">
                                            <span id="lbshow">Use 5-15 characters（A-Za-z0-9 _ - .),no 
                                            spaces.</span>
                                            </span>
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;</td>
                                    </tr>
                                    <tr>
                                        <td align="left" valign="middle" class="style1">
                                            UserType:
                                        </td>
                                        <td align="left" valign="middle" width="140">
                                            <label>
                                            <label>
                                            <select name="DropUserType" id="DropUserType">
		<option value="1">Individual</option>
		<option value="2">Company</option>

	</select>
                                            </label>
                                            &nbsp;</label></td>
                                        <td align="left" valign="middle" width="182">
                                            &nbsp;</td>
                                        <td align="left" valign="middle" width="5">
                                            &nbsp;</td>
                                    </tr>
                                    <tr>
                                        <td align="left" height="10" valign="middle" class="style1">
                                        </td>
                                        <td align="left" colspan="2" valign="middle">
                                            <font color="#00c000">Please Select UserType</font></td>
                                        <td align="left" valign="middle">
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="left" valign="middle" class="style1">
                                            Password:</td>
                                        <td align="left" valign="middle">
                                            <input name="TxtPwd" type="password" id="TxtPwd" />
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;</td>
                                    </tr>
                                    <tr>
                                        <td align="left" colspan="3" height="10" valign="middle">
                                            <span style="color: #00cc00">
                                            &nbsp;
                                            </span>
                                        </td>
                                        <td align="left" valign="middle">
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="left" valign="middle" class="style1">
                                            Re-type Password:</td>
                                        <td align="left" valign="middle">
                                            <input name="TxtPwdC" type="password" id="TxtPwdC" />
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;</td>
                                    </tr>
                                    <tr>
                                        <td align="left" valign="center" class="style2">
                                        </td>
                                        <td>
                                        </td>
                                        <td>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="left" height="35" valign="middle" class="style1">
                                            Security Question:
                                        </td>
                                        <td align="left" colspan="2" valign="middle">
                                            <label>
                                            <label>
                                            <select name="DropWenTi" id="DropWenTi">
		<option value="What's your favourite animal?">What's your favourite animal?</option>
		<option value="Where is your birthplace?">Where is your birthplace?</option>
		<option value="What is the name of your middle school?">What is the name of your middle school?</option>

	</select>
                                            </label>
                                            &nbsp;</label></td>
                                        <td align="left" valign="middle">
                                            &nbsp;</td>
                                    </tr>
                                    <tr>
                                        <td align="left" height="10" valign="middle" class="style1">
                                        </td>
                                        <td align="left" colspan="2" valign="middle">
                                        </td>
                                        <td align="left" valign="middle">
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="left" valign="middle" class="style1">
                                            Your Answer:</td>
                                        <td align="left" valign="middle">
                                            <input name="TxtDaAn" type="text" id="TxtDaAn" />
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;</td>
                                    </tr>
                                    <tr>
                                        <td align="left" height="30" valign="middle" class="style1">
                                            &nbsp;</td>
                                        <td align="left" colspan="2" valign="middle">
                                            <font color="#00c000">(This setting will help you get your password back.)</font>
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;</td>
                                    </tr>
                                    <tr>
                                        <td align="left" valign="middle" class="style1">
                                            Email:
                                        </td>
                                        <td align="left" valign="middle">
                                            <input name="TxtEmail" type="text" id="TxtEmail" title="(Please enter a valid information, we will send your registration confirmation to this)" onblur=" CheckEmail()" />
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;</td>
                                    </tr>
                                    <tr>
                                        <td align="left" valign="middle" class="style1">
                                            &nbsp;</td>
                                        <td align="left" colspan="2" valign="middle">
                                            <span style="color: #00cc00">
                                            &nbsp;
                                            </span>
                                        </td>
                                        <td align="left" valign="middle">
                                            &nbsp;</td>
                                    </tr>
                                    <tr>
                                        <td align="left" valign="middle" class="style1">
                                            &nbsp;</td>
                                        <td align="left" colspan="2" valign="middle">
                                             <span id="labEmail"><font color="#00C000">   (Please type valid email address.All your registeration 
                                            information will be sent to this mailbox for your confirmation.)</font></span></td>
                                        <td align="left" valign="middle">
                                            &nbsp;</td>
                                    </tr>
                                   
                                    <tr>
                                        <td align="left" height="27" valign="middle" class="style1">
                                            Code:
                                        </td>
                                        <td align="left" valign="middle">
                                            <input name="TextBox2" type="text" id="TextBox2" />
                                        </td>
                                        <td align="left" valign="middle">
                                            <span id="Label1"><font color="Red"></font></span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="left" height="36" valign="middle" class="style1">
                                            &nbsp;</td>
                                        <td align="left" colspan="2" valign="middle">
                                            <span ID="CheckImage"></span>
                                        </td>
                                    </tr>
                                </table>
                                <div class="right"><table width="100%" border="0" cellspacing="0" cellpadding="0">
  <tr>
    <td align="left" style="font-family:Arial, Helvetica, sans-serif">&nbsp;&nbsp;&nbsp;&nbsp;<strong><font color="#666666">World Homestay DIY Platform（homestayglobal）</font></strong></td>
  </tr>
  <tr>
    <td align="left" height="6px"></td>
  </tr>
  <tr>
    <td align="left"></td>
  </tr>
  <tr>
    <td><img src="../images/jr.jpg" width="440" height="200" /></td>
  </tr>
  <tr><td>&nbsp;</td></tr>
  <tr>
    <td align="left" >&nbsp;&nbsp;&nbsp;&nbsp;<a style="color:#666666" href="../home/AboutHomestay.html">Homestay means staying with a host family while traveling away from one’s own home, and is a very popular way of accommodation worldwide for travelers. </a></td>
  </tr>
  <tr><td style="text-align: left">&nbsp;</td></tr>
</table>
</div>
                                <div class="bot">
                                    
                                    
                                    
                                   <table width="850"  border="0" cellpadding="0" cellspacing="0">
                
                <tr>
                  <td height="25">&nbsp;</td>
                  <td width="30"><label>
                    <input id="CheckBox1" type="checkbox" name="CheckBox1" />
                  </label></td>
                  <td width="747"><a href="article.html" target="_blank">1.	I have reviewed the <font color="#330099">Homestay Agreement and Homestay Privacy policy </font>and agree to the terms of both of them.</a> <span id="Label2"><font color="Red"></font></span></td>
                </tr>
				<tr>
                  <td>&nbsp;</td>
                  <td ></td>
                  <td width="747"></td>
                </tr>
				
                <tr>
                  <td>&nbsp;</td>
                  <td colspan="2"><label> <input type="image" name="ButOK" id="ButOK" src="../images/Login3_03.gif" onclick="javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions(&quot;ButOK&quot;, &quot;&quot;, true, &quot;InsertData&quot;, &quot;&quot;, false, false))" border="0" /></label></td>
                </tr>
				<tr>
                  <td height="70">&nbsp;</td>
                  <td colspan="2"></td>
                </tr>
				<tr>
                  <td>&nbsp;</td>
                  <td colspan="2"><a href="Popedom.aspx" target="_blank"><img src="../images/qx.jpg" width="178" height="34" border="0" /></a></td>
                </tr>
				<tr><td>&nbsp;</td></tr>
              </table>
                                    
                                    
                                </div>
                                <div style="clear: both">
                                </div>
                            </div>
                        </div>
                    
</div>
                </div>
            </div>
            <div class="ConBottom">
            </div>
        </div>
        
<div class="Tail">
    <div class="TailTop"> 
        <a style="font-size: 12px; color: #5D5D5D" href="/home/AboutHomestay.html"
            target="_blank">About HSG </a>| <a style="font-size: 12px; color: #5D5D5D" href="/home/Recruitment.html">HSG Recruitment</a> |<a style="font-size: 12px; color: #5D5D5D" href="/home/NavigationHomestay.html"
                target="_blank">HSG Guidance</a> | <a style="font-size: 12px; color: #5D5D5D" href="/home/ContactHomestay.html"
                    target="_blank">Contact HSG</a> | <a style="font-size: 12px; color: #5D5D5D" href="/home/Questions.html"
                        target="_blank">HSG's FAQ</a> | <a style="font-size: 12px; color: #5D5D5D" href="/home/CopyrightNotices.html"
                            target="_blank">HSG Copyrights </a>| <a style="font-size: 12px; color: #5D5D5D" href="/UserBackAdmin/ComplaintsAdd.aspx" target="_blank">Feedback</a> | <a style="font-size: 12px; color: #5D5D5D" href="http://china.homestayglobal.com/Default.html">
                                中文</a> | <a style="font-size: 12px; color: #5D5D5D"  href="http://www.facebook.com/?ref=logo#!/group.php?gid=299223196880&ref=nf" target="_blank">
                                Facebook</a> | <a style="font-size: 12px; color: #5D5D5D" href="http://twitter.com/HomestayExpo" target="_blank">
                                Twitter</a></div>
   <div class="Tailb">
        <div class="Tailb1">
            Skype：</div>
        <div class="Tailb2" style="margin-right: 11px">
            <a href="skype:homestayglobal?call">
                <img src="/images/skype1.jpg" style="border: 0px;" width="42" height="22" /></a></div>
        <div class="Tailb1">
            MSN：</div>
        <div class="Tailb2" style="margin-right: 11px">
            <a href="msnim:chat?contact=sh-homestay@hotmail.com">
                <img src="/images/msn.jpg" width="80" height="21" style="border: 0px;" /></a></div>
        <div class="Tailb1">
            QQ：</div>
        <div class="Tailb2" style="margin-right: 8px">
            <a target="blank" href="http://wpa.qq.com/msgrd?V=1&Uin=1269522711&Site=之家网& Menu=yes">
                <img src="/images/qq.jpg" width="62" height="26" style="border: 0px;" /></a></div>
        <div style="clear: both">
        </div>
    </div>
    <div class="TailBot">
        2008-2011© Homestayglobal<script language="javascript" src="http://count23.51yes.com/click.aspx?id=231886806&logo=1"
            charset="gb2312"></script>

        <br />
        <br />
        <a href="http://www.miibeian.gov.cn/" style="font-size: 12px; color: #666;" target="_blank">
            SHICPNo09069668<img src="/images/homestay_48.gif" width="13" height="13"
                border="0" /></a></div>
</div>

    </div>
    
<input type="hidden" name="__EVENTVALIDATION" id="__EVENTVALIDATION" value="/wEWEgKk44E6As/b+poKAs7b+poKAs3b+poKAoH7v8wOAsXVtLMJAqSZrecPAqWZrecPAv2Cu50OApC4+YkDAvr30qgPArTLyqECAs/+r78CAquakW0C5Pr9ugwC7NH22QwCguTXuwkC7/7quQsGJzvPfKiq4Hpk6N1rXBD05vWr5g==" />

<script type="text/javascript">
//<![CDATA[
Sys.Application.initialize();
//]]>
</script>
</form>

    <script type="" language="javascript">

             function fun_window_onload()
        {
            var ic = new ImageCommon();
            ic.Image(document.getElementById("CheckImage"));       
        }
      fun_window_onload();
      
    </script>

</body>
</html>
