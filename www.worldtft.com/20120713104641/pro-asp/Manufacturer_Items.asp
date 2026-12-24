
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=gb2312">
<title>世界液晶网::厂商名录</title>
<style type="text/css">
<!--
a.s1:link {font-sizze:12pt; color:#000000;text-decoration: none}
a.s1:visited {font-sizze:12pt; color:#000000;text-decoration: none}
a.s1:active {font-sizze:12pt; color:#ff0000;text-decoration: none}
a.s1:hover {font-sizze:12pt; color:#0000ff;text-decoration: none}

a.s2:link {font-sizze:12pt; color:#CC6666;text-decoration: none}
a.s2:visited {font-sizze:12pt; color:#CC6666;text-decoration: none}
a.s2:active {font-sizze:12pt; color:#CC6666;text-decoration: none}
a.s2:hover {font-sizze:12pt; color:#FF0000;text-decoration: none}
.form1 {
	font-size: 12px;
}
-->
</style>



<script language="JavaScript" type="text/JavaScript">
<!--



function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}

//去空格
	function i_trim(string1)
	{
		var string2 ="";
		var j = 0;
		var k = string1.length;
		for(var i =0;i<string1.length;i++)
		{
			if(string1.charAt(i)!= ' ')
			{		
				break;
			}
			j++;
		}
		for(i = k - 1;i>=0;i--)
		{
			if(string1.charAt(i)!= ' ')
			{		
				break;
			}
			k--;
		}
		for(i = j;i<k;i++)
		{
			string2+=string1.charAt(i);
		}
		return string2;
	}
	
	function check_FAQ_Input()
	{
		var str = document.form1.keyword.value;
		str = i_trim(str);
		str = i_trim2(str);
		document.form1.keyword.value = str;
		return true;
		
		if (str.length > 0)
			return true;
		else
			return false;
	}
	
	function i_trim2(string1)
	{
		var string2 ="";		
		var k = string1.length;
		for(var i =0;i<string1.length;i++)
		{
			if(string1.charAt(i)!= '\'')
			{		
				string2+=string1.charAt(i);
			}
			else
			{
				string2+="'";
				string2+="'";
			}
		}		
		return string2;
	}			
	
	function GoTo_Page(num)
	{
		//alert(num);
		document.form5.PageNo.value = num;		
		document.form5.submit();
	}
	function Go_Input_Page()
	{
		s = document.form6.PageNo.value;
		s = i_trim(s);
			
		if (s.length <=0)
			return false;
				
		var strSource ="0123456789";
		var ch;
		var i;
		var temp; 
		for (i=0;i<=(s.length-1);i++)
		{  
			ch = s.charAt(i);
			temp = strSource.indexOf(ch);
			if (temp==-1) 
			{
				alert("页数只能输入数字!");
				document.form6.PageNo.select();
				return false;
			}
		}
		if (strSource.indexOf(ch)==-1)
		{
			alert("页数只能输入数字!");
			document.form6.PageNo.select();
			return false;
		}
		document.form6.PageNo.value = s;
		return true;
		//document.form6.submit();
	}
	
function Login_Checked()
{
		var u  = new String("characters");
		
		//用户名
		u=document.login.username.value;
		len=u.length;		
//alert(u);
//alert("username");
		if (len == 0){
			alert("用户名非空！");
			document.login.username.focus ();
			return false;
		}
		
		if (fucPWDchk(u) ==0){
			alert("用户名仅允许数字与英文字母(不区分大小写)");
			document.login.username.select ();
			return false;
		}
		
		if (len < 4){
			alert("用户名至少4位!");
			document.login.username  .select ();
			return false;
		}
				
		if (document.login .username .length >12){
			alert("用户名至多12位!");
			document.login.username  .select ();
			return false;
		}	
		
		//密码
		var is_pwd1 = document.login.password.value ;		
		if ( fucCheckLength(is_pwd1) != is_pwd1.length )
		{
			alert("密码请不要使用中文！");
			document.login.password.select ();
			return false;
		}
		if (is_pwd1.length < 4)
		{
			alert("密码不能小于4位!");	
			document.login.value="";
			document.login.password .focus ();
			return false;
		}
		if (is_pwd1.length > 12)
		{
			alert("密码最大长度为12!");
			document.login.password  .value="";
			document.login.password .focus ();
			return false;
		}
		if (check_null_pwd(is_pwd1) ==0){	
			alert("密码不能输入空格！");	
			document.login.password  .value="";
			document.login .password .focus();	
			return false;	
		}		
							
		return true;			
}


function check_null_pwd(str)	
{					
	var ch;		
 	var i;		  		
  	for (i=0;i<=(str.length-1);i++)		
  	{  		
		ch = str.charAt(i);	
		if (ch == " ")	
			return 0;	
		
  	}	
	ch = str.charAt(i);		
 	if (ch!="" && ch!="undefined" && ch == " ")
    		return 0;		
  	return 1; 	
}	
function fucCheckLength(strTemp)
{
	var i,sum;
	sum=0;
	for(i=0;i<strTemp.length;i++)
	{
		if ((strTemp.charCodeAt(i)>=0) && (strTemp.charCodeAt(i)<=255))
			sum=sum+1;
		else
			sum=sum+2;
	}
	return sum;
}
		
function fucPWDchk(str)
{
	var strSource ="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
	var ch;
	var i;
	var temp; 
	for (i=0;i<=(str.length-1);i++)
	{  
		ch = str.charAt(i);
		temp = strSource.indexOf(ch);
		if (temp==-1) 
		{
			return 0;
		}
	}
	if (strSource.indexOf(ch)==-1)
	{
		return 0;
	}
	else
	{
		return 1; 
	}
} 		
//-->
</script>
</head>
<body leftmargin="0" topmargin="0">

<style>
td{font-size:9pt}
.font{font-size:9pt;color:#000000;text-decoration:none;}
.STYLE7 {
	font-size: 14px;
	text-decoration: none;
}
.STYLE9 {color: #000000}
</style>
<table width="810" height="13" border="0" align="center" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF">
  <tr>
    <td width="19%" height="13" align="right"><span class="STYLE9"><img height=6 src="images/dot.gif" width=6>
          <!--显示日期　2003年7月26日星期六-->
          <script language="JavaScript">
<!-- 
//Begin
	var today;	
	var day;	
	var date;	
	var hello;	
		
	today=new Date();    //此语句通过调用函数Date()和关键字new将today变成了一个时间对象	
		
	//通过时间对象today的getDay方法确定星期几，并将相应的字符串赋给变量day	
	if(today.getDay()==0) day="星期日 ";	
	if(today.getDay()==1) day="星期一 ";	
	if(today.getDay()==2) day="星期二 ";	
	if(today.getDay()==3) day="星期三 ";	
	if(today.getDay()==4) day="星期四 ";	
	if(today.getDay()==5) day="星期五 ";	
	if(today.getDay()==6) day="星期六 ";	
		
	//if(today.getHours()<=12) hello="Ａ．Ｍ． ";	
	//if(12<today.getHours()<=18) hello="Ｐ．Ｍ． ";	
	//if(today.getHours()>18) hello="Ｇｏｏｄ　Ｎｉｇｈｔ ";	
		
	//变量date用于存储年月日	
	date=(today.getYear())+"年"+(today.getMonth()+1)+"月"+today.getDate()+"日 ";	
	//在HTML文档中输出当前的具体时间		
	
	//document.write(hello);	
		
	//在HTML文档中输出"年月日"和"星期"	
	document.write(date);	
	document.write(day);	
		
		

		
// End -->	
          </script>
          <script language=JavaScript>
function bookmark()
{if ( document.all )
//检查浏览器是否为IE，如果是，则执行下面的语句
window.external.AddFavorite('http://www.worldtft.com/pro-asp/index.asp', "世界液晶网");
//调用AddFavorite（）函数，把网站加入到收藏夹里
}
          </script>
    </span></td>
    <td width="41%" bordercolor="#FFFFFF"></td>
    <td width="40%" align="right" valign="bottom" bordercolor="#FFFFFF"><p><span class="STYLE9"><img src="images/index_06.gif" width="11" height="11"><a href="guide.asp" target=_blank><font color="#000000">网站导航</font></a>&nbsp; <img height=11 src="images/index_06.gif" width=11 border=0><a href="javascript:bookmark()"><font color="#000000">加入收藏</font></a>&nbsp; <img height=11 src="images/index_06.gif" width=11 border=0><a class="chlnk" style="cursor:hand" href="#" onClick="this.style.behavior='url(#default#homepage)';this.setHomePage('http://www.worldtft.com/pro-asp/index.asp');return false;" ><font color="#000000">设为首页</font></a>&nbsp; </span></p></td>
  </tr>
</table>
<table width="810" height="85" border="0" align="center" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF">
  <tr>
    <td width="40%" height="5" align="middle"></td>
    <td rowspan="2" align="middle"><table width="100%" height="80" border="0" cellpadding="0" cellspacing="0">
      <tr>
        <td width="15" height="80">&nbsp;</td>
        <td width="541"><div align="right"><a href="http://www.worldtft.com/rowa/" target="_top">
                  <object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=7,0,19,0" width="520" height="80">
                    <param name="movie" value="flash/rowalcd.swf">
                    <param name="quality" value="high">
                    <embed src="flash/rowalcd.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash" width="520" height="80"></embed>
              </object></a>
        </div></td>
      </tr>
    </table></td>
  </tr>
  <tr>
    <td align="middle"  height="69"><img height=69 src="images/logo-1.gif" width=250></td>
  </tr>
</table>
<TABLE width=810 border=0 align="center" cellPadding=0 cellSpacing=0 bgcolor="#FFFFFF">
  <TBODY>
    <TR>
      <TD align=middle width=104><TABLE border=0 align="center" cellPadding=0 cellSpacing=0>
        <TBODY>
          <TR>
            <TD><IMG height=10 
            src="images/arrow_home.gif" width=11 
            border=0><a href="index.asp"><font color="#0000FF">首页<font></a></TD>
          </TR>
        </TBODY>
      </TABLE></TD>
      <TD width="728" height=33 vAlign=top><TABLE width="710" border=0 cellPadding=0 cellSpacing=0>
        <TBODY>
          <TR>
            <TD width=9><IMG 
            src="images/menu_l.gif" width=9 height=28></TD>
            <TD align=middle width=87 
          background=images/menu_bg.gif><div align="center"><a href="news.asp"><font class="STYLE7" color="#000000">新闻频道<font></a></div></TD>
            <TD width="10"><IMG 
            src="images/menu_r.gif" width=9 height=28></TD>
            <TD width=10><span class="STYLE7"></span></TD>
            <TD width=9><IMG 
            src="images/menu_l.gif" width=9 height=28></TD>
            <TD align=middle width=87 
          background=images/menu_bg.gif><div align="center"><a href="Supply_And_Demand.asp"><font class="STYLE7" color="#000000">供求商机<font></a></div></TD>
            <TD width="10"><IMG 
            src="images/menu_r.gif" width=9 height=28></TD>
            <TD width=10><span class="STYLE7"></span></TD>
            <TD width=9><IMG 
            src="images/menu_l.gif" width=9 height=28></TD>
            <TD align=middle width=87 
          background=images/menu_bg.gif><div align="center"><a href="Product_Show.asp"><font class="STYLE7" color="#000000">产品展示<font></a></div></TD>
            <TD width=9><IMG 
            src="images/menu_r.gif" width=9 height=28></TD>
            <TD width=10><span class="STYLE7"></span></TD>
            <TD width=9><IMG 
            src="images/menu_l.gif" width=9 height=28></TD>
            <TD align=middle width=87 
          background=images/menu_bg.gif><div>
              <div align="center"><a href="Manufacturer_Items.asp"><font class="STYLE7" color="#000000">厂商名录<font></a></div>
            </div></TD>
            <TD width="10"><IMG 
            src="images/menu_r.gif" width=9 height=28></TD>
            <TD width=10>&nbsp;</TD>
            <TD width=9><IMG 
            src="images/menu_l.gif" width=9 height=28></TD>
            <TD align=middle width=87 
          background=images/menu_bg.gif><div>
              <div align="center"><a href="http://www.worldtft.com/cxxz/index.asp"><font class="STYLE7" color="#000000">网上配板<font></a></div>
            </div></TD>
            <TD width="10"><IMG 
            src="images/menu_r.gif" width=9 height=28></TD>
            <TD width=10><span class="STYLE7"></span></TD>
            <TD width=9><IMG 
            src="images/menu_l.gif" width=9 height=28></TD>
            <TD align=middle width=87 
          background=images/menu_bg.gif><div>
              <div align="center"><a href="../bbs/index.asp"><font class="STYLE7" color="#000000"></a>论坛社区<a href="../bbs/index.asp"><font></a></div>
            </div></TD>
            <TD width="10"><IMG height=28 
            src="images/menu_r.gif" 
        width=9></TD>
            <TD width="25">&nbsp;</TD>
          </TR>
        </TBODY>
      </TABLE></TD>
    </TR>
    <TR bgColor=#006bbe>
      <TD height=4 colSpan=2 bgcolor="#2989CC"><IMG height=4 
      src="images/spacer.gif" 
width=1></TD>
    </TR>
  </TBODY>
</TABLE>



<table width="810" border="0" align="center" cellpadding="0" cellspacing="0">
  <tr> 
    <td height=5 colspan="2" bgcolor=#cccccc></td>
  </tr>
  <tr> 
    <td width="220" valign="top" rowspan="2"><table border="0" cellpadding="1" cellspacing="0" bordercolor="#ffffff" background="images/design_new_12.jpg" >
      <!--用户登陆开始-->
       <font face="宋体" size=2>
<p>Microsoft OLE DB Provider for ODBC Drivers</font> <font face="宋体" size=2>错误 '80004005'</font>
<p>
<font face="宋体" size=2>[Microsoft][ODBC 驱动程序管理器] 未发现数据源名称并且未指定默认驱动程序</font>
<p>
<font face="宋体" size=2>/pro-asp/Manufacturer_Items.asp</font><font face="宋体" size=2>，行 294</font> 