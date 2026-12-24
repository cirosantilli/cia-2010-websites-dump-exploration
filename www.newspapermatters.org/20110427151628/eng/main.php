<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>
<title>Newspaper Matters</title>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <link rel="shortcut icon" href="favicon.ico">
  <link href="css/estilos.css" rel="stylesheet" type="text/css">
  <link href="css/superbox.css" rel="stylesheet" type="text/css">
  
	<script src="js/jquery.js" type="text/javascript"></script> 
  <script src="js/jquery.superbox.js" type="text/javascript"></script>
  <script src="js/jqueryTooltip.js" type="text/javascript"></script>
  
  <script type="text/javascript">
    function showErrors() { // Notify errors if needed
          }
		
    $(function(){
      $.superbox();
    });
    
		function set_language()
		{
			//document.f_languages.submit();
      document.location = '../'+document.f_languages.language.value+'/main.php?act=signOut';
		}
    
    function counterBanner(id_banner)
    {
      jQuery.post("main.php?act=redirectToBannerLink", {id_banner: ""+id_banner+""}, function(data)
			{
        //alert(data);
			});
    }
    
    function impressionsBanner(id_banner)
    {
      jQuery.post("main.php?act=redirectToBannerLink", {id_banner: ""+id_banner+"", impressions: "true"}, function(data)
			{
        //alert(data);
			});
    }
    
    function showRating()
    {
    
    }
  </script>
  
  <!--[if IE]>
    <style  type="text/css">
      @import url("css/estilos_ie.css");
    </style>
  <![endif]-->

  
  <script>impressionsBanner()</script> 
</head>
<body bgcolor="#FFFFFF" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0" onLoad="javascript:showErrors()">

<table width="100%" border="0" cellspacing="0" cellpadding="0">
      <tr>
        <td height="23" align="center">

          
          <table width="479" height="19" border="0" align="left" cellpadding="0" cellspacing="0">
            <tr>
              <td width="479" height="19" align="center" valign="middle" class="arial_14negra">Today is April 27th, 2011<strong></strong></td>
            </tr>
          </table>
    </td>
  </tr>
</table>
    <table width="100%" height="119" border="0" cellpadding="0" cellspacing="0">
    <tr>
      <td height="119" background="images/index_02.jpg"><div style="margin-left:65px">
        <table width="1124" height="119" border="0" align="left" cellpadding="0" cellspacing="0" id="Tabla_01">
          <tr>
            <td width="563" height="119"><a href="main.php"><img src="images/index_01.jpg" alt="" width="563" height="119" border="0"></a></td>
            <td width="561" align="right" valign="middle" background="images/index_02.jpg">
              <form name="f_languages" id="f_languages" method="post" action="">
                <table width="508" height="101" border="0" cellpadding="0" cellspacing="0">
                  <tr>
                    <td height="41" align="right"><table border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td width="231" height="34"  align="right"><span class="arial_14negra">Choose a language</span>: 
                          <select name="language" id="language" class="arial_12negra" onChange="set_language()" style="width:80px;">
                            <option value="eng">English</option>                            
                            <option value="ned">Dutch</option>
                            <option value="esp">Spanish</option>
                                                        </select>                          </td>
                      <td width="214"  align="right"><div align="right"><a href="?act=showHouseRules"><img src="images/house_rules_04.jpg" width="99" height="25" border="0"></a></div></td>
                    </tr>
                    </table>                </td>
                </tr>
                  <tr>
                    <td align="right"><div align="right"><a href="#" ><img src="images/banner_top_35.jpg" width="464" height="58" border="0"></a></div></td>
                </tr>
              </table></form></td>
          </tr>
        </table>
      </div></td>
    </tr>
</table>
  
  <table width="100%" border="0" align="center" cellpadding="0" cellspacing="0" id="Tabla_01" >
  <tr>
<td width="563" align="left" valign="bottom" background="1"><!--<link href="css/estilos.css" rel="stylesheet" type="text/css">-->


<link rel="stylesheet" type="text/css" media="screen, projection" href="css/scroller.css" />

<script>id_mcn = "840";</script>

<script type="text/javascript" src="js/fixed.js"></script>
<script type="text/javascript" src="js/toggle.js"></script>
<script type="text/javascript" src="js/dw_scroll_dx.js"></script>
<script type="text/javascript" src="js/dw_hoverscroll.js"></script>

<script type="text/javascript">
function initScrollLayer() {
  // arguments: id of layer containing scrolling layers (clipped layer), id of layer to scroll, 
  // if horizontal scrolling, id of element containing scrolling content (table?)
  var wndo = new dw_scrollObj('wn', 'lyr1', 'navigation_sub');
  
  // pass id's of any wndo's that scroll inside tables
  // i.e., if you have 3 (with id's wn1, wn2, wn3): dw_scrollObj.GeckoTableBugFix('wn1', 'wn2', 'wn3');
  // dw_scrollObj.GeckoTableBugFix('wn'); 
}
</script>
<script type="text/javascript">
function addLoadEvent(func) {
  var oldonload = window.onload;
  if (typeof window.onload != 'function') {
    window.onload = func;
  } else {
    window.onload = function() {
      if (oldonload) {oldonload();}
      func();
    }
  }
}

addLoadEvent(function() {initScrollLayer()});
</script>
<script type="text/javascript">
<!--
function MM_findObj(n, d) { //v4.01
  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}
  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
  for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document);
  if(!x && d.getElementById) x=d.getElementById(n); return x;
}

function MM_validateForm() { //v4.0
  var i,p,q,nm,test,num,min,max,errors='',args=MM_validateForm.arguments;
  for (i=0; i<(args.length-2); i+=3) { test=args[i+2]; val=MM_findObj(args[i]);
    if (val) { nm=val.name; if ((val=val.value)!="") {
      if (test.indexOf('isEmail')!=-1) { p=val.indexOf('@');
        if (p<1 || p==(val.length-1)) errors+='- '+nm+' must contain an e-mail address.\n';
      } else if (test!='R') { num = parseFloat(val);
        if (isNaN(val)) errors+='- '+nm+' must contain a number.\n';
        if (test.indexOf('inRange') != -1) { p=test.indexOf(':');
          min=test.substring(8,p); max=test.substring(p+1);
          if (num<min || max<num) errors+='- '+nm+' must contain a number between '+min+' and '+max+'.\n';
    } } } else if (test.charAt(0) == 'R') errors += '- '+nm+' is required.\n'; }
  } if (errors) alert('The following error(s) occurred:\n'+errors);
  document.MM_returnValue = (errors == '');
}
//-->
</script>
<link href="file:///D|/xampplite/htdocs/News paper matter/final/css/estilos.css" rel="stylesheet" type="text/css">
<div id="banners_div" align="center"> <a href="#" ><img border="0" src="images/banner_07.jpg" width="117" height="239"></a><br>
<br>
    <br>
</div>
<div style="margin-left:135px; width:1116; height:auto; text-align:left" align="left">
<table width="100%" border="0" cellspacing="0" cellpadding="0" align="left">
  <tr>
    <td align="left">


<table width="1116" border="0" align="left" cellpadding="0" cellspacing="0">
  <tr>
    <td height="28" valign="top">&nbsp;</td>
    <td>&nbsp;</td>
  </tr>
  <tr>
    <td width="564" valign="top">	
		<div align="left" id="intro_div_home">
      <span  class="arial_24bold" align="left"> </span>
      <table width="561" border="0" cellpadding="0" cellspacing="0">
        <tr>
          <td> <span  class="arial_24bold" align="left">The new way of interaction between newspapers and society...</span></td>
        </tr>
        <tr>
          <td><img src="images/spacer.gif" width="4" height="25"></td>
        </tr>
        <tr>
          <td><img src="images/arrowgif_05.gif" width="15" height="14"> <span class="arial_18">Exercise your right to be informed in a  well-balanced way by the newspaper &nbsp;</span></td>
        </tr>
        <tr>
          <td><img src="images/spacer.gif" width="4" height="15"></td>
        </tr>
        <tr>
          <td><img src="images/arrowgif_05.gif" width="15" height="14"><span class="arial_18"> Analyse and rate any article regarding basic journalistic principles: Responsibility, Accuracy, Integrity and Independence</span></td>
        </tr>
        <tr>
          <td><img src="images/spacer.gif" width="4" height="15"></td>
        </tr>
        <tr>
          <td><img src="images/arrowgif_05.gif" width="15" height="14"><span class="arial_18"> Enjoy a reflexive, serious, respectful and stimulating new way of evaluating newspaper content... and be really effective!</span></td>
        </tr>
        <tr>
          <td><img src="images/spacer.gif" width="4" height="15"></td>
        </tr>
        <tr>
          <td><img src="images/arrowgif_05.gif" width="15" height="14"><span class="arial_18"> Contribute with evidence that questions the media&lsquo;s performance  and actively support
              the role of newspapers in democracy</span></td>
        </tr>
        <tr>
          <td><img src="images/spacer.gif" width="4" height="15"></td>
        </tr>
        <tr>
          <td><img src="images/arrowgif_05.gif" width="15" height="14"><span class="arial_18"> Share your observations with your community and build new relationships between
              readers and newspapers </span></td>
        </tr>
        <tr>
          <td><img src="images/spacer.gif" width="4" height="15"></td>
        </tr>
        <tr>
          <td><img src="images/arrowgif_05.gif" width="15" height="14"> <span class="arial_18">Develop civic platforms around the news and speak up!</span></td>
        </tr>
        <tr>
          <td><img src="images/spacer.gif" width="4" height="15"></td>
        </tr>
        <tr>
          <td><img src="images/arrowgif_05.gif" width="15" height="14"> <span class="arial_18">As a newspaper strengthen your brand and promote your  content and services.
              All newspapers and magazines around the world are  welcome!</span></td>
        </tr>
        <tr>
          <td><img src="images/spacer.gif" width="4" height="15"></td>
        </tr>
      </table>
     </span></div>
	</td>
    <td width="552" valign="top">
	<!-- JOIN DIV-->
	<div id="join_div_home" align="center">
      <form name="f_join" id="f_join" method="post" action="main.php?act=showJoinUs" onSubmit="MM_validateForm('first_name','','R','last_name','','R','email2','','RisEmail');return document.MM_returnValue">
        <table width="308" height="219" border="0" align="center" cellpadding="3" cellspacing="1">
          <tr>
            <td align="right" class="arial_24bold">Join now the Newspaper <br>
              Matters community!</td>
          </tr>
          <tr>
            <td align="right" class="arial_18negra">First name:
              <input name="first_name" type="text" id="first_name"></td>
          </tr>
          <tr>
            <td align="right" class="arial_18negra">Last name:
              <input name="last_name" type="text" id="last_name"></td>
          </tr>
          <tr>
            <td align="right" class="arial_18negra">E-mail:
              <input name="email2" type="text" id="email2" value="@"></td>
          </tr>
          <tr>
            <td align="right"><input name="continue" type="submit" class="btn_continue" id="continue" value=" Continue" onClick="return validateJoin();" ></td>
          </tr>
        </table>
      </form>
    </div>
	  <!-- FIN JOIN DIV -->
	<!-- LOGIN DIV-->
	  <div id="div_login_home" align="center">
	 
                <form id="formLogin" name="formLogin" method="post" action="?act=signIn">
        <table width="308" height="200" border="0" align="center" cellpadding="3" cellspacing="1">
          <tr>
            <td height="72" align="right" class="arial_24bold">Already a member? <br>
              Sign In!</td>
          </tr>
          <tr>
            <td align="right" class="arial_18negra">E-mail:
              <input name="email" type="text" id="email"></td>
          </tr>
          <tr>
            <td align="right" class="arial_18negra">Password:
              <input name="password" type="password" id="password"></td>
          </tr>
          <tr>
            <td align="right"><input name="btLogin" type="submit" class="btn_login" value=" Sign in">
                <br>
                <br>
              <a href="?act=showForgotYourPassword" class="arial_12">Forgot your password?</a></td>
          </tr>
        </table>
                </form>
      </div> 
	  <!-- FIN LOGIN DIV -->	
	  </td>
  </tr>
  <tr>
    <td height="19"><img border="0" src="images/spacer.gif" width="39" height="35"></td>
    <td>&nbsp;</td>
  </tr>
</table>
<!--finaliza tabla de arriba-->

<table width="934" border="0" align="left" cellpadding="0" cellspacing="0">
  <tr>
    <td></td>
  </tr>
</table>
</td>
  </tr>
  <tr>
    <td align="left"><table width="1117" height="148" border="0" align="left" cellpadding="0" cellspacing="0">
      <tr>
        <td colspan="2" align="left" valign="top"><table width="1116" border="0" align="left" cellpadding="0" cellspacing="0">
            <tr>
              <td height="20"></td>
            </tr>
            <tr>
              <td width="1059"><!-- MOST ACTIVITY DIV-->
                  <div align="left" id="marquesina_div">
                    <table width="1056" height="63" border="0" align="left" cellpadding="2" cellspacing="0">
                      <tr>
                        <td width="5" height="22" class="arial_12">&nbsp;</td>
                        <td width="171" valign="bottom" class="arial_12">Today is April 27th, 2011</td>
                        <td width="868" valign="bottom" class="arial_12">&nbsp;</td>
                      </tr>
                      <tr>
                        <td align="left" class="arial_24bold">&nbsp;</td>
                        <td align="left" class="arial_24bold">Most activity </td>
                        <td align="left" valign="top" class="arial_24bold"><div id="most_activity">
                            <div id="navigation_secondary">
                            <div id="subnav">
                              <div id="wn">
                                <div id="lyr1">
                                  <table id="navigation_sub" cellspacing="0" cellpadding="0" border="0">
                                    <tr>
                                                                            <td class="navlocation_Antwerp"><a class="tooltip arial_14naranja" title="[!]How does NM work?[/!] Analysis published: 04/04/2010"; href="?act=showAnalysis&id_article=32&id_user=196&id_analysis=50" >How does NM work?...</a> </td>
                                                                          </tr>
                                  </table>
                                </div>
                              </div>
                            </div>
                          <div id="slide_left"><a style="outline:none;" href="javascript://" onClick="return false" onMouseOver="dw_scrollObj.initScroll('wn','left')" onMouseOut="dw_scrollObj.stopScroll('wn')" onMouseDown="dw_scrollObj.doubleSpeed('wn')" onMouseUp="dw_scrollObj.resetSpeed('wn')"><img src="images/left.gif" border="0"></a></div>
                          <div id="slide_right"><a style="outline:none;" href="javascript://" onClick="return false" onMouseOver="dw_scrollObj.initScroll('wn','right')" onMouseOut="dw_scrollObj.stopScroll('wn')" onMouseDown="dw_scrollObj.doubleSpeed('wn')" onMouseUp="dw_scrollObj.resetSpeed('wn')"><img src="images/right.gif" border="0"></a></div></td>
                      </tr>
                    </table>
                    <!-- MOST ACTIVITY DIV-->
                </div></td>
            </tr>
        </table></td>
      </tr>
      <tr>
        <td align="left" valign="top">&nbsp;</td>
        <td align="left" valign="top">&nbsp;</td>
      </tr>
      <tr>
        <td width="472" align="left" valign="top"><div align="left" id="recent_contributions">
            <table width="450" height="44" border="0" cellpadding="2" cellspacing="0">
              <tr>
                <td width="6" height="9" class="arial_12"></td>
                <td width="436" class="arial_12"></td>
              </tr>
              <tr>
                <td align="left" class="arial_24bold">&nbsp;</td>
                <td align="left" class="arial_24bold">Most recent contributions </td>
              </tr>
            </table>
<script type="text/javascript" src="js/dom-drag.js"></script>
<script type="text/javascript" src="js/ypSimpleScrollC.js"></script>
<script type="text/javascript" src="js/scroller.js"></script>
<script type="text/javascript">
instantiateScroller(0, "scroll0", 2, 4, 418, 429, 150);
</script>

          <div class="root" id="root0">
              <div class="scrollContainer" id="scroll0Container">
                <div align="left" class="scrollContent" id="scroll0Content">
                                    <table width="430" border="0" cellpadding="0" cellspacing="0">
                    <tr>
                      <td width="430" height="54" align="center"><table width="209" height="123" border="0" align="left" cellpadding="0" cellspacing="0">
                          <tr>
                            <td width="14" height="56" class="arial_14">&nbsp;</td>
                            <td width="195" valign="top" class="arial_14naranja" style="text-align:left;"><strong><a href="?act=showAnalysis&id_article=32&id_user=196&id_analysis=50">&ldquo;How does NM work?     &rdquo;<br>
                                    Sample Newspaper </a></strong></td>
                          </tr>
                          <tr>
                            <td>&nbsp;</td>
                            <td class="arial_14negra" style="text-align:left;">From: New York<br>
                                United States of America<br>
                                04/04/2010 03:52:05 AM</td>
                          </tr>
                          <tr>
                            <td>&nbsp;</td>
                            <td style="text-align:left;"><span class="arial_14gris" style="text-align:left;">Page:</span> <span class="arial_14negra"><strong>3</strong></span></td>
                          </tr>
                        </table>
                          <table width="213" height="123" border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="16" height="56" class="arial_14">&nbsp;</td>
                              <td width="197" valign="top" class="arial_14naranja" style="text-align:left;"><strong><a href="">&ldquo;&rdquo;<br>
                                       </a></strong></td>
                            </tr>
                            <tr>
                              <td>&nbsp;</td>
                              <td class="arial_14negra" style="text-align:left;">From:  <br>
                                 <br>
                                </td>
                            </tr>
                            <tr>
                              <td>&nbsp;</td>
                              <td style="text-align:left;"><span class="arial_14gris" style="text-align:left;">Page:</span> <span class="arial_14negra"><strong></strong></span></td>
                            </tr>
                        </table></td>
                    </tr>
                    <tr>
                      <td height="13" align="center"><img src="images/lineapuntos.jpg" width="390" height="5"></td>
                    </tr>
                  </table>
                  <table width="430" border="0" cellpadding="0" cellspacing="0">
                    <tr>
                      <td width="430" height="54" align="center"><table width="209" height="123" border="0" align="left" cellpadding="0" cellspacing="0">
                          <tr>
                            <td width="14" height="56" class="arial_14">&nbsp;</td>
                            <td width="199" valign="top" class="arial_14naranja" style="text-align:left;"><strong><a href="">&ldquo;&rdquo;<br>
                                     </a></strong></td>
                          </tr>
                          <tr>
                            <td>&nbsp;</td>
                            <td class="arial_14negra" style="text-align:left;">From: <br>
                                <br>
                                                 </td>
                          </tr>
                          <tr>
                            <td>&nbsp;</td>
                            <td style="text-align:left;"><span class="arial_14gris" style="text-align:left;">Page:</span> <span class="arial_14negra"><strong></strong></span></td>
                          </tr>
                        </table>
                          <table width="213" height="123" border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="16" height="56" class="arial_14">&nbsp;</td>
                              <td width="197" valign="top" class="arial_14naranja" style="text-align:left;"><strong><a href="">&ldquo;&rdquo;<br>
                                       </a></strong></td>
                            </tr>
                            <tr>
                              <td>&nbsp;</td>
                              <td class="arial_14negra" style="text-align:left;">From:  <br>
                                   <br>
                                  </td>
                            </tr>
                            <tr>
                              <td>&nbsp;</td>
                              <td style="text-align:left;"><span class="arial_14gris" style="text-align:left;">Page:</span> <span class="arial_14negra"><strong></strong></span></td>
                            </tr>
                        </table></td>
                    </tr>
                    <tr>
                      <td height="13" align="center"><img src="images/lineapuntos.jpg" width="390" height="5"></td>
                    </tr>
                  </table>
                  <table width="430" border="0" cellpadding="0" cellspacing="0">
                    <tr>
                      <td width="430" height="54" align="center"><table width="209" height="123" border="0" align="left" cellpadding="0" cellspacing="0">
                          <tr>
                            <td width="14" height="56" class="arial_14">&nbsp;</td>
                            <td width="199" valign="top" class="arial_14naranja" style="text-align:left;"><strong><a href="">&ldquo;&rdquo;<br>
                                     </a></strong></td>
                          </tr>
                          <tr>
                            <td>&nbsp;</td>
                            <td class="arial_14negra" style="text-align:left;">From:  <br>
                                <br>
                                </td>
                          </tr>
                          <tr>
                            <td>&nbsp;</td>
                            <td style="text-align:left;"><span class="arial_14gris" style="text-align:left;">Page:</span> <span class="arial_14negra"><strong></strong></span></td>
                          </tr>
                        </table>
                          <table width="213" height="123" border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="16" height="56" class="arial_14">&nbsp;</td>
                              <td width="197" valign="top" class="arial_14naranja" style="text-align:left;"><strong><a href="">&ldquo;&rdquo;<br>
                                       </a></strong></td>
                            </tr>
                            <tr>
                              <td>&nbsp;</td>
                              <td class="arial_14negra" style="text-align:left;">From:  <br>
                                   <br>
                                  </td>
                            </tr>
                            <tr>
                              <td>&nbsp;</td>
                              <td style="text-align:left;"><span class="arial_14gris" style="text-align:left;">Page:</span> <span class="arial_14negra"><strong></strong></span></td>
                            </tr>
                        </table></td>
                    </tr>
                    <tr>
                      <td height="13" align="center"><img src="images/lineapuntos.jpg" width="390" height="5"></td>
                    </tr>
                  </table>
                  <table width="430" border="0" cellpadding="0" cellspacing="0">
                    <tr>
                      <td width="430" height="54" align="center"><table width="209" height="123" border="0" align="left" cellpadding="0" cellspacing="0">
                          <tr>
                            <td width="14" height="56" class="arial_14">&nbsp;</td>
                            <td width="199" valign="top" class="arial_14naranja" style="text-align:left;"><strong><a href="">&ldquo;&rdquo;<br>
                                     </a></strong></td>
                          </tr>
                          <tr>
                            <td>&nbsp;</td>
                            <td class="arial_14negra" style="text-align:left;">From: <br>
                                <br>
                                </td>
                          </tr>
                          <tr>
                            <td>&nbsp;</td>
                            <td style="text-align:left;"><span class="arial_14gris" style="text-align:left;">Page:</span> <span class="arial_14negra"><strong></strong></span></td>
                          </tr>
                        </table>
                          <table width="213" height="123" border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="16" height="56" class="arial_14">&nbsp;</td>
                              <td width="197" valign="top" class="arial_14naranja" style="text-align:left;"><strong><a href="">&ldquo;&rdquo;<br>
                                       </a></strong></td>
                            </tr>
                            <tr>
                              <td>&nbsp;</td>
                              <td class="arial_14negra" style="text-align:left;">From:  <br>
                                   <br>
                                  </td>
                            </tr>
                            <tr>
                              <td>&nbsp;</td>
                              <td style="text-align:left;"><span class="arial_14gris" style="text-align:left;">Page:</span> <span class="arial_14negra"><strong></strong></span></td>
                            </tr>
                        </table></td>
                    </tr>
                    <tr>
                      <td height="13" align="center"><img src="images/lineapuntos.jpg" width="390" height="5"></td>
                    </tr>
                  </table>
                </div>
              </div>
          </div>
        </div>
            <br>
            <!-- BEGIN OF CIVIC PLATAFORM DIV -->
            <div align="left" id="civic_plataform">
                <table width="451" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="451" height="14"><img name="nm_analysts_bg_r1_c1" src="images/nm_analysts_bg_r1_c1.jpg" width="451" height="14" border="0" id="nm_analysts_bg_r1_c1" alt="" /></td>
                </tr>
                <tr>
                  <td width="451" height="95" valign="top" background="images/nm_analysts_bg_r2_c1.jpg"><table width="436" height="49" border="0" cellpadding="2" cellspacing="0">
                    <tr>
                      <td width="6" align="left" class="arial_24bold">&nbsp;</td>
                      <td width="417" align="left" valign="middle" class="arial_24bold">Most active civic platforms </td>
                    </tr>
                    
                    <tr>
                      <td align="left" class="arial_24bold">&nbsp;</td>
                      <td align="left" valign="top" class="arial_24bold"><strong><span class="arial_14gris">Select a country: </span> <span class="arial_14naranja" style="margin:0px">
                        <select name="id_country_macp" id="id_country_macp">
                          <option value='0'>-Country-</option><option value='4'  >Afghanistan</option><option value='8'  >Albania</option><option value='12'  >Algeria</option><option value='20'  >Andorra</option><option value='24'  >Angola</option><option value='28'  >Antigua y Barbuda</option><option value='32'  >Argentina</option><option value='51'  >Armenia</option><option value='36'  >Australia</option><option value='40'  >Austria</option><option value='31'  >Azerbaijan</option><option value='44'  >Bahamas</option><option value='48'  >Bahrain</option><option value='50'  >Bangladesh</option><option value='52'  >Barbados</option><option value='112'  >Belarus</option><option value='56'  >Belgium</option><option value='84'  >Belize</option><option value='204'  >Benin</option><option value='64'  >Bhutan</option><option value='68'  >Bolivia</option><option value='70'  >Bosnia and Herzegovina</option><option value='72'  >Botswana</option><option value='76'  >Brazil </option><option value='96'  >Brunéi</option><option value='100'  >Bulgaria</option><option value='854'  >Burkina Faso</option><option value='708'  >Burundi</option><option value='116'  >Cambodia</option><option value='120'  >Cameroon</option><option value='124'  >Canada</option><option value='132'  >Cape Verde</option><option value='140'  >Central African Republic</option><option value='148'  >Chad</option><option value='152'  >Chile</option><option value='156'  >China</option><option value='170'  >Colombia</option><option value='174'  >Comoros</option><option value='184'  >Cook Islands</option><option value='188'  >Costa Rica</option><option value='384'  >Côte d'Ivoire</option><option value='191'  >Croatia</option><option value='192'  >Cuba</option><option value='196'  >Cyprus</option><option value='203'  >Czech Republic</option><option value='208'  >Denmark</option><option value='262'  >Djibouti</option><option value='212'  >Dominica</option><option value='214'  >Dominican Republic</option><option value='218'  >Ecuador</option><option value='818'  >Egypt</option><option value='222'  >El Salvador</option><option value='232'  >Eritrea</option><option value='233'  >Estonia</option><option value='231'  >Ethiopia</option><option value='242'  >Fiji</option><option value='246'  >Finland</option><option value='250'  >France</option><option value='266'  >Gabon</option><option value='270'  >Gambia</option><option value='268'  >Georgia</option><option value='276'  >Germany</option><option value='288'  >Ghana</option><option value='300'  >Greece</option><option value='308'  >Grenada</option><option value='320'  >Guatemala</option><option value='324'  >Guinea</option><option value='624'  >Guinea-Bissau</option><option value='328'  >Guyana</option><option value='332'  >Haiti</option><option value='340'  >Honduras</option><option value='344'  >Hong Kong</option><option value='348'  >Hungary</option><option value='352'  >Iceland</option><option value='356'  >India</option><option value='360'  >Indonesia</option><option value='364'  >Iran</option><option value='368'  >Iraq</option><option value='372'  >Ireland</option><option value='376'  >Israel</option><option value='380'  >Italy</option><option value='388'  >Jamaica</option><option value='392'  >Japan</option><option value='400'  >Jordan</option><option value='398'  >Kazakhstan</option><option value='404'  >Kenya</option><option value='296'  >Kiribati</option><option value='414'  >Kuwait</option><option value='417'  >Kyrgyzstan</option><option value='418'  >Lao</option><option value='428'  >Latvia</option><option value='422'  >Lebanon</option><option value='426'  >Lesotho</option><option value='430'  >Liberia</option><option value='434'  >Libya</option><option value='438'  >Liechtenstein</option><option value='440'  >Lithuania</option><option value='442'  >Luxembourg</option><option value='807'  >Macedonia</option><option value='450'  >Madagascar</option><option value='454'  >Malawi</option><option value='458'  >Malaysia</option><option value='462'  >Maldives</option><option value='466'  >Mali</option><option value='470'  >Malta</option><option value='584'  >Marshall Islands</option><option value='478'  >Mauritania</option><option value='480'  >Mauritius</option><option value='484'  >Mexico</option><option value='498'  >Moldova</option><option value='492'  >Monaco</option><option value='496'  >Mongolia</option><option value='499'  >Montenegro</option><option value='504'  >Morocco</option><option value='508'  >Mozambique</option><option value='104'  >Myanmar</option><option value='520'  >Nauru</option><option value='524'  >Nepal</option><option value='528'  >Netherlands</option><option value='554'  >New Zealand</option><option value='558'  >Nicaragua</option><option value='562'  >Niger</option><option value='566'  >Nigeria</option><option value='408'  >North Korea</option><option value='578'  >Norway</option><option value='512'  >Oman</option><option value='586'  >Pakistan</option><option value='585'  >Palau</option><option value='591'  >Panama</option><option value='598'  >Papua New Guinea</option><option value='600'  >Paraguay</option><option value='604'  >Peru</option><option value='608'  >Philippines</option><option value='616'  >Poland</option><option value='620'  >Portugal</option><option value='630'  >Puerto Rico</option><option value='634'  >Qatar</option><option value='178'  >Republic of the Congo</option><option value='638'  >Reunion</option><option value='642'  >Romania</option><option value='643'  >Russia</option><option value='646'  >Rwanda</option><option value='662'  >Saint Lucia</option><option value='882'  >Samoa</option><option value='16'  >Samoa</option><option value='674'  >San Marino</option><option value='678'  >Sao Tome and Principe</option><option value='682'  >Saudi Arabia</option><option value='686'  >Senegal</option><option value='688'  >Serbia</option><option value='694'  >Sierra Leone</option><option value='702'  >Singapore</option><option value='703'  >Slovakia</option><option value='705'  >Slovenia</option><option value='90'  >Solomon Islands</option><option value='706'  >Somalia</option><option value='710'  >South Africa</option><option value='410'  >South Korea</option><option value='724'  >Spain</option><option value='144'  >Sri Lanka</option><option value='736'  >Sudan</option><option value='740'  >Suriname</option><option value='748'  >Swaziland</option><option value='752'  >Sweden</option><option value='756'  >Switzerland</option><option value='760'  >Syria</option><option value='762'  >Tajikistan</option><option value='764'  >Thailand</option><option value='626'  >Timor-Leste</option><option value='768'  >Togo</option><option value='776'  >Tonga</option><option value='780'  >Trinidad and Tobago</option><option value='788'  >Tunisia</option><option value='792'  >Turkey</option><option value='795'  >Turkmenistan</option><option value='798'  >Tuvalu</option><option value='800'  >Uganda</option><option value='804'  >Ukraine </option><option value='784'  >United Arab Emirates</option><option value='826'  >United Kingdom</option><option value='834'  >United Republic of Tanzania</option><option value='840'  >United States of America</option><option value='858'  >Uruguay</option><option value='860'  >Uzbekistan</option><option value='548'  >Vanuatu</option><option value='336'  >Vatican City State</option><option value='862'  >Venezuela</option><option value='704'  >Viet nam</option><option value='850'  >Virgin Islands, U.S.</option><option value='887'  >Yemen</option><option value='894'  >Zambia</option><option value='716'  >Zimbabwe</option>                        </select>
                      </span></strong><br><div id="result_mostActiveCP" style="margin-top:5px; margin-bottom:3px"></div></td>
                      <td width="1" align="left" valign="top" class="arial_24bold"><span class="arial_14negra"><a href="#" ></a></span></td>
                    </tr>
                    
                  </table>
                    
                  </td>
                </tr>
                <tr>
                  <td width="451" height="13"><img name="nm_analysts_bg_r3_c1" src="images/nm_analysts_bg_r3_c1.jpg" width="451" height="13" border="0" id="nm_analysts_bg_r3_c1" alt="" /></td>
                </tr>
              </table>
	
            </div>
          <!-- END OF CIVIC PLATAFORM DIV -->
          <div align="left" id="nm_analysts">
              <table width="451" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="451" height="14"><img name="nm_analysts_bg_r1_c1" src="images/nm_analysts_bg_r1_c1.jpg" width="451" height="14" border="0" id="nm_analysts_bg_r1_c1" alt="" /></td>
                </tr>
                <tr>
                  <td height="197" valign="top" background="images/nm_analysts_bg_r2_c1.jpg" style="background-repeat:repeat-y"><table width="451" height="42" border="0" cellpadding="2" cellspacing="0">

                      <tr>
                        <td width="6" align="left" class="arial_24bold">&nbsp;</td>
                        <td width="432" align="left" valign="top" class="arial_24bold">The best NM analysts </td>
                      </tr>
                      
                      <tr>
                      <td align="left" class="arial_24bold">&nbsp;</td>
                      <td align="left" valign="top" ><strong><span class="arial_14gris">Select a country: </span> <span class="arial_14naranja" style="margin:0px">
                        <select name="id_country_bnma" id="id_country_bnma">
                          <option value='0'>-Country-</option><option value='4'  >Afghanistan</option><option value='8'  >Albania</option><option value='12'  >Algeria</option><option value='20'  >Andorra</option><option value='24'  >Angola</option><option value='28'  >Antigua y Barbuda</option><option value='32'  >Argentina</option><option value='51'  >Armenia</option><option value='36'  >Australia</option><option value='40'  >Austria</option><option value='31'  >Azerbaijan</option><option value='44'  >Bahamas</option><option value='48'  >Bahrain</option><option value='50'  >Bangladesh</option><option value='52'  >Barbados</option><option value='112'  >Belarus</option><option value='56'  >Belgium</option><option value='84'  >Belize</option><option value='204'  >Benin</option><option value='64'  >Bhutan</option><option value='68'  >Bolivia</option><option value='70'  >Bosnia and Herzegovina</option><option value='72'  >Botswana</option><option value='76'  >Brazil </option><option value='96'  >Brunéi</option><option value='100'  >Bulgaria</option><option value='854'  >Burkina Faso</option><option value='708'  >Burundi</option><option value='116'  >Cambodia</option><option value='120'  >Cameroon</option><option value='124'  >Canada</option><option value='132'  >Cape Verde</option><option value='140'  >Central African Republic</option><option value='148'  >Chad</option><option value='152'  >Chile</option><option value='156'  >China</option><option value='170'  >Colombia</option><option value='174'  >Comoros</option><option value='184'  >Cook Islands</option><option value='188'  >Costa Rica</option><option value='384'  >Côte d'Ivoire</option><option value='191'  >Croatia</option><option value='192'  >Cuba</option><option value='196'  >Cyprus</option><option value='203'  >Czech Republic</option><option value='208'  >Denmark</option><option value='262'  >Djibouti</option><option value='212'  >Dominica</option><option value='214'  >Dominican Republic</option><option value='218'  >Ecuador</option><option value='818'  >Egypt</option><option value='222'  >El Salvador</option><option value='232'  >Eritrea</option><option value='233'  >Estonia</option><option value='231'  >Ethiopia</option><option value='242'  >Fiji</option><option value='246'  >Finland</option><option value='250'  >France</option><option value='266'  >Gabon</option><option value='270'  >Gambia</option><option value='268'  >Georgia</option><option value='276'  >Germany</option><option value='288'  >Ghana</option><option value='300'  >Greece</option><option value='308'  >Grenada</option><option value='320'  >Guatemala</option><option value='324'  >Guinea</option><option value='624'  >Guinea-Bissau</option><option value='328'  >Guyana</option><option value='332'  >Haiti</option><option value='340'  >Honduras</option><option value='344'  >Hong Kong</option><option value='348'  >Hungary</option><option value='352'  >Iceland</option><option value='356'  >India</option><option value='360'  >Indonesia</option><option value='364'  >Iran</option><option value='368'  >Iraq</option><option value='372'  >Ireland</option><option value='376'  >Israel</option><option value='380'  >Italy</option><option value='388'  >Jamaica</option><option value='392'  >Japan</option><option value='400'  >Jordan</option><option value='398'  >Kazakhstan</option><option value='404'  >Kenya</option><option value='296'  >Kiribati</option><option value='414'  >Kuwait</option><option value='417'  >Kyrgyzstan</option><option value='418'  >Lao</option><option value='428'  >Latvia</option><option value='422'  >Lebanon</option><option value='426'  >Lesotho</option><option value='430'  >Liberia</option><option value='434'  >Libya</option><option value='438'  >Liechtenstein</option><option value='440'  >Lithuania</option><option value='442'  >Luxembourg</option><option value='807'  >Macedonia</option><option value='450'  >Madagascar</option><option value='454'  >Malawi</option><option value='458'  >Malaysia</option><option value='462'  >Maldives</option><option value='466'  >Mali</option><option value='470'  >Malta</option><option value='584'  >Marshall Islands</option><option value='478'  >Mauritania</option><option value='480'  >Mauritius</option><option value='484'  >Mexico</option><option value='498'  >Moldova</option><option value='492'  >Monaco</option><option value='496'  >Mongolia</option><option value='499'  >Montenegro</option><option value='504'  >Morocco</option><option value='508'  >Mozambique</option><option value='104'  >Myanmar</option><option value='520'  >Nauru</option><option value='524'  >Nepal</option><option value='528'  >Netherlands</option><option value='554'  >New Zealand</option><option value='558'  >Nicaragua</option><option value='562'  >Niger</option><option value='566'  >Nigeria</option><option value='408'  >North Korea</option><option value='578'  >Norway</option><option value='512'  >Oman</option><option value='586'  >Pakistan</option><option value='585'  >Palau</option><option value='591'  >Panama</option><option value='598'  >Papua New Guinea</option><option value='600'  >Paraguay</option><option value='604'  >Peru</option><option value='608'  >Philippines</option><option value='616'  >Poland</option><option value='620'  >Portugal</option><option value='630'  >Puerto Rico</option><option value='634'  >Qatar</option><option value='178'  >Republic of the Congo</option><option value='638'  >Reunion</option><option value='642'  >Romania</option><option value='643'  >Russia</option><option value='646'  >Rwanda</option><option value='662'  >Saint Lucia</option><option value='882'  >Samoa</option><option value='16'  >Samoa</option><option value='674'  >San Marino</option><option value='678'  >Sao Tome and Principe</option><option value='682'  >Saudi Arabia</option><option value='686'  >Senegal</option><option value='688'  >Serbia</option><option value='694'  >Sierra Leone</option><option value='702'  >Singapore</option><option value='703'  >Slovakia</option><option value='705'  >Slovenia</option><option value='90'  >Solomon Islands</option><option value='706'  >Somalia</option><option value='710'  >South Africa</option><option value='410'  >South Korea</option><option value='724'  >Spain</option><option value='144'  >Sri Lanka</option><option value='736'  >Sudan</option><option value='740'  >Suriname</option><option value='748'  >Swaziland</option><option value='752'  >Sweden</option><option value='756'  >Switzerland</option><option value='760'  >Syria</option><option value='762'  >Tajikistan</option><option value='764'  >Thailand</option><option value='626'  >Timor-Leste</option><option value='768'  >Togo</option><option value='776'  >Tonga</option><option value='780'  >Trinidad and Tobago</option><option value='788'  >Tunisia</option><option value='792'  >Turkey</option><option value='795'  >Turkmenistan</option><option value='798'  >Tuvalu</option><option value='800'  >Uganda</option><option value='804'  >Ukraine </option><option value='784'  >United Arab Emirates</option><option value='826'  >United Kingdom</option><option value='834'  >United Republic of Tanzania</option><option value='840'  >United States of America</option><option value='858'  >Uruguay</option><option value='860'  >Uzbekistan</option><option value='548'  >Vanuatu</option><option value='336'  >Vatican City State</option><option value='862'  >Venezuela</option><option value='704'  >Viet nam</option><option value='850'  >Virgin Islands, U.S.</option><option value='887'  >Yemen</option><option value='894'  >Zambia</option><option value='716'  >Zimbabwe</option>                        </select>
                      </span></strong><br><div id="result_bestNMAnalysts" style="margin-top:10px; margin-bottom:3px;"></div></td>
                      <td width="1" align="left" valign="top" class="arial_24bold"><span class="arial_14negra"><a href="#" ></a></span></td>
                    </tr>
                      
                    </table>          </td>
                </tr>
                <tr>
                  <td width="451" height="13"><img name="nm_analysts_bg_r3_c1" src="images/nm_analysts_bg_r3_c1.jpg" width="451" height="13" border="0" id="nm_analysts_bg_r3_c1" alt="" /></td>
                </tr>
              </table>
            </div>
          <!-- BEGIN OF TOP 5 COUNTRIES-->
          <br>
          <div align="left" id="top5countries">
              <table width="451" height="49" border="0" cellpadding="2" cellspacing="0">
                <tr>
                  <td width="6" height="14" class="arial_12"></td>
                  <td width="437" class="arial_12"></td>
                </tr>
                <tr>
                  <td align="left" class="arial_24bold">&nbsp;</td>
                  <td align="left" valign="top" class="arial_24bold">Top 5 most participative countries </td>
                </tr>
              </table>
              <br>
              <table width="431" border="0" align="center" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="304">                      <table border="0" cellpadding="0" cellspacing="0" width="297">
                        <tr>
                          <td width="13" height="24">&nbsp;</td>
                          <td width="31" align="center"><img src="images/flags/United_States.png" width="20" height="14"></td>
                          <td width="253" class="arial_14naranja"><strong>&nbsp;<a href="?act=searchanalysis&newspaper_country=840">United States of America </a> <span class="arial_14gris">with</span> </strong><span class="arial_14roja"><strong>1</strong></span><strong> <span class="arial_14gris">analyses </span></strong></td>
                        </tr>
                      </table>
                    </td>
                  <td width="127"><a href="#" ><img border="0" src="images/banner1_23.jpg" width="118" height="86"></a></td>
                </tr>
              </table>
            </div>
          <!-- END OF TOP 5 COUNTRIES--></td>
        <td width="645" align="left" valign="top"><div id="find_article">
            <table width="583" height="44" border="0" cellpadding="2" cellspacing="0">
              <tr>
                <td width="17" height="9" class="arial_12"></td>
                <td width="558" class="arial_12"></td>
              </tr>
              <tr>
                <td align="left" class="arial_24bold">&nbsp;</td>
                <td align="left" class="arial_24bold_naranja"><div align="left" style="width:300px; float:left">Find article analysis</div>
                  <div align="right" style="margin-right:20px"><a href="#" ><img border="0" src="images/bannersin.jpg" width="89" height="33"></a></div></td>
              </tr>
            </table>
          <script src="js/get_newpapers_home.js" type="text/javascript"></script>
            
            <input type="hidden" name="from_Home" id="from_Home" value="true">
            <form id="form_search_analyses" name="form_search_analyses" method="post" action="?act=searchanalysis">
              <table width="581" height="100" border="0" cellpadding="2" cellspacing="0">
                <tr>
                  <td width="18" height="32">&nbsp;</td>
                  <td width="495" class="arial_14naranja" align="left"><strong><span class="arial_14gris">Filter by country, newspaper and text as you want: </span> </strong></td>
                </tr>
                <tr>
                  <td height="34">&nbsp;</td>
                  <td align="left" valign="middle"><p class="arial_14naranja" style="margin:0px"><span class="arial_14naranja" style="margin:0px">
                      <select name="newspaper_country" id="newspaper_country">
                        <option value='0'>-Country-</option><option value='4'  >Afghanistan</option><option value='8'  >Albania</option><option value='12'  >Algeria</option><option value='20'  >Andorra</option><option value='24'  >Angola</option><option value='28'  >Antigua y Barbuda</option><option value='32'  >Argentina</option><option value='51'  >Armenia</option><option value='36'  >Australia</option><option value='40'  >Austria</option><option value='31'  >Azerbaijan</option><option value='44'  >Bahamas</option><option value='48'  >Bahrain</option><option value='50'  >Bangladesh</option><option value='52'  >Barbados</option><option value='112'  >Belarus</option><option value='56'  >Belgium</option><option value='84'  >Belize</option><option value='204'  >Benin</option><option value='64'  >Bhutan</option><option value='68'  >Bolivia</option><option value='70'  >Bosnia and Herzegovina</option><option value='72'  >Botswana</option><option value='76'  >Brazil </option><option value='96'  >Brunéi</option><option value='100'  >Bulgaria</option><option value='854'  >Burkina Faso</option><option value='708'  >Burundi</option><option value='116'  >Cambodia</option><option value='120'  >Cameroon</option><option value='124'  >Canada</option><option value='132'  >Cape Verde</option><option value='140'  >Central African Republic</option><option value='148'  >Chad</option><option value='152'  >Chile</option><option value='156'  >China</option><option value='170'  >Colombia</option><option value='174'  >Comoros</option><option value='184'  >Cook Islands</option><option value='188'  >Costa Rica</option><option value='384'  >Côte d'Ivoire</option><option value='191'  >Croatia</option><option value='192'  >Cuba</option><option value='196'  >Cyprus</option><option value='203'  >Czech Republic</option><option value='208'  >Denmark</option><option value='262'  >Djibouti</option><option value='212'  >Dominica</option><option value='214'  >Dominican Republic</option><option value='218'  >Ecuador</option><option value='818'  >Egypt</option><option value='222'  >El Salvador</option><option value='232'  >Eritrea</option><option value='233'  >Estonia</option><option value='231'  >Ethiopia</option><option value='242'  >Fiji</option><option value='246'  >Finland</option><option value='250'  >France</option><option value='266'  >Gabon</option><option value='270'  >Gambia</option><option value='268'  >Georgia</option><option value='276'  >Germany</option><option value='288'  >Ghana</option><option value='300'  >Greece</option><option value='308'  >Grenada</option><option value='320'  >Guatemala</option><option value='324'  >Guinea</option><option value='624'  >Guinea-Bissau</option><option value='328'  >Guyana</option><option value='332'  >Haiti</option><option value='340'  >Honduras</option><option value='344'  >Hong Kong</option><option value='348'  >Hungary</option><option value='352'  >Iceland</option><option value='356'  >India</option><option value='360'  >Indonesia</option><option value='364'  >Iran</option><option value='368'  >Iraq</option><option value='372'  >Ireland</option><option value='376'  >Israel</option><option value='380'  >Italy</option><option value='388'  >Jamaica</option><option value='392'  >Japan</option><option value='400'  >Jordan</option><option value='398'  >Kazakhstan</option><option value='404'  >Kenya</option><option value='296'  >Kiribati</option><option value='414'  >Kuwait</option><option value='417'  >Kyrgyzstan</option><option value='418'  >Lao</option><option value='428'  >Latvia</option><option value='422'  >Lebanon</option><option value='426'  >Lesotho</option><option value='430'  >Liberia</option><option value='434'  >Libya</option><option value='438'  >Liechtenstein</option><option value='440'  >Lithuania</option><option value='442'  >Luxembourg</option><option value='807'  >Macedonia</option><option value='450'  >Madagascar</option><option value='454'  >Malawi</option><option value='458'  >Malaysia</option><option value='462'  >Maldives</option><option value='466'  >Mali</option><option value='470'  >Malta</option><option value='584'  >Marshall Islands</option><option value='478'  >Mauritania</option><option value='480'  >Mauritius</option><option value='484'  >Mexico</option><option value='498'  >Moldova</option><option value='492'  >Monaco</option><option value='496'  >Mongolia</option><option value='499'  >Montenegro</option><option value='504'  >Morocco</option><option value='508'  >Mozambique</option><option value='104'  >Myanmar</option><option value='520'  >Nauru</option><option value='524'  >Nepal</option><option value='528'  >Netherlands</option><option value='554'  >New Zealand</option><option value='558'  >Nicaragua</option><option value='562'  >Niger</option><option value='566'  >Nigeria</option><option value='408'  >North Korea</option><option value='578'  >Norway</option><option value='512'  >Oman</option><option value='586'  >Pakistan</option><option value='585'  >Palau</option><option value='591'  >Panama</option><option value='598'  >Papua New Guinea</option><option value='600'  >Paraguay</option><option value='604'  >Peru</option><option value='608'  >Philippines</option><option value='616'  >Poland</option><option value='620'  >Portugal</option><option value='630'  >Puerto Rico</option><option value='634'  >Qatar</option><option value='178'  >Republic of the Congo</option><option value='638'  >Reunion</option><option value='642'  >Romania</option><option value='643'  >Russia</option><option value='646'  >Rwanda</option><option value='662'  >Saint Lucia</option><option value='882'  >Samoa</option><option value='16'  >Samoa</option><option value='674'  >San Marino</option><option value='678'  >Sao Tome and Principe</option><option value='682'  >Saudi Arabia</option><option value='686'  >Senegal</option><option value='688'  >Serbia</option><option value='694'  >Sierra Leone</option><option value='702'  >Singapore</option><option value='703'  >Slovakia</option><option value='705'  >Slovenia</option><option value='90'  >Solomon Islands</option><option value='706'  >Somalia</option><option value='710'  >South Africa</option><option value='410'  >South Korea</option><option value='724'  >Spain</option><option value='144'  >Sri Lanka</option><option value='736'  >Sudan</option><option value='740'  >Suriname</option><option value='748'  >Swaziland</option><option value='752'  >Sweden</option><option value='756'  >Switzerland</option><option value='760'  >Syria</option><option value='762'  >Tajikistan</option><option value='764'  >Thailand</option><option value='626'  >Timor-Leste</option><option value='768'  >Togo</option><option value='776'  >Tonga</option><option value='780'  >Trinidad and Tobago</option><option value='788'  >Tunisia</option><option value='792'  >Turkey</option><option value='795'  >Turkmenistan</option><option value='798'  >Tuvalu</option><option value='800'  >Uganda</option><option value='804'  >Ukraine </option><option value='784'  >United Arab Emirates</option><option value='826'  >United Kingdom</option><option value='834'  >United Republic of Tanzania</option><option value='840'  >United States of America</option><option value='858'  >Uruguay</option><option value='860'  >Uzbekistan</option><option value='548'  >Vanuatu</option><option value='336'  >Vatican City State</option><option value='862'  >Venezuela</option><option value='704'  >Viet nam</option><option value='850'  >Virgin Islands, U.S.</option><option value='887'  >Yemen</option><option value='894'  >Zambia</option><option value='716'  >Zimbabwe</option>                      </select>
                      </span>&nbsp;<span class="arial_14naranja" style="margin:0px">
                      <select name="newspaper_id" id="newspaper_id"  >
                        <option value="not_list">ALL NEWSPAPERS</option>
                                              </select>
                  </span></p></td>
                </tr>
                <tr>
                  <td>&nbsp;</td>
                  <td align="left" valign="top" class="arial_14naranja"><strong class="arial_14gris">Filter text</strong>
                      <input name="texto" type="text" id="texto" value=""  size="40">
                      <input name="btSearch_" type="button" class="btn_find" id="btSearch_" value="Find" onClick="validate_search_analyses()"></td>
                </tr>
                <tr>
                  <td colspan="2">&nbsp;</td>
                </tr>
                <tr>
                  <td colspan="2">&nbsp;</td>
                </tr>
              </table>
            </form>
        </div>
            <br />
            <div id="find_civic">
              <table width="583" height="42" border="0" cellpadding="2" cellspacing="0">
                <tr>
                  <td width="17" height="9" class="arial_12"></td>
                  <td width="535" class="arial_12"></td>
                </tr>
                <tr>
                  <td height="33" align="left" class="arial_24bold">&nbsp;</td>
                  <td align="left" class="arial_24bold_naranja">Find civic platforms mobilized around news </td>
                </tr>
              </table>
                            <form id="form_find_cp" name="form_find_cp" method="post" action="?act=searchCivicPlatforms">
                <input type="hidden" name="from_Home" id="from_Home" value="true">
                <table width="581" height="51" border="0" cellpadding="2" cellspacing="0">
                  <tr>
                    <td width="17" height="23">&nbsp;</td>
                    <td width="496" align="left" class="arial_14naranja"><strong><span class="arial_14gris">Choose a country and a subject : </span> </strong></td>
                  </tr>
                  <tr>
                    <td>&nbsp;</td>
                    <td align="left" valign="middle"><p class="arial_14naranja" style="margin:0px"><span class="arial_14naranja" style="margin:0px">
                        <select name="id_country_cp" id="id_country_cp">
                          <option value='0'>-Country-</option><option value='4'  >Afghanistan</option><option value='8'  >Albania</option><option value='12'  >Algeria</option><option value='20'  >Andorra</option><option value='24'  >Angola</option><option value='28'  >Antigua y Barbuda</option><option value='32'  >Argentina</option><option value='51'  >Armenia</option><option value='36'  >Australia</option><option value='40'  >Austria</option><option value='31'  >Azerbaijan</option><option value='44'  >Bahamas</option><option value='48'  >Bahrain</option><option value='50'  >Bangladesh</option><option value='52'  >Barbados</option><option value='112'  >Belarus</option><option value='56'  >Belgium</option><option value='84'  >Belize</option><option value='204'  >Benin</option><option value='64'  >Bhutan</option><option value='68'  >Bolivia</option><option value='70'  >Bosnia and Herzegovina</option><option value='72'  >Botswana</option><option value='76'  >Brazil </option><option value='96'  >Brunéi</option><option value='100'  >Bulgaria</option><option value='854'  >Burkina Faso</option><option value='708'  >Burundi</option><option value='116'  >Cambodia</option><option value='120'  >Cameroon</option><option value='124'  >Canada</option><option value='132'  >Cape Verde</option><option value='140'  >Central African Republic</option><option value='148'  >Chad</option><option value='152'  >Chile</option><option value='156'  >China</option><option value='170'  >Colombia</option><option value='174'  >Comoros</option><option value='184'  >Cook Islands</option><option value='188'  >Costa Rica</option><option value='384'  >Côte d'Ivoire</option><option value='191'  >Croatia</option><option value='192'  >Cuba</option><option value='196'  >Cyprus</option><option value='203'  >Czech Republic</option><option value='208'  >Denmark</option><option value='262'  >Djibouti</option><option value='212'  >Dominica</option><option value='214'  >Dominican Republic</option><option value='218'  >Ecuador</option><option value='818'  >Egypt</option><option value='222'  >El Salvador</option><option value='232'  >Eritrea</option><option value='233'  >Estonia</option><option value='231'  >Ethiopia</option><option value='242'  >Fiji</option><option value='246'  >Finland</option><option value='250'  >France</option><option value='266'  >Gabon</option><option value='270'  >Gambia</option><option value='268'  >Georgia</option><option value='276'  >Germany</option><option value='288'  >Ghana</option><option value='300'  >Greece</option><option value='308'  >Grenada</option><option value='320'  >Guatemala</option><option value='324'  >Guinea</option><option value='624'  >Guinea-Bissau</option><option value='328'  >Guyana</option><option value='332'  >Haiti</option><option value='340'  >Honduras</option><option value='344'  >Hong Kong</option><option value='348'  >Hungary</option><option value='352'  >Iceland</option><option value='356'  >India</option><option value='360'  >Indonesia</option><option value='364'  >Iran</option><option value='368'  >Iraq</option><option value='372'  >Ireland</option><option value='376'  >Israel</option><option value='380'  >Italy</option><option value='388'  >Jamaica</option><option value='392'  >Japan</option><option value='400'  >Jordan</option><option value='398'  >Kazakhstan</option><option value='404'  >Kenya</option><option value='296'  >Kiribati</option><option value='414'  >Kuwait</option><option value='417'  >Kyrgyzstan</option><option value='418'  >Lao</option><option value='428'  >Latvia</option><option value='422'  >Lebanon</option><option value='426'  >Lesotho</option><option value='430'  >Liberia</option><option value='434'  >Libya</option><option value='438'  >Liechtenstein</option><option value='440'  >Lithuania</option><option value='442'  >Luxembourg</option><option value='807'  >Macedonia</option><option value='450'  >Madagascar</option><option value='454'  >Malawi</option><option value='458'  >Malaysia</option><option value='462'  >Maldives</option><option value='466'  >Mali</option><option value='470'  >Malta</option><option value='584'  >Marshall Islands</option><option value='478'  >Mauritania</option><option value='480'  >Mauritius</option><option value='484'  >Mexico</option><option value='498'  >Moldova</option><option value='492'  >Monaco</option><option value='496'  >Mongolia</option><option value='499'  >Montenegro</option><option value='504'  >Morocco</option><option value='508'  >Mozambique</option><option value='104'  >Myanmar</option><option value='520'  >Nauru</option><option value='524'  >Nepal</option><option value='528'  >Netherlands</option><option value='554'  >New Zealand</option><option value='558'  >Nicaragua</option><option value='562'  >Niger</option><option value='566'  >Nigeria</option><option value='408'  >North Korea</option><option value='578'  >Norway</option><option value='512'  >Oman</option><option value='586'  >Pakistan</option><option value='585'  >Palau</option><option value='591'  >Panama</option><option value='598'  >Papua New Guinea</option><option value='600'  >Paraguay</option><option value='604'  >Peru</option><option value='608'  >Philippines</option><option value='616'  >Poland</option><option value='620'  >Portugal</option><option value='630'  >Puerto Rico</option><option value='634'  >Qatar</option><option value='178'  >Republic of the Congo</option><option value='638'  >Reunion</option><option value='642'  >Romania</option><option value='643'  >Russia</option><option value='646'  >Rwanda</option><option value='662'  >Saint Lucia</option><option value='882'  >Samoa</option><option value='16'  >Samoa</option><option value='674'  >San Marino</option><option value='678'  >Sao Tome and Principe</option><option value='682'  >Saudi Arabia</option><option value='686'  >Senegal</option><option value='688'  >Serbia</option><option value='694'  >Sierra Leone</option><option value='702'  >Singapore</option><option value='703'  >Slovakia</option><option value='705'  >Slovenia</option><option value='90'  >Solomon Islands</option><option value='706'  >Somalia</option><option value='710'  >South Africa</option><option value='410'  >South Korea</option><option value='724'  >Spain</option><option value='144'  >Sri Lanka</option><option value='736'  >Sudan</option><option value='740'  >Suriname</option><option value='748'  >Swaziland</option><option value='752'  >Sweden</option><option value='756'  >Switzerland</option><option value='760'  >Syria</option><option value='762'  >Tajikistan</option><option value='764'  >Thailand</option><option value='626'  >Timor-Leste</option><option value='768'  >Togo</option><option value='776'  >Tonga</option><option value='780'  >Trinidad and Tobago</option><option value='788'  >Tunisia</option><option value='792'  >Turkey</option><option value='795'  >Turkmenistan</option><option value='798'  >Tuvalu</option><option value='800'  >Uganda</option><option value='804'  >Ukraine </option><option value='784'  >United Arab Emirates</option><option value='826'  >United Kingdom</option><option value='834'  >United Republic of Tanzania</option><option value='840'  >United States of America</option><option value='858'  >Uruguay</option><option value='860'  >Uzbekistan</option><option value='548'  >Vanuatu</option><option value='336'  >Vatican City State</option><option value='862'  >Venezuela</option><option value='704'  >Viet nam</option><option value='850'  >Virgin Islands, U.S.</option><option value='887'  >Yemen</option><option value='894'  >Zambia</option><option value='716'  >Zimbabwe</option>                        </select>
                        </span>&nbsp;<span class="arial_14naranja" style="margin:0px">
                        <select name="id_group_category" class="select" id="id_group_category">
                          <option value='0'>ALL</option><option value="1">Childhood</option><option value="2">Human Rights</option><option value="3">Handicapped</option><option value="4">Education</option><option value="5">Entrepreneurship</option><option value="6">Entertainment</option><option value="7">Family</option><option value="8">Gender Equity</option><option value="9">Inmigration</option><option value="10">Youth</option><option value="11">Freedom of Speech</option><option value="12">Environment</option><option value="13">Media</option><option value="14">Minorities</option><option value="15">Other</option><option value="16">Politics</option><option value="17">Housing</option><option value="18">Religion</option><option value="19">Health</option><option value="20">Solidarity</option><option value="21">Work</option>                        </select>
                        <select name="id_group_coverage" class="select" id="id_group_coverage">
                          <option value='0'>ALL</option><option value='1'  >International</option><option value='2'  >National</option><option value='3'  >Regional</option><option value='4'  >Local</option>                        </select>
                        </span><span class="arial_14naranja" style="margin:0px">
                        <input name="btSearch" type="button" class="btn_find" id="btSearch" value="Find" onClick="validate_search_cp()">
                    </span></p></td>
                  </tr>
                </table>
              </form>

            </div>
          <br />
            <!-- BEGIN OF MOST COMMENTED DIV -->
            <div align="left" id="most_commented_newspaper">
              <table width="589" height="75" border="0" cellpadding="2" cellspacing="0">
                <tr>
                  <td width="8" height="9" class="arial_12"></td>
                  <td width="556" class="arial_12"></td>
                  <td width="13" class="arial_12"></td>
                </tr>
                <tr>
                  <td align="left" class="arial_24bold">&nbsp;</td>
                  <td align="left" valign="top" class="arial_24bold">Most commented newspapers </td>
                  <td align="left" valign="top" class="arial_24bold">&nbsp;</td>
                </tr>
                <tr>
                  <td align="left" class="arial_24bold">&nbsp;</td>
                  <td align="left" valign="top" class="arial_24bold"><strong><span class="arial_14gris">Select a country: </span> <span class="arial_14naranja" style="margin:0px">
                    <select name="id_country_mcn" id="id_country_mcn">
                      <option value='0'>-Country-</option><option value='4'  >Afghanistan</option><option value='8'  >Albania</option><option value='12'  >Algeria</option><option value='20'  >Andorra</option><option value='24'  >Angola</option><option value='28'  >Antigua y Barbuda</option><option value='32'  >Argentina</option><option value='51'  >Armenia</option><option value='36'  >Australia</option><option value='40'  >Austria</option><option value='31'  >Azerbaijan</option><option value='44'  >Bahamas</option><option value='48'  >Bahrain</option><option value='50'  >Bangladesh</option><option value='52'  >Barbados</option><option value='112'  >Belarus</option><option value='56'  >Belgium</option><option value='84'  >Belize</option><option value='204'  >Benin</option><option value='64'  >Bhutan</option><option value='68'  >Bolivia</option><option value='70'  >Bosnia and Herzegovina</option><option value='72'  >Botswana</option><option value='76'  >Brazil </option><option value='96'  >Brunéi</option><option value='100'  >Bulgaria</option><option value='854'  >Burkina Faso</option><option value='708'  >Burundi</option><option value='116'  >Cambodia</option><option value='120'  >Cameroon</option><option value='124'  >Canada</option><option value='132'  >Cape Verde</option><option value='140'  >Central African Republic</option><option value='148'  >Chad</option><option value='152'  >Chile</option><option value='156'  >China</option><option value='170'  >Colombia</option><option value='174'  >Comoros</option><option value='184'  >Cook Islands</option><option value='188'  >Costa Rica</option><option value='384'  >Côte d'Ivoire</option><option value='191'  >Croatia</option><option value='192'  >Cuba</option><option value='196'  >Cyprus</option><option value='203'  >Czech Republic</option><option value='208'  >Denmark</option><option value='262'  >Djibouti</option><option value='212'  >Dominica</option><option value='214'  >Dominican Republic</option><option value='218'  >Ecuador</option><option value='818'  >Egypt</option><option value='222'  >El Salvador</option><option value='232'  >Eritrea</option><option value='233'  >Estonia</option><option value='231'  >Ethiopia</option><option value='242'  >Fiji</option><option value='246'  >Finland</option><option value='250'  >France</option><option value='266'  >Gabon</option><option value='270'  >Gambia</option><option value='268'  >Georgia</option><option value='276'  >Germany</option><option value='288'  >Ghana</option><option value='300'  >Greece</option><option value='308'  >Grenada</option><option value='320'  >Guatemala</option><option value='324'  >Guinea</option><option value='624'  >Guinea-Bissau</option><option value='328'  >Guyana</option><option value='332'  >Haiti</option><option value='340'  >Honduras</option><option value='344'  >Hong Kong</option><option value='348'  >Hungary</option><option value='352'  >Iceland</option><option value='356'  >India</option><option value='360'  >Indonesia</option><option value='364'  >Iran</option><option value='368'  >Iraq</option><option value='372'  >Ireland</option><option value='376'  >Israel</option><option value='380'  >Italy</option><option value='388'  >Jamaica</option><option value='392'  >Japan</option><option value='400'  >Jordan</option><option value='398'  >Kazakhstan</option><option value='404'  >Kenya</option><option value='296'  >Kiribati</option><option value='414'  >Kuwait</option><option value='417'  >Kyrgyzstan</option><option value='418'  >Lao</option><option value='428'  >Latvia</option><option value='422'  >Lebanon</option><option value='426'  >Lesotho</option><option value='430'  >Liberia</option><option value='434'  >Libya</option><option value='438'  >Liechtenstein</option><option value='440'  >Lithuania</option><option value='442'  >Luxembourg</option><option value='807'  >Macedonia</option><option value='450'  >Madagascar</option><option value='454'  >Malawi</option><option value='458'  >Malaysia</option><option value='462'  >Maldives</option><option value='466'  >Mali</option><option value='470'  >Malta</option><option value='584'  >Marshall Islands</option><option value='478'  >Mauritania</option><option value='480'  >Mauritius</option><option value='484'  >Mexico</option><option value='498'  >Moldova</option><option value='492'  >Monaco</option><option value='496'  >Mongolia</option><option value='499'  >Montenegro</option><option value='504'  >Morocco</option><option value='508'  >Mozambique</option><option value='104'  >Myanmar</option><option value='520'  >Nauru</option><option value='524'  >Nepal</option><option value='528'  >Netherlands</option><option value='554'  >New Zealand</option><option value='558'  >Nicaragua</option><option value='562'  >Niger</option><option value='566'  >Nigeria</option><option value='408'  >North Korea</option><option value='578'  >Norway</option><option value='512'  >Oman</option><option value='586'  >Pakistan</option><option value='585'  >Palau</option><option value='591'  >Panama</option><option value='598'  >Papua New Guinea</option><option value='600'  >Paraguay</option><option value='604'  >Peru</option><option value='608'  >Philippines</option><option value='616'  >Poland</option><option value='620'  >Portugal</option><option value='630'  >Puerto Rico</option><option value='634'  >Qatar</option><option value='178'  >Republic of the Congo</option><option value='638'  >Reunion</option><option value='642'  >Romania</option><option value='643'  >Russia</option><option value='646'  >Rwanda</option><option value='662'  >Saint Lucia</option><option value='882'  >Samoa</option><option value='16'  >Samoa</option><option value='674'  >San Marino</option><option value='678'  >Sao Tome and Principe</option><option value='682'  >Saudi Arabia</option><option value='686'  >Senegal</option><option value='688'  >Serbia</option><option value='694'  >Sierra Leone</option><option value='702'  >Singapore</option><option value='703'  >Slovakia</option><option value='705'  >Slovenia</option><option value='90'  >Solomon Islands</option><option value='706'  >Somalia</option><option value='710'  >South Africa</option><option value='410'  >South Korea</option><option value='724'  >Spain</option><option value='144'  >Sri Lanka</option><option value='736'  >Sudan</option><option value='740'  >Suriname</option><option value='748'  >Swaziland</option><option value='752'  >Sweden</option><option value='756'  >Switzerland</option><option value='760'  >Syria</option><option value='762'  >Tajikistan</option><option value='764'  >Thailand</option><option value='626'  >Timor-Leste</option><option value='768'  >Togo</option><option value='776'  >Tonga</option><option value='780'  >Trinidad and Tobago</option><option value='788'  >Tunisia</option><option value='792'  >Turkey</option><option value='795'  >Turkmenistan</option><option value='798'  >Tuvalu</option><option value='800'  >Uganda</option><option value='804'  >Ukraine </option><option value='784'  >United Arab Emirates</option><option value='826'  >United Kingdom</option><option value='834'  >United Republic of Tanzania</option><option value='840'  >United States of America</option><option value='858'  >Uruguay</option><option value='860'  >Uzbekistan</option><option value='548'  >Vanuatu</option><option value='336'  >Vatican City State</option><option value='862'  >Venezuela</option><option value='704'  >Viet nam</option><option value='850'  >Virgin Islands, U.S.</option><option value='887'  >Yemen</option><option value='894'  >Zambia</option><option value='716'  >Zimbabwe</option>                    </select>
                  </span></strong><br><div id="result_mostCommentedNewspapers" style="margin-top:5px; margin-bottom:3px"></div></td>
                  <td align="left" valign="top" class="arial_24bold"><span class="arial_14negra"><a href="#" ></a></span></td>
                </tr>
              </table>              
            </div>
          <!-- END OF MOST COMMENTED DIV -->
            <!-- BEING OF RATED ANALYSIS -->
                        <br>
            <div align="left" id="rated_analysis">
              <table border="0" cellpadding="0" cellspacing="0" width="591">

                <tr>
                  <td><img name="rated_analysis_r1_c1" src="images/rated_analysis_r1_c1.jpg" width="591" height="27" border="0" id="rated_analysis_r1_c1" alt="" /></td>
                </tr>
                <tr>
                  <td height="160" valign="top" background="images/rated_analysis_r2_c1.jpg" style="background-repeat:repeat-y"><table width="591" height="45" border="0" cellpadding="2" cellspacing="0">
                      <tr>
                        <td width="17" height="10" class="arial_12"></td>
                        <td width="566" class="arial_12"></td>
                      </tr>
                      <tr>
                        <td align="left" class="arial_24bold">&nbsp;</td>
                        <td align="left" valign="top" class="arial_24bold">The most and least agreed with analyses</td>
                      </tr>
                    </table>
                      <table width="592" height="52" border="0" cellpadding="3" cellspacing="0">





                        <tr>
                          <td width="8" height="52">&nbsp;</td>
                          <td width="472" align="left" valign="middle" class="arial_14naranja"><table width="565" height="64" border="0" cellpadding="0" cellspacing="0">
                              <tr>
                                <td width="70" rowspan="3" align="left" class="arial_14naranja"><strong><img src="images/responsability.jpg" border="0"></strong></td>
                                <td width="433" height="28" class="arial_14naranja"><strong class="arial_18roja">Responsibility</strong></td>
                                <td width="62" class="arial_14naranja">&nbsp;</td>
                              </tr>
                              <tr>
                                <td class="arial_14naranja"><strong><a href="?act=showAnalysis&id_article=&id_user=&id_analysis=" title="">   ...</a></strong></a> <span class="arial_14gris"><strong>, </strong></span></td>
                                <td class="arial_14naranja"><strong><img src="images/fingerh.jpg" width="15" height="16"><span class="arial_14verde"> </span></strong></td>
                              </tr>
                              <tr>
                                <td class="arial_14naranja"><strong><a href="?act=showAnalysis&id_article=&id_user=&id_analysis=" title="">   ... </a></strong></a> <span class="arial_14gris"><strong>, </strong></span></td>
                                <td class="arial_14naranja"><strong><img src="images/finger_badh.jpg" width="15" height="16"> <span class="arial_14roja"></span></strong></td>
                              </tr>
                            </table>
                          <a href="#"></td>
                        </tr>
                      </table>
                    <table width="590" height="17" border="0" cellpadding="3" cellspacing="0">
                        <tr>
                          <td width="17" height="17"></td>
                          <td width="561" align="left" class="arial_18roja"><hr align="center" width="100%" size="1" noshade></td>
                        </tr>
                      </table>
                    <table width="592" height="52" border="0" cellpadding="3" cellspacing="0">
                        <tr>
                          <td width="9" height="52">&nbsp;</td>
                          <td width="571" align="left" valign="middle" class="arial_14naranja"><table width="569" height="64" border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="70" rowspan="3" align="left" class="arial_14naranja"><strong><img src="images/accuracy.jpg" border="0"></strong></td>
                              <td width="431" height="28" class="arial_14naranja"><strong class="arial_18roja">Accuracy</strong></td>
                              <td width="68" class="arial_14naranja">&nbsp;</td>
                            </tr>
                            <tr>
                              <td class="arial_14naranja"><strong><a href="?act=showAnalysis&id_article=&id_user=&id_analysis=" title="">   ... </a></strong><span class="arial_14gris"><strong>, </strong></span></td>
                              <td class="arial_14naranja"><strong><img src="images/fingerh.jpg" width="15" height="16"> <span class="arial_14verde"></span></strong></td>
                            </tr>
                            <tr>
                              <td class="arial_14naranja"><strong><a href="?act=showAnalysis&id_article=&id_user=&id_analysis=" title="">   ... </a></strong><span class="arial_14gris"><strong>, </strong></span></td>
                              <td class="arial_14naranja"><strong><img src="images/finger_badh.jpg" width="15" height="16"> <span class="arial_14roja"></span></strong></td>
                            </tr>
                          </table>
                          <a href="#"></td>
                        </tr>
                      </table>
                    <table width="589" height="17" border="0" cellpadding="3" cellspacing="0">
                        <tr>
                          <td width="18" height="17"></td>
                          <td width="538" align="left" class="arial_18roja"><hr align="center" width="100%" size="1" noshade></td>
                        </tr>
                      </table>
                    <table width="592" height="52" border="0" cellpadding="3" cellspacing="0">
                      <tr>
                        <td width="8" height="52">&nbsp;</td>
                        <td width="472" align="left" valign="middle" class="arial_14naranja"><table width="565" height="64" border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="70" rowspan="3" align="left" class="arial_14naranja"><strong><img src="images/integrity.jpg" border="0"></strong></td>
                              <td width="433" height="28" class="arial_14naranja"><strong class="arial_18roja">Integrity</strong></td>
                              <td width="62" class="arial_14naranja">&nbsp;</td>
                            </tr>


                            <tr>
                              <td class="arial_14naranja"><strong><a href="?act=showAnalysis&id_article=&id_user=&id_analysis=" title="">   ... </a></strong><span class="arial_14gris"><strong>, </strong></span></td>
                              <td class="arial_14naranja"><strong><img src="images/fingerh.jpg" width="15" height="16"> <span class="arial_14verde"></span></strong></td>
                            </tr>
                            <tr>
                              <td class="arial_14naranja"><strong><a href="?act=showAnalysis&id_article=&id_user=&id_analysis=" title="">   ... </a></strong><span class="arial_14gris"><strong>, </strong></span></td>
                              <td class="arial_14naranja"><strong><img src="images/finger_badh.jpg" width="15" height="16"> <span class="arial_14roja"></span></strong></td>
                            </tr>
                          </table>
                            <a href="#"></td>
                      </tr>
                    </table>
                    <table width="588" height="17" border="0" cellpadding="3" cellspacing="0">
                        <tr>
                          <td width="18" height="17"></td>
                          <td width="538" align="left" class="arial_18roja"><hr align="center" width="100%" size="1" noshade></td>
                        </tr>
                      </table>
                    <table width="592" height="52" border="0" cellpadding="3" cellspacing="0">
                      <tr>
                        <td width="8" height="52">&nbsp;</td>
                        <td width="472" align="left" valign="middle" class="arial_14naranja"><table width="565" height="64" border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              <td width="70" rowspan="3" align="left" class="arial_14naranja"><strong><img src="images/independence.jpg" border="0"></strong></td>
                              <td width="433" height="28" class="arial_14naranja"><strong class="arial_18roja">Independence</strong></td>
                              <td width="62" class="arial_14naranja">&nbsp;</td>
                            </tr>
                            <tr>
                              <td class="arial_14naranja"><strong><a href="?act=showAnalysis&id_article=&id_user=&id_analysis=" title="">   ... </a></strong><span class="arial_14gris"><strong>, </strong></span></td>
                              <td class="arial_14naranja"><strong><img src="images/fingerh.jpg" width="15" height="16"> <span class="arial_14verde"></span></strong></td>
                            </tr>
                            <tr>
                              <td class="arial_14naranja"><strong><a href="?act=showAnalysis&id_article=&id_user=&id_analysis=" title="">   ... </a></strong><span class="arial_14gris"><strong>, </strong></span></td>
                              <td class="arial_14naranja"><strong><img src="images/finger_badh.jpg" width="15" height="16"> <span class="arial_14roja"></span></strong></td>
                            </tr>
                          </table>
                            <a href="#"></td>
                      </tr>
                    </table></td>
                </tr>
                <tr>
                  <td><img name="rated_analysis_r3_c1" src="images/rated_analysis_r3_c1.jpg" width="591" height="29" border="0" id="rated_analysis_r3_c1" alt="" /></td>
                </tr>
              </table>
              <table width="594" height="175" border="0" align="left" cellpadding="0" cellspacing="0">

                <tr>
                  <td width="562" height="138" align="center"><div align="center"><a href="#" ><img border="0" src="images/banner_last.jpg" width="467" height="63"></a></div>
                      <div align="right"><br>
                          <span class="arial_14roja"><a href="contacto.php"><strong> Do you want to advertise with us?</strong></a><strong> </strong></span></div></td>
                </tr>
                <tr>
                  <td>&nbsp;</td>
                </tr>
              </table>
            </div>
            <!-- END OF RATED ANALYSIS--></td>
      </tr>
      <tr>
        <td colspan="2" align="left" valign="top"><table width="1040" border="0" align="left" cellpadding="0" cellspacing="0">
            <tr>
              <td width="1057" height="23"><hr></td>
            </tr>
            <tr>
              <td align="right"><table width="1057" height="16" border="0" cellpadding="2" cellspacing="0">
                  <tr>
                    <td width="155" height="14" align="center" class="arial_12"><span class="arial_14naranja">Our Sponsors:</span></td>
                    <td width="894" height="16" align="left" valign="top" class="arial_12">&nbsp;</td>
                  </tr>
                </table>
                  <table width="1040" border="0" cellpadding="0" cellspacing="0">
                    <tr>
                      <td align="center"><a href="#" ><img border="0" src="images/banner1_23.jpg" width="118" height="86"></a></td>
                      <td align="center"><a href="#" ><img border="0" src="images/banner1_23.jpg" width="118" height="86"></a></td>
                      <td align="center"><a href="#" ><img border="0" src="images/banner1_23.jpg" width="118" height="86"></a></td>
                      <td align="center"><a href="#" ><img border="0" src="images/banner1_23.jpg" width="118" height="86"></a></td>
                      <td align="center"><a href="#" ><img border="0" src="images/banner1_23.jpg" width="118" height="86"></a></td>
                      <td align="center"><a href="#" ><img border="0" src="images/banner1_23.jpg" width="118" height="86"></a></td>
                      <td align="center"><a href="#" ><img border="0" src="images/banner1_23.jpg" width="118" height="86"></a></td>
                    </tr>
                    <tr>
                      <td align="center">&nbsp;</td>
                      <td align="center">&nbsp;</td>
                      <td align="center">&nbsp;</td>
                      <td align="center">&nbsp;</td>
                      <td align="center">&nbsp;</td>
                      <td align="center">&nbsp;</td>
                      <td align="center">&nbsp;</td>
                    </tr>
                  </table>
                <hr>
                <a href="#" class="arial_14roja"></a></td>
            </tr>
            <tr>
              <td align="right"><a href="contacto.php" class="arial_14roja"><strong>Do you want to be a sponsor or a patron? </strong></a></td>
            </tr>
            <tr>
              <td align="right">&nbsp;</td>
            </tr>
        </table></td>
      </tr>
    </table></td>
  </tr>
</table>

<p>&nbsp;</p>
</div>

<!-- busca en los periódicos dónde aparece el usuario third party -->
<form id="form_search_tparty" name="form_search_tparty" method="post" action="?act=searchanalysis">
	<input type="hidden" name="newspaper_country" value="" />
  <input type="hidden" name="newspaper_id" value="not_list" />
  <input type="hidden" name="texto" value=" " />
</form>
<!-- end busca en los periódicos dónde aparece el usuario third party -->

<script>impressionsBanner()</script><script>impressionsBanner()</script><script>impressionsBanner()</script><script>impressionsBanner()</script><script>impressionsBanner()</script><script>impressionsBanner()</script>
<script>impressionsBanner(0)</script> 
<script>impressionsBanner(0)</script> 
<script>impressionsBanner(0)</script> 
<script>impressionsBanner(0)</script> 
<script>impressionsBanner(0)</script> 
<script>impressionsBanner(0)</script> 
<script>impressionsBanner(0)</script> 

<script>
  function validate_search_analyses()
  {
    if (document.form_search_analyses.newspaper_country.value == '0')
    {
      alert('You must select a country.');
      document.form_search_analyses.newspaper_country.focus();
    }
    else
    {

      document.form_search_analyses.submit();
    }
  }
  
  function validate_search_cp()
  {
    if (document.form_find_cp.id_country_cp.value == '0')
    {
      alert('You must select a country.');
      document.form_find_cp.id_country_cp.focus();
    }
    else
    {
      document.form_find_cp.submit();
    }
  }
  
  function validateJoin()


  {
    if (document.f_join.first_name.value == '')
    {
      alert('You must complete the field First Name');
      document.f_join.first_name.focus();
      return false;
    }
    else if (document.f_join.last_name.value == '')
    {
      alert('You must complete the field Last Name');
      document.f_join.last_name.focus();
      return false;
    }
    else if (document.f_join.email2.value == '')
    {
      alert('You must complete the field E-mail');
      document.f_join.email2.focus();




      return false;
    }
    else
    {
      return true;
    }
  }
  
  document.form_search_analyses.newspaper_country.value = id_mcn;
  document.form_find_cp.id_country_cp.value = id_mcn;
  
</script>




  		</td>
    </tr>
  </table>
  
  <!-- BEGIN OF FOOTER DIV -->
  <table width="258" height="61" border="0" align="center">
    <tr>
      <td>&nbsp;</td>
    </tr>
  </table>
  <table width="100%" height="191" border="0" cellpadding="0" align="center" cellspacing="0" background="images/footer_repeat.jpg" style="background-repeat:repeat-x">
    <tr>
      <td height="191"><div style="margin-left:65px">
        <table width="100%" height="191" border="0" cellpadding="0" align="center" cellspacing="0" background="images/footer_bg.jpg" style="background-repeat:no-repeat">
          <tr>
            <td height="191"><table width="1124" height="156" border="0" cellpadding="0" cellspacing="0">
              <tr>
                <td width="63">&nbsp;</td>
                <td width="1061" valign="top" class="arial_12"><strong><a href="contacto.php">Contact us</a>  |  <a href="main.php?act=showAboutNM">About Newspaper Matters</a>   |  <a href="contacto.php">Advertising &amp; Sponsorship  </a>|  <a href="contacto.php">Newspaper Matters Foundation</a>  | <br>
                  <a href="main.php?act=showTermsOfUse">                Terms of Use   </a> |  <a href="main.php?act=showPrivacyPolicy">Privacy Policy</a>  | <a href="main.php?act=showTermsOfUse&pag=2">Copyright policy</a><br>
                  <a href="contacto.php">Help improve Newspaper Matters</a>.</strong></td>
              </tr>
            </table></td>
          </tr>
        </table>
      </div></td>
    </tr>
  </table>
  <!-- END OF FOOTER DIV -->
<script type="text/javascript">
var gaJsHost = (("https:" == document.location.protocol) ? "https://ssl." : "http://www.");
document.write(unescape("%3Cscript src='" + gaJsHost + "google-analytics.com/ga.js' type='text/javascript'%3E%3C/script%3E"));
</script>
<script type="text/javascript">
try {
var pageTracker = _gat._getTracker("UA-15671166-1");
pageTracker._trackPageview();
} catch(err) {}</script>
</body>
</html>

