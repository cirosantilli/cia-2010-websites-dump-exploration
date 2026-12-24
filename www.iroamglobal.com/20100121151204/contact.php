<!DOCTYPE HTML PUBLIC '-//W3C//DTD HTML 4.01 Transitional//EN' 'http://www.w3.org/TR/html4/loose.dtd'>
<html>
<head>

<script language="javascript">
<!--
function sendFields(x) {
		pass=true;
		err_msg = 'You\'ve encounter the below: \n';
		err_txtempty = 'field is empty. \n';
		emailregex = /^([a-zA-Z0-9])+([\.a-zA-Z0-9_-])*@([a-zA-Z0-9])+(\.[a-zA-Z0-9_-]+)+$/
		
		name = document.getElementById('rtName').value;
		if(name.length == 0) {
			err_msg += '*Name '+err_txtempty;
			pass=false;
		}

		email = document.getElementById('reEmail').value;	
		if(email.length == 0) {
			err_msg += '*E-mail '+err_txtempty;
			pass=false;
		} else {
			if(!emailregex.test(email)){
				err_msg += '* E-mail entered was not a valid email. \n';
				pass=false;
			}
		}
		
		contact = document.getElementById('txtPhone').value;
		if(contact.length == 0) {
			err_msg += '*Contact No. '+err_txtempty;
			pass=false;
		}
		
		enquiry = document.getElementById('rtEnquiry').value;
		if(enquiry.length == 0) {
			err_msg += '*Enquiry '+err_txtempty;
			pass=false;
		}

		if(pass==false){
			alert(err_msg);
			//return false;
		}else{
			x.submit();
			//return true;
		}	
	}

//-->
</script>
<title>iRoam Global - ASK a question</title>
<meta name="description" content="iRoam is an international mobile roaming service for business users and consumers alike. iRoam is also the best when making and receiving international mobile phone calls especially during travelling overseas.">
<meta name="keywords" content="iroam global,international mobile">
<meta name="author" content="Mobiweb">
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<link href="main.css" rel="stylesheet" type="text/css">
<link rel="icon" type="image/ico" href="images/favicon.ico">
<style type="text/css">
<!--
body {
	background-image: url(images/bg.jpg);
}
a:link {
	text-decoration: none;
}
a:visited {
	text-decoration: none;
}
a:hover {
	text-decoration: underline;
	color: #000000;
}
a:active {
	text-decoration: none;
}
-->
</style>
<script src="js/swap_image.js" type="text/JavaScript"></script>
</head>
<body bgcolor="#FFFFFF" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0" onLoad="MM_preloadImages('images/btn_gob.png')">
<!-- ImageReady Slices (home.psd) -->
<table width="917" border="0" align="center" cellpadding="0" cellspacing="0" id="Table_01">
	<!--// Header //-->
	

	<tr>
		<td align="right" colspan="2" rowspan="2" valign="bottom" height="50">
			<a href="index.php"><img src="images/home_01.png" width="160" height="80" alt="iRoam GLobal" border="0"></a></td>
		<td height="50" colspan="3" valign="top"  style="padding-right:15px ">&nbsp;
			
		</td>
	</tr>
	<tr>
		<td colspan="2" background="images/nav_bar.png"><table width="709" height="35" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td width="85"><div align="center"><a href="index.php" class="whitemenu">Home</a></div></td>
            <td width="129"><div align="center"><a href="how.php" class="whitemenu">How It Works</a> </div></td>
            <td width="98"><div align="center"><a href="buy.php" class="whitemenu">Buy Now</a> </div></td>
            <td width="83"><div align="center"><a href="rates.php" class="whitemenu">Rates</a></div></td>
            <td width="93"><div align="center"><a href="faqs.php" class="whitemenu">F.A.Q.'s</a></div></td>
            <td width="102"><div align="center"><a href="about.php" class="whitemenu">About Us</a></div></td>
            <td width="119"><div align="center" class="menublue">Contact Us</div></td>
          </tr>
      </table></td>
		<td>
			<img src="images/home_04.png" width="27" height="35" alt=""></td>
	</tr>
	<tr>
		<td>
			<img src="images/home_05.png" width="29" height="53" alt=""></td>
		<td colspan="3" background="images/home_06.png">
			<table width="861" height="53" border="0" cellpadding="0" cellspacing="0">
				<tr>
					<td width="568">
						<form name="form1" method="post" action="member/index.php?action=login_exec">
<table width="100%"  border="0" cellpadding="4" cellspacing="0">
	<tr>
		<td width="15%" class="login" nowrap>Mobile Number:</td>
		<td width="15%" class="login"><input name="txtUsername" type="text" size="17"></td>
		<td width="11%"><span class="login">Password:</span></td>
		<td width="19%"><span class="login"><input name="txtPassword" type="password" size="17"></span></td>
		<td width="9%"><input type="image" name="Image19" id="Image19" value="" src="images/btn_go.png" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image19','','images/btn_gob.png',1)"><!--<a href="#" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image19','','images/btn_gob.png',1)"><img src="images/btn_go.png" name="Image19" width="30" height="20" border="0"></a>--></td>
		<td width="31%" valign="top" ><a href="terms_conditions.php" class="register" style="text-decoration:underline ">Register</a><br>
			<a href="forgot.php" class="register" style="text-decoration:underline ">Forgot Password? </a>
		</td>
	</tr>
</table>
</form>					</td>
					<td width="293">
						<div align="right"><span class="login">SUPPORT HOTLINE 1300 0 iRoam or 1300 047 626<br>EMAIL </span><a href="mailto:support@iroamglobal.com" class="blue" style="text-decoration:underline ">support@iroamglobal.com</a> </div>
					</td>
				</tr>
			</table>
		</td>
		<td>
			<img src="images/home_07.png" width="27" height="53" alt=""></td>
	</tr>
	
	<!--// End Header //-->
	<tr>
		<td>
			<img src="images/home_08.png" width="29" height="3" alt=""></td>
		<td colspan="3" valign="top">
			<img src="images/pattern.jpg" width="861" height="3" alt="Feel free to contact iRoam Global"></td>
		<td>
			<img src="images/home_11.png" width="27" height="3" alt=""></td>
	</tr>
	<tr>
		<td colspan="5" valign="top"><table width="100%"  border="0" cellspacing="0" cellpadding="0">
          <tr>
             <td valign="bottom" height="180" width="27" background="images/home_17.png"></td>
            <td width="94%" valign="top" bgcolor="#FFFFFF"><table width="861" border="0" cellspacing="0" cellpadding="0">
              <tr valign="top">
                <td width="296" style="padding-top:16px ">		<table width="296" border="0" cellspacing="0" cellpadding="0">
                    <tr>
                      <td bgcolor="#ddf1fe" width="296" height="32" valign="top" style="padding:5px;"><span class="blue2">What is iRoam Global? </span></td>
                    </tr>
                    <tr>
                      <td bgcolor="#ddf1fe" height="98" valign="top"><img src="images/pic1.jpg" alt="What is iRoam" width="296" height="85"></td>
                    </tr>
                    <tr>
                      <td bgcolor="#ddf1fe" valign="top" style="padding:5px;"><div align="justify"><span class="login"> iRoam Global is an international mobile roaming service for business users and consumers alike. iRoam Global is the best way to save on your telecommunication costs when making and receiving international mobile phone calls when travelling overseas.</span></div></td>
                    </tr>
                    <!--<tr><td bgcolor="#ddf1fe" height="35">&nbsp;</td></tr>-->
		</table></td>
                <td width="563" style="padding-top:16px; padding-left:20px "><table width="543" border="0" cellpadding="0" cellspacing="0">
                    <tr>
                      <td height="31" valign="top"><span class="blue2">Contact Us</span></td>
                    </tr>
                    <tr>
                      <td height="29" valign="top"><div align="justify">
                        <p class="login">
							Do you have any questions about the iRoam service? We also welcome your suggestions.<br><br>
							Please complete the form below with required fields that are marked with an *<br>
							and send us your questions and suggestions.
						</p>
                      </div></td>
                    </tr>
                    <tr>
                      <td valign="top"><table width="543" border="0" cellpadding="8" cellspacing="0" bgcolor="f7f7f7">
                        <tr>
                          <td valign="top"><form method="post">
                              <input type="hidden" name="action" value="contactus">
                                                            <table width="528"  border="0" cellpadding="0" cellspacing="0">
                                <tr valign="top">
                                  <td width="248">&nbsp;</td>
                                  <td width="271">&nbsp;</td>
                                </tr>
                                <tr valign="top">
                                  <td><span class="login">* - This is a mandatory field to fill in.</span></td>
                                  <td>&nbsp;</td>
                                </tr>
                                <tr valign="top">
                                  <td>&nbsp;</td>
                                  <td>&nbsp;</td>
                                </tr>
                                <tr valign="top">
                                  <td><table width="240" border="0" cellpadding="3" cellspacing="0">
                                      <tr>
                                        <td width="3">&nbsp;</td>
                                        <td width="83" class="login">* Full Name</td>
                                        <td width="4" class="login">:</td>
                                        <td width="127" class="login"><input name="rtName" type="text" class="login" id="rtName" size="18"></td>
                                      </tr>
                                      <tr>
                                        <td>&nbsp;</td>
                                        <td class="login">* Email Adress </td>
                                        <td class="login">:</td>
                                        <td class="login"><input name="reEmail" type="text" class="login" id="reEmail" size="18"></td>
                                      </tr>
                                      <tr>
                                        <td>&nbsp;</td>
                                        <td class="login">* Account No. </td>
                                        <td class="login">:</td>
                                        <td class="login"><input name="txtPhone" type="text" class="login" id="txtPhone" size="18"></td>
                                      </tr>
                                  </table></td>
                                  <td><table width="280" border="0" cellpadding="3" cellspacing="0">
                                      <tr>
                                        <td width="1">&nbsp;</td>
                                        <td width="62" valign="top" class="login" style="padding-top:5px ">* Your Questions / Suggestions</td>
                                        <td width="4" valign="top" class="login">:</td>
                                        <td width="189" valign="top" class="login"><textarea name="rtEnquiry" cols="25" rows="4" wrap="VIRTUAL" class="login" id="rtEnquiry"></textarea></td>
                                      </tr>
                                      <tr>
                                        <td>&nbsp;</td>
                                        <td>&nbsp;</td>
                                        <td>&nbsp;</td>
                                        <td><input name="Submit" type="image" onClick="sendFields(this.form); return false; " value="Submit" src="images/btn_submit.png" width="72" height="28"></td>
                                      </tr>
                                  </table></td>
                                </tr>
                              </table>
                          </form></td>
                        </tr>
                      </table></td>
                    </tr>
                    <tr>
                      <td valign="top">&nbsp;</td>
                    </tr>
                    <tr>
                      <td valign="top">&nbsp;</td>
                    </tr>
                </table></td>
              </tr>
            </table></td>
            <td valign="bottom" height="180" width="26" background="images/home_18.png"></td>
          </tr>
          <!--// Footer //-->
						<tr valign="top">
					<td colspan="3">
						<table width="100%" height="82"  border="0" cellpadding="0" cellspacing="0">
							<tr>
								<td>
									<table width="917" height="82" border="0" cellpadding="0" cellspacing="0">
										<tr valign="top"><td colspan="2"><img src="images/home_16.png" width="917" height="20"></td></tr>
										<tr valign="top">
										 <td width="363" class="footer" style="padding-left:18px; padding-top:5px;">&copy; Copyrights 2009 iRoam Global. Pty. Ltd. All right reserved.</td>
										 <td width="554" style="padding-right:25px; padding-top:5px;"><div align="right"><a href="index.php" class="footer"> Home |</a><a href="how.php" class="footer"> How It Works |</a><a href="buy.php" class="footer"> Buy Now |</a><a href="rates.php" class="footer"> Rates |</a><a href="faqs.php" class="footer"> FAQs |</a><a href="register.php" class="footer"> Register |</a><a href="about.php" class="footer"> About Us |</a><a href="contact.php" class="footer"> Contact Us</a></div></td>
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
		<td>
			<img src="images/spacer.gif" width="29" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="152" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="144" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="565" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="27" height="1" alt=""></td>
	</tr>		<!--// End Footer //-->
</table>
<!-- End ImageReady Slices -->
</body>
</html>