

<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=gb2312">
<title>世界液晶网::供求信息</title>
<style>
td{font-size:9pt}
</style>
<script language="JavaScript" type="text/JavaScript">
<!--



function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}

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

	function GoTo_SearchStyle(s1)
	{
		if (s1.length > 0)
			document.form3.supply_Demand_type.value = s1;
		else
		document.form3.supply_Demand_type.value = "";
		
		document.form3.submit();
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
    <td width="169" valign="top" height="582" rowspan="2" background="images/design_new_12.jpg"> 
      <table width="169" border="0" cellpadding="1" cellspacing="0" bordercolor="#ffffff" background="images/design_new_12.jpg" rules=none >
        <!--用户登陆开始-->
        
        <form name="login" method="post" action="login.asp" onSubmit="return Login_Checked();">
          <tr> 
            <td bordercolor="#efefef" height="12"></td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef" >帐号： 
              <input name="username" size="15" maxlength=15 style="FONT-SIZE: 9pt">
            </td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef">密码： 
              <input name="password" type="password" size="15" maxlength=15 style="FONT-SIZE: 9pt">
            </td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef" height="44" > <IMG id=IMG1 height=30 src="images/design_new_33.jpg" width=34 align=absMiddle >&nbsp; 
              <input type=image height=22 src="images/design_new_36.jpg" width=85  id=image1 name=image1>
            </td>
          </tr>
        </form>
        <!--用户登陆结束-->
        <tr> 
          <td align="middle" bordercolor="#efefef" height="2"></td>
        </tr>
        <tr> 
          <td align="middle" bordercolor="#efefef"> 
            <div align="center"><A href="forgotpwd_new.asp">忘记密码？</A> <A href="regnewuser.asp">新会员注册</A></div>
          </td>
          <td align="middle" bordercolor="#efefef"> </td>
          <td align="middle" bordercolor="#efefef"></td>
        </tr>
        
        <tr> 
          <td align="middle" bordercolor="#efefef">&nbsp;</td>
        </tr>
        <tr> 
          <td align="middle" bordercolor="#efefef"><IMG height=24 src="images/offer.jpg" width=173></td>
        </tr>
        <tr> 
          <td align="middle" bordercolor="#efefef">
            <table width="136" border="0" cellspacing="0" cellpadding="0" align="center">
              <tr> 
                <td width="166" height="80"> 
                  <div align="center"><a href="http://www.cclci.com" target="_blank"><img src="ad/007-lianzheng.jpg" width="164" height="69" border="0"></a></div>
                </td>
              </tr>
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
              <tr> 
                <td width="164" height="80"> 
                  <div align="center"><a href="http://www.maxbright.com.cn" target="_blank"><img src="ad/chaoliang.jpg" width="164" height="69" border="0"></a></div>
                </td>
              </tr>
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
              <tr> 
                <td width="164" height="80"> 
                  <div align="center"><a href="http://www.silan.com.cn" target="_blank"><img src="ad/gelanshi.jpg" width="164" height="69" border="0"></a></div>
                </td>
              </tr>
              
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
              <tr> 
                <td width="164" height="80"> 
                  <div align="center"><a href="http://www.linpo.com" target="_blank"><img src="ad/lian-bao.jpg" width="164" height="69" border="0"></a></div>
                </td>
              </tr>
              
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
              <tr> 
                <td width="164" height="80"> 
                  <div align="center"><a href="http://www.jiyalcd.com" target="_blank"><img src="ad/010.gif" width="164" height="69" border="0"></a></div>
                </td>
              </tr>
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
              <tr> 
                <td height="80"><a href="http://www.weierda.com.cn" target="_blank"><img src="ad/wei-er-da.jpg" width="164" height="69" border="0"></a></td>
              </tr>
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
              <tr> 
                <td height="80"><a href="http://www.huaden.com.cn" target="_blank"><img src="ad/huadeng.jpg" width="164" height="69" border="0"></a></td>
              </tr>
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
              <tr> 
                <td height="80"><a href="http://www.qiaoguo.com" target="_blank"><img src="ad/qiaoguo.gif" width="164" height="69" border="0"></a></td>
              </tr>
			  <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
              <tr> 
                <td height="80"><img src="ad/tamura.gif" width="164" height="69" border="0"></td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
      <div align="center"></div>
  </TD>
  </tr>
  <tr> 
    <td width="599" align="right" valign="top"> 
      <table width="599" height="22" border="0" cellpadding="3" cellspacing="0">
        <tr> 
          <td width="489" background="images/bg.jpg">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;当前位置：<a href="index.asp" target=_blank>首页</a>&nbsp;&gt;&gt; 
            供求商机&nbsp;&nbsp;&nbsp;</td>
	<form name="form5" action="Supply_And_Demand.asp" method="post">
		<input type="hidden" name="keyword" value="">		
		<input type="hidden" name="search_area" value="">		
		<input type="hidden" name="bargaining_brand" value="">
		<input type="hidden" name="product_class" value="">
		<input type="hidden" name="supply_Demand_type" value="">
		<input type="hidden" name="PageNo">
	</form>
	
	<form name="form3" action="Supply_And_Demand.asp" method="post">
		<input type="hidden" name="supply_Demand_type" value="">
	</form>

          <td width="108" align="right" bgcolor="#efefef"> 
            
          </td>
        </tr>
        <tr> 
          <td height=5 colspan="2"></td>
        </tr>
        <tr> 
          <td colspan="2" align="right"><a href="http://www.qiyue.cn" target="_blank"><IMG src="ad/%BA%E1%B7%F9%B9%E3%B8%E6.gif" width=592 height=100 border="0"></a></td>
        </tr>
        <tr> 
          <td height=5 colspan="2"></td>
        </tr>
        <tr align="right"> 
          <td height=10 colspan="2"> 
            <table width="99%" border="0" cellpadding="10" cellspacing="0" bgcolor="#efefef">
              <tr> 
                <td height=1 background="images/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td><IMG height=32 src="images/offersch.jpg" width=100 align=absBottom> 
			<TABLE class=pt12 cellSpacing=0 border=0 cellPadding=0 width="100%" align=center  background="../Image-F/diwen.gif">
				<tr><td>
				<FORM action="Supply_And_Demand.asp" method=post id=form1 name=form1 onSubmit="return check_FAQ_Input();">
					<TBODY>
					<TR>
						<TD align=center>关  键  词 ： <INPUT class=textbox size=15 name=keyword maxlength=25>&nbsp;
						<select name=supply_Demand_type> 
						
							<option value="" selected>全部供求</option>
							<option value="供应">供应</option>
							<option value="求购">求购</option>
							<option value="代理">代理</option>
							<option value="合作">合作</option>						
						
							
						</select>						
						
						<select name=search_area>
						
						
							<option value="全部" selected>全部范围</option>
							<option value="产品名称">产品名称</option>
							<option value="产品介绍">产品介绍</option>					
						
						
							</select>&nbsp;						
				
						<select name=bargaining_brand> 
						
											<option value="全部" selected>全部品牌</option>
									
											<option value="三星">三星</option>
									
											<option value="索尼">索尼</option>
									
											<option value="LG">LG</option>
									
											<option value="优派">优派</option>
									
											<option value="AOC">AOC</option>
									
											<option value="EMC">EMC</option>
									
											<option value="KTC">KTC</option>
									
											<option value="彩华">彩华</option>
									
											<option value="NEC">NEC</option>
									
											<option value="PHILIPS">PHILIPS</option>
									
						
						</select>&nbsp;
						
						 <select name=product_class> 
						
											<option value="全部" selected>全部类别</option>
											<!--option value="LCD/OLED/PDP/基础材料" selected>LCD/OLED/PDP/基础材料</option-->
									
											<option value="LCD/OLED/PDP/基础材料">LCD/OLED/PDP/基础材料</option>
									
											<option value="LCD/OLED/PDP/其它产品/周边产品">LCD/OLED/PDP/其它产品/周边产品</option>
									
											<option value="LCD/OLED/PDP/维修/检测设备
LCD/OLED/PDP/维修/检测设备">LCD/OLED/PDP/维修/检测设备
LCD/OLED/PDP/维修/检测设备</option>
									
											<option value="LCD/OLED/PDP/显示/监控/电视">LCD/OLED/PDP/显示/监控/电视</option>
									
											<option value="LCD/OLED/PDP/显示屏/模块">LCD/OLED/PDP/显示屏/模块</option>
									
											<option value="LCD/OLED/PDP/显示驱动/套件">LCD/OLED/PDP/显示驱动/套件</option>
									
											<option value="LCD/OLED/PDP/应用产品/行业产品">LCD/OLED/PDP/应用产品/行业产品</option>
									
											<option value="触摸屏/触摸材料/触控产品">触摸屏/触摸材料/触控产品</option>
									
						
						</select>
						<input type=image height=22 src="images/search.jpg" width=67 align=absBottom></td>
						<!--input type=submit class=button value="搜索" id=button1 name=button1> </TD-->
						</TR>
					</TBODY>
				</FORM>
				</td>
			</TABLE>                  
                  
                   
              </tr>
              <tr> 
                <td height=1 background="images/design_new_47.jpg"></td>
              </tr>
				              
            </table>
          </td>
        </tr>
        <tr> 
          <td height=10 colspan="2"></td>
        </tr>
        <tr> 
          <td height=10 colspan="2"> 
            
            <form name="form6" action="Supply_And_Demand.asp" method="post" onSubmit="return Go_Input_Page()">
              <input type="hidden" name="keyword" value="">
              <input type="hidden" name="search_area" value="">
              <input type="hidden" name="bargaining_brand" value="">
              <input type="hidden" name="product_class" value="">
              <input type="hidden" name="supply_Demand_type" value="">
              


<table border=0 width="80%" align=center> 


<tr> 
<td align=left>
 共<font color=#ff3333>1407</font>页&nbsp;<font color=#ff3333>14064</font>条,
&nbsp;当前第<font color=#ff3333>1</font>页</td>
<td align="right"> 


	<!--a href="Supply_And_Demand.asp?PageNo=1">首页|</a-->
	<a href="JavaScript:onclick=GoTo_Page('1');">首页|</a>
	
	前页|
		<a href="JavaScript:onclick=GoTo_Page('2');">后页|</a>
	

	<a href="JavaScript:onclick=GoTo_Page('1407');">末页</a>
	
</td>

	<td width="30%" align=center>转到第
	

	<input type=text name=PageNo size=3 value="" title=请输入页号,然后回车>
页

</td>
</tr>
</table>

            </form>
          </td>
        </tr>
        <tr> 
          <td colspan="2" align="right"> 
            <table width="99%" border="0" cellpadding="5" cellspacing="0">
              <tr> 
                <td colspan="2" bgcolor="#efefef" align=center> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<strong><a href="JavaScript:onclick=GoTo_SearchStyle('');">全部</a></strong> 
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<strong><a href="JavaScript:onclick=GoTo_SearchStyle('供应');">供应</a></strong> 
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<strong><a href="JavaScript:onclick=GoTo_SearchStyle('求购');">求购</a></strong> 
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<strong><a href="JavaScript:onclick=GoTo_SearchStyle('代理');">代理</a></strong> 
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<strong><a href="JavaScript:onclick=GoTo_SearchStyle('合作');">合作</a></strong> 
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 
                </td>
              </tr>
              <tr> 
                <td height=1 colspan="2" background="images/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td height=7 colspan="2" bgcolor="#2c8bcf"></td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="../Image-F/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      
                      <!--td width="10">&nbsp;</td-->
                      <td width="120"> 
                        <table width="70" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"><IMG id=IMG2 height=64 src="images/product_19737_1715.jpg" ALT="暂无图片" width=100 border=0></td>
                          </tr>
                        </table>
                      </td>
                      
                      <td> 
                        <table width="100%" border="0" cellpadding="0" cellspacing="0">
                          <tr> 
                            
                            <td colspan = 2><font size="2" color="#FF0000">【供应】</font><font size="2"><a href="Show_tail_SupplyDemand.asp?id=201026945367055475&username=lihongguo&supply_Demand_type=供应&Ad_position_id=1&search_condition=where id='201026945367055475' and del_flag [] true&right_frame=supplydemand_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='Supply_And_Demand.asp']供求商机[/a] ^gt; 供求信息浏览&tablename=Supply_And_Demand_Info&title=供LVDS屏蔽数据线，端子线&stow_type=供求信息&publish_time_caption=日期&publish_time=2010-2-6::9:45:36&from_username_caption=发布&from_username="  target=_blank>供LVDS屏蔽数据线，端子线</a></font>&nbsp;</td>
                            
                            <td align="right"></td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <p>产品品牌: &nbsp; <br>
                                产品数量: 0&nbsp;<br>
                                产品型号: </p>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <table align=center width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr> 
                                  <td> 
                                    <div align=left>发布时间: 2010-2-6::9:45:36 
                                      <IMG height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                                       
                                    </div>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="../Image-F/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      
                      <td width="120"> 
                        <table width="70" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <!--td align="middle" bordercolor="#ffffff"><IMG id=IMG2 height=74 src="../Image-F/design_new_69.jpg" width=81 ></td-->
                            
                            <td align="middle" bordercolor="#ffffff"><a href="../ProductPic-F/2010251729255334240.gif" target=_blank><IMG id=IMG2 height=64 src="../ProductPic-F/2010251729255334240.gif" ALT="新闻图片缩略" width=100 border=0></a></td>
                            
                          </tr>
                        </table>
                      </td>
                      
                      <td> 
                        <table width="100%" border="0" cellpadding="0" cellspacing="0">
                          <tr> 
                            
                            <td colspan = 2><font size="2" color="#FF0000">【供应】</font><font size="2"><a href="Show_tail_SupplyDemand.asp?id=2010251729257055475&username=kanglongda&supply_Demand_type=供应&Ad_position_id=1&search_condition=where id='2010251729257055475' and del_flag [] true&right_frame=supplydemand_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='Supply_And_Demand.asp']供求商机[/a] ^gt; 供求信息浏览&tablename=Supply_And_Demand_Info&title=供应7寸800480带触摸液晶显示屏&stow_type=供求信息&publish_time_caption=日期&publish_time=2010-2-5::17:29:25&from_username_caption=发布&from_username="  target=_blank>供应7寸800480带触摸液晶显示屏</a></font>&nbsp;</td>
                            
                            <td align="right"></td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <p>产品品牌: 晶采AMPIRE&nbsp; <br>
                                产品数量: 1000&nbsp;<br>
                                产品型号: AM-800480NTMQW-T00H</p>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <table align=center width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr> 
                                  <td> 
                                    <div align=left>发布时间: 2010-2-5::17:29:25 
                                      <IMG height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                                       
                                    </div>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="../Image-F/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      
                      <td width="120"> 
                        <table width="70" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <!--td align="middle" bordercolor="#ffffff"><IMG id=IMG2 height=74 src="../Image-F/design_new_69.jpg" width=81 ></td-->
                            
                            <td align="middle" bordercolor="#ffffff"><a href="../ProductPic-F/2010251657325334240.gif" target=_blank><IMG id=IMG2 height=64 src="../ProductPic-F/2010251657325334240.gif" ALT="新闻图片缩略" width=100 border=0></a></td>
                            
                          </tr>
                        </table>
                      </td>
                      
                      <td> 
                        <table width="100%" border="0" cellpadding="0" cellspacing="0">
                          <tr> 
                            
                            <td colspan = 2><font size="2" color="#FF0000">【供应】</font><font size="2"><a href="Show_tail_SupplyDemand.asp?id=2010251657327055475&username=kanglongda&supply_Demand_type=供应&Ad_position_id=1&search_condition=where id='2010251657327055475' and del_flag [] true&right_frame=supplydemand_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='Supply_And_Demand.asp']供求商机[/a] ^gt; 供求信息浏览&tablename=Supply_And_Demand_Info&title=供应5.7寸640480带触摸液晶显示屏&stow_type=供求信息&publish_time_caption=日期&publish_time=2010-2-5::16:57:32&from_username_caption=发布&from_username="  target=_blank>供应5.7寸640480带触摸液晶显示屏</a></font>&nbsp;</td>
                            
                            <td align="right"></td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <p>产品品牌: 晶采AMPIRE&nbsp; <br>
                                产品数量: 1000&nbsp;<br>
                                产品型号: AM-320240NTMQW-T00H</p>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <table align=center width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr> 
                                  <td> 
                                    <div align=left>发布时间: 2010-2-5::16:57:32 
                                      <IMG height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                                       
                                    </div>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="../Image-F/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      
                      <td width="120"> 
                        <table width="70" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <!--td align="middle" bordercolor="#ffffff"><IMG id=IMG2 height=74 src="../Image-F/design_new_69.jpg" width=81 ></td-->
                            
                            <td align="middle" bordercolor="#ffffff"><a href="../ProductPic-F/2010251656555334240.gif" target=_blank><IMG id=IMG2 height=64 src="../ProductPic-F/2010251656555334240.gif" ALT="新闻图片缩略" width=100 border=0></a></td>
                            
                          </tr>
                        </table>
                      </td>
                      
                      <td> 
                        <table width="100%" border="0" cellpadding="0" cellspacing="0">
                          <tr> 
                            
                            <td colspan = 2><font size="2" color="#FF0000">【供应】</font><font size="2"><a href="Show_tail_SupplyDemand.asp?id=2010251656557055475&username=kanglongda&supply_Demand_type=供应&Ad_position_id=1&search_condition=where id='2010251656557055475' and del_flag [] true&right_frame=supplydemand_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='Supply_And_Demand.asp']供求商机[/a] ^gt; 供求信息浏览&tablename=Supply_And_Demand_Info&title=供应5.7寸320240带触摸液晶显示屏&stow_type=供求信息&publish_time_caption=日期&publish_time=2010-2-5::16:56:55&from_username_caption=发布&from_username="  target=_blank>供应5.7寸320240带触摸液晶显示屏</a></font>&nbsp;</td>
                            
                            <td align="right"></td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <p>产品品牌: 晶采AMPIRE&nbsp; <br>
                                产品数量: 1000&nbsp;<br>
                                产品型号: AM-320240NTMQW-T00H</p>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <table align=center width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr> 
                                  <td> 
                                    <div align=left>发布时间: 2010-2-5::16:56:55 
                                      <IMG height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                                       
                                    </div>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="../Image-F/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      
                      <td width="120"> 
                        <table width="70" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <!--td align="middle" bordercolor="#ffffff"><IMG id=IMG2 height=74 src="../Image-F/design_new_69.jpg" width=81 ></td-->
                            
                            <td align="middle" bordercolor="#ffffff"><a href="../ProductPic-F/2010251655515334240.gif" target=_blank><IMG id=IMG2 height=64 src="../ProductPic-F/2010251655515334240.gif" ALT="新闻图片缩略" width=100 border=0></a></td>
                            
                          </tr>
                        </table>
                      </td>
                      
                      <td> 
                        <table width="100%" border="0" cellpadding="0" cellspacing="0">
                          <tr> 
                            
                            <td colspan = 2><font size="2" color="#FF0000">【供应】</font><font size="2"><a href="Show_tail_SupplyDemand.asp?id=2010251655517055475&username=kanglongda&supply_Demand_type=供应&Ad_position_id=1&search_condition=where id='2010251655517055475' and del_flag [] true&right_frame=supplydemand_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='Supply_And_Demand.asp']供求商机[/a] ^gt; 供求信息浏览&tablename=Supply_And_Demand_Info&title=供应5.7寸320240显示屏系列产品&stow_type=供求信息&publish_time_caption=日期&publish_time=2010-2-5::16:55:51&from_username_caption=发布&from_username="  target=_blank>供应5.7寸320240显示屏系列产品</a></font>&nbsp;</td>
                            
                            <td align="right"></td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <p>产品品牌: 晶采AMPIRE&nbsp; <br>
                                产品数量: 1000&nbsp;<br>
                                产品型号: AM-320240NTMQW-T00H</p>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <table align=center width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr> 
                                  <td> 
                                    <div align=left>发布时间: 2010-2-5::16:55:51 
                                      <IMG height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                                       
                                    </div>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="../Image-F/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      
                      <td width="120"> 
                        <table width="70" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <!--td align="middle" bordercolor="#ffffff"><IMG id=IMG2 height=74 src="../Image-F/design_new_69.jpg" width=81 ></td-->
                            
                            <td align="middle" bordercolor="#ffffff"><a href="../ProductPic-F/2010251653125334240.gif" target=_blank><IMG id=IMG2 height=64 src="../ProductPic-F/2010251653125334240.gif" ALT="新闻图片缩略" width=100 border=0></a></td>
                            
                          </tr>
                        </table>
                      </td>
                      
                      <td> 
                        <table width="100%" border="0" cellpadding="0" cellspacing="0">
                          <tr> 
                            
                            <td colspan = 2><font size="2" color="#FF0000">【供应】</font><font size="2"><a href="Show_tail_SupplyDemand.asp?id=2010251653127055475&username=kanglongda&supply_Demand_type=供应&Ad_position_id=1&search_condition=where id='2010251653127055475' and del_flag [] true&right_frame=supplydemand_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='Supply_And_Demand.asp']供求商机[/a] ^gt; 供求信息浏览&tablename=Supply_And_Demand_Info&title=供应晶采5.7寸640480Y高清显示屏系列产品&stow_type=供求信息&publish_time_caption=日期&publish_time=2010-2-5::16:53:12&from_username_caption=发布&from_username="  target=_blank>供应晶采5.7寸640480Y高清显示屏系列产品</a></font>&nbsp;</td>
                            
                            <td align="right"></td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <p>产品品牌: 晶采AMPIRE&nbsp; <br>
                                产品数量: 1000&nbsp;<br>
                                产品型号: AM-640480N6TMQW-00H</p>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <table align=center width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr> 
                                  <td> 
                                    <div align=left>发布时间: 2010-2-5::16:53:12 
                                      <IMG height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                                       
                                    </div>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="../Image-F/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      
                      <td width="120"> 
                        <table width="70" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <!--td align="middle" bordercolor="#ffffff"><IMG id=IMG2 height=74 src="../Image-F/design_new_69.jpg" width=81 ></td-->
                            
                            <td align="middle" bordercolor="#ffffff"><a href="../ProductPic-F/2010251651435334240.gif" target=_blank><IMG id=IMG2 height=64 src="../ProductPic-F/2010251651435334240.gif" ALT="新闻图片缩略" width=100 border=0></a></td>
                            
                          </tr>
                        </table>
                      </td>
                      
                      <td> 
                        <table width="100%" border="0" cellpadding="0" cellspacing="0">
                          <tr> 
                            
                            <td colspan = 2><font size="2" color="#FF0000">【供应】</font><font size="2"><a href="Show_tail_SupplyDemand.asp?id=2010251651437055475&username=kanglongda&supply_Demand_type=供应&Ad_position_id=1&search_condition=where id='2010251651437055475' and del_flag [] true&right_frame=supplydemand_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='Supply_And_Demand.asp']供求商机[/a] ^gt; 供求信息浏览&tablename=Supply_And_Demand_Info&title=供应晶采5.7寸TFT显示屏系列产品&stow_type=供求信息&publish_time_caption=日期&publish_time=2010-2-5::16:51:43&from_username_caption=发布&from_username="  target=_blank>供应晶采5.7寸TFT显示屏系列产品</a></font>&nbsp;</td>
                            
                            <td align="right"></td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <p>产品品牌: 晶采AMPIRE&nbsp; <br>
                                产品数量: 1000&nbsp;<br>
                                产品型号: AM-320240N1TMQW-B0H</p>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <table align=center width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr> 
                                  <td> 
                                    <div align=left>发布时间: 2010-2-5::16:51:43 
                                      <IMG height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                                       
                                    </div>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="../Image-F/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      
                      <td width="120"> 
                        <table width="70" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <!--td align="middle" bordercolor="#ffffff"><IMG id=IMG2 height=74 src="../Image-F/design_new_69.jpg" width=81 ></td-->
                            
                            <td align="middle" bordercolor="#ffffff"><a href="../ProductPic-F/2010251650195334240.gif" target=_blank><IMG id=IMG2 height=64 src="../ProductPic-F/2010251650195334240.gif" ALT="新闻图片缩略" width=100 border=0></a></td>
                            
                          </tr>
                        </table>
                      </td>
                      
                      <td> 
                        <table width="100%" border="0" cellpadding="0" cellspacing="0">
                          <tr> 
                            
                            <td colspan = 2><font size="2" color="#FF0000">【供应】</font><font size="2"><a href="Show_tail_SupplyDemand.asp?id=2010251650197055475&username=kanglongda&supply_Demand_type=供应&Ad_position_id=1&search_condition=where id='2010251650197055475' and del_flag [] true&right_frame=supplydemand_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='Supply_And_Demand.asp']供求商机[/a] ^gt; 供求信息浏览&tablename=Supply_And_Demand_Info&title=供应晶采3.5寸TFT显示屏系列产品&stow_type=供求信息&publish_time_caption=日期&publish_time=2010-2-5::16:50:19&from_username_caption=发布&from_username="  target=_blank>供应晶采3.5寸TFT显示屏系列产品</a></font>&nbsp;</td>
                            
                            <td align="right"></td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <p>产品品牌: 晶采AMPIRE&nbsp; <br>
                                产品数量: 1000&nbsp;<br>
                                产品型号: AM-320240L9TNQW-T01H</p>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <table align=center width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr> 
                                  <td> 
                                    <div align=left>发布时间: 2010-2-5::16:50:19 
                                      <IMG height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                                       
                                    </div>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="../Image-F/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      
                      <td width="120"> 
                        <table width="70" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <!--td align="middle" bordercolor="#ffffff"><IMG id=IMG2 height=74 src="../Image-F/design_new_69.jpg" width=81 ></td-->
                            
                            <td align="middle" bordercolor="#ffffff"><a href="../ProductPic-F/2010251639535334240.gif" target=_blank><IMG id=IMG2 height=64 src="../ProductPic-F/2010251639535334240.gif" ALT="新闻图片缩略" width=100 border=0></a></td>
                            
                          </tr>
                        </table>
                      </td>
                      
                      <td> 
                        <table width="100%" border="0" cellpadding="0" cellspacing="0">
                          <tr> 
                            
                            <td colspan = 2><font size="2" color="#FF0000">【供应】</font><font size="2"><a href="Show_tail_SupplyDemand.asp?id=2010251639537055475&username=kanglongda&supply_Demand_type=供应&Ad_position_id=1&search_condition=where id='2010251639537055475' and del_flag [] true&right_frame=supplydemand_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='Supply_And_Demand.asp']供求商机[/a] ^gt; 供求信息浏览&tablename=Supply_And_Demand_Info&title=供应晶采单色屏系列产品&stow_type=供求信息&publish_time_caption=日期&publish_time=2010-2-5::16:39:53&from_username_caption=发布&from_username="  target=_blank>供应晶采单色屏系列产品</a></font>&nbsp;</td>
                            
                            <td align="right"></td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <p>产品品牌: 晶采&nbsp; <br>
                                产品数量: 1000&nbsp;<br>
                                产品型号: AG-12864EYIQY-14H-A（R）</p>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <table align=center width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr> 
                                  <td> 
                                    <div align=left>发布时间: 2010-2-5::16:39:53 
                                      <IMG height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                                       
                                    </div>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="../Image-F/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      
                      <!--td width="10">&nbsp;</td-->
                      <td width="120"> 
                        <table width="70" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"><IMG id=IMG2 height=64 src="images/product_19737_1715.jpg" ALT="暂无图片" width=100 border=0></td>
                          </tr>
                        </table>
                      </td>
                      
                      <td> 
                        <table width="100%" border="0" cellpadding="0" cellspacing="0">
                          <tr> 
                            
                            <td colspan = 2><font size="2" color="#FF0000">【供应】</font><font size="2"><a href="Show_tail_SupplyDemand.asp?id=2010251553307055475&username=zxc369&supply_Demand_type=供应&Ad_position_id=1&search_condition=where id='2010251553307055475' and del_flag [] true&right_frame=supplydemand_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index.asp']首页[/a] ^gt; [a href='Supply_And_Demand.asp']供求商机[/a] ^gt; 供求信息浏览&tablename=Supply_And_Demand_Info&title=供应NT3948&stow_type=供求信息&publish_time_caption=日期&publish_time=2010-2-5::15:53:30&from_username_caption=发布&from_username="  target=_blank>供应NT3948</a></font>&nbsp;</td>
                            
                            <td align="right"></td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <p>产品品牌: 联咏&nbsp; <br>
                                产品数量: 0&nbsp;<br>
                                产品型号: NT3948</p>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top"> 
                              <table align=center width="100%" border="0" cellpadding="0" cellspacing="0">
                                <tr> 
                                  <td> 
                                    <div align=left>发布时间: 2010-2-5::15:53:30 
                                      <IMG height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                                       
                                    </div>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td height=1 colspan="2" background="images/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td height=7 colspan="2" bgcolor="#2c8bcf"></td>
              </tr>
              <tr> 
                <td height=1 colspan="2" background="images/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td height=10 colspan="2"> 
                  <form name="form6" action="Supply_And_Demand.asp" method="post" onSubmit="return Go_Input_Page()">
                    <input type="hidden" name="keyword" value="">
                    <input type="hidden" name="search_area" value="">
                    <input type="hidden" name="bargaining_brand" value="">
                    <input type="hidden" name="product_class" value="">
                    <input type="hidden" name="supply_Demand_type" value="">
                    


<table border=0 width="80%" align=center> 


<tr> 
<td align=left>
 共<font color=#ff3333>1407</font>页&nbsp;<font color=#ff3333>14064</font>条,
&nbsp;当前第<font color=#ff3333>1</font>页</td>
<td align="right"> 


	<!--a href="Supply_And_Demand.asp?PageNo=1">首页|</a-->
	<a href="JavaScript:onclick=GoTo_Page('1');">首页|</a>
	
	前页|
		<a href="JavaScript:onclick=GoTo_Page('2');">后页|</a>
	

	<a href="JavaScript:onclick=GoTo_Page('1407');">末页</a>
	
</td>

	<td width="30%" align=center>转到第
	

	<input type=text name=PageNo size=3 value="" title=请输入页号,然后回车>
页

</td>
</tr>
</table>

                  </form>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr> 
          <td colspan="2" align="right">&nbsp; </td>
        </tr>
      </table>
    </td>
  </TR>
  <tr> 
    <td colspan="2" height=1 background="images/design_new_47.jpg"></td>
  </tr>
  <tr> 
    <td  height=2 colspan="2" align="middle"> </td>
  </tr>
  <tr> 
    <td colspan="2" height=1 background="images/design_new_47.jpg"></td>
  </tr>
  <tr> 
    <td colspan="2" valign="top"> 
      <table width="100%" border="0" cellpadding="20" cellspacing="0">
        <tr> 
          <td align="middle" bgcolor="#efefef"><a href="aboutus.asp" target=_blank>关于本站</a> 
            | <a href="adservice.asp" target=_blank>广告服务</a>| <a href="cooperatechance.asp" target=_blank>合作机会</a> 
            | <a href="contactus.asp" target=_blank>联系我们</a> <br>
            Copyright 2002-2006 世界液晶网　All rights Reserved <br>
            任何建议及疑问：postmaster@worldtft.com </td>
        </tr>
      </table>
    </td>
  </tr>
</TABLE>
</body>
</html>
	