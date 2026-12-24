<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html>
<head>
	<meta http-equiv="Content-Language" content="en-us">
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<meta http-equiv="expires" content="0">
	<meta http-equiv="pragma" content="no-cache">
	<meta name="revisit-after" content="3 days">
	<meta name="robot" content="All">
	<meta name="Description" content="ayebaby.com">
	<meta name="Keywords" content="Ready ayebaby.com">
	<title>ayebaby.com-Adult social site</title>
	<script type="text/javascript">
		var TEMPLATE_PATH = "/templates/pilot_3_theme";
	</script>
	<script language="JavaScript" type="text/javascript" src="/templates/pilot_3_theme/js/jquery.pack.js"></script>
	<script language="JavaScript" type="text/javascript" src="/templates/pilot_3_theme/js/common.js"></script>
	
			<link href="/css.php" rel="stylesheet" type="text/css">
	<script type="text/javascript">
		var logoff_after_secs = 2000;
		closeAfter(logoff_after_secs);
	</script>
</head>
<body>	
<div style="padding: 12px">
<table width="100%" cellspacing=0 cellpadding=0>
<tr valign=top>
	<!-- central part -->
	<td width="100%" valign=top>
		<table width="100%" cellspacing=0>
		<!-- header -->
		<tr><td colspan=2>
			<h1 class="header">Lost Password?</h1>
			<div class="sep"></div>
		</td></tr>
		<tr><td colspan=2 class="text">Lost Password or Login? Specify your registration email here; system will generate and send your new temporary password to this email address<br>&nbsp;</td></tr>
				<tr><td colspan=2>
			<form method="post" action="lost_pass.php"  enctype="multipart/form-data" name="lost_pass">
			<input type=hidden name=sel value=send>
			<!-- write form -->
			<table cellspacing=0 cellpadding=0>
			<tr>
				<td height="35" class="text_head">&nbsp;Email:&nbsp;&nbsp;&nbsp;</td>
				<td height="35"><input type="text" style="width: 300px" name="email"></td>
			</tr>
			<tr>
				<td height="35" align=left colspan=2><a href="mailto:admin@ayebaby.com">Contact administrator</a></td>
			</tr>
			<tr>
				<td height="35" align=left colspan=2>
					<input type=hidden name=send value=1>
					<input type="button" class="button" onclick="javascript: document.lost_pass.submit();" value="Send">
					<input type="button" class="button" onclick="javascript:opener.focus();window.close();" value="Close">
				</td>
			</tr>
			</table>
			<!-- /write form -->
			</form>
		</td></tr>
		</table>
	</td>
	<!-- /central part -->
</tr>
<tr><td colspan=2 height="100%">&nbsp;</td></tr>
</table>
</div>
</body>
</html>