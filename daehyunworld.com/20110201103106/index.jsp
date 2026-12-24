<HTML>
<HEAD>
<TITLE>▦dream_erp_main▦</TITLE>
<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=euc-kr">
<style>
<!--
@import url(css/jungle.css);
-->
</style>





<script language="JavaScript">
<!--
function MM_reloadPage(init) {  //reloads the window if Nav4 resized
  if (init==true) with (navigator) {if ((appName=="Netscape")&&(parseInt(appVersion)==4)) {
    document.MM_pgW=innerWidth; document.MM_pgH=innerHeight; onresize=MM_reloadPage; }}
  else if (innerWidth!=document.MM_pgW || innerHeight!=document.MM_pgH) location.reload();
}
MM_reloadPage(true);

function select_click(){
	if (document.form1.uid.value == "" ) {
		alert("사용자 ID를 입력하세요");
		document.form1.uid.focus();
		return false;
	} else 	if (document.form1.pass.value == "") {
		document.form1.pass.focus();
		return false;
	} else {
		document.form1.submit();
		return true;
	}
}

function na_change_img_src(name, nsdoc, rpath, preload)
{
	var img = eval((navigator.appName == 'Netscape') ? nsdoc+'.'+name : 'document.all.'+name);
	if (name == '')
	    return;
	if (img) {
	    img.altsrc = img.src;
	    img.src    = rpath;
  	}
}

function Page_load()
{
	var username = GetCookie('username');
	if (username != null) {
	   	document.form1.uid.value = username;
		document.form1.pass.focus();
	}

}

function id_change(){
    pathname = location.pathname;
    myDomain = pathname.substring(0,pathname.lastIndexOf('/')) +'/';
    var largeExpDate = new Date ();
    largeExpDate.setTime(largeExpDate.getTime() + (30 * 24 * 3600 * 1000));

   if (document.form1.chkID.checked == true ) {
	var username = document.form1.uid.value;
    	SetCookie('username',username,largeExpDate,myDomain);
   } else {
	var username = '';
    	SetCookie('username',username,largeExpDate,myDomain);
   }
}


function getCookieVal (offset)
{
	var endstr = document.cookie.indexOf (";", offset);
  	if (endstr == -1)
      	endstr = document.cookie.length;
   	return unescape(document.cookie.substring(offset, endstr));
}

function GetCookie (name) {
        var arg = name + "=";
        var alen = arg.length;
        var clen = document.cookie.length;
        var i = 0;
        while (i < clen) {
                var j = i + alen;
                if (document.cookie.substring(i, j) == arg)
                        return getCookieVal (j);
                i = document.cookie.indexOf(" ", i) + 1;
                        if (i == 0)
                                break;
                }
   return null;
}


function SetCookie (name, value) {
        var argv = SetCookie.arguments;
        var argc = SetCookie.arguments.length;
        var expires = (argc > 2) ? argv[2] : null;
        var path = (argc > 3) ? argv[3] : null;
        var domain = (argc > 4) ? argv[4] : null;
        var secure = (argc > 5) ? argv[5] : false;
        document.cookie = name + "=" + escape (value) +
                ((expires == null) ? "" : ("; expires=" +expires.toGMTString())) +
                ((path == null) ? "" : ("; path=" + path)) +
                ((domain == null) ? "" : ("; domain=" + domain)) +
                ((secure == true) ? "; secure" : "");
}


// -->
</script>
</HEAD>
<BODY BGCOLOR=#FFFFFF background="image/weberp_03.gif" onload="Page_load()">

<p align="center">&nbsp;</p>
<TABLE BORDER=0 CELLPADDING=0 CELLSPACING=0 align="center">
  <TR>

     <TD style="border-top-width:1px; border-left-width:1px; border-top-color:black; border-left-color:black; border-top-style:solid; border-left-style:solid;">
      <IMG SRC="image/erp_main_01.gif">&nbsp;&nbsp;&nbsp;<IMG SRC="image/erp_main_logo.gif"></TD>
		<TD style="border-top-width:1px; border-right-width:1px; border-top-color:black; border-right-color:black; border-top-style:solid; border-right-style:solid;">
			<p align="right"><IMG SRC="image/erp_main_03.gif" WIDTH="254" HEIGHT=51></TD>
	</TR>
	<TR>
	<TR>

    <TD height="258" valign="top" style="border-right-width:1px; border-left-width:1px; border-right-color:black; border-left-color:black; border-right-style:solid; border-left-style:solid;" bgcolor="white" colspan="2">
      <object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://active.macromedia.com/flash4/cabs/swflash.cab#version=4,0,0,0" width="715" height="260">
            <param name="movie" value="image/main_movie.swf">
            <param name="play" value="true">
            <param name="loop" value="true">
            <param name="quality" value="high">
            <embed src="image/main_movie.swf" play="true" loop="true" quality="high" pluginspage="http://www.macromedia.com/shockwave/download/index.cgi?P1_Prod_Version=ShockwaveFlash" width="715" height="260"></embed>
            </object></TD>

	</TR>
	<TR>

    <TD colspan="2" height="1" style="border-right-width:1px; border-left-width:1px; border-right-color:black; border-left-color:black; border-right-style:solid; border-left-style:solid;">
            <p><img src="image/line.gif" height="1" border="0"></p>
</TD>
	</TR>

   <TR>

    <TD colspan="2" height="73" bgcolor="white" style="border-right-width:1px; border-left-width:1px; border-right-color:black; border-left-color:black; border-right-style:solid; border-left-style:solid;">

        <TABLE WIDTH="414" BORDER=0 CELLPADDING=0 CELLSPACING=0 align="center" height="50">
	<FORM name="form1" Method="post" action="./sysmanage/login/SmLgLoginCheck.jsp" onSubmit="return select_click()">
	<TR>
		<TD width="77" height="53" valign="bottom" rowspan="2" align="right">
			<IMG SRC="image/erp_main_06.gif" width="76" height="58"></TD>

		<TD width="124" height="30" valign="middle">
			<input id="chkID" name="chkID" type="checkbox" checked><font size="2"> : Save ID<a href="./DreamERP.cer"> CERT <a><br>
                       	<input type="text" name="uid" size="16" onchange="id_change()"><br>
                       	<input type="password" name="pass" size="16" >
		<TD width="200" height="53" valign="middle">
                        <a href="javascript:select_click()" OnMouseOut="na_change_img_src('but_login', 'document', 'image/button_login.gif', false);" OnMouseOver="na_change_img_src('but_login', 'document', 'image/button_login_up.gif', false);" >
                        <input type="image" src="image/button_login.gif" width="45" height="20" border="0" name="but_login" OnMouseDown="na_change_img_src('but_login', 'document', 'image/button_login_dn.gif', false);" >
                        </a>

		</TD>

		<TD width="163" height="53" >
		 <p align="center">
            			<a href="/sysmanage/employee/SmLgIDReguestFrm.jsp" OnMouseOut="na_change_img_src('but1', 'document', 'image/button_07.gif', false);" OnMouseOver="na_change_img_src('but1', 'document', 'image/ubutton_07.gif', false);">
            			<img src="image/button_07.gif" width="60" height="34" border="0" name="but1" OnMouseDown="na_change_img_src('but1', 'document', 'image/dbutton_07.gif', false);">
            			</a>
            	 </P>
		</TD>
		<TD width="163" height="53" >
		<p align="center">
            			<a href="/sysmanage/employee/SmLgFindPasswordFrm.jsp" OnMouseOut="na_change_img_src('but2', 'document', 'image/button_12.gif', false);" OnMouseOver="na_change_img_src('but2', 'document', 'image/ubutton_12.gif', false);">
            			<img src="image/button_12.gif" width="70" height="34" border="0" name="but2" OnMouseDown="na_change_img_src('but2', 'document', 'image/dbutton_12.gif', false);">
            			</a>
 			</p>
           	</TD>
	</TR>
	</FORM>
       </TABLE>
     </TD>
    </TR>

    <TR>
     <TD colspan="2" bgcolor="#73B2D6" style="border-right-width:1px; border-bottom-width:1px; border-left-width:1px; border-right-color:black; border-bottom-color:black; border-left-color:black; border-right-style:solid; border-bottom-style:solid; border-left-style:solid;" height="22">
      <p align="center"><font color="#666666" size="1">Copyright @ 2001 CJDreamsoft
             all right reserved</font></p>
     </TD>
    </TR>
</TABLE>
<!-- End ImageReady Slices -->
</BODY>
</HTML>
