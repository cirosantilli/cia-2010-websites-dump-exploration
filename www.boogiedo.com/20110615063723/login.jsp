<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"> 
<html xmlns="http://www.w3.org/1999/xhtml"
      xmlns:fb="http://www.facebook.com/2008/fbml">
<head>
    <title>Party Planning, Organising & Arranging</title>
	<meta name="description" content="boogiedo is the do-it-yourself party planning, arranging and organising website that allows party organisers and party guests to interact online."/>
	<!-- HTTP 1.1 -->
<meta http-equiv="Cache-Control" content="no-store"/>
<!-- HTTP 1.0 -->
<meta http-equiv="Pragma" content="no-cache"/>
<!-- Prevents caching at the Proxy Server -->
<meta http-equiv="Expires" content="0"/>

<meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/>
<meta http-equiv="content-type" content="text/html; charset=UTF-8"/>

<meta name="author" content="Boogiedo (admin@boogiedo.com)"/>
<link rel="icon" href="/img/favicon.ico"/><meta name="Keywords" content="boogiedo, party, party planning, party planner, party arranging, party arranger, party organiser, kids party" />

<script type="text/javascript" charset="UTF-8" src="http://o.aolcdn.com/dojo/1.4.0/dojo/dojo.xd.js" djConfig="isDebug: false, parseOnLoad: true"></script>
<script type="text/javascript" charset="UTF-8">
	dojo.require("dijit.dijit"); // optimize: load dijit layer
	dojo.require("dijit.form.Form");
	dojo.require("dijit.form.Button");
    dojo.require("dijit.form.DateTextBox");
	dojo.require("dijit.form.ValidationTextBox");
	dojo.require("dijit.form.CurrencyTextBox");

	dojo.require("dijit.Toolbar");
	dojo.require("dijit.Menu");
	dojo.require("dijit.Tooltip");
	dojo.require("dijit.Dialog");
	dojo.require("dijit.TitlePane");
    dojo.require("dijit.layout.ContentPane");

	dojo.require("dojox.layout.ContentPane");

	dojo.require("dojo.date.locale");

	dojo.require("dojo.parser");
</script>
<style type="text/css">
	@import "http://o.aolcdn.com/dojo/1.4.0/dojo/resources/dojo.css";
	@import "http://o.aolcdn.com/dojo/1.4.0/dijit/themes/soria/soria.css";

.dijitDialogUnderlay {
	#background: #eee;
	background: #000; /*ian edit fade colour*/
	opacity: 0.5;
}
</style>
<link rel="stylesheet" type="text/css" media="all" href="/styles/base.css" />
<link rel="stylesheet" type="text/css" media="all" href="/styles/dispTag.css" />

<script type="text/javascript" src="/scripts/tpo.js"></script>
<script type="text/javascript" src="/scripts/global.js"></script>

<!--[if lt IE 7]>
<script defer type="text/javascript" src="/scripts/pngfix.js"></script>
<![endif]-->

<script type="text/javascript">
	var advertHref = '/inline_display_adverts.htm?count=all';

	function onLoad()
	{
		if (document.forms[0] != null)
		{
			//highlightFormElements();
			var frmObj = document.forms[0];
			for (var i = 0; i < frmObj.length; i++)
			{
				var element = frmObj.elements[i];
				if (element.type != null && element.type.indexOf("text") == 0)
				{
					try
					{
						element.focus();
					}
					catch(exception)
					{
						//do nothing ie problem at times
					}
					break;
				}
			}
		}
		dijit.Tooltip.defaultPosition=['above', 'below'];
		//leadin the images
		var img1 = new Image();
		img1.src= '/img/but_1h.gif';
		var img2 = new Image();
		img2.src= '/img/but_2h.gif';
		var img3 = new Image();
		img3.src= '/img/but_3h.gif';
		var img4 = new Image();
		img4.src= '/img/but_4h.gif';
		var img5 = new Image();
		img5.src= '/img/but_5h.gif';
	}

	dojo.addOnLoad(onLoad);

	
	var todayDate = '15-Jun-11'
</script>
<script type="text/javascript">

        function showPartyLogin()
        {
            dijit.byId('partyLogonDialog').show();
        }

        function closePartyLogon()
        {
            dijit.byId('partyLogonDialog').hide();
            clearForm(dojo.byId('loginPartyForm'));
        }

        function submitIdAction()
        {
            //dijit.byId('idDialog').hide();
            dojo.xhrPost({
                // The page that parses the POST request
                url: '/passwordHint.htm',

                // Name of the Form we want to submit
                form: 'idForm',
                preventCache: true,

                // Loads this function if everything went ok
                load: function (data)
                {
                    clearForm(dojo.byId('idForm'));
                    var hintResult = dojo.fromJson(data);
                    if(hintResult.message != null)
                    {
                        dijit.byId('idDialog').hide();
                        alert(hintResult.message);
                    }
                    else
                    {
                        alert(hintResult.error);
                    }                    
                },
                // Call this function if an error happened
                error: function (error)
                {
                    alert('Error : ' + error);
                }
            });
        }

        function checkIdAction()
        {
            dojo.xhrPost({
                // The page that parses the POST request
                url: '/useridhint.htm',

                // Name of the Form we want to submit
                form: 'idCheckForm',
                preventCache: true,

                // Loads this function if everything went ok
                load: function (data)
                {
                    var idHelper = dojo.fromJson(data);
                    if(idHelper.size == 0)
                    {
                        alert("No user Id's found for email address : " + dojo.byId("email").value);
                    }
                    else if(idHelper.size == 1)
                    {
                        dojo.byId("username").value = idHelper.users[0];
                    }
                    else
                    {
                        alert("You have more than 1 userId " + idHelper.users);
                    }
                },
                // Call this function if an error happened
                error: function (error)
                {
                    alert('Error : ' + error);
                }
            });
        }

        function showIdAction()
        {
            clearForm(dojo.byId('idForm'));
            dijit.byId('idDialog').show();
        }

        function closeIdAction()
        {
            dijit.byId('idDialog').hide();
            clearForm(dojo.byId('idForm'));
        }
    </script>
</head>

<body class="soria">

<div class="nav">
	<ul>
		<li><a href="mainMenu.htm">home</a></li>
		<li><a href="about.htm">about us</a></li>
		<li><a href="contact.htm">contact us</a></li>
	</ul>
</div>
<!--end nav-->

<div class="page">
	<div class="bk_tl">
		<div class="bk_tr">
			<div class="bk_bl">
				<div class="bk_br">

					<div class="tlbar">
                        <ul>
							<li><a href="#" onclick="showPartyLogin()">Received an Invite? </a></li>
							<li>&nbsp;|&nbsp;</li>
							<li><a href="/signup.htm">Create your first Party..</a></li>
						</ul>

						<div class="form_ls">
							<div class="form_ls_top"><img src="img/form_ls_top.png" alt="Image" width="373" height="30"/></div>
							<!--form top-->
							<div class="form_ls_middle">
								<div class="form_pad">
									<h3><strong>Already a Boogiedo user?</strong></h3>
									<form method="post" id="loginForm" action="/authorize">
                                        <table width="100%">
                                            <tr>
                                                <td align="left"><label for="j_username">email</label></td>
                                                <td colspan="2"><input type="text" name="j_username" id="j_username" class="text-input" tabindex="1" value="" style="width:200px"/></td>
                                            </tr>
                                            <tr>
                                                <td align="left"><label for="j_password">password</label></td>
                                                <td><input type="password" name="j_password" id="j_password" class="text-input" tabindex="2" value="" style="width:120px"/></td>
                                                <td><input type="submit" class="submit-input" onmouseover="buttonOver(this)" onmouseout="buttonOut(this)" name="login" value="login" tabindex="3" /></td>
                                            </tr>
                                            <tr>
                                                <td colspan="3" align="left" style="padding-top:6px"><a href="#" onclick="showIdAction();" ><strong>forgot your logon details?</strong></a></td>
                                            </tr>
                                        </table>
									</form>
									<div class="clearboth"></div>
								</div>
							</div>
							<!--form middle-->
							<div class="form_ls_bottom"><img src="img/form_ls_bottom.png" alt="Image" width="373" height="36"/></div>
							<!--form bottom-->
						</div>
						<!--form_s-->
					</div>
					<!--tlbar-->

					<h1 id="logo"><img src="images/boogie_logo.gif" alt="Boogiedo" title="Boogiedo" width="314" height="137"/></h1>
                    <h2 id="strap"><strong><i>the</i></strong> party planning and organising website</h2>

					<div class="clearboth"></div>					
					<div class="client" id="client">

						<div class="form_surround">
							<div class="form_s">
								<div class="form_top"><img src="img/form_s_top.png" alt="Image" width="288" height="30"/></div>
								<!--form top-->
								<div class="form_s_middle">
									<div class="form_pad">
										<h3><strong>Welcome to Boogiedo</strong></h3>
										Boogiedo is the new and totally unique interactive party planning and organising web site that lets you and your guests <strong>"get the party online"</strong><br/><br/>We know from our own experience the frustration of planning, organising and attending <strong>ALL types</strong> of parties. That's why we've created Boogiedo to help.<br/><br/>Enjoy using boogiedo, we know you'll find it really useful!<br/><br/>

										<div class="more"><a href="about.htm"><strong>more about Boogiedo...</strong></a></div>
									</div>
								</div>
								<!--form middle-->
								<div class="form_bottom"><img src="img/form_s_bottom.png" alt="Image" width="288" height="36"/></div>
								<!--form bottom-->
							</div>
							<!--form_s-->
							<div class="form_s">
								<div class="form_top"><img src="img/form_s_top.png" alt="Image" width="288" height="30"/></div>
								<!--form top-->
								<div class="form_s_middle">
									<div class="form_pad">
										<h3><strong>Boogiedo gives you..</strong></h3>
										..some really useful stuff, such as:<br/><br/>
										&bull; Print or email your own Invites<br/>
										&bull; On-line, interactive gift idea list<br/>
										&bull; Interactive guest list with RSVP<br/>
										&bull; Unique Boogiebank savings totaliser<br/>
										&bull; Provide your guests with ALL the party info they need.<br/><br/> All this and much more!<br/><br/><strong>It's FREE to Register and get your first party FREE...</strong><br/><br/>
										<div class="more"><a href="/signup.htm"><strong>Create first Party now...</strong></a></div>
									</div>
								</div>
								<!--form middle-->
								<div class="form_bottom"><img src="img/form_s_bottom.png" alt="Image" width="288" height="36"/></div>
								<!--form bottom-->
							</div>
							<!--form_s-->

							<div class="form_s_rt">

                                <div style="padding-left:20px">
								<a href="http://twitter.com/boogiedoUK" target="_twitter"><img src='/img/twitter.jpg' alt="twitter"/></a>
								<a href="http://www.facebook.com" target="_facebook"><img src='/img/facebook.jpg' alt="facebook"/></a>
                                </div>
								<div class="form_s_rt2">
									<h2><strong>How to use Boogiedo:</strong></h2>
                                    <p><strong>Creating an on-line party?</strong><br/>Registration is <strong>FREE</strong> and your first party is <strong>FREE</strong><br/>To get started, simply click the 'Create your first Party' button above, provide us with some registration details, then follow the <strong>'5 Easy Steps'</strong> to get your party on-line with Boogiedo. You can also view our helpful instruction video's on YouTube.<br/><strong><u>IMPORTANT:</u></strong> To enable party guests to fully and securely interact with your party they <strong>MUST</strong> be a registered User. This will allow them to RSVP, reserve a gift, make a 'boogiebank' pledge etc. Please encourage them to become a registered user for <strong>FREE</strong>.</p><p><strong>Why use Boogiedo?:</strong><br/>- Register for <strong>FREE</strong> and get your first party <strong>FREE</strong><br/>- Create, update and interact with your parties in a SAFE and SECURE environment<br/>- All registered users (Organisers and Guests) can be assured that their PRIVACY IS PROTECTED<br/>- FULLY INTERACT on-line with the parties you are organising or invited to<br/>- Any undesirable guest activity can be QUICKLY identified and STOPPED IMMEDIATELY by you<br/>- Your personal data is SAFEGUARDED, we WILL NOT knowingly share it with anyone else<br/><br/>Want to know more about boogiedo? click on <strong>'about us'</strong> at the top of the page.</p></div>
								<fb:like href="www.boogiedo.com" width="300"></fb:like>
							</div>							
							<!--form_s_rt-->

							<div class="clearboth"></div>
						</div>
						<!--form_surround-->

						<div class="lower_strap">
							Enjoy using boogiedo, but most of all,
							<span class="larger">enjoy your party!</span></div>
						<!--lower_strap-->
					</div>
				</div>
			</div>
		</div>
	</div>
	<!--end bk's-->
</div>
<!--end page-->

<div class="footer">
	Copyright © 2008 Boogiedo. All rights reserved. Powered by mad-ape software ltd. .&nbsp;&nbsp;/&nbsp;&nbsp;<a href="mailto:support@boogiedo.com">support@boogiedo.com</a>
</div>
<!--end footer-->

<div dojoType="dijit.Dialog" id="partyLogonDialog" title="Party Logon" style="display:none;width:300px">
<form method="post" id="loginPartyForm" action="/authorizeParty" onsubmit="return validateForm(this)">
<div class="dialogContent">
    <table width="100%">
        <tr>
            <td><label for="jp_partyid">Party ID</label></td>
            <td>
                <input type="text" name="jp_partyid" id="jp_partyid" class="text-input" tabindex="101"/>
                <img src="/images/iconHelp.gif" title="help" width="13" height="16" alt="help" id="jp_partyid.help" class="hp_icon" />
            </td>
        </tr>
        <tr>
            <td><label for="jp_password">Password</label></td>
            <td>
                <input type="password" name="jp_password" id="jp_password" class="text-input" tabindex="102"/>
                <img src="/images/iconHelp.gif" title="help" width="13" height="16" alt="help" id="jp_password.help" class="hp_icon" />
            </td>
        </tr>
    </table>
</div>
<div class="controls">
    <input type="submit" class="submit-input" onmouseover="buttonOver(this);" onmouseout="buttonOut(this);" name="login" value="login" tabindex="103"/>
    <input type="button" class="submit-input"  onmouseover="buttonOver(this);" onmouseout="buttonOut(this);" name="close" value="close" tabindex="104" onclick="closePartyLogon();"/>
</div>
</form>
</div>

<span dojoType="dijit.Tooltip"  showDelay="1000" connectId="jp_partyid.help" style="display: none;">
Enter here the boogiedo party ID that appears<br/>on your Invite, Invite Slip or email Invite.</span>

<span dojoType="dijit.Tooltip"  showDelay="1000" connectId="jp_password.help" style="display: none;">
Enter here the boogiedo party password that appears<br/>on your Invite, Invite Slip or email Invite.</span>

<div dojoType="dijit.Dialog" id="idDialog" title="Forgot Password" style="display:none;width:400px">
<div class="dialogContent">
        <p style="margin-bottom:5px">
            We need your User ID so we can send you your password hint. If you can't remember your User ID please enter your email address and press the 'check' button so we can help you find it.</p>
        <table>
            <tr>
                <form action="" name="idForm" id="idForm" method="post">
                <td nowrap="">user ID</td>
                <td>
					<input type="text" name="username" id="username" value="" tabIndex="101" size="20"/>
                </td>
                <td>&nbsp;</td>
                </form>
            </tr>
            <tr>
                <form action="" name="idCheckForm" id="idCheckForm" method="post">
                <td nowrap="">email address</td>
                <td>
                    <input type="text" name="email" id="email" value="" tabIndex="102" size="20"/>
                </td>
                <td>
                    <div class="controls">
                        <button type="button" onclick="checkIdAction();" class="submit-input">check</button>
                    </div>
                </td>
                </form>
            </tr>
        </table>
	</form>
</div>
<div class="controls">
	<button type="button" onclick="submitIdAction();" class="submit-input" tabindex="5">ok</button>
	<button type="button" onclick="closeIdAction();" class="submit-input" tabindex="6">close</button>
</div>
</div>
<div id="fb-root"></div>
<script type="text/javascript">
  window.fbAsyncInit = function() {
	FB.init({appId: '128020143878001', status: true, cookie: true,
			 xfbml: true});
  };
  (function() {
	var e = document.createElement('script');
	e.type = 'text/javascript';
	e.src = document.location.protocol +
	  '//connect.facebook.net/en_US/all.js';
	e.async = true;
	document.getElementById('fb-root').appendChild(e);
  }());
</script>

</body>
</html>