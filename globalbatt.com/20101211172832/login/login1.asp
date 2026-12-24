<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
"http://www.w3.org/TR/html4/loose.dtd">

<script language="javascript">
function sureok()
{
var i=confirm("你确定要删除吗?");
if(i)
{
return true;
}
else
{
return false;
}
}



</script>


<script language="javascript">
function return_ok(Content)
{
//弹出确认对话框
var i=confirm(Content);
if(i)
{
return true;
}
else
{
return false;
}
}



</script>

















 
<meta http-equiv="Content-Type" content="text/html; charset=gb2312">
<title>国际电池网--用户登录</title>
	<style type="text/css">
	<!--
	body,td,th {
		font-size: 12px;
		color: #333333;
	}
	a {
		font-size: 12px;
	}
	body {
		margin-left: 0px;
		margin-top: 0px;
		margin-right: 0px;
		margin-bottom: 0px;
		background-color: #FFFFFF;
	}
	a:link {
		color: #333333;
		text-decoration: none;
	}
	a:visited {
		text-decoration: none;
		color: #333333;
	}
	a:hover {
		text-decoration: underline;
		color: #FF0000;
	}
	a:active {
		text-decoration: none;
	}
	.STYLE1 {font-weight: bold}
 	.img{
		　　filter:alpha(opacity=50);
 	} 
 	-->
	</style>
	
	<body  topMargin=0 leftmargin="0" marginheight="0" bgColor=#FAFAFA oncontextmenu="return false" on-selectstart="return false" ondragstart="return false"   oncut="return   false;"   oncopy="return   false;"   onpaste="return   false;">
<SCRIPT language=javascript>
//--检测登陆-->
 	   function DoLogin() {
 	      var UsernameGet = trim(document.loginForm.UsernameGet.value);
		  var PasswordGet = trim(document.loginForm.PasswordGet.value);
		  var Verifycode = trim(document.loginForm.Verifycode.value);
           if(UsernameGet == "") {
		    alert("请输入会员登录名！");
			document.loginForm.UsernameGet.focus();
		    return false;
		  } 
		  if(PasswordGet == "") {
		    alert("请输入密码！");
			document.loginForm.PasswordGet.focus();
		    return false;
		  } 
		  if(Verifycode == "") {
		    alert("请输入验证码！");
			document.loginForm.Verifycode.focus();
		    return false;
		  }  
 		 }
 	   function trim(inputString) {
   
		  if (typeof inputString != "string") { return inputString; }
		  var retValue = inputString;
		  var ch = retValue.substring(0, 1);
		  while (ch == " ") { 
		  //检查字符串开始部分的空格
			  retValue = retValue.substring(1, retValue.length);
			  ch = retValue.substring(0, 1);
		  }
		  ch = retValue.substring(retValue.length-1, retValue.length);
		  while (ch == " ") {
			 //检查字符串结束部分的空格
			 retValue = retValue.substring(0, retValue.length-1);
			 ch = retValue.substring(retValue.length-1, retValue.length);
		  }
		  while (retValue.indexOf("  ") != -1) { 
		 //将文字中间多个相连的空格变为一个空格
			 retValue = retValue.substring(0, retValue.indexOf("  ")) + retValue.substring(retValue.indexOf("  ")+1, retValue.length); 
		  }
		  return retValue;
	   } 
 //-->
</SCRIPT>

  <FORM name="loginForm" action="" method=post  onSubmit="javascript:if(DoLogin()==false) return false;">

  <table width="600" border="0" align="center" cellpadding="0" cellspacing="0">
    <tr>
      <td><table width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td width="26%">&nbsp;</td>
            <td width="37%">&nbsp; </td>
            <td width="15%"><img src="images/yixiang_login_03.gif" width="89" height="45" alt="" /></td>
            <td width="22%" valign="bottom"><span class="mailboxbig"><FONT 
                        color=#cc3300 class=M style="font-size: 16"><B><I></i></B></FONT></span></td>
          </tr>
      </table></td>
    </tr>
    <tr>
      <td><table width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td><img src="images/yixiang_login_05.gif" width="675" height="9" alt="" /></td>
          </tr>
          <tr>
            <td background="images/yixiang_login_07.gif"><table width="100%" border="0" align="center" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="2%">&nbsp;</td>
                  <td width="95%"><table id="__01" width="635" height="432" border="0" cellpadding="0" cellspacing="0">
                      <tr>
                        <td colspan="4"><img src="images/yixianglog_01.gif" width="174" height="28" alt="" /></td>
                        <td colspan="6" rowspan="2"><img src="images/yixianglog_02.gif" alt="" width="460" height="71" border="0" usemap="#Map" /></td>
                        <td><img src="images/FkF.gif" width="1" height="28" alt="" /></td>
                      </tr>
                      <tr>
                        <td colspan="4" rowspan="2"><img src="images/yixianglog_03.gif" width="174" height="52" alt="" /></td>
                        <td><img src="images/FkF.gif" width="1" height="43" alt="" /></td>
                      </tr>
                      <tr>
                        <td rowspan="4"><img src="images/yixianglog_04.gif" width="18" height="78" alt="" /></td>
                        <td colspan="2" rowspan="3">
						
<table width="100%"  border="0" cellspacing="0" cellpadding="5">
  <tr>
  
    <td style="word-break:break-all; " ><marquee direction="up" height="40"  scrollamount="1"  onMouseOver="this.stop();" onMouseOut="this.start();" >
 	<a href="#"  onclick="javascript:win=window.open('/about/about.asp?id=22','contact','left=100,top=100,width=650,height=500,scrollbars=yes,status=no,toolbar=no,menubar=no,location=no');win.focus();" >热烈祝贺国际电池网开通！网址：www.globalbatt.com...</a>
	</marquee>
 	</td>
  </tr>
</table>
  
 						</td> 
                        <td colspan="3" rowspan="4"><img src="images/yixianglog_06.gif" width="120" height="78" alt="" /></td>
                        <td><img src="images/FkF.gif" width="1" height="9" alt="" /></td>
                      </tr>
                      <tr>
                        <td colspan="4">                         <img src="images/yixianglog_07.gif" width="174" height="47" alt="" /></td>
                        <td><img src="images/FkF.gif" width="1" height="47" alt="" /></td>
                      </tr>
                      <tr>
                        <td colspan="4" rowspan="3"><img src="images/yixianglog_08.gif" width="174" height="52" alt="" /></td>
                        <td><img src="images/FkF.gif" width="1" height="13" alt="" /></td>
                      </tr>
                      <tr>
                        <td colspan="2"><img src="images/yixianglog_09.gif" width="322" height="9" alt="" /></td>
                        <td><img src="images/FkF.gif" width="1" height="9" alt="" /></td>
                      </tr>
                      <tr>
                        <td colspan="6" rowspan="2"><img src="images/yixianglog_10.gif" alt="" width="460" height="58" border="0" usemap="#Map2" /></td>
                        <td><img src="images/FkF.gif" width="1" height="30" alt="" /></td>
                      </tr>
                      <tr>
                        <td colspan="4" rowspan="2"><img src="images/yixianglog_11.gif" width="174" height="50" alt="" /></td>
                        <td><img src="images/FkF.gif" width="1" height="28" alt="" /></td>
                      </tr>
                      <tr>
                        <td colspan="6" rowspan="4"><img src="images/yixianglog_12.gif" width="460" height="147" alt="" /></td>
                        <td><img src="images/FkF.gif" width="1" height="22" alt="" /></td>
                      </tr>
                      <tr>
                        <td colspan="4"><img src="images/yixianglog_13.gif" width="174" height="45" alt="" /></td>
                        <td><img src="images/FkF.gif" width="1" height="45" alt="" /></td>
                      </tr>
                      <tr>
                        <td colspan="4"><img src="images/yixianglog_14.gif" width="174" height="43" alt="" /></td>
                        <td><img src="images/FkF.gif" width="1" height="43" alt="" /></td>
                      </tr>
                      <tr>
                        <td colspan="4"><img src="images/yixianglog_15.gif" width="174" height="37" alt="" /></td>
                        <td><img src="images/FkF.gif" width="1" height="37" alt="" /></td>
                      </tr>
                      <tr>
                        <td><img src="images/yixianglog_16.gif" width="20" height="77" alt="" /></td>
                        <td colspan="8" background="images/yixianglog_18.gif">
                          <table width="100%" border="0" cellspacing="3" cellpadding="0">
                            <tr>
                              <td width="22%"><table width="100%" border="0" cellspacing="3" cellpadding="0">
                                <tr>
                                  <td><strong   style="color:#FFFFFF;font-szie:14px;">用户名:
                                    <input name="yixiang_Action" type="hidden" id="yixiang_Action" value="yixiang_Add">
                                  </strong></td>
                                </tr>
                                <tr>
                                  <td><input name="UsernameGet" id="UsernameGet"    style="border-width:1px; border-style:solid; border-collapse:collapse; border-color:#cccccc;width:120px;height:18px; background-color: #EEEEEE"  tabindex=1 value="" size=17 maxlength=20 ></td>
                                </tr>
                              </table>                                </td>
                              <td width="23%" align="right" style="color:#FFFFFF;font-szie:14px;"><table width="100%" border="0" cellspacing="3" cellpadding="0">
                                <tr>
                                  <td align="left"><strong   style="color:#FFFFFF;font-szie:14px;">密码:</strong></td>
                                </tr>
                                <tr>
                                  <td><INPUT name="PasswordGet"  style="border-width:1px; border-style:solid; border-collapse:collapse; border-color:#cccccc;width:120px;height:18px; background-color: #EEEEEE" type=password id="PasswordGet"   tabIndex=1 size=18 maxlength="20" ></td>
                                </tr>
                              </table></td>
                              <td width="34%"><table width="100%" border="0" cellspacing="3" cellpadding="0">
                                <tr>
                                  <td><strong   style="color:#FFFFFF;font-szie:14px;"><a href="javascript:win=window.open('/help/whatcheck.html','contact','width=400,height=360,scrollbars=no,status=no,toolbar=no%20,menubar=no,location=no');win.focus();"><strong style="color:#FFFFFF;" title="什么是验证码？">验证码</strong>:</a>
</strong></td>
                                </tr>
                                <tr>
                                  <td><strong   style="color:#FFFFFF;font-szie:14px;">
                                    <input name="Verifycode" class="mailboxbig" id="Verifycode"   tabindex=3 onKeyUp="value=value.replace(/[^\d]/g,'') " size=12 maxlength="5" tonbeforepaste="clipboardData.setData('text',clipboardData.getData('text').replace(/[^\d]/g,''))"   style="border-width:1px; border-style:solid; border-collapse:collapse; border-color:#cccccc;width:50px;height:18px; background-color: #EEEEEE">
                                    <img src="../vCode.asp?" onClick="this.src+=Math.random()" alt="图片看不清？点击重新得到验证码" style="cursor:hand;">
</strong></td>
							</tr>
						  </table></td>
						  <td width="7%"><input name="imageField" type="image" src="images/yixianglog_20.gif" alt="会员登录" width="40" height="51" border="0"></td>
						  <td width="14%" valign="top" style="line-height:20px;">
 <A    href="/login/getmemberid.asp"><span style="color:#FFFFFF ">忘了登陆名?</span></A>
 <A     href="/login/getanswer.asp"><span style="color:#FFFFFF ">忘记了密码?</span></A>     
 <A     href="/login/register.asp"><span style="color:#FFFFFF ">我要注册</span></A>   
 </td>
						</tr>
					  </table></td>
					<td><img src="images/yixianglog_23.gif" width="22" height="77" alt="" /></td>
					<td><img src="images/FkF.gif" width="1" height="77" alt="" /></td>
				  </tr>
				  <tr>
					<td><img src="images/FkF.gif" width="20" height="1" alt="" /></td>
					<td><img src="images/FkF.gif" width="50" height="1" alt="" /></td>
					<td><img src="images/FkF.gif" width="6" height="1" alt="" /></td>
					<td><img src="images/FkF.gif" width="98" height="1" alt="" /></td>
					<td><img src="images/FkF.gif" width="18" height="1" alt="" /></td>
					<td><img src="images/FkF.gif" width="282" height="1" alt="" /></td>
					<td><img src="images/FkF.gif" width="40" height="1" alt="" /></td>
					<td><img src="images/FkF.gif" width="46" height="1" alt="" /></td>
					<td><img src="images/FkF.gif" width="52" height="1" alt="" /></td>
					<td><img src="images/FkF.gif" width="22" height="1" alt="" /></td>
					<td></td>
				  </tr>
			  </table></td>
			  <td width="3%">&nbsp;</td>
			</tr>
            </table></td>
          </tr>
          <tr>
            <td><img src="images/yixiang_login_09.gif" width="675" height="13" alt="" /></td>
          </tr>
      </table></td>
    </tr>
    <tr>
      <td>&nbsp; </td>
    </tr>
    <tr>
      <td>&nbsp;</td>
    </tr>
  </table>
</form>

<map name="Map">
  <area shape="rect" coords="392,19,451,63" href="/">
<area shape="rect" coords="26,41,202,69" href="/webnews.asp" />
</map>

<map name="Map2" id="Map2"><area shape="rect" coords="23,6,75,19" href="/webnews.asp" />
</map>
</body></html>