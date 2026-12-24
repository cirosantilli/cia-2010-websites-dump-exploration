
 <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=gb2312">
<title>世界液晶网::产品展示</title>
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


<table width="810" height="938" border="0" align="center" cellpadding="0" cellspacing="0">
  <tr> 
    <td height=2 colspan="2" bgcolor=#cccccc></td>
  </tr>
  <tr> 
    <td width="175" valign="top" height="582" background="images/design_new_12.jpg"> 
      <div align="center"> 
        <table width="172" border="0" cellpadding="1" cellspacing="0" bordercolor="#ffffff" background="images/design_new_12.jpg" rules=none >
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
            <td align="middle" bordercolor="#efefef"> <div align="center"><A href="forgotpwd_new.asp">忘记密码？</A> 
                <A href="regnewuser.asp">新会员注册</A></div></td>
            <td align="middle" bordercolor="#efefef"> </td>
          </tr>
          
          <tr> 
            <td align="middle" bordercolor="#efefef">&nbsp;</td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef"><IMG height=24 src="images/ad.gif" width=173></td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef" height=80> <div align="center"><a href="http://www.yuan-shi.com" target="_blank"><img src="ad/008.gif" width="164" height="69" border="0" align="middle"></a></div></td>
          </tr>
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef" height="80"> <div align="center"><a href="http://www.cooga.com" target="_blank"><img src="ad/koda.gif" width="164" height="69" border="0" align="absmiddle"></a></div></td>
          </tr>
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef" height="80"> <div align="center"><a href="http://www.lcd-lcd.com" target="_blank"><img src="ad/yaofeng.gif" width="164" height="69" border="0"></a></div></td>
          </tr>
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef" height=80><div align="center"><a href="HTTP://WWW.RFCN.COM.CN" target="_blank"><img src="ad/001-ruifeng.jpg" width="164" height="69" border="0" align="middle"></a></div></td>
          </tr>
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
          <tr>
            <td align="middle" bordercolor="#efefef" height=80><div align="center"><a href="HTTP://WWW.SZCONTRU.EBIGCHINA.COM" target="_blank"><img src="ad/011.gif" width="164" height="69" border="0"></a></div></td>
          </tr>
		  <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
          <tr> 
            <td align="middle" bordercolor="#efefef" height=80> <div align="center"><a href="http://www.gjclx.com" target="_blank"><img src="ad/004-changlon(1).jpg" width="164" height="69" border="0"></a></div></td>
          </tr>
          <tr> 
            <td align="middle" height=1 background="images/design_new_47.jpg"></td>
          </tr>
        </table>
      </div>
    </td>
    <td valign="top"> 
      <table width="100%" border="0" cellspacing="0" cellpadding="0">
        <tr> 
          <td width="80%" background="images/bg.jpg">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;当前位置：<a href="index_new.asp" target=_blank>首页</a>&nbsp;&gt;&gt; 
            产品展示&nbsp;&nbsp;&nbsp;</td>
          <td width="91" align="right" bgcolor="#efefef"> 
            
          </td>
        </tr>
        <tr> 
          <td height=5 colspan="2"></td>
        </tr>
        <tr> 
          <td colspan="2" align="right"><object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,29,0" width="592" height="100">
              <param name="movie" value="flash/product_003.swf">
              <param name="quality" value="high">
              <embed src="flash/product_003.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash" width="592" height="100">
              </embed> 
            </object></td>
        </tr>
        <tr> 
          <td height=5 colspan="2"></td>
        </tr>
        <tr> 
          <td colspan="2" height="10"> 
            <table width="99%" border="0" cellspacing="0" cellpadding="10" bgcolor="efefef" align="right">
              <tr> 
                <td height=1 background="images/design_new_47.jpg" colspan="2"></td>
              </tr>
              
              <TR> 
                <TD><IMG height=32 src="images/product.jpg" width=136 align=absBottom></TD>
                <TD> 
                  <table width="100%" border="0" cellspacing="0" cellpadding="0">
                    <tr> 
                      <FORM action="Search_Product_Show.asp" method=post id=form1 name=form1 onSubmit="return check_FAQ_Input();" target=_blank>
                        <td background="images/diwen.gif"> 
                          <input class=textbox size=15 name=keyword maxlength=25>
                          &nbsp; 
                          <select name=search_area>
                            
                            <option value="全部" selected>全部范围</option>
                            <option value="展品名称">展品名称</option>
                            <option value="产品介绍">展品介绍</option>
                            
                          </select>
                          &nbsp; 
                          <select name=product_brand>
                            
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
                            
                          </select>
                          <!--
						
						 <select name=product_class> 
						
											<option value="全部" selected>全部分类</option>											
									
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
						
						-->
                          <input type=image height=22 src="images/search.jpg" width=67 align=absBottom name="image">
                        </td>
                      </form>
                    </tr>
                  </table>
                </TD>
              </TR>
              <tr> 
                <td height=1 background="images/design_new_47.jpg" colspan="2"></td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
      <table width="99%" border="0" cellspacing="0" cellpadding="0" align="right">
        <tr> 
          <td> 
            <table width="100%" cellpadding="5" cellspacing="0" background="images/bak.gif">
              <tr> 
                <td>&nbsp;</td>
              </tr>
              <tr> 
                <td> 
                  <table width="85%" border="0" cellpadding="4" cellspacing="0">
                    
                    <tr> 
                      
                      <td>·<a href="Search_Product_Show.asp?product_class=LCD/PDP/OLED显示屏与模块&no_username=1" target=_blank>LCD/PDP/OLED显示屏与模块</a> 
                        
                        (18) 
                        
                      </td>
                      
                      <td>·<a href="Search_Product_Show.asp?product_class=LCD/PDP/OLED应用行业产品&no_username=1" target=_blank>LCD/PDP/OLED应用行业产品</a> 
                        
                        (0) 
                        
                      </td>
                      
                    </tr>
                    
                    <tr> 
                      
                      <td>·<a href="Search_Product_Show.asp?product_class=LCD/PDP/OLED制造用原材料&no_username=1" target=_blank>LCD/PDP/OLED制造用原材料</a> 
                        
                        (4) 
                        
                      </td>
                      
                      <td>·<a href="Search_Product_Show.asp?product_class=触摸屏/触控面板/触摸屏控制器&no_username=1" target=_blank>触摸屏/触控面板/触摸屏控制器</a> 
                        
                        (1) 
                        
                      </td>
                      
                    </tr>
                    
                    <tr> 
                      
                      <td>·<a href="Search_Product_Show.asp?product_class=其他液晶行业相关产品&no_username=1" target=_blank>其他液晶行业相关产品</a> 
                        
                        (2) 
                        
                      </td>
                      
                      <td>·<a href="Search_Product_Show.asp?product_class=液晶电视/显示器/监视器&no_username=1" target=_blank>液晶电视/显示器/监视器</a> 
                        
                        (43) 
                        
                      </td>
                      
                    </tr>
                    
                    <tr> 
                      
                      <td>·<a href="Search_Product_Show.asp?product_class=液晶显示器配件与LCD驱动套件&no_username=1" target=_blank>液晶显示器配件与LCD驱动套件</a> 
                        
                        (6) 
                        
                      </td>
                      
                      <td>·<a href="Search_Product_Show.asp?product_class=制造/检测/维修设备及配套工程&no_username=1" target=_blank>制造/检测/维修设备及配套工程</a> 
                        
                        (4) 
                        
                      </td>
                      
                    </tr>
                    
                    <td>&nbsp;</td>
                    
                    <td>&nbsp;</td>
                    
                  </table>
                </td>
              </tr>
              
            </table>
            <table width="100%" border="0" cellpadding="5" cellspacing="0">
              <tr> 
                <td   height="10" colspan="2" background="images/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td width="18" bgcolor="#efefef"><font color="#ffffff" size="2"><strong><img height=16 src="images/lanmu_biao.gif" width=18 align=absMiddle border=0></strong></font></td>
                <td bgcolor="#2a89cd" width="100%"><font color="#ffffff" size="2"><strong> 
                  精品推荐</strong></font></td>
              </tr>
              <tr> 
                <td  height="1" colspan="2" background="images/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr align="middle"> 
                      
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"><a href="Show_tail_HotelProduct.asp?id=2006991812257055475&username=dvlcd&Ad_position_id=1&search_condition=where id='2006991812257055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=液晶显示模块LCMLCD&stow_type=液晶展品&publish_time_caption=日期&publish_time=2006-9-9::18:12:25&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=420"  target=_blank><img height=74 src="../ProductPic-F/2006991812255334240.jpg" width=81 alt="DV2004" border=0></a></td>
                          </tr>
                        </table>
                      </td>
                      
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"><a href="Show_tail_HotelProduct.asp?id=20043201031267055475&username=yscy&Ad_position_id=1&search_condition=where id='20043201031267055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=多媒体液晶投影显示板&stow_type=液晶展品&publish_time_caption=日期&publish_time=2004-3-20::10:31:26&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=433"  target=_blank><img height=74 src="../ProductPic-F/20043201031265334240.jpg" width=81 alt="多媒体液晶投影显示板" border=0></a></td>
                          </tr>
                        </table>
                      </td>
                      
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"><a href="Show_tail_HotelProduct.asp?id=2004271911287055475&username=kencyg&Ad_position_id=1&search_condition=where id='2004271911287055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=14.1和15英寸液晶显示器外壳超薄折叠&stow_type=液晶展品&publish_time_caption=日期&publish_time=2004-2-7::19:11:28&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=450"  target=_blank><img height=74 src="../ProductPic-F/2004271911285334240.jpg" width=81 alt="14.1和15英寸液晶显示器外壳超薄/" border=0></a></td>
                          </tr>
                        </table>
                      </td>
                      
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"><a href="Show_tail_HotelProduct.asp?id=200427199507055475&username=kencyg&Ad_position_id=1&search_condition=where id='200427199507055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=17+DVD英寸液晶显示器外壳底座可折叠，DVD外置&stow_type=液晶展品&publish_time_caption=日期&publish_time=2004-2-7::19:9:50&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=342"  target=_blank><img height=74 src="../ProductPic-F/200427199505334240.jpg" width=81 alt="17+DVD英寸液晶显示器外壳底座可折" border=0></a></td>
                          </tr>
                        </table>
                      </td>
                      
                    <tr> 
                      
                      <td align="middle">DV2004</td>
                      
                      <td align="middle">多媒体液晶投影显示板</td>
                      
                      <td align="middle">14.1和15英寸液晶显示器外壳超薄/</td>
                      
                      <td align="middle">17+DVD英寸液晶显示器外壳底座可折</td>
                      
                    </tr>
                  </table>
                </td>
              </tr>
              
            </table>
            <table width="100%" border="0" cellpadding="5" cellspacing="0">
              <tr> 
                <td   height="10" colspan="2" background="images/design_new_47.jpg"></td>
              </tr>
              <tr> 
                <td width="18" bgcolor="#efefef"><font color="#ffffff" size="2"><strong><img id=IMG1 height=16 src="images/lanmu_biao.gif" width=18 align=absMiddle ></strong></font></td>
                <td bgcolor="#2a89cd" width="100%"><font color="#ffffff" size="2"><strong> 
                  最新产品</strong></font></td>
              </tr>
              <tr> 
                <td  height="1" colspan="2" background="images/design_new_47.jpg"></td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/2008921152355334240.jpg" width=81 alt="液晶电视投影驱动板" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 液晶电视投影驱动板TV 三合一</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=2008921152357055475&username=profeng&Ad_position_id=1&search_condition=where id='2008921152357055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=液晶电视投影驱动板TV 三合一&stow_type=液晶展品&publish_time_caption=日期&publish_time=2008-9-2::11:52:35&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=952"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/显示驱动/套件</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              STK</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：HTV625</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：china</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="images/design_new_47.jpg"></td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/20076201046285334240.gif" width=81 alt="产品" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： PH14mm三并一室内显示屏技</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=20076201046287055475&username=atgzhang&Ad_position_id=1&search_condition=where id='20076201046287055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=PH14mm三并一室内显示屏技&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-6-20::10:46:28&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=626"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              ATG</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：PH14</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：深圳</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/2007620104525334240.jpg" width=81 alt="产品" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： PH10mm三并一室内显示屏技</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=2007620104527055475&username=atgzhang&Ad_position_id=1&search_condition=where id='2007620104527055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=PH10mm三并一室内显示屏技&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-6-20::10:45:2&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=639"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              ATG</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：PH7.62</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：深圳</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="images/design_new_47.jpg"></td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/200761695485334240.jpg" width=81 alt="好的" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 陕西LED显示屏 青海LED显</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=200761695487055475&username=atgzhang&Ad_position_id=1&search_condition=where id='200761695487055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=陕西LED显示屏 青海LED显&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-6-16::9:5:48&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=588"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              ATG</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：PU16. 20 ...</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：深圳</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/200761694365334240.jpg" width=81 alt="好" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 贵州LED显示屏 贵阳LED显</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=200761694367055475&username=atgzhang&Ad_position_id=1&search_condition=where id='200761694367055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=贵州LED显示屏 贵阳LED显&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-6-16::9:4:36&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=582"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              ATG</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：PU16. 20 ...</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：深圳</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="images/design_new_47.jpg"></td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/20076141045365334240.jpg" width=81 alt="20" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 陕西LED 贵州甘肃LED</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=20076141045367055475&username=atgzhang&Ad_position_id=1&search_condition=where id='20076141045367055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=陕西LED 贵州甘肃LED&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-6-14::10:45:36&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=586"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              ATG</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：PH16.20...</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：深圳</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/2007612101535334240.jpg" width=81 alt="有带外壳的" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 智能液晶彩色LCD显示</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=2007612101537055475&username=bkong&Ad_position_id=1&search_condition=where id='2007612101537055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=智能液晶彩色LCD显示&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-6-12::10:1:53&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=622"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/显示屏/模块</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              博控NS系列</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：不限</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：武汉</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="images/design_new_47.jpg"></td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/200761839195334240.jpg" width=81 alt="多媒体电视" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 多媒体电视</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=200761839197055475&username=starvf&Ad_position_id=1&search_condition=where id='200761839197055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=多媒体电视&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-6-1::8:39:19&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=603"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/其它产品/周边产品</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              STARVF</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：多媒体电视</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：中国广东省东莞</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/200761836565334240.jpg" width=81 alt="32寸液晶电视" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 液晶电视</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=200761836567055475&username=starvf&Ad_position_id=1&search_condition=where id='200761836567055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=液晶电视&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-6-1::8:36:56&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=738"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/其它产品/周边产品</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              STARVF</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：32寸液晶电视</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：中国广东省东莞</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="images/design_new_47.jpg"></td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/200752414535334240.jpg" width=81 alt="全新液晶屏" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 液晶面板</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=200752414537055475&username=xianghua77&Ad_position_id=1&search_condition=where id='200752414537055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=液晶面板&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-5-24::14:5:3&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=799"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              QDI</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：QD13WL02</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：TAIWAN</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/2007523105415334240.jpg" width=81 alt="匹配模拟屏的VGA驱动板" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 模拟屏VGA驱动板</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=2007523105417055475&username=2a168&Ad_position_id=1&search_condition=where id='2007523105417055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=模拟屏VGA驱动板&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-5-23::10:5:41&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=548"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              创凯</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：CK-ATV.11.28</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：深圳</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="images/design_new_47.jpg"></td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/2007523101435334240.jpg" width=81 alt="可配七寸小尺寸数字屏" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 7数字屏液晶模组</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=2007523101437055475&username=2a168&Ad_position_id=1&search_condition=where id='2007523101437055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=7数字屏液晶模组&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-5-23::10:1:43&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=524"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              创凯</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：CK-717-DTV</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：深圳</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/2007523959555334240.jpg" width=81 alt="7模拟屏液晶模组" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 7模拟屏液晶模组</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=2007523959557055475&username=2a168&Ad_position_id=1&search_condition=where id='2007523959557055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=7模拟屏液晶模组&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-5-23::9:59:55&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=521"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              创凯</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：CK-ATV.11.28</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：深圳</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="images/design_new_47.jpg"></td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/2007523957495334240.jpg" width=81 alt="7屏液晶模组" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 7液晶模组</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=2007523957497055475&username=2a168&Ad_position_id=1&search_condition=where id='2007523957497055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=7液晶模组&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-5-23::9:57:49&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=530"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              创凯</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：CK-720-1AV</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：深圳</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2"> 
                  <table width="100%" border="0" cellpadding="7" cellspacing="0">
                    <tr> 
                      <td width="120"> 
                        <table width="120" border="1" cellpadding="10" cellspacing="0" bordercolor="#cccccc" bgcolor="#efefef" rules=none>
                          <tr> 
                            <td align="middle" bordercolor="#ffffff"> 
                              
                              <img height=74 src="../ProductPic-F/2007523955465334240.jpg" width=81 alt="群创5.6寸液晶模组" border=0> 
                              
                            </td>
                          </tr>
                        </table>
                      </td>
                      <td> 
                        <table width="100%" border="0" cellpadding="5" cellspacing="0">
                          <tr> 
                            
                            <td>名称： 5.6TFT-LCD液晶模组</td>
                            
                            <td align="right"><img height=6 src="../Image-F/03_0001.gif" width=8 align=absMiddle> 
                              <a href="Show_tail_HotelProduct.asp?id=2007523955467055475&username=2a168&Ad_position_id=1&search_condition=where id='2007523955467055475' and del_flag [] true&right_frame=Lc_Hotel_right_frame.asp&keyword=&position_register=^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;^nbsp;当前位置：[a href='index_new.asp']首页[/a] ^gt; [a href='Product_Show.asp']液晶展厅[/a] ^gt; 液晶展品浏览&tablename=Lc_Hotel&title=5.6TFT-LCD液晶模组&stow_type=液晶展品&publish_time_caption=日期&publish_time=2007-5-23::9:55:46&from_username_caption=发布&from_username=&click_num_caption=人气指数&click_num=516"  target=_blank>详细信息</a> 
                              
                            </td>
                          </tr>
                          <tr> 
                            <td colspan="2">类别：&nbsp;LCD/OLED/PDP/基础材料</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">品牌：<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              创册</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              型号：CK-720-1</td>
                          </tr>
                          <tr> 
                            <td colspan="2" valign="top">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<img height=6 src="images/lanmu_biao2.gif" width=8> 
                              产地：深圳</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <tr> 
                <td colspan="2" height="10" background="images/design_new_47.jpg"></td>
              </tr>
              
              <tr align="right" bgcolor="#efefef" > 
                <td colspan="2">&nbsp;</td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <td colspan="3"> </TD>
  </tr>
</table>
<table width="777" border="0" cellpadding="20" cellspacing="0" align="center">
  <tr> 
    <td align="middle" bgcolor="#efefef"><a href="aboutus.asp" target=_blank>关于本站</a> 
      | <a href="adservice.asp" target=_blank>广告服务</a>| <a href="cooperatechance.asp" target=_blank>合作机会</a> 
      | <a href="contactus.asp" target=_blank>联系我们</a> <br>
      Copyright 2002-2006 世界液晶网　All rights Reserved <br>
      任何建议及疑问：postmaster@worldtft.com </td>
  </tr>
</table>
</body>
</html>




