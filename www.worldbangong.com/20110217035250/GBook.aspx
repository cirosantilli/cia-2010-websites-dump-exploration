

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

<html xmlns="http://www.w3.org/1999/xhtml" >
<head id="ctl00_head1"><title>
	青岛沃尔得办公家具有限公司&nbsp;青岛办公家具
</title><meta http-equiv="keywords" content="Keywords" /><meta http-equiv="description" content="Description" /><meta http-equiv="X-UA-Compatible" content="IE=EmulateIE7" />
<script src="js/jquery.min.js" type="text/javascript" charset="utf-8"></script>
<link href="Styles/Style.css" rel="stylesheet" type="text/css" />
<script src="Scripts/swfobject_modified.js" type="text/javascript"></script>
<style type="text/css">
<!--
body,td,th {
	font-size: 12px;
}
body {
	background-image: url(images/bg.jpg);
	background-repeat: no-repeat;
	margin: 0px;
}
-->
</style>
<style type="text/css">

/*Credits: Dynamic Drive CSS Library */
/*URL: http://www.dynamicdrive.com/style/ */

.suckerdiv ul{
margin: 0;
padding: 0;
list-style-type: none;
width: 240px; /* Width of Menu Items */
border-bottom: 1px solid #ccc;
}
	
.suckerdiv ul li{
position: relative;
}
	
/*Sub level menu items */
.suckerdiv ul li ul{
position: absolute;
width: 235px; /*sub menu width*/
top: 0px;
visibility: hidden;
}

/* Sub level menu links style */
.suckerdiv ul li a{
display: block;
overflow: auto; /*force hasLayout in IE7 */
color: #fff;
text-decoration: none;
background:black;
padding: 1px 5px;
border: 1px solid #ccc;
border-bottom: 0;
background:none repeat scroll 0 0 #856C3F;
}

.suckerdiv ul li a:visited{
color: white;
}

.suckerdiv ul li a:hover{
background-color: #402f10;
color:white;
}

.suckerdiv .subfolderstyle{
background: url(images/arrow-list.gif) no-repeat center right;
color: black;
}

	
/* Holly Hack for IE \*/
* html .suckerdiv ul li { float: left; height: 1%; }
* html .suckerdiv ul li a { height: 1%; }
/* End */

</style>

<script type="text/javascript">

//SuckerTree Vertical Menu 1.1 (Nov 8th, 06)
//By Dynamic Drive: http://www.dynamicdrive.com/style/

var menuids=["suckertree1"] //Enter id(s) of SuckerTree UL menus, separated by commas

function buildsubmenus(){
for (var i=0; i<menuids.length; i++){
  var ultags=document.getElementById(menuids[i]).getElementsByTagName("ul")
    for (var t=0; t<ultags.length; t++){
    ultags[t].parentNode.getElementsByTagName("a")[0].className="subfolderstyle"
		if (ultags[t].parentNode.parentNode.id==menuids[i]) //if this is a first level submenu
			ultags[t].style.left=ultags[t].parentNode.offsetWidth+"px" //dynamically position first level submenus to be width of main menu item
		else //else if this is a sub level submenu (ul)
		  ultags[t].style.left=ultags[t-1].getElementsByTagName("a")[0].offsetWidth+"px" //position menu to the right of menu item that activated it
    ultags[t].parentNode.onmouseover=function(){
    this.getElementsByTagName("ul")[0].style.display="block"
    }
    ultags[t].parentNode.onmouseout=function(){
    this.getElementsByTagName("ul")[0].style.display="none"
    }
    }
		for (var t=ultags.length-1; t>-1; t--){ //loop through all sub menus again, and use "display:none" to hide menus (to prevent possible page scrollbars
		ultags[t].style.visibility="visible"
		ultags[t].style.display="none"
		}
  }
}

if (window.addEventListener)
window.addEventListener("load", buildsubmenus, false)
else if (window.attachEvent)
window.attachEvent("onload", buildsubmenus)

</script>
</head>
<body>
    <form name="aspnetForm" method="post" action="GBook.aspx" id="aspnetForm">
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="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" />


<script src="/ScriptResource.axd?d=H7MN4NPtoWYkvM_Ux6eeG6YTvnQ_Wqad73rNNAyYIUDbT5asduNOnZ2Z760-vOMMWjQxBE1hRFOhkV-bMxMmObVyQDYbfbUwgyOJ_NDjfDa0hephlq3H-S7I60ZnhaZBN9vKtDc8ywkaTisVYFaTpFMEyk1P6jf_ePfhMQBVPK8MKChn0&amp;t=634226709194531250" type="text/javascript"></script>
    <table width="980" border="0" align="center" cellpadding="0" cellspacing="0">
<tr>
	<td align="right"><a href="Product.aspx">产品展示</a> |&nbsp;<a href="WebInfo.aspx?WebInfoID=2"> 联系我们</a>&nbsp;
                    |&nbsp; <a href="GBook.aspx">客户留言板</a>&nbsp; |&nbsp; <a href="manageweb/">管理登陆</a></td>
</tr>
</table>
<table width="980" border="0" align="center" cellpadding="0" cellspacing="0">
		<tr>
				<img src="images/logo.gif" width="550" height="60"  style=" float:left;"/>
		</tr>
		<tr>
		    <td>
<script type="text/javascript">
<!--
var focus_width=980
var focus_height=250
var text_height=0
var swf_height = focus_height+text_height

var pics='images/3.jpg|images/4.jpg|images/5.jpg'
var links='#|#|#|#'
var texts='|||'

document.write('<object classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" codebase="http://fpdownload.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,0,0" width="'+ focus_width +'" height="'+ swf_height +'">');
document.write('<param name="allowScriptAccess" value="sameDomain"><param name="movie" value="images/focus1.swf";><param name="quality" value="high"><param name="bgcolor" value="#DADADA">');
document.write('<param name="menu" value="false"><param name=wmode value="opaque">');
document.write('<param name="FlashVars" value="pics='+pics+'&links='+links+'&texts='+texts+'&borderwidth='+focus_width+'&borderheight='+focus_height+'&textheight='+text_height+'">');
document.write('<embed  wmode="opaque" FlashVars="pics='+pics+'&links='+links+'&texts='+texts+'&borderwidth='+focus_width+'&borderheight='+focus_height+'&textheight='+text_height+'" menu="false" bgcolor="#DADADA" quality="high" width="'+ focus_width +'" height="'+ swf_height +'" allowScriptAccess="sameDomain" type="application/x-shockwave-flash" pluginspage="http://www.macromedia.com/go/getflashplayer"; />'); document.write('</object>');
-->
</script>
		    </td>
		</tr>
</table>
<table width="980" border="0" align="center" cellpadding="0" cellspacing="0">
		<tr>
					<td height="43" style="background:url(images/index_12.gif) repeat-x"><table width="98%" border="0" align="center" cellpadding="0" cellspacing="0">
						<tr>
							<td height="36" align="center"><a href="Default.aspx" class="nav" style="border-left:none;">首页</a></td>
							<td align="center"><img src="images/index_15.gif" width="2" height="28"></td>
							<td align="center"><a href="WebInfo.aspx?WebInfoID=1" class="nav">公司简介</a></td>
							<td align="center"><img src="images/index_15.gif" width="2" height="28"></td>
							<td align="center"><a href="News.aspx?ClassID=1" class="nav">行业新闻</a></td>
							<td align="center"><img src="images/index_15.gif" width="2" height="28"></td>
							<td align="center"><a href="WebInfo.aspx?WebInfoID=8" class="nav">售后服务</a></td>
							<td align="center"><img src="images/index_15.gif" width="2" height="28"></td>
							<td align="center"><a href="News.aspx?ClassID=24" class="nav">家居知识</a></td>
							<td align="center"><img src="images/index_15.gif" width="2" height="28"></td>
							<td align="center"><a href="GBook.aspx" class="nav">客户留言板</a></td>
							<td align="center"><img src="images/index_15.gif" width="2" height="28"></td>
							<td align="center"><a href="WebInfo.aspx?WebInfoID=2" class="nav">联系我们</a></td>
						</tr>
				</table>
                        
<div id="STATICMENU" style="z-index: 999; right: 20px; visibility: visible; width: 76px;
    position: absolute; top: 274px; height: 148px">
    <table border="0" cellpadding="0" cellspacing="0" width="100">
        <tr>
            <td colspan="3">
                <img border="0" height="71" src="Control/images/QQ_3.gif" usemap="#Map" width="106" /></td>
        </tr>
        <tr bgcolor="#ffffff">
            <td background="Control/images/QQ_8.gif" height="29" width="4">
            </td>
            <td align="center" width="98">
                <table bgcolor="#ffffff" cellpadding="3" cellspacing="0" width="100%">
                    <tr>
                        <td width="32%">
                            <div align="center">
                                <img height="17" src="Control/images/QQ.gif" width="16" /></div>
                        </td>
                        <td width="68%">
                            <a href="http://wpa.qq.com/msgrd?V=1&Uin=1359390275&Site=&Menu=no"
                                target="_blank">服务咨询</a>
                        </td>
                    </tr>
                </table>
            </td>
            <td background="Control/images/QQ_7.gif" width="4">
            </td>
        </tr>
        <tr>
            <td colspan="3">
                <img height="44" src="Control/images/QQ_12.gif" width="106" /></td>
        </tr>
    </table>
    <map name="Map" id="Map">
        <area shape="circle" coords="89,10,11" href="javascript:gogo();">
    </map>

    <script type="text/javascript">
<!--
var stmnGAP1 = 70; 
var stmnGAP2 = 325; 
var stmnBASE = 70; 
var stmnActivateSpeed = 200;
var stmnScrollSpeed = 10;

var stmnTimer;

function RefreshStaticMenu()
{
var stmnStartPoint, stmnEndPoint, stmnRefreshTimer;

stmnStartPoint = parseInt(STATICMENU.style.top, 10);
stmnEndPoint = document.documentElement.scrollTop + stmnGAP2;
if (stmnEndPoint < stmnGAP1) stmnEndPoint = stmnGAP1;

stmnRefreshTimer = stmnActivateSpeed;

if ( stmnStartPoint != stmnEndPoint ) {
                stmnScrollAmount = Math.ceil( Math.abs( stmnEndPoint - stmnStartPoint ) / 15 );
                STATICMENU.style.top = parseInt(STATICMENU.style.top, 10) + ( ( stmnEndPoint<stmnStartPoint ) ? -stmnScrollAmount : stmnScrollAmount );
                stmnRefreshTimer = stmnScrollSpeed;
}

stmnTimer = setTimeout ("RefreshStaticMenu();", stmnRefreshTimer);
}

                STATICMENU.style.top = document.body.scrollTop + stmnBASE;
                RefreshStaticMenu();
//-->
    </script>

    <script type="text/javascript">
	function gogo(){
		STATICMENU.style.display='none';
	}
    </script>

</div>

                    </td>
		</tr>
</table>
<table width="980" border="0" align="center" cellpadding="0" cellspacing="0" style="margin-top:10px;">
		<tr>
				<td width="232" valign="top">
<div class="suckerdiv">
<span style="font-size:16px; background:url(images/1.gif); text-indent:-1000px;width:240px; height:27px;display:block;" >产品展示</span>
<ul id="suckertree1">
    
            <li><a href="Product.aspx?ClassID=52">经理桌系列</a></li>
    
            <li><a href="Product.aspx?ClassID=53">职员桌系列</a></li>
    
            <li><a href="Product.aspx?ClassID=49">会议椅系列</a></li>
    
            <li><a href="Product.aspx?ClassID=50">经理椅系列</a></li>
    
            <li><a href="Product.aspx?ClassID=51">职员椅系列</a></li>
    
            <li><a href="Product.aspx?ClassID=29">会议桌系列</a></li>
    
            <li><a href="Product.aspx?ClassID=34">文件柜系列</a></li>
    
            <li><a href="Product.aspx?ClassID=35">接待台系列</a></li>
    
            <li><a href="Product.aspx?ClassID=36">屏风隔间系列</a></li>
    
            <li><a href="Product.aspx?ClassID=37">沙发茶几系列</a></li>
    
            <li><a href="Product.aspx?ClassID=38">餐用桌椅系列</a></li>
    
            <li><a href="Product.aspx?ClassID=39">酒店系列</a></li>
    
            <li><a href="Product.aspx?ClassID=40">校用系列</a></li>
    
            <li><a href="Product.aspx?ClassID=41">高隔墙系列</a></li>
    
            <li><a href="Product.aspx?ClassID=9">办公桌系列</a></li>
    
            <li><a href="Product.aspx?ClassID=28">办公椅系列</a></li>
    
</ul>
<table border="0" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;">
<tr>
    <td style="font-size:16px;font-weight:bold;background:url(images/2.gif); text-indent:-1000px;width:240px; height:27px;display:block;">联系我们</td>
</tr>
<tr>
    <td><span id="ctl00_ContactForIndex1_LB_ContactForIndex"><b><font color="Red" size="3"></font></b></span>
<div style="width:96%; text-align:left; padding: 5px;">
    <span id="ctl00_ContactForIndex1_LB_ContactIndex"><p>
	青岛沃尔得办公家具有限公司<br />
	电话：0532-83083194<br />
	传真：0532-86021230<br />
	手&nbsp;&nbsp;&nbsp;&nbsp;机13791949879<br />
	联系人：李经理<br />
	QQ:1359390275<br />
	email：<a href="mailto:worldbangong@163.com">worldbangong@163.com</a><br />
	网址：<a href="http://www.worldbangong.com/">www.worldbangong.com</a><br />
	地址：青岛市市北区敦化路28号海博家具城2楼<br />
	&nbsp;</p>
</span>
</div>
</td>
</tr>
</table>
</div>
</td>
<td width="23">&nbsp;</td>
<td width="725" valign="top"><table width="100%" border="0" cellspacing="0" cellpadding="0">
<tr>
	<td>
	    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border:11px solid #d5d5d5;">
	        <tr>
		        <td width="66%" height="40"><a href="Default.aspx"><span id="ctl00_lbl_Eng" class="biaoti">Message</span></a></td>
		        <td width="34%">精工打造品位！</td>
	        </tr>
	    </table>
	</td>
</tr>
<tr>
	<td>
	    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-top:30px;">
			    <tr>
				    <td bgcolor="#FFFFFF">
				    <table width="100%" border="0" cellspacing="0" cellpadding="0"  style=" filter:alpha(opacity=92); -moz-opacity:0.5; -khtml-opacity: 0.5; opacity: 0.5;">
						    <tr>
							    <td width="18%" class="biaoti" style="border-bottom:2px solid #976857;">
                                    <span id="ctl00_Title_Text1_LB_TitleText">留言板</span>

                                </td>
							    <td width="82%" style="border-bottom:2px solid dedede;">&nbsp;</td>
						    </tr>
						    <tr>
							    <td colspan="2" height="500px" valign="top">
                                    
   <div style="text-align:center;width:98%;margin:0px auto;">
    
<style type="text/css">
<!--
body,td,th {
	font-size: 12px;
}
/*网易风格*/
.anpager .cpb {background:#1F3A87 none repeat scroll 0 0;border:1px solid #CCCCCC;color:#FFFFFF;font-weight:bold;margin:5px 4px 0 0;padding:4px 5px 0;}
.anpager a {background:#FFFFFF none repeat scroll 0 0;border:1px solid #CCCCCC;color:#1F3A87;margin:5px 4px 0 0;padding:4px 5px 0;text-decoration:none}
.anpager a:hover{background:#1F3A87 none repeat scroll 0 0;border:1px solid #1F3A87;color:#FFFFFF;}

/*拍拍网风格*/
.paginator { font: 11px Arial, Helvetica, sans-serif;padding:10px 20px 10px 0; margin: 0px;}
.paginator a {padding: 1px 6px; border: solid 1px #ddd; background: #fff; text-decoration: none;margin-right:2px}
.paginator a:visited {padding: 1px 6px; border: solid 1px #ddd; background: #fff; text-decoration: none;}
.paginator .cpb {padding: 1px 6px;font-weight: bold; font-size: 13px;border:none}
.paginator a:hover {color: #fff; background: #ffa501;border-color:#ffa501;text-decoration: none;}

/*迅雷风格*/
.pages { color: #999 }
.pages a, .pages .cpb { text-decoration:none;float: left; padding: 0 5px; border: 1px solid #ddd;background: #ffff;margin:0 2px; font-size:11px; color:#000;}
.pages a:hover { background-color: #E61636; color:#fff;border:1px solid #E61636; text-decoration:none;}
.pages .cpb { font-weight: bold; color: #fff; background: #E61636; border:1px solid #E61636;}

-->
</style>
<div style="width: 100%; text-align: left">

    <div style="text-align:center;">
        <span id="ctl00_ContentPlaceHolder1_GBook1_1_LB_GBook"><b><font color="Red" size="3"></font></b></span>
    </div>
      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="border:0px solid #c5d8ec">
		<tr>
				<td height="22"><div style=" width:100%; height:100%;>
				<span style="width:50px; float:left; margin-left:10px; margin-top:5px; color:#999; font-size:14px; font-weight:bold;"></span>
				<span style="width:100px; float:right; margin-right:10px; margin-top:5px; text-decoration:none; color:#00F; font-size:13px; " >
				<a href="AddGBook.aspx" style="text-decoration:none">【签写留言】</a></span></div></td>
		</tr>
		<tr>
				<td height="206" valign="top" >
				 <div id="ctl00_ContentPlaceHolder1_GBook1_1_UpdatePanel1">
	
    <table id="ctl00_ContentPlaceHolder1_GBook1_1_DL_GBookList" cellspacing="0" border="0" width="100%">
		<tr>
			<td>
            <table cellpadding="0" cellspacing="0" border="1" style="border-collapse:collapse;width:100%;border:1px solid #c5d8ec;" >
                <tr>
                    <td width="120" align="center">
                        <table cellpadding="0" cellspacing="0" style="border-collapse:collapse" >
                            <tr>
                                <td>
                                    <img src="Control/images/book_03.gif" />
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                    姓名：Jules
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    
                                    
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                   来自：94.137.162.52
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                   邮件：<a href='mailto:okcwjbq@yahoo.com'><img border="0" height="7" src="Control/images/book_13.jpg" width="9" /></a>
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                   QQ：<a href='http://wpa.qq.com/msgrd?V=1&Uin=USA, New York&Site=在线咨询&Menu=no' target="_blank"><img border="0" height="20" src="Control/images/book_10.jpg" width="19" /></a>
                                </td>
                            </tr>
                        </table>
                    </td>
                    <td valign="top">
                        <table cellpadding="5" border="1" frame="below" cellspacing="0" style="border-collapse:collapse;width:100%;height:100%;" >
                            <tr>
                                <td><span style="font-weight:bold;font-size:14px;">google</span></td>
                                <td width="110">2011-1-7 7:16:12</td>
                            </tr>
                            <tr>
                                <td colspan="2">&nbsp;&nbsp;&nbsp;&nbsp;Google&nbsp;[URL=http://google.com]google[/URL]</td>
                            </tr>
                        </table>
                        <p style="color:Red;margin:5px;"><img  src="Control/images/book_07.jpg"  />&nbsp;&nbsp;</p>
                    </td>
                </tr>
            </table>
        </td>
		</tr><tr>
			<td>
            <table cellpadding="0" cellspacing="0" border="1" style="border-collapse:collapse;width:100%;border:1px solid #c5d8ec;" >
                <tr>
                    <td width="120" align="center">
                        <table cellpadding="0" cellspacing="0" style="border-collapse:collapse" >
                            <tr>
                                <td>
                                    <img src="Control/images/book_03.gif" />
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                    姓名：sdive
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    
                                    
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                   来自：127.0.0.1
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                   邮件：<a href='mailto:15646sd@165.com'><img border="0" height="7" src="Control/images/book_13.jpg" width="9" /></a>
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                   QQ：<a href='http://wpa.qq.com/msgrd?V=1&Uin=7876456&Site=在线咨询&Menu=no' target="_blank"><img border="0" height="20" src="Control/images/book_10.jpg" width="19" /></a>
                                </td>
                            </tr>
                        </table>
                    </td>
                    <td valign="top">
                        <table cellpadding="5" border="1" frame="below" cellspacing="0" style="border-collapse:collapse;width:100%;height:100%;" >
                            <tr>
                                <td><span style="font-weight:bold;font-size:14px;">第二次留言测试</span></td>
                                <td width="110">2010-5-26 10:38:09</td>
                            </tr>
                            <tr>
                                <td colspan="2">&nbsp;&nbsp;&nbsp;&nbsp;qweqeqweqweasdasdasd</td>
                            </tr>
                        </table>
                        <p style="color:Red;margin:5px;"><img  src="Control/images/book_07.jpg"  />&nbsp;&nbsp;</p>
                    </td>
                </tr>
            </table>
        </td>
		</tr><tr>
			<td>
            <table cellpadding="0" cellspacing="0" border="1" style="border-collapse:collapse;width:100%;border:1px solid #c5d8ec;" >
                <tr>
                    <td width="120" align="center">
                        <table cellpadding="0" cellspacing="0" style="border-collapse:collapse" >
                            <tr>
                                <td>
                                    <img src="Control/images/book_03.gif" />
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                    姓名：杨巍
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    
                                    
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                   来自：127.0.0.1
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                   邮件：<a href='mailto:sdive@163.com'><img border="0" height="7" src="Control/images/book_13.jpg" width="9" /></a>
                                </td>
                            </tr>
                            <tr>
                                <td align="left">
                                   QQ：<a href='http://wpa.qq.com/msgrd?V=1&Uin=40564501&Site=在线咨询&Menu=no' target="_blank"><img border="0" height="20" src="Control/images/book_10.jpg" width="19" /></a>
                                </td>
                            </tr>
                        </table>
                    </td>
                    <td valign="top">
                        <table cellpadding="5" border="1" frame="below" cellspacing="0" style="border-collapse:collapse;width:100%;height:100%;" >
                            <tr>
                                <td><span style="font-weight:bold;font-size:14px;">留言测试</span></td>
                                <td width="110">2009-7-3 11:33:01</td>
                            </tr>
                            <tr>
                                <td colspan="2">&nbsp;&nbsp;&nbsp;&nbsp;这是一个测试留言板的内容</td>
                            </tr>
                        </table>
                        <p style="color:Red;margin:5px;"><img  src="Control/images/book_07.jpg"  />&nbsp;&nbsp;谢谢大家的支持</p>
                    </td>
                </tr>
            </table>
        </td>
		</tr>
	</table>
            </td>
		</tr>
</table>
    
	<!-- AspNetPager 7.3.2  Copyright:2003-2010 Webdiyer (www.webdiyer.com) -->
	<!--记录总数只有一页，AspNetPager已自动隐藏，若需在只有一页数据时显示AspNetPager，请将AlwaysShow属性值设为true！-->
	<!-- AspNetPager 7.3.2  Copyright:2003-2010 Webdiyer (www.webdiyer.com) -->

	
    
</div>
</div>

</div>

							    </td>
						    </tr>
				    </table>
				    </td>
			    </tr>
	    </table>
	</td>
</tr>
</table></td>
		</tr>
</table>
    

<script type="text/javascript">
//<![CDATA[
Sys.Application.initialize();
//]]>
</script>
</form>
</body>
</html>