<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html>
<head>
<title>Fresh Face Forward</title>
<script type="text/javascript" src="js/jquery-1.3.2.min.js"></script>
<script type="text/javascript" src="js/jquery.delay.js"></script>
<script type="text/javascript" src="js/jquery-ui.js"></script>
<script type="text/javascript" src="js/effects.explode.js"></script>
<script type="text/javascript" src="js/effects.blind.js"></script>
<script src="js/menu.js" type="text/javascript"></script>
<link rel="stylesheet" type="text/css" href="css/style.css" />
	
<style type="text/css">
.centered {
  position: absolute;
  top: 20%;
  right: 33%;
  bottom: 0;
  left: 25%;
  width: 50%;
  height: 50%;
  margin-left: auto;
  margin-right: auto; 
  background-color: #8BD3E5;
}

</STYLE>




<script type="text/javascript">
$(window).load(function () {
			$("#Picture").fadeIn(2500, loadHeader());
			$("#row1cell1").show("explode", { number: 50 }, 9000);
			$("#row1cell2").show("blind", { number: 25 }, 9000);
			$("#row1cell3").show("explode", { number: 50 }, 9000);
			$("#row1cell4").show("blind", { number: 25 }, 9000);
			$("#row2cell1").show("blind", { number: 50 }, 9000);
			$("#row2cell2").show("explode", { number: 25 }, 9000);
			$("#row2cell3").show("blind", { number: 50 }, 9000);
			$("#row2cell4").show("explode", { number: 25 }, 9000);
			$("#row3cell1").show("explode", { number: 50 }, 9000);
			$("#row3cell2").show("blind", { number: 25 }, 9000);
			$("#row3cell3").show("explode", { number: 50 }, 9000);
			$("#row3cell4").show("blind", { number: 25 }, 9000);
			
}); 
function loadHeader(){
	$(this).delay(1500,function(){
	$("#header").fadeIn(2500, showMenu());
	});
}
function showMenu(){
	$(this).delay(1500,function(){
	$("#hideMenu").slideDown(3500, showMenu());
	});
}

</script>
</head>
<body bgcolor="#300F01">
<div id="header" style="display:block">
	<table width="65%" border="0" cellpadding="0" cellspacing="0" align="center">
		<tr><td align="center"><img border="0" src="images/header/FFF-header.gif"/></td></tr>
	</table>
</div>
<div id="initialHeader" style="display:none">
	<table width="65%" border="0" cellpadding="0" cellspacing="0" align="center">
		<tr><td><!--  <img border="0" src="images/WebsiteHeader_blank.gif"/> --> &nbsp;</td></tr>
	</table>
</div>
<table width="100%" border="0" cellpadding="0" cellspacing="0">
<tr>
	<td>
<table width="80%" border="0" cellpadding="0" cellspacing="0" align="center">
	<tr>
		<td width="17%" valign="top" align="right">&nbsp;
			<div id="hideMenu" style="display:block">
				<table width="100%" height="100%" border="0" cellpadding="8" cellspacing="4"> 
					<tr><td>&nbsp;</td></tr>
					<tr><td><a href="index.jsp"><img border="0" src="images/menuImages/Home.gif"/></a></td></tr>
					<tr><td><a href="pricing.jsp"><img border="0" src="images/menuImages/Pricing.gif"/></a></td></tr>
					<tr><td><a href="portfolio.jsp"><img border="0" src="images/menuImages/Portfolio.gif"/></a></td></tr>
					<tr><td><a href="boudoirPortfolio.jsp"><img border="0" src="images/menuImages/Boudoir.gif"/></a></td></tr>
					<tr><td><a href="invitations.jsp"><img border="0" src="images/menuImages/Invitations.gif"/></a></td></tr>
					<tr><td><a href="contactUs.jsp"><img border="0" src="images/menuImages/Contact-Us.gif"/></a></td></tr>
					<tr><td><a href="preferredVendors.jsp"><img border="0" src="images/menuImages/Preferred-Vendor.gif"/></a></td></tr>
				</table>
			</div>
		</td>
	<td align="left">
<table width="75%" border="0" cellpadding="4" cellspacing="0" bgcolor="#8BD3E5" align="left">
<tr>
	<td>
		<table width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="black">
		<tr>
			<td>
				<table width="100%" border="0" cellpadding="0" cellspacing="0">
					<tr>
						<td>&nbsp;</td>
					</tr>
				</table>
				
				
				<div id="Picture" style="display:none">
				<table width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="black">
					<tr>		
						<td align="center">	
							<table width="60%" height="100%" border="0" cellpadding="0" cellspacing="0">
								<tr>
									<td><div id="row1cell1"><img src="images/openingPage/Bonnie square.jpg"/></div></td>
									<td><div id="row1cell2"><img src="images/openingPage/Tana-square-2.jpg"/></div></td>
									<td><div id="row1cell3"><img src="images/openingPage/Tassami-square.jpg"/></div></td>
									<td><div id="row1cell4"><img src="images/openingPage/Tana-square.jpg"/></div></td>
								</tr>
								<tr>
									<td><div id="row2cell1"><img src="images/openingPage/Kyla Square.jpg"/></div></td>
									<td><div id="row2cell2"><img src="images/openingPage/Gloria square.jpg"/></div></td>
									<td><div id="row2cell3"><img src="images/openingPage/Tamara-square-2.jpg"/></div></td>
									<td><div id="row2cell4"><img src="images/openingPage/Cari Square.jpg"/></div></td>
									
								</tr>
								<tr>
									<td><div id="row3cell1"><img src="images/openingPage/Laurie square.jpg"/></div></td>
									<td><div id="row3cell2"><img src="images/openingPage/Kim square.jpg"/></div></td>
									<td><div id="row3cell3"><img src="images/openingPage/Tamara-square.jpg"/></div></td>
									<td><div id="row3cell4"><img src="images/openingPage/stella-square.jpg"/></div></td>
								</tr>
								<tr><td>&nbsp;</td></tr>
							</table>
						</td>
					</tr>
				</table>
				</div>
			</table>
			</td>
		</tr>
		
</table>
</td>
</tr>
</table>
<div style="position:relative; bottom:0; align:right"><iframe src="http://www.facebook.com/plugins/like.php?app_id=236704916357156&amp;href=http%3A%2F%2Fwww.facebook.com%2Fpages%2FFresh-Face-Forward%2F269146274253&amp;send=false&amp;layout=standard&amp;width=450&amp;show_faces=false&amp;action=like&amp;colorscheme=dark&amp;font=tahoma&amp;height=35" scrolling="no" frameborder="0" style="border:none; overflow:hidden; width:450px; height:35px;" allowTransparency="true"></iframe></div>
</body>
</html>