<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">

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

















  <SCRIPT language=javascript>  
<!-- Hide  
 function killErrors() {  
 return true;  
 }  
 window.onerror = killErrors;  
// -->  
function reggo()
{
 var isno=false;
  for(var i=0;i<document.form.dengji.length;i++)
  {
   if(document.form.dengji[i].checked==true)
   {
   isno=true;
   }
   }
   if(isno==false)
   {
   alert("对不起！请先选择您所要注册的会员类型！");
   return false;
   }
   if(document.form.ok.value!="1")
   {
   		alert("您必须同意注册条款才能完成注册!");
		return false;
   }
 }
   function getPage(dengji){
   var xmlhttp;
   try
   {
     xmhhttp=new ActiveXObjec("Msxml2.XMLHTTP");
	}
	catch (e)
	{
	   try{
	     xmlhttp=new ActiveXObject("Microsoft.XMLHTTP");
		 }
	   catch (e){
	         try{
			     xmlhttp=new XMLHttpRequest();
				 }
			catch (e){}
		}
	}
	
	xmlhttp.onreadystatechange=function()
	{
	 if(4==xmlhttp.readyState)
	 {
	   if(200==xmlhttp.status)
	   {	   
	     ff=xmlhttp.responseText;
		 show(ff); 		 
		}	
		else
		{
		alert(xmlhttp.status);
		}
	}
 }
 	var url="regread.asp?dengji="+dengji;
	xmlhttp.open("get",url);
	xmlhttp.send(null);	
	}
function show(text)
{
	document.getElementById("main_M").innerHTML=text;
}
function selectgo(value)
{
  if(value=="1") 
   {
   document.form.nextgo.disabled=false;
   document.form.ok.value=1;
   }
  else if(value=="2")
   {
   document.form.nextgo.disabled=true;
   document.form.ok.value=2;
   }
  else{
   document.form.nextgo.disabled=true;
   document.form.ok.value=2;
    }
 }
</SCRIPT>
  <title>国际电池网会员注册</title>
  <LINK href="/skins/skin6/index.css" type="text/css" rel="stylesheet">
<table width="926" border="0" align="center" cellspacing="0">
  <tr>
    <td colspan="2" rowspan="2"><a href="/"><img src="/skins/skin6/images/logo.jpg" width="192" height="75" border="0" /></a></td>
    <td height="30" colspan="7" align="right" valign="middle"><img src="/skins/skin6/images/pic.gif" width="7" height="7" /> <a href="/login/register.asp">免费注册</a> <img src="/skins/skin6/images/pic.gif" width="7" height="7" /><span> <a href="/login/login1.asp">会员登录</a></span> <img src="/skins/skin6/images/pic.gif" width="7" height="7" /><span> <a href="/ystong/">会员服务</a> <img src="/skins/skin6/images/pic.gif" width="7" height="7" /><span> <a href="/price/">竞价服务</a> <img src="/skins/skin6/images/pic.gif" width="7" height="7" /> <a href="/productshow/Quotation.asp">产品报价 </a></span><span class="STYLE3"><img src="/skins/skin6/images/pic.gif" width="7" height="7" /> <a href="/bbs/">网商论坛</a> </span> <img src="/skins/skin6/images/pic.gif" width="7" height="7" /></span> </td>
  </tr>
  <tr>
    <td width="214" height="33" align="center"> </td>
    <td width="84" align="right" valign="bottom"><a href="/tradeinfo/"><img src="/skins/skin6/images/pic4_r2_c3.jpg" width="84" height="31" border="0" /></a></td>
    <td width="84" align="right" valign="bottom"><a href="/seller/"><img src="/skins/skin6/images/pic4_r2_c4.jpg" width="84" height="31" border="0" /></a></td>
    <td width="84" align="right" valign="bottom"><a href="/productshow/"><img src="/skins/skin6/images/pic4_r1_c1.jpg" width="84" height="31" border="0" /></a></td>
    <td width="84" align="right" valign="bottom"><a href="/corporation/"><img src="/skins/skin6/images/pic4_r2_c2.jpg" width="84" height="31" border="0" /></a></td>
    <td width="84" align="right" valign="bottom"><a href="/info/"><img src="/skins/skin6/images/pic4_r2_c6.jpg" width="84" height="31" border="0" /></a></td>
    <td width="84" align="center" valign="bottom"><a href="/service/expo/"><img src="/skins/skin6/images/pic4_r2_c5.jpg" width="84" height="31" border="0" /></a></td>
  </tr>
  <tr>
    <td width="95" height="33" align="center">如何成为会员</td>
    <td width="95" align="center">如何成为代理</td>
    <td colspan="7" align="right"><table width="709" height="31" border="0" cellspacing="0">
      <tr>
        <td width="7" height="29" background="/skins/skin6/images/nav1.jpg"> </td>
        <td width="51" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/"> <font color="#FFFFFF">首页</font></a></td>
        <td width="51" height="29" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/productshow/"><font color="#FFFFFF">产品展示</font></a></td>
        <td width="56" height="29" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/seller/"><font color="#FFFFFF">求购信息</font></a></td>
        <td width="56" height="29" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/tradeinfo/"><font color="#FFFFFF">供应信息</font></a></td>
 
        <td width="56" height="29" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/member/"><font color="#FFFFFF">商务服务</font></a></td>
 
        <td width="56" height="29" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/help/"><font color="#FFFFFF">帮助中心</font></a></td>
        <td width="56" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/"><font color="#FFFFFF">代理信息</font></a></td>
        <td width="56" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/service/expo/"><font color="#FFFFFF">展会信息</font></a></td>
               <td width="56" height="29" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/job/"><font color="#FFFFFF">人才招聘</font></a></td> <td width="56" height="29" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/vipinfo/"><font color="#FFFFFF">专项商机</font></a></td>
        <td width="56" height="29" align="center" background="/skins/skin6/images/nav_2.jpg"><a href="/Req/"><font color="#FFFFFF">委托交易</font></a></td>
        <td width="12" height="29" background="/skins/skin6/images/nav3.jpg"> </td>
      </tr>
    </table></td>
  </tr>
</table>
<FORM name="form"   action="/login/regwrite.asp" method="post" onSubmit="return reggo();">
 <table border="1" bordercolor="#FFF2EE" cellpadding="0" cellspacing="0" width="920" align="center" style="text-align:left ">
<tr><td>
 <table   border="0" cellpadding="0" align="center" cellspacing="0"  width="920">
<tr><td height="30" bgcolor="#F6F6F6">
&nbsp;<b>国际电池网</b>欢迎您的光临！
</td>
</tr></table>
<DIV class=itemActived>
  <p><br>
  &nbsp;&nbsp;&nbsp; 注册须知：&nbsp;&nbsp;<IMG height=15 src="images/icon_smalloneon.gif" width=15 align=absMiddle> 选择注册会员类型/阅读协议 &nbsp;&nbsp;<IMG height=15 src="images/icon_smalltwo.gif" width=15 align=absMiddle>填写注册信息&nbsp; <img height="15" src="images/icon_bigthree.gif" width="15" align="absmiddle" /> 待审核(注册成功)<br />
  <br />
  &nbsp;<font color="#FF0000"><b>→</b></font>发布商机信息、产品信息、公司形象展示、模版网站等    </p>
  <p>&nbsp;&nbsp;&nbsp;&nbsp;(打<FONT color=#ff0000>*</FONT> 为必填项) <br>
    <br />
    &nbsp;&nbsp;&nbsp;&nbsp;请认真、仔细地填写以下信息，严肃的商业信息有助于您获得别人的信任，结交潜在的商业伙伴，获取商业机会！</p>
</DIV> 
 <TABLE cellSpacing=0 cellPadding=3 width="100%"   border=0 >
<tr><td colspan="2" style="word-break:break-all" height="35" bgcolor="#EFEFEF" ><font  color="#0066CC">∵ ∵ </font><font color="#000000"><b>第一步： 请选择注册的会员类型</b></font>：</td></tr><tr><td colspan="2" height="1" bgcolor="#CCCCCC"></td></tr><br />
<tr><td width="10" bgcolor="#F9F9F9"></td> <td  bgcolor="#F9F9F9" height="40"><input type="radio" style="display:none"  name="dengji" />

<input type="radio" name="dengji"   value="47" maxlength="20" onclick="getPage(47);"  />免费会员&nbsp;&nbsp;
 
<input type="radio" name="dengji"   value="44" maxlength="20" onclick="getPage(44);"  />电池通会员&nbsp;&nbsp;
 

</td></tr>
<tr>
  <td height="20" colspan="2" bgcolor="#F9F9F9"><div id="main_M"></div></td>
  </tr>
<tr><td colspan="2" bgcolor="#F6F6F6" height="2"></td></tr>
</TABLE>
  <br>
 <TABLE cellSpacing=0 cellPadding=0 width=920 align=center border=0>
 <TR>
<TD align=center><input name="ok" type="hidden" id="ok" />

<INPUT name="nextgo" type="submit" id="nextgo"   style="background-color:#E45956;color:#FFFFFF; font-weight:bold; border:solid "   value=" 下一步 ">
<br />
<br />

</TD>
</TR>
 </TABLE>
</td></tr>
</table>
 </FORM>
 <table width="930" align="center" cellspacing="3">
  <tr>
    <td align="middle" bgcolor="#e7e7e7" height="20"><table cellspacing="0" cellpadding="0" width="594" align="center" border="0">
      <tbody>
        <tr>
          <td width="594" height="25" align="middle"><span style="COLOR: #ffffff"> <table width='920' border='0' align='center' cellpadding='0' cellspacing='0'><tr><td height='25' align='center'><a href='/about/index.html' target=_blank>关于我们</a> | <a href='/about/products.html' target=_blank>合作代理</a> | <a href='/about/service.html' target=_blank>客服中心</a> | <a href='/about/link.html' target=_blank>友情连接</a> | <a href='/about/job.html' target=_blank>诚聘英才</a>  | <a href='/webgo.asp' target=_blank>网站地图</a> | <a href='/allcom.asp' target=_blank>网上有名</a> | <A  href=javascript:window.external.AddFavorite('http://www.globalbatt.com/','国际电池网') target=_self>加入收藏</A> | <A  href='/feedback/'  target=_self>意见反馈</A></td> </tr></table></span></td>
        </tr>
      </tbody>
    </table></td>
  </tr>
  <tr>
    <td height="54"><div align="center">
      <table height="65" cellspacing="0" cellpadding="0" width="100%" border="0">
        <tbody>
          <tr>
            <td align="middle" width="160"><img height="73" src="/skins/skin6/images/hblogo.gif" width="189" /></td>
            <td align="left" width="844"><table cellspacing="2" cellpadding="2" width="79%" border="0">
              <tbody>
                <tr>
                  <td><span class="STYLE3">版权所有：<font 
            color="#333333" >国际电池网  http://www.globalbatt.com/</font><br />
                    服务热线：<font 
            color="#333333" ></font> 传真:   <font 
            color="#333333" ></font> <br />
                    E-Mail： <font 
            color="#333333" >globalbatt@sina.com </font> <br />
                    Copyright&copy;2006 - 2007,<font 
            color="#333333" >globalbatt</font>.All Rights Reserved.</span></td>
                </tr>
              </tbody>
            </table></td>
          </tr>
        </tbody>
      </table>
    </div></td>
  </tr>
</table>
 </body>
 </html>
 