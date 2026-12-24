
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html 
	PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
	"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />


<script type="text/javascript">
var tiki_cookie_jar = new Array();
tiki_cookie_jar = {
	};
</script>
<script type="text/javascript" src="lib/tiki-js.js"></script>
<title>

</title>





<link rel="StyleSheet"  href="styles/transitions/1.8to1.9.css" type="text/css" />
<link rel="StyleSheet"  href="styles/tikineat.css" type="text/css" />
<link rel="icon" href="favicon.png" />


    






<!-- 1 -->




</head>

<body
 onload=""
  >


<div id="overDiv" style="position: absolute; visibility: hidden; z-index:1000;"></div>
<script type="text/javascript" src="lib/overlib.js"></script>

<div id="tiki-main">
    <div id="tiki-top">
    This is TikiWiki v1.9.8.3  -Sirius- &#169; 2002&#8211;2007 by the <a href="http://tikiwiki.org" title="tikiwiki.org">Tiki community</a>
Thu 14 of Apr, 2011 [00:13 UTC]


  </div>
    <div id="tiki-mid">
    <table id="tiki-midtbl" border="0" cellpadding="0" cellspacing="0" width="100%">
    <tr>
            <td id="leftcolumn" valign="top">
            




<div class="box box-mnu_application_menu">
<div class="box-title"><table class="box-title">
  <tr>
    <td ondblclick="javascript:icntoggle('mod-mnu_application_menu','mo.png');">
<span class="box-titletext">Menu</span>
    </td>
    <td width="11">
      <a title="Hide module contents" class="flipmodtitle" href="javascript:icntoggle('mod-mnu_application_menu','mo.png');"><img name="mod-mnu_application_menuicn" class="flipmodimage" src="img/icons/omo.png" border="0" alt="[hide]" /></a>
</td>
</tr>
</table>
</div><div id="mod-mnu_application_menu" style="display: block" class="box-data">

<div id="mnu_application_menu" style="display:block;">





<div class="option"><a href="tiki-index.php" class="linkmenu">Home</a></div>






<div class="separator">
		<a class='separator' href="#" onclick="javascript:icntoggle('menu42__200'); return false" title="Toggle options"><img src="img/icons/fo.gif" border="0" name="menu42__200icn" alt='Toggle'/></a>
	 
<a href="tiki-index.php" class="separator">Wiki</a>
 
</div> 

<div class="menuSection" style="display:block;" id='menu42__200'>




<div class="option"><a href="tiki-index.php" class="linkmenu">Wiki Home</a></div>




<div class="option"><a href="tiki-lastchanges.php" class="linkmenu">Last Changes</a></div>




<div class="option"><a href="tiki-wiki_rankings.php" class="linkmenu">Rankings</a></div>




<div class="option"><a href="tiki-listpages.php" class="linkmenu">List pages</a></div>




<div class="option"><a href="tiki-orphan_pages.php" class="linkmenu">Orphan pages</a></div>




<div class="option"><a href="tiki-editpage.php?page=sandbox" class="linkmenu">Sandbox</a></div>



</div>

<script type='text/javascript'>
      setfolderstate('menu42__200', 'd');
  </script>

</div>



<script type="text/javascript">
  setsectionstate('mod-mnu_application_menu','{$module_dstate}','mo.png');
</script>

</div></div>
            
            
                      </td>
            <td width="100%" id="centercolumn" valign="top"><div id="tiki-center">
      
      
      <h1><a class="pagetitle" href="tiki-wiki_rankings.php">Rankings</a></h1>
<form action="tiki-wiki_rankings.php" method="post">
<select name="which">
<option value="wiki_ranking_top_pages" selected="selected">Top pages</option>
<option value="wiki_ranking_last_pages" >Last pages</option>
<option value="wiki_ranking_top_pagerank" >Most relevant pages</option>
<option value="wiki_ranking_top_authors" >Top authors</option>
</select>
<select name="limit">
<option value="10" selected="selected">Top 10</option>
<option value="20" >Top 20</option>
<option value="50" >Top 50</option>
<option value="100" >Top 100</option>
</select>
<input type="submit" name="selrank" value="view" />
</form>
<br /><br />
<div class="cbox">
<div class="cbox-title">
Wiki top pages (Hits)
</div>
<div class="cbox-data">
<table >
<tr><td class="form" align="left" >1)</td><td  class="form" align="left"><a class="link" href="tiki-index.php?page=HomePage">HomePage</a></td><td  class="form" align="right">6411</td></tr>
</table>
</div>
</div>
<br />
      
            </div>
      </td>
            <td id="rightcolumn" valign="top">
            



<div class="box box-login_box">
<div class="box-title">Login</div><div id="mod-login_box" style="display: block" class="box-data">

         <form name="loginbox" action="tiki-login.php" method="post" > 
           <table border="0">
      <tr>
        <td>
          <table>
          <tr><td class="module"><label for="login-user">user:</label></td></tr>
		          <tr><td><input type="text" name="user" id="login-user" size="20" /></td></tr>
		                    <tr><td class="module"><label for="login-pass">pass:</label></td></tr>
          <tr><td><input type="password" name="pass" id="login-pass" size="20" /></td></tr>
          <tr><td><input type="submit" name="login" value="login" /></td></tr>
                    <tr>
                                                  <td valign="bottom">&nbsp;</td>
                    </tr>
                              </table>
        </td>
      </tr>
      </table>

              <input type="hidden" name="stay_in_ssl_mode" value="" />
      			      </form>
    

</div></div>
            
                      </td>
          </tr>
    </table>
  </div>
    <div id="tiki-bot">
    	<div id="power" style="text-align: center">
		<a href="http://tikiwiki.org/" title="Tikiwiki"><img style="border: 0; vertical-align: middle" alt="Powered by Tikiwiki" src="img/tiki/tikibutton2.png" /></a>
		<a href="http://www.php.net/" title="PHP"><img style="border: 0; vertical-align: middle" alt="Powered by PHP" src="img/php.png" /></a>
		<a href="http://smarty.php.net/" title="Smarty"><img style="border: 0; vertical-align: middle" alt="Powered by Smarty" src="img/smarty.gif"  /></a>
		<a href="http://adodb.sourceforge.net/" title="ADOdb"><img style="border: 0; vertical-align: middle" alt="Powered by ADOdb" src="img/adodb.png" /></a>
		<a href="http://www.w3.org/Style/CSS/" title="CSS"><img style="border: 0; vertical-align: middle" alt="Made with CSS" src="img/css1.png" /></a>
		<a href="http://www.w3.org/RDF/" title="RDF"><img style="border: 0; vertical-align: middle" alt="Powered by RDF" src="img/rdf.gif"  /></a>
						
		
	</div>

	<div id="rss" style="text-align: center">
																			</div>







	<div id="power" style="text-align: center">
		Powered by <a target="_blank" href="http://tikiwiki.org" title="Tikiwiki 1.9.8.3 -Sirius- &#169; 2002&#8211;2007, Tikiwiki developers">Tikiwiki CMS/Groupware</a>
	</div>  </div>
  </div>


</body>
</html>  