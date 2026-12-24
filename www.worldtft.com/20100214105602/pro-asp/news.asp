
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=gb2312">
<title>世界液晶网::新闻频道</title>
<style>
td{font-size:9pt}
.style3 {color: #333333}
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
	
function win_open(m,n,c,d,e)
{  
	a=window.screen.height/2-m;
	b=window.screen.width/2-n;
	window.open (c, '_blank', 'height='+d+', width='+e+', top='+a+', left='+b+', toolbar=no, menubar=no, scrollbars=no, resizable=no,location=no, status=no');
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
<body leftmargin="0" topmargin="0" onLoad="MM_preloadImages('images/design_new_02-.jpg','images/design_new_03-.jpg','images/design_new_04-.jpg','images/design_new_05-.jpg','images/design_new_06-.jpg','images/design_new_07-.jpg','images/design_new_08-.jpg','images/design_new_09-.jpg','images/design_new_10-.jpg')">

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
    <td width="175" valign="top" height="582" rowspan="2"> 
      <table width="172" border="1" cellpadding="1" cellspacing="0" bordercolor="#ffffff" background="images/design_new_12.jpg" rules=none >
        <!--用户登陆开始-->
        
        <form name="login" method="post" action="login.asp" onSubmit="return Login_Checked();">
          <TBODY> 
          <tr> 
            <td bordercolor="#efefef" height="12"></td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef" >帐号： 
              <input name="username" size="15" maxlength=15 style="FONT-SIZE: 9pt">            </td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef">密码： 
              <input name="password" type="password" size="15" maxlength=15 style="FONT-SIZE: 9pt">            </td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef" height="44" > <IMG id=IMG1 height=30 src="images/design_new_33.jpg" width=34 align=absMiddle >&nbsp; 
              <input type=image height=22 src="images/design_new_36.jpg" width=85  id=image1 name=image1>            </td>
          </tr>
        </form>
        <!--用户登陆结束-->
        <tr> 
          <td align="middle" bordercolor="#efefef" height="2"></td>
        </tr>
        <tr> 
          <td align="middle" bordercolor="#efefef"> 
            <div align="center"><A href="forgotpwd_new.asp">忘记密码？</A> <A href="regnewuser.asp">新会员注册</A></div>          </td>

          <td align="middle" bordercolor="#efefef"> </td>
        </tr>
        
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef">&nbsp;</td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef"><img src="images/star.jpg" width="173" height="24"></td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef">&nbsp;</td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef"><img src="images/product_4672_2049.jpg" width="140" height="140"></td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef"> <font color="#FF6600">*****</font></td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef">6.4英寸 头枕式液晶显示器</td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef">BM-640 AquaStar</td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef">&nbsp;</td>
        </tr>
        <tr> 
          <td align="center" height=1 background="images/design_new_47.jpg"></td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef">&nbsp;</td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef"><object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,29,0" width="134" height="180">
                <param name="movie" value="flash/note_003_01.swf">
                <param name="quality" value="high">
                <embed src="flash/note_003_01.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash" width="134" height="180"></embed></object></td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef"><img src="images/design_new_52.jpg" width="136" height="57"></td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef"><img src="images/design_new_52.jpg" width="136" height="57"></td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef"><img src="images/design_new_52.jpg" width="136" height="57"></td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef">&nbsp;</td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef">&nbsp;</td>
        </tr>
        <tr> 
          <td align="center" bordercolor="#efefef">&nbsp;</td>
        </tr>
      </table></td>
    <td width="810" align="right" valign="top"> <table height="441" border="0" align="right" cellpadding="3" cellspacing="0">
        <tr> 
          <td background="images/bg.jpg" width="810">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;当前位置：<a href="index.asp">首页</a>&nbsp;&gt;&gt; 
            新闻频道&nbsp;&nbsp;&nbsp;&nbsp;</td>
          <td width="217" align="right" bgcolor="#efefef">
          </td>
        </tr>
        <tr> 
          <td height=5 colspan="2"></td>
        </tr>
                    
        <tr align="right"> 
          <td height=110 colspan="2">
<table width="99%" border="0" align="right" cellpadding="0" cellspacing="0">
              <tr> 
                <td colspan="2"><table width="100%" border="0" cellpadding="0" cellspacing="0" background="images/bg.gif">
                    <tr> 
                      <td><img src="images/pink.jpg" width="276" height="35"></td>
                      <td valign="bottom">&nbsp;</td>
                    </tr>
                  </table></td>
              </tr>
              <tr> 
                <td colspan="2" background="images/design_new_47.jpg" height=1></td>
              </tr>
              <tr> 
                <td width=13 bgcolor=#f8f8f8></td>
                <td><table width="100%" border="0" cellpadding="3" cellspacing="0" bgcolor="#f8f8f8">
                    <tr align="right"> 
                      <td colspan="2">&nbsp;</td>
                    </tr>               
		
			
			
				<tr> 
				  <td><img src="images/lanmu_biao2.gif" width="8" height="6"> 
				  
				    [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=20075151135407055475&Ad_position_id=1&search_condition=where id='20075151135407055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=杂谈:TN面板和VA或者IPS面板的&stow_type=新闻&publish_time_caption=日期&publish_time=2007-5-15::11:35:40&from_username_caption=编辑&from_username="  target=_blank>杂谈:TN面板和VA或者IPS面板的</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(<span class="style3">人气值:675</span>)</td>
				  <td>2007-5-15::11:35:40</td>
				</tr>			
			
				<tr> 
				  <td><img src="images/lanmu_biao2.gif" width="8" height="6"> 
				  
				    [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=2007515944107055475&Ad_position_id=1&search_condition=where id='2007515944107055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=为什么HDMI接口是显示器未来发展趋&stow_type=新闻&publish_time_caption=日期&publish_time=2007-5-15::9:44:10&from_username_caption=编辑&from_username="  target=_blank>为什么HDMI接口是显示器未来发展趋</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(<span class="style3">人气值:637</span>)</td>
				  <td>2007-5-15::9:44:10</td>
				</tr>			
			
				<tr> 
				  <td><img src="images/lanmu_biao2.gif" width="8" height="6"> 
				  
				    [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=2007515938387055475&Ad_position_id=1&search_condition=where id='2007515938387055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=LCD周报:跌跌不休 1922寸液晶&stow_type=新闻&publish_time_caption=日期&publish_time=2007-5-15::9:38:38&from_username_caption=编辑&from_username="  target=_blank>LCD周报:跌跌不休 1922寸液晶</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(<span class="style3">人气值:648</span>)</td>
				  <td>2007-5-15::9:38:38</td>
				</tr>			
			
				<tr> 
				  <td><img src="images/lanmu_biao2.gif" width="8" height="6"> 
				  
				    [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=2006119957107055475&Ad_position_id=1&search_condition=where id='2006119957107055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=广东液晶面板出口猛增存隐忧&stow_type=新闻&publish_time_caption=日期&publish_time=2006-11-9::9:57:10&from_username_caption=编辑&from_username="  target=_blank>广东液晶面板出口猛增存隐忧</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(<span class="style3">人气值:276</span>)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
				  <td>2006-11-9::9:57:10</td>
				</tr>			
			
				<tr> 
				  <td><img src="images/lanmu_biao2.gif" width="8" height="6"> 
				  
				    [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=2006119951107055475&Ad_position_id=1&search_condition=where id='2006119951107055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=台湾屏事件对液晶电视产业是一种磨练&stow_type=新闻&publish_time_caption=日期&publish_time=2006-11-9::9:51:10&from_username_caption=编辑&from_username="  target=_blank>台湾屏事件对液晶电视产业是一种磨练</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(<span class="style3">人气值:318</span>)&nbsp;&nbsp;</td>
				  <td>2006-11-9::9:51:10</td>
				</tr>			
			
				<tr> 
				  <td><img src="images/lanmu_biao2.gif" width="8" height="6"> 
				  
				    [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=2006119943427055475&Ad_position_id=1&search_condition=where id='2006119943427055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=彩电产业新方向：平板取代CRT&stow_type=新闻&publish_time_caption=日期&publish_time=2006-11-9::9:43:42&from_username_caption=编辑&from_username="  target=_blank>彩电产业新方向：平板取代CRT</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(<span class="style3">人气值:253</span>)&nbsp;&nbsp;&nbsp;&nbsp;</td>
				  <td>2006-11-9::9:43:42</td>
				</tr>			
			
				<tr> 
				  <td><img src="images/lanmu_biao2.gif" width="8" height="6"> 
				  
				    [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=200611993547055475&Ad_position_id=1&search_condition=where id='200611993547055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=液晶面板八代线明年量产&stow_type=新闻&publish_time_caption=日期&publish_time=2006-11-9::9:35:4&from_username_caption=编辑&from_username="  target=_blank>液晶面板八代线明年量产</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(<span class="style3">人气值:290</span>)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
				  <td>2006-11-9::9:35:4</td>
				</tr>			
			
				<tr> 
				  <td><img src="images/lanmu_biao2.gif" width="8" height="6"> 
				  
				    [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=2004719153817055475&Ad_position_id=1&search_condition=where id='2004719153817055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=IC China 2004 、中国平&stow_type=新闻&publish_time_caption=日期&publish_time=2004-7-19::15:38:1&from_username_caption=编辑&from_username="  target=_blank>IC China 2004 、中国平</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(<span class="style3">人气值:270</span>)</td>
				  <td>2004-7-19::15:38:1</td>
				</tr>			
			
				<tr> 
				  <td><img src="images/lanmu_biao2.gif" width="8" height="6"> 
				  
				    [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=200473921137055475&Ad_position_id=1&search_condition=where id='200473921137055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=17英寸液晶显示器将上演高台跳水&stow_type=新闻&publish_time_caption=日期&publish_time=2004-7-3::9:21:13&from_username_caption=编辑&from_username="  target=_blank>17英寸液晶显示器将上演高台跳水</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;(<span class="style3">人气值:248</span>)&nbsp;&nbsp;&nbsp;</td>
				  <td>2004-7-3::9:21:13</td>
				</tr>			
			

                    <tr align="right"> 
                      <td colspan="2"><a href="Search_News.asp?commend_flag=1"  target=_blank><img src="images/more.gif" width="47" height="16" align="absbottom" border=0></a></td>
                    </tr>
                  </table></td>
              </tr>
              <tr> 
                <td colspan="2" height=1 background="images/design_new_47.jpg"></td>
              </tr>
            </table></td>
        </tr>
        
        <tr align="right"> 
          <td height=10 colspan="2"><object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,29,0" width="590" height="105" align="right">
              <param name="movie" value="news_003.swf">
              <param name="quality" value="high">
              <embed src="news_003.swf" width="590" height="105" align="right" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash"></embed></object></td>
        </tr>
        <tr> 
          <td height=5 colspan="2"></td>
        </tr>
        <tr align="right"> 
          <td height=10 colspan="2"> <table width="99%" border="0" align="right" cellpadding="10" cellspacing="0" bgcolor="#efefef">
              <tr> 
                <td height=1 background="images/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td><img src="images/newsch.jpg" width="136" height="32" align="absbottom"> 
                  
			<table class=pt12 cellSpacing=0 cellPadding=0 width="100%" align=center  background=../Image-F/diwen.gif border=0>
				<tr><td>
				<FORM action="Search_News.asp" method=post id=form1 name=form1 onSubmit="return check_FAQ_Input();" target=_blank>
					<TBODY>
					<TR>
						<TD><INPUT class=textbox size=15 name=keyword maxlength=25>&nbsp;
						范围:<select name=search_area>
						
							<option value="全部" selected>全部</option>
							<option value="标题">标题</option>
							<option value="正文">正文</option>												
						
						
							</select>&nbsp;
						
						
						类别: <select name=parentclass> 
						
											<option value="全部" selected>全部</option>
									
											<option value="新品上市">新品上市</option>
									
											<option value="行业要闻">行业要闻</option>
									
											<option value="技术更新">技术更新</option>
									
						
						</select>
						
						&nbsp;<select name=classname> 

						
											<option value="全部" selected>全部</option>
									
										<option value="面板/模块">面板/模块</option>
									
										<option value="电视/显示器">电视/显示器</option>
									
						
						</select>
						
						<input type=image src="images/search.jpg" width="67" height="22" align="absbottom" border=0>					</TR>
					</TBODY>
				</FORM>
				</td>
			</TABLE>                  </td>
              </tr>
              <tr> 
                <td height=1 background="images/design_new_47.jpg"></td>
              </tr>
            </table></td>
        </tr>
        <tr> 
          <td height=10 colspan="2"></td>
        </tr>
        <tr> 
          <td colspan="2" align="right"> <table width="100%" border="0" align="right" cellpadding="4" cellspacing="0">
        <tr> 
          <td height=1 colspan="3" background="images/design_new_47.jpg"></td>
        </tr>
        <tr> 
          <td width="3" bgcolor="#ff7900"></td>
          <td width="1010" bgcolor="#efefef"> <font size="2">&nbsp;<strong>新品上市</strong></font></td>
        </tr>
        <tr> 
          <td width=3></td>
          <td><table width="100%" border="0" cellpadding="3" cellspacing="0">
              <tr> 
                <td rowspan="10" align="center"> <table width="100%" border="1" cellpadding="3" cellspacing="0" bordercolor="#CCCCCC" bgcolor="#efefef" rules=none>
                    <tr> 
                      <td bordercolor="#FFFFFF" height=10></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF"><img src="images/design_new_69.jpg" width="81" height="74"></td>
                    </tr>
                    <tr> 
                      <td bordercolor="#FFFFFF" height=10></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" height=1 background="images/design_new_47.jpg"></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF" height=5></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF"><img src="images/lanmu_biao2.gif" width="8" height="6"> 
                        液晶显示器</td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF"><img src="images/lanmu_biao2.gif" width="8" height="6"> 
                        三星 21.3英寸</td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF" height=5></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" height=1 background="images/design_new_47.jpg"></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF">&nbsp;</td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF">&nbsp;</td>
                    </tr>
                  </table>
                  <br> </td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=20075151135407055475&Ad_position_id=1&search_condition=where id='20075151135407055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=杂谈:TN面板和VA或者IPS面板的&stow_type=新闻&publish_time_caption=日期&publish_time=2007-5-15::11:35:40&from_username_caption=编辑&from_username="  target=_blank>杂谈:TN面板和VA或者IPS面板的</a></td>
                <td> 2007-5-15::11:35:40</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=2007515944107055475&Ad_position_id=1&search_condition=where id='2007515944107055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=为什么HDMI接口是显示器未来发展趋&stow_type=新闻&publish_time_caption=日期&publish_time=2007-5-15::9:44:10&from_username_caption=编辑&from_username="  target=_blank>为什么HDMI接口是显示器未来发展趋</a></td>
                <td> 2007-5-15::9:44:10</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=2007515938387055475&Ad_position_id=1&search_condition=where id='2007515938387055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=LCD周报:跌跌不休 1922寸液晶&stow_type=新闻&publish_time_caption=日期&publish_time=2007-5-15::9:38:38&from_username_caption=编辑&from_username="  target=_blank>LCD周报:跌跌不休 1922寸液晶</a></td>
                <td> 2007-5-15::9:38:38</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=200731116127055475&Ad_position_id=1&search_condition=where id='200731116127055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=春节过后大尺寸液晶购买强劲&stow_type=新闻&publish_time_caption=日期&publish_time=2007-3-1::11:6:12&from_username_caption=编辑&from_username="  target=_blank>春节过后大尺寸液晶购买强劲</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td> 2007-3-1::11:6:12</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=20073111437055475&Ad_position_id=1&search_condition=where id='20073111437055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=瀚视奇和奇美期待07年液晶增长&stow_type=新闻&publish_time_caption=日期&publish_time=2007-3-1::11:4:3&from_username_caption=编辑&from_username="  target=_blank>瀚视奇和奇美期待07年液晶增长</a>&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td> 2007-3-1::11:4:3</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=2007311055207055475&Ad_position_id=1&search_condition=where id='2007311055207055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=三星苏州投10亿扩产液晶面板&stow_type=新闻&publish_time_caption=日期&publish_time=2007-3-1::10:55:20&from_username_caption=编辑&from_username="  target=_blank>三星苏州投10亿扩产液晶面板</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td> 2007-3-1::10:55:20</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=2007311051577055475&Ad_position_id=1&search_condition=where id='2007311051577055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=索尼跃上全球液晶头把交椅&stow_type=新闻&publish_time_caption=日期&publish_time=2007-3-1::10:51:57&from_username_caption=编辑&from_username="  target=_blank>索尼跃上全球液晶头把交椅</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td> 2007-3-1::10:51:57</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=20071181051397055475&Ad_position_id=1&search_condition=where id='20071181051397055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=三星推出15.4单灯300亮度薄屏&stow_type=新闻&publish_time_caption=日期&publish_time=2007-1-18::10:51:39&from_username_caption=编辑&from_username="  target=_blank>三星推出15.4单灯300亮度薄屏</a>&nbsp;&nbsp;</td>
                <td> 2007-1-18::10:51:39</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">面板/模块</font>] <a href="Show_tail_News.asp?id=200719104557055475&Ad_position_id=1&search_condition=where id='200719104557055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=全球最大108寸液晶现身 八代线造今&stow_type=新闻&publish_time_caption=日期&publish_time=2007-1-9::10:4:55&from_username_caption=编辑&from_username="  target=_blank>全球最大108寸液晶现身 八代线造今</a></td>
                <td> 2007-1-9::10:4:55</td>
              </tr>
              
              <tr align="right"> 
                <td colspan="3"><a href="Search_News.asp?parentclass=新品上市" target=_blank><img src="images/more.gif" width="47" height="16" align="absbottom" border=0></a></td>
              </tr>
            </table></td>
        </tr>
        <tr> 
          <td colspan="3" height=1 background="images/design_new_47.jpg"></td>
        </tr>
      </table></td>
        </tr>
        <tr> 
          <td colspan="2" align="right"> <table width="100%" border="0" align="right" cellpadding="4" cellspacing="0">
        <tr> 
          <td height=1 colspan="3" background="images/design_new_47.jpg"></td>
        </tr>
        <tr> 
          <td width="3" bgcolor="#ff7900"></td>
          <td bgcolor="#efefef"> <font size="2">&nbsp;<strong>行业要闻</strong></font></td>
           </tr>
        <tr> 
          <td width=3></td>
          <td><table width="100%" border="0" cellpadding="3" cellspacing="0">
              <tr> 
                <td rowspan="10" align="center"> <table width="100%" border="1" cellpadding="3" cellspacing="0" bordercolor="#CCCCCC" bgcolor="#efefef" rules=none>
                    <tr> 
                      <td bordercolor="#FFFFFF" height=10></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF"><img src="images/design_new_69.jpg" width="81" height="74"></td>
                    </tr>
                    <tr> 
                      <td bordercolor="#FFFFFF" height=10></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" height=1 background="images/design_new_47.jpg"></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF" height=5></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF"><img src="images/lanmu_biao2.gif" width="8" height="6"> 
                        液晶显示器</td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF"><img src="images/lanmu_biao2.gif" width="8" height="6"> 
                        三星 21.3英寸</td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF" height=5></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" height=1 background="images/design_new_47.jpg"></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF">&nbsp;</td>
                    </tr>
                  </table>
                  <br> </td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=20071141440347055475&Ad_position_id=1&search_condition=where id='20071141440347055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=购买“高清电视”应选择有认证标志的产&stow_type=新闻&publish_time_caption=日期&publish_time=2007-1-14::14:40:34&from_username_caption=编辑&from_username="  target=_blank>购买“高清电视”应选择有认证标志的产</a></td>
                <td> 2007-1-14::14:40:34</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=20071141437277055475&Ad_position_id=1&search_condition=where id='20071141437277055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=电视显示屏三分天下　液晶等离子“各有&stow_type=新闻&publish_time_caption=日期&publish_time=2007-1-14::14:37:27&from_username_caption=编辑&from_username="  target=_blank>电视显示屏三分天下　液晶等离子“各有</a></td>
                <td> 2007-1-14::14:37:27</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=200719958477055475&Ad_position_id=1&search_condition=where id='200719958477055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=液晶显示器明天会更美——显示器&stow_type=新闻&publish_time_caption=日期&publish_time=2007-1-9::9:58:47&from_username_caption=编辑&from_username="  target=_blank>液晶显示器明天会更美——显示器</a>&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td> 2007-1-9::9:58:47</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=20061220937497055475&Ad_position_id=1&search_condition=where id='20061220937497055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=夏普打破液晶电视高价惯例首次降价&stow_type=新闻&publish_time_caption=日期&publish_time=2006-12-20::9:37:49&from_username_caption=编辑&from_username="  target=_blank>夏普打破液晶电视高价惯例首次降价</a>&nbsp;&nbsp;&nbsp;</td>
                <td> 2006-12-20::9:37:49</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=20061213116237055475&Ad_position_id=1&search_condition=where id='20061213116237055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=液晶电视一年降价35％&stow_type=新闻&publish_time_caption=日期&publish_time=2006-12-13::11:6:23&from_username_caption=编辑&from_username="  target=_blank>液晶电视一年降价35％</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td> 2006-12-13::11:6:23</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=20061213100477055475&Ad_position_id=1&search_condition=where id='20061213100477055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=全球三大LCD制造商被指操纵价格&stow_type=新闻&publish_time_caption=日期&publish_time=2006-12-13::10:0:47&from_username_caption=编辑&from_username="  target=_blank>全球三大LCD制造商被指操纵价格</a>&nbsp;&nbsp;&nbsp;</td>
                <td> 2006-12-13::10:0:47</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=20061271039537055475&Ad_position_id=1&search_condition=where id='20061271039537055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=台湾有望取代韩国成全球最大液晶平板产&stow_type=新闻&publish_time_caption=日期&publish_time=2006-12-7::10:39:53&from_username_caption=编辑&from_username="  target=_blank>台湾有望取代韩国成全球最大液晶平板产</a></td>
                <td> 2006-12-7::10:39:53</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=2006124111877055475&Ad_position_id=1&search_condition=where id='2006124111877055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=索尼夏普2007年液晶电视销量将提高&stow_type=新闻&publish_time_caption=日期&publish_time=2006-12-4::11:18:7&from_username_caption=编辑&from_username="  target=_blank>索尼夏普2007年液晶电视销量将提高</a></td>
                <td> 2006-12-4::11:18:7</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=200612411437055475&Ad_position_id=1&search_condition=where id='200612411437055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=中国液晶电视大屏幕化超过全球平均水平&stow_type=新闻&publish_time_caption=日期&publish_time=2006-12-4::11:4:3&from_username_caption=编辑&from_username="  target=_blank>中国液晶电视大屏幕化超过全球平均水平</a>&nbsp;</td>
                <td> 2006-12-4::11:4:3</td>
              </tr>
              
              <tr align="right"> 
                <td colspan="3"><a href="Search_News.asp?parentclass=行业要闻" target=_blank><img src="images/more.gif" width="47" height="16" align="absbottom" border=0></a>              </tr>
            </table></td>
        </tr>
        <tr> 
          <td colspan="3" height=1 background="images/design_new_47.jpg"></td>
        </tr>
      </table></td>
        </tr>
        <tr> 
          <td colspan="2" align="right"> <table width="100%" border="0" align="right" cellpadding="4" cellspacing="0">
        <tr> 
          <td height=1 colspan="3" background="images/design_new_47.jpg"></td>
        </tr>
        <tr> 
          <td width="3" bgcolor="#ff7900"></td>
          <td width="1029" bgcolor="#efefef"> <font size="2">&nbsp;<strong>技术更新</strong></font></td>
          </tr>
        <tr> 
          <td width=3></td>
          <td><table width="100%" border="0" cellpadding="3" cellspacing="0">
              <tr> 
                <td rowspan="10" align="center"> <table width="100%" border="1" cellpadding="3" cellspacing="0" bordercolor="#CCCCCC" bgcolor="#efefef" rules=none>
                    <tr> 
                      <td bordercolor="#FFFFFF" height=10></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF"><img src="images/design_new_69.jpg" width="81" height="74"></td>
                    </tr>
                    <tr> 
                      <td bordercolor="#FFFFFF" height=10></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" height=1 background="images/design_new_47.jpg"></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF" height=5></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF"><img src="images/lanmu_biao2.gif" width="8" height="6"> 
                        液晶显示器</td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF"><img src="images/lanmu_biao2.gif" width="8" height="6"> 
                        三星 21.3英寸</td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" bgcolor="#FFFFFF" height=5></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF" height=1 background="images/design_new_47.jpg"></td>
                    </tr>
                    <tr> 
                      <td align="center" bordercolor="#FFFFFF">&nbsp;</td>
                    </tr>
                  </table>
                  <br> </td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=200731111417055475&Ad_position_id=1&search_condition=where id='200731111417055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=娇贵的面子 笔记本液晶屏的维护&stow_type=新闻&publish_time_caption=日期&publish_time=2007-3-1::11:1:41&from_username_caption=编辑&from_username="  target=_blank>娇贵的面子 笔记本液晶屏的维护</a>&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td> 2007-3-1::11:1:41</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=200612131149557055475&Ad_position_id=1&search_condition=where id='200612131149557055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=液晶面板ABC 4大LCD入门知识全解析&stow_type=新闻&publish_time_caption=日期&publish_time=2006-12-13::11:49:55&from_username_caption=编辑&from_username="  target=_blank>液晶面板ABC 4大LCD入门知识全解析</a></td>
                <td> 2006-12-13::11:49:55</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=20061213103237055475&Ad_position_id=1&search_condition=where id='20061213103237055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=普及基本知识？液晶坏点问题大揭秘&stow_type=新闻&publish_time_caption=日期&publish_time=2006-12-13::10:32:3&from_username_caption=编辑&from_username="  target=_blank>普及基本知识？液晶坏点问题大揭秘</a>&nbsp;&nbsp;&nbsp;</td>
                <td> 2006-12-13::10:32:3</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=200611201740527055475&Ad_position_id=1&search_condition=where id='200611201740527055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=夏普52英寸第八代液晶电视售价499&stow_type=新闻&publish_time_caption=日期&publish_time=2006-11-20::17:40:52&from_username_caption=编辑&from_username="  target=_blank>夏普52英寸第八代液晶电视售价499</a></td>
                <td> 2006-11-20::17:40:52</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=20061111943117055475&Ad_position_id=1&search_condition=where id='20061111943117055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=阐述五大技术 预测液晶技术未来发展&stow_type=新闻&publish_time_caption=日期&publish_time=2006-11-11::9:43:11&from_username_caption=编辑&from_username="  target=_blank>阐述五大技术 预测液晶技术未来发展</a>&nbsp;&nbsp;</td>
                <td> 2006-11-11::9:43:11</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=200611101245587055475&Ad_position_id=1&search_condition=where id='200611101245587055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=液宴”见微知著　视觉体验再上层楼&stow_type=新闻&publish_time_caption=日期&publish_time=2006-11-10::12:45:58&from_username_caption=编辑&from_username="  target=_blank>液宴”见微知著　视觉体验再上层楼</a>&nbsp;&nbsp;&nbsp;</td>
                <td> 2006-11-10::12:45:58</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=20061191514217055475&Ad_position_id=1&search_condition=where id='20061191514217055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=剖析美格黑晶α涂层技术在液晶显示的应用&stow_type=新闻&publish_time_caption=日期&publish_time=2006-11-9::15:14:21&from_username_caption=编辑&from_username="  target=_blank>剖析美格黑晶α涂层技术在液晶显示的应用</a></td>
                <td> 2006-11-9::15:14:21</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=200611915467055475&Ad_position_id=1&search_condition=where id='200611915467055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=液晶显示器坏点原因&stow_type=新闻&publish_time_caption=日期&publish_time=2006-11-9::15:4:6&from_username_caption=编辑&from_username="  target=_blank>液晶显示器坏点原因</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</td>
                <td> 2006-11-9::15:4:6</td>
              </tr>
              
              <tr> 
                <td> [<font color="#CC3300">电视/显示器</font>] <a href="Show_tail_News.asp?id=2006119150567055475&Ad_position_id=1&search_condition=where id='2006119150567055475' and del_flag [] true&right_frame=news_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='News.asp']新闻频道[/a] ^gt; 浏览新闻&tablename=News_Info&title=为什么大屏幕液晶显示器需要广视角技术？&stow_type=新闻&publish_time_caption=日期&publish_time=2006-11-9::15:0:56&from_username_caption=编辑&from_username="  target=_blank>为什么大屏幕液晶显示器需要广视角技术？</a></td>
                <td> 2006-11-9::15:0:56</td>
              </tr>
              
              <tr align="right"> 
                <td colspan="3"><a href="Search_News.asp?parentclass=技术更新" target=_blank><img src="images/more.gif" width="47" height="16" align="absbottom" border=0></a>              </tr>
            </table></td>
        </tr>
        <tr> 
          <td colspan="3" height=1 background="images/design_new_47.jpg"></td>
        </tr>
      </table></td>
        </tr>
        <tr> 
          <td colspan="2">&nbsp;</td>
        </tr>
      </table></td>
  </tr>
  <tr> 
    <td colspan="2" height=1 background="images/design_new_47.jpg"></td>
  </tr>
  <tr> 
    <td  height=2 colspan="2" align="center"> </td>
  </tr>
  <tr> 
    <td colspan="2" height=1 background="images/design_new_47.jpg"></td>
  </tr>
  <tr> 
    <td colspan="2" valign="top"><table width="100%" border="0" cellpadding="20" cellspacing="0">
        <tr> 
          <td align="center" bgcolor="#efefef"><a href="aboutus.asp" target=_blank>关于本站</a> | <a href="adservice.asp" target=_blank>广告服务</a>| <a href="cooperatechance.asp" target=_blank>合作机会</a> | <a href="contactus.asp" target=_blank>联系我们</a> <br>
            Copyright 2002-2006 世界液晶网　All rights Reserved <br>
            任何建议及疑问：postmaster@worldtft.com </td>
        </tr>
      </table></td>
  </tr>
</table>
</body>
</html>




