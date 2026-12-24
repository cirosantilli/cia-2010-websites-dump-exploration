

<!DOCTYPE html 
	PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" 
	"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns='http://www.w3.org/1999/xhtml'>
<head>
<title>MMO Nation - Login Page</title>
<base href='http://www.mmonation.com/' />
<meta http-equiv='Content-Type' content='text/html; charset=UTF-8' />
<meta http-equiv="X-UA-Compatible" content="IE=7" /> 
<meta name='Keywords' content='mmo, mmorpg, join, network, login'/><meta name='Description' content="Login to MMO Nation social networking community here." />

<link rel="stylesheet" href="./templates/styles_global.css" title="stylesheet" type="text/css" />  
<link rel="stylesheet" href="./templates/styles.css" title="stylesheet" type="text/css" />
<link rel="stylesheet" href="./templates/styles_signature.css" title="stylesheet" type="text/css" />

<!--[if lt IE 7]>
<script defer type="text/javascript" src="pngfix.js"></script>
<![endif]--> 

<script type="text/javascript" src="./include/js/mootools12-min.js"></script>

<script type="text/javascript" src="./include/js/core-min.js"></script>

<script type="text/javascript">
<!--
  var SocialEngine = new SocialEngineAPI.Base();
  
  // Core
  SocialEngine.Core = new SocialEngineAPI.Core();
  SocialEngine.Core.ImportSettings({"setting_url":false,"setting_username":true});
  SocialEngine.Core.ImportPlugins(["he_seo_tool","sitemap","he_core","he_wall","underAgeProfiles","avatar","emailer","scheduler","invite","SubProfile","blog","group","poll","album","video","forum","plugin_controls"]);
  SocialEngine.RegisterModule(SocialEngine.Core);
  
  // URL
  SocialEngine.URL = new SocialEngineAPI.URL();
  SocialEngine.URL.ImportURLBase('http://www.mmonation.com/');
  SocialEngine.URL.ImportURLInfo({"blog":{"url_file":"blog","url_regular":"blog.php?user=$user","url_subdirectory":"$user\/blog\/"},"blog_entry":{"url_file":"blog_entry","url_regular":"blog.php?user=$user&blogentry_id=$id1","url_subdirectory":"$user\/blog\/$id1\/"},"blog_trackback":{"url_file":"blog_trackback","url_regular":"blog_ajax.php?task=trackback&user=$user&blogentry_id=$id1","url_subdirectory":"$user\/trackback\/$id1\/"},"polls":{"url_file":"polls","url_regular":"polls.php?user=$user","url_subdirectory":"$user\/polls\/"},"poll":{"url_file":"poll","url_regular":"poll.php?user=$user&poll_id=$id1","url_subdirectory":"$user\/polls\/$id1\/"},"albums":{"url_file":"albums","url_regular":"albums.php?user=$user","url_subdirectory":"$user\/albums\/"},"album":{"url_file":"album","url_regular":"album.php?user=$user&album_id=$id1","url_subdirectory":"$user\/albums\/$id1"},"album_file":{"url_file":"album_file","url_regular":"album_file.php?user=$user&album_id=$id1&media_id=$id2","url_subdirectory":"$user\/albums\/$id1\/$id2"},"video":{"url_file":"video","url_regular":"video.php?user=$user&video_id=$id1","url_subdirectory":"$user\/videos\/$id1"},"group":{"url_file":"group","url_regular":"group.php?group_id=$id1","url_subdirectory":"group\/$id1\/"},"group_media":{"url_file":"group_media","url_regular":"group_album_file.php?group_id=$id1&groupmedia_id=$id2","url_subdirectory":"group\/$id1\/album\/$id2\/"},"group_discussion":{"url_file":"group_discussion","url_regular":"group_discussion_view.php?group_id=$id1&grouptopic_id=$id2","url_subdirectory":"group\/$id1\/discussion\/$id2\/"},"group_discussion_post":{"url_file":"group_discussion_post","url_regular":"group_discussion_view.php?group_id=$id1&grouptopic_id=$id2&grouppost_id=$id3","url_subdirectory":"group\/$id1\/discussion\/$id2\/$id3\/"},"profile":{"url_regular":"profile.php?user=$user","url_subdirectory":"$user\/"}});
  SocialEngine.RegisterModule(SocialEngine.URL);
  
  // Language
  SocialEngine.Language = new SocialEngineAPI.Language();
  SocialEngine.RegisterModule(SocialEngine.Language);
  
  // User - Viewer
  SocialEngine.Viewer = new SocialEngineAPI.User();
  SocialEngine.Viewer.ImportUserInfo({"user_exists":false});
  SocialEngine.RegisterModule(SocialEngine.Viewer);
  
  // User - Owner
  SocialEngine.Owner = new SocialEngineAPI.User();
  SocialEngine.Owner.ImportUserInfo({"user_exists":false});
  SocialEngine.RegisterModule(SocialEngine.Owner);
  
  // Back
  SELanguage = SocialEngine.Language;
//-->
</script>



<script type="text/javascript">
<!--
  // ADD TIP FUNCTION
  window.addEvent('load', function()
  {
    var Tips1 = new Tips($$('.Tips1'));
  });
//-->
</script>
<script type="text/javascript" src="./include/js/he_contacts.js"></script>
<script type="text/javascript" src="./include/js/he_functions.js"></script>

<link rel="stylesheet" href="./templates/he_styles.css" type="text/css" />


<link rel="icon" href="/images/favicon.ico" type="image/x-icon" />
<link rel="shortcut icon" href="/images/favicon.ico" type="image/x-icon" />
</head>
<body>

<iframe id='ajaxframe' name='ajaxframe' style='display: none;' src='javascript:false;'></iframe>
<div id="smoothbox_container"></div>

 
<link rel="stylesheet" href="./templates/stealth.css" title="stylesheet" type="text/css" />  
<link rel="stylesheet" href="./templates/link-colors.css" title="stylesheet" type="text/css" />

<style type='text/css'></style>

<table cellpadding='0' cellspacing='0' class='body' align='center'>
<tr>
<td>



<div>

    <table cellpadding='0' cellspacing='0' style='width: 900px; height: 90px; padding: 0;' align='center'>
  <tr>
  <td align='left'>
    <a href='./'><img src='./images/logo.png' border='0' alt='' /></a>
  </td>
  <td align='right'>

        <div class='ad_top' style='display: block; visibility: visible;'><div onClick="document.getElementById('doclickimage1').src='ad.php?ad_id=1';"><SCRIPT language="Javascript">
var cpmstar_rnd=Math.round(Math.random()*999999);
var cpmstar_pid=15339;
document.writeln("<SCR"+"IPT language='Javascript' src='http://server.cpmstar.com/view.aspx?poolid="+cpmstar_pid+"&script=1&rnd="+cpmstar_rnd+"'></SCR"+"IPT>");
</SCRIPT><img src='images/trans.gif' border='0' id='doclickimage1' style='display: none;'></div></div>
      
  </td>
  </tr>
  </table>

</div>






<table cellpadding='0' cellspacing='0' style='width: 900px; margin-bottom: 20px;' align='center'>
<tr>
<td nowrap='nowrap' class='top_menu'>
  <div class='top_menu_link_container'>
    <div class='top_menu_link'>
      <a href='home.php' class='top_menu_item'>
        Home</a>
    </div>
  </div>
  
    <div class='top_menu_link_container'>
    <div class='top_menu_link'>
      <a href='search.php' class='top_menu_item'>
        Search
      </a>
    </div>
  </div>
  
  <div class='top_menu_link_container'>
    <div class='top_menu_link'>
      <a href='search_advanced.php' class='top_menu_item'>
        Browse
      </a>
    </div>
  </div>
  
  <div class='top_menu_link_container'>
    <div class='top_menu_link'>
      <a href='invite.php' class='top_menu_item'>
        Invite      </a>
    </div>
  </div>

        <div class='top_menu_link_container'>
      <div class='top_menu_link'>
        <a href='browse_blogs.php' class='top_menu_item'>
          Blog        </a>
      </div>
    </div>
      <div class='top_menu_link_container'>
      <div class='top_menu_link'>
        <a href='browse_groups.php' class='top_menu_item'>
          Groups        </a>
      </div>
    </div>
      <div class='top_menu_link_container'>
      <div class='top_menu_link'>
        <a href='browse_polls.php' class='top_menu_item'>
          Polls        </a>
      </div>
    </div>
      <div class='top_menu_link_container'>
      <div class='top_menu_link'>
        <a href='browse_albums.php' class='top_menu_item'>
          Albums        </a>
      </div>
    </div>
      <div class='top_menu_link_container'>
      <div class='top_menu_link'>
        <a href='browse_videos.php' class='top_menu_item'>
          Videos        </a>
      </div>
    </div>
      <div class='top_menu_link_container'>
      <div class='top_menu_link'>
        <a href='forum.php' class='top_menu_item'>
          Forums        </a>
      </div>
    </div>
    
    
  <div class='top_menu_link_container_end'>
    <div class='top_menu_link'>
      &nbsp;
    </div>
  </div>

</td>
<td nowrap='nowrap' align='right' class='top_menu2'>

        <div class='top_menu_link_container_end' style='float: right;'><div class='top_menu_link'><a href='signup.php' class='top_menu_item'>Signup</a></div></div>
    <div class='top_menu_link_container' style='float: right;'><div class='top_menu_link'><a href='login.php' class='top_menu_item'>Login</a></div></div>
  
</td>
</tr>
</table>



 


<script type='text/javascript'>
<!--
var open_menu;
var current_timeout = new Array();

function showMenu(id1)
{
  if($(id1))
  {
    if($(id1).style.display == 'none')
    {
      if($(open_menu)) { hideMenu($(open_menu)); }
      $(id1).style.display='inline';
      startMenuTimeout($(id1));
      $(id1).addEvent('mouseover', function(e) { killMenuTimeout(this); });
      $(id1).addEvent('mouseout', function(e) { startMenuTimeout(this); });
      open_menu = id1;
    }
  }
}

function killMenuTimeout(divEl)
{
  clearTimeout(current_timeout[divEl.id]);
  current_timeout[divEl.id] = '';
}

function startMenuTimeout(divEl)
{
  if(current_timeout[divEl.id] == '') {
    current_timeout[divEl.id] = setTimeout(function() { hideMenu(divEl); }, 1000);
  }
}

function hideMenu(divEl)
{
  divEl.style.display = 'none'; 
  current_timeout[divEl.id] = '';
  divEl.removeEvent('mouseover', function(e) { killMenuTimeout(this); });
  divEl.removeEvent('mouseout', function(e) { startMenuTimeout(this); });
}

function SwapOut(id1) {
  $(id1).src = Rollarrow1.src;
  return true;
}

function SwapBack(id1) {
  $(id1).src = Rollarrow0.src;
  return true;
}
//-->
</script>








<table cellpadding='0' cellspacing='0' align='center'>
<tr>

  <td valign='top'><div class='ad_left' style='display: block; visibility: hidden;'><div onClick="document.getElementById('doclickimage6').src='ad.php?ad_id=6';"><a href='http://mmonation.com' target='_blank'><img src='./uploads_admin/ads/banner699788115.gif' border='0'></a><img src='images/trans.gif' border='0' id='doclickimage6' style='display: none;'></div></div></td>

<td valign='top'>

<div class='content'>

    

<div class='page_header'>Account Login</div>

Welcome to MMO Nation! If you already have an account, you can login below.<br>If you don't have an account, you can <a href='signup.php'>sign up here</a>!<br />
<br />


<form action='login.php' method='POST' name='login'>
<table cellpadding='0' cellspacing='0' style='margin-left: 20px;'>
  <tr>
    <td class='form1'>Email:</td>
    <td class='form2'><input type='text' class='text' name='email' id='email' value='' size='30' maxlength='70'></td>
  </tr>
  <tr>
    <td class='form1'>Password:</td>
    <td class='form2'><input type='password' class='text' name='password' id='password' size='30' maxlength='50'></td>
  </tr>
    <tr>
    <td class='form1'>&nbsp;</td>
    <td class='form2'>
      <input type='submit' class='button' value='Login' />&nbsp; 
      <input type='checkbox' class='checkbox' name='persistent' id='persistent' value='1'>
      <label for='persistent'>Remember Me</label>
      <br />
      <br />
      <img src='./images/icons/help16.gif' border='0' class='icon' />
      <a href='lostpass.php'>Forgot password?</a>
      <noscript><input type='hidden' name='javascript_disabled' value='1' /></noscript>
      <input type='hidden' name='task' value='dologin' />
      <input type='hidden' name='return_url' value='user_home.php' />
    </td>
  </tr>
</table>
</form>


<script language="JavaScript">
<!--
window.addEvent('domready', function() {
	if($('email').value == "") {
	  $('email').focus();
	} else {
	  $('password').focus();
	}
});
// -->
</script>

    
</div>


</td>
  <td valign='top'><div class='ad_right' width='1' style='display: table-cell; visibility: visible;'><div onClick="document.getElementById('doclickimage4').src='ad.php?ad_id=4';"><SCRIPT language="Javascript">
var cpmstar_rnd=Math.round(Math.random()*999999);
var cpmstar_pid=15334;
document.writeln("<SCR"+"IPT language='Javascript' src='http://server.cpmstar.com/view.aspx?poolid="+cpmstar_pid+"&script=1&rnd="+cpmstar_rnd+"'></SCR"+"IPT>");
</SCRIPT>
<img src='images/trans.gif' border='0' id='doclickimage4' style='display: none;'></div></div></td>
</tr>
</table>


</td>
</tr>
</table>

<div class='copyright'>
	<div class="copyright-inner">
  Copyright 2011 &nbsp;-&nbsp;
  <a href='help.php' class='copyright'>FAQ</a> &nbsp;-&nbsp;
  <a href='help_tos.php' class='copyright'>Terms of Service</a> &nbsp;-&nbsp;
  <a href='help_contact.php' class='copyright'>Contact Us</a>
  	</div>
</div>



<script type="text/javascript">
	var gaJsHost = (("https:" == document.location.protocol) ? "https://ssl." : "http://www.");
	document.write(unescape("%3Cscript src='" + gaJsHost + "google-analytics.com/ga.js' type='text/javascript'%3E%3C/script%3E"));
</script>
<script type="text/javascript">
	try {
	var pageTracker = _gat._getTracker("UA-18915135-1");
	pageTracker._trackPageview();
	} catch(err) {}
</script>

</body>
</html>