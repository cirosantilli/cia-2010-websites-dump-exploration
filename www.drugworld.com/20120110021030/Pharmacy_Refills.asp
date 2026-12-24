<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">


<html>
<head>
<title>Drug World</title>
<link rel="stylesheet" type="text/css" href="css/style.css">
<script language="javascript">
	function isNumeric(obj) {
		if (obj.value != "") {
			str = obj.value + "";
			value = obj.value * 1;
			if (str.indexOf(".") > -1) {
				alert("Please input round number.");
				obj.value = "";
				obj.focus();
			}
			else {
				if(isNaN(value)) {
					alert("Please input number.");
					obj.value = "";
					obj.focus();
				}
			}
		}
	}

	function refillform (obj) {
		msg= "";

		if (document.refill.FirstName.value == ""){
			msg=msg + "First Name\t\n";
		}
		else {
			tmpStr = document.refill.FirstName.value.toLowerCase();
			strLen = tmpStr.length;
			tmpChar = tmpStr.substring(0,1).toUpperCase();
			postString = tmpStr.substring(1,strLen);
			document.refill.FirstName.value = tmpChar + postString;
		}
		if (document.refill.LastName.value == ""){
			msg=msg + "Last Name\t\n";
		}
		else {
			tmpStr = document.refill.LastName.value.toLowerCase();
			strLen = tmpStr.length;
			tmpChar = tmpStr.substring(0,1).toUpperCase();
			postString = tmpStr.substring(1,strLen);
			document.refill.LastName.value = tmpChar + postString;
		}
		if (document.refill.CallBackAreaCode.value == ""){
			msg=msg + "Phone Area code\t\n";
		}
		if (document.refill.CallBackPrefix.value == ""){
			msg=msg + "Phone first 3 digits\t\n";
		}
		if (document.refill.CallBackNumber.value == ""){
			msg=msg + "Phone last 4 digits\t\n";
		}
		if (document.refill.EmailAddress.value == ""){
			msg=msg + "Email\t\n";
		}
		else {
			tmpStr = document.refill.EmailAddress.value.toLowerCase();
			document.refill.EmailAddress.value = tmpStr;
		}
		if (document.refill.Rx1.value == ""){
			msg=msg + "Prescription Number(Rx)\t\n";
		}
		
		if (msg != "") {
			alert ("Please correct the following field(s):\t\n" + msg);
			return false;
		}
		else {
			obj.disabled = true;
			document.refill.submit();
			return true;
		}	
	}
</script>
</head>

<body>
<a name="top"></a>
<table border="0" cellpadding="0" cellspacing="0" width=810 align="center">
	<tr>
		<TD><img src="graphics/spacer.gif" alt="" width="1" height="10" border="0"></TD>
	</tr>
</table>	
<table border="0" cellpadding="0" cellspacing="0" width=810 align="center">
	<tr>
		<td width=15><img src="graphics/corner_top_left.gif" alt="" width="15" height="15" border="0"></td>
		<td width=770 bgcolor="#ffffff"><img src="images/spacer.gif" alt="" width="1" height="1" border="0"></td>
		<td width=15><img src="graphics/corner_top_right.gif" alt="" width="15" height="15" border="0"></td>
	</tr>
	<tr>
		<td width=15 bgcolor="#ffffff"><img src="graphics/spacer.gif" alt="" width="15" height="500" border="0"></td>
		<td bgcolor="#ffffff" align="center" valign="top">		
		<!-------------##########content from here#########------------------------------->
		<table border="0" cellpadding="0" cellspacing="0" width=789 align="center">
			<tr>
				<TD valign="top"><a href="index.html"><img src="graphics/top_logo_02.gif" alt="" width="264" height="32" border="0"></a></TD>
				<td valign="bottom" align="right">
					<table border="0" cellpadding="0" cellspacing="0">
						<tr>
							<tr>
							<TD><a href="index.html" class="top_nav">Home</a></TD>
							<TD class="top_nav">&nbsp;|&nbsp;</TD>
							<td><a href="Company_ContactUs.html" class="top_nav">Contact Us</a></td>
							<TD class="top_nav">&nbsp;|&nbsp;</TD>
							<td><a href="Pharmacy_Refills.asp"><img src="graphics/btn_refills.gif" alt="" width="73" height="24" border="0"></a></td>
						</tr>
						</tr>
					</table>
				</td>
			</tr>
			<tr>
				<td colspan=2><img src="graphics/spacer.gif" alt="" width="1" height="12" border="0"></td>
			</tr>
		</table>
		<!-------------########## top navigation #########------------------------------->
		<table border="0" cellpadding="0" cellspacing="0" width=789>
			<tr>
				<TD><img src="graphics/top_nav_pharmarcy.gif" alt="" width="195" height="25" border="0"></TD>
				<TD><img src="graphics/spacer.gif" alt="" width="3" height="1" border="0"></td>
				<TD><img src="graphics/top_nav_stores.gif" alt="" width="195" height="25" border="0"></TD>
				<TD><img src="graphics/spacer.gif" alt="" width="3" height="1" border="0"></TD>
				<TD><img src="graphics/top_nav_health.gif" alt="" width="195" height="25" border="0"></TD>
				<TD><img src="graphics/spacer.gif" alt="" width="3" height="1" border="0"></TD>
				<TD><img src="graphics/top_nav_company.gif" alt="" width="195" height="25" border="0"></TD>
			</tr>
			<tr>
				<TD bgcolor="#D0804B" align="center" valign="top">
					<table border="0" cellpadding="0" cellspacing="0" width=195>
						<tr>
							<td width=20>&nbsp;</td>
							<td class="link_nav_on_red" width=10>&raquo;&nbsp;</td>
							<td class="link_nav_on_red" width=150>Refills</td>
						</tr>
						<tr onMouseOver="this.bgColor='#E2B191';" onMouseOut="this.bgColor='#D0804B';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="Pharmacy_Services.html" class="link_nav">Services</a></td>
						</tr>
						<tr onMouseOver="this.bgColor='#E2B191';" onMouseOut="this.bgColor='#D0804B';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="Community_Resources.html" class="link_nav">Community Resources</a></td>
						</tr>
						<tr onMouseOver="this.bgColor='#E2B191';" onMouseOut="this.bgColor='#D0804B';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="Company_Vaccines.html" class="link_nav">Vaccine Clinics</a></td>
						</tr>
							<tr onMouseOver="this.bgColor='#E2B191';" onMouseOut="this.bgColor='#D0804B';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="Pharmacy_ScriptSaver.html" class="link_nav">ScriptSaver</a></td>
						</tr>
					</table>
				</TD>
				<TD><img src="graphics/spacer.gif" alt="" width="3" height="1" border="0"></td>
				<TD bgcolor="#AAB576" align="center" valign="top">
					<table border="0" cellpadding="0" cellspacing="0" width=195>
						<tr onMouseOver="this.bgColor='#CBD2AB';" onMouseOut="this.bgColor='#AAB576';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="InStore_Depts.html" class="link_nav">Departments</a></td>
						</tr>
						<tr onMouseOver="this.bgColor='#CBD2AB';" onMouseOut="this.bgColor='#AAB576';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="InStore_Photo.html" class="link_nav"> Digital Print Center</a></td>
						</tr>
					</table>
				</TD>
				<TD><img src="graphics/spacer.gif" alt="" width="3" height="1" border="0"></TD>
				<TD bgcolor="#E0AB59" align="center" valign="top">
					<table border="0" cellpadding="0" cellspacing="0" width=195>
						<tr onMouseOver="this.bgColor='#ECCC99';" onMouseOut="this.bgColor='#E0AB59';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="HHC_About.html" class="link_nav">About</a></td>
						</tr>
						<tr onMouseOver="this.bgColor='#ECCC99';" onMouseOut="this.bgColor='#E0AB59';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="HHC_Rentals.html" class="link_nav"> Rentals</a></td>
						</tr>
						<tr onMouseOver="this.bgColor='#ECCC99';" onMouseOut="this.bgColor='#E0AB59';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="HHC_Shop.html" class="link_nav">Shop Online </a></td>
						</tr>
					</table>
				</TD>
				<TD><img src="graphics/spacer.gif" alt="" width="3" height="1" border="0"></TD>
				<TD bgcolor="#86A6A5" align="center" valign="top">
					<table border="0" cellpadding="0" cellspacing="0" width=195>
						<tr onMouseOver="this.bgColor='#B5C9C8';" onMouseOut="this.bgColor='#86A6A5';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="Company_Locations.html" class="link_nav">Locations</a></td>
						</tr>
						<tr onMouseOver="this.bgColor='#B5C9C8';" onMouseOut="this.bgColor='#86A6A5';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="Company_AboutUs.html" class="link_nav">About Us</a></td>
						</tr>
						<tr onMouseOver="this.bgColor='#B5C9C8';" onMouseOut="this.bgColor='#86A6A5';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="Company_Careers.html" class="link_nav">Careers</a></td>
						</tr>
						<tr onMouseOver="this.bgColor='#B5C9C8';" onMouseOut="this.bgColor='#86A6A5';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="Company_WholesaleRD.html" class="link_nav">Wholesale R&D </a></td>
						</tr>
						<tr onMouseOver="this.bgColor='#B5C9C8';" onMouseOut="this.bgColor='#86A6A5';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="Community_FundRaisers.html" class="link_nav">Fundraisers</a></td>
						</tr>
						<tr onMouseOver="this.bgColor='#B5C9C8';" onMouseOut="this.bgColor='#86A6A5';">
							<td width=20>&nbsp;</td>
							<td class="link_nav" width=10>&raquo;&nbsp;</td>
							<td class="link_nav" width=150><a href="Company_ContactUs.html" class="link_nav">Contact Us</a></td>
						</tr>
						<tr>
							<td colspan=2><img src="graphics/spacer.gif" alt="" width="1" height="4" border="0"></td>
						</tr>
					</table>
				</TD>
			</tr>
		</table>   	
		<!-----------end of top header--------------------->
		<!-----------end of top header--------------------->
		<table border="0" cellpadding="0" cellspacing="0" width=789 align="center">
			<tr>
				<td><img src="graphics/spacer.gif" alt="" width="1" height="3" border="0"></td>
			</tr>
			<tr>
				<td bgcolor="#D0804B"><img src="graphics/spacer.gif" alt="" width="1" height="5" border="0"></td>
			</tr>
			<tr>
				<td><img src="graphics/spacer.gif" alt="" width="1" height="4" border="0"></td>
			</tr>
			<tr>
				<td><img src="graphics/title_Refill.gif" alt="" width="400" height="34" border="0"></td>
			</tr>
			<tr>
				<td background="graphics/line_dot_red01.gif"><img src="graphics/spacer.gif" alt="" width="1" height="5" border="0"></td>
			</tr>
			<tr>
				<td><img src="graphics/spacer.gif" alt="" width="1" height="10" border="0"></td>
			</tr>
		</table>
		<!-------------########## content goes here#########------------------------------->
		<table border="0" cellpadding="0" cellspacing="0" width=789 align="center">
			<tr>
				<td width=10><img src="graphics/spacer.gif" alt="" width="10" height="320" border="0"></td>
				<td width=779 align="center" valign="top">
					<table border="0" cellpadding="0" cellspacing="0" width=700>
						<tr>
							<td>
								With just one simple step you can order a refill for your prescription, and have it waiting at your neighborhood store, or delivered to your home! 
								<p></p>
							</td>
						</tr>
						<tr>
							<td align="center">
							<FORM name="refill" action="http://centralrefill.com/refill_dones.php" method="post">
							<INPUT type=hidden value="k4h52g42g5iy245yi252" name="store">
								<table border="0" cellpadding="0" cellspacing="3" width=600 class="table_outline">
									<tr>
										<td>
											<table border="0" cellpadding="0" cellspacing="3" width=600 bgcolor="#eeeeee">
												<tr>
													<td width=120><strong>First Name:</strong></td>
													<td width=480><INPUT maxLength="100" name="FirstName" value=""></td>
												</tr>
												<tr>
													<td><strong>Last Name:</strong></td>
													<td><INPUT maxLength="100" name="LastName" value=""> </td>
												</tr>
												<tr>
													<td><strong>Phone Number:</strong> </td>
													<td>(<INPUT  maxLength="3" size="3" name="CallBackAreaCode" onChange="isNumeric(this)">) <INPUT  maxLength="3" size="3" name=CallBackPrefix onChange="isNumeric(this)"> - <INPUT  maxLength="4" size="4" name=CallBackNumber onChange="isNumeric(this)"> </td>
												</tr>
												<tr>
													<td><strong>E-mail Address: </strong></td>
													<td><INPUT maxLength="100" size="30" name="EmailAddress"></td>
												</tr>
											</table>
										</td>		
									<tr>
										<td>
										<img src="graphics/spacer.gif" alt="" width="1" height="3" border="0">
										</td>
									</tr>
									<tr>
										<td colspan=2 background="graphics/line_dot_gray04.gif"><img src="graphics/spacer.gif" alt="" width="1" height="1" border="0"></td>
									</tr>
									<tr>
										<td>
										<img src="graphics/spacer.gif" alt="" width="1" height="3" border="0">
										</td>
									</tr>
									<tr>
										<td>
										<strong>Would you like the pharmacy to contact your doctor if your prescription needs authorization? </strong>
										</td>
									</tr>
									<tr>
										<td>
										<INPUT class=chkboxcolor type=radio value=ContactDoctor name=NeedsAuthorization>Yes
										<INPUT class=chkboxcolor type=radio value=DontContactDoctor name=NeedsAuthorization>No
										</td>
									</tr>
									<tr>
										<td class="text_note">
										*** <strong>Privacy policy:</strong> Drug World will not sell your name or information to any other company or organization. Your prescription information and personal information entered on this form is not stored in any database or shared with anyone other than the Pharmacy filling your prescription. 
										</td>
									</tr>
									<tr>
										<td>
										<img src="graphics/spacer.gif" alt="" width="1" height="3" border="0">
										</td>
									</tr>
									<tr>
										<td  background="graphics/line_dot_gray04.gif"><img src="graphics/spacer.gif" alt="" width="1" height="1" border="0"></td>
									</tr>
									<tr>
										<td>
										<img src="graphics/spacer.gif" alt="" width="1" height="3" border="0">
										</td>
									</tr>
									<tr>
										<td>
											<table border="0" cellpadding="0" cellspacing="3" width=100%>
												<tr>
													<td>
													Prescription #1: <INPUT maxLength="7" size="7" name="Rx1" value="">
													<br>
													Prescription #2: <INPUT maxLength="7" size="7" name="Rx2" value=""> 
													<br>
													Prescription #3: <INPUT maxLength="7" size="7" name="Rx3" value="">
													<br>
													Prescription #4: <INPUT maxLength="7" size="7" name="Rx4" value=""> 
													<br>
													Prescription #5: <INPUT maxLength="7" size="7" name="Rx5" value="">
													<br>
													Prescription #6: <INPUT maxLength="7" size="7" name="Rx6" value=""> 
													<br>
													Prescription #7: <INPUT maxLength="7" size="7" name="Rx7" value="">
													<br>
													Prescription #8: <INPUT maxLength="7" size="7" name="Rx8" value=""> 
													<br>
													</td>
													<td>
													<img src="graphics/img_predescript.gif" alt="" width="400" height="214" border="0">
													</td>
												</tr>
											</table>
										</td>
									</tr>
									<tr>
										<td>
										<img src="graphics/spacer.gif" alt="" width="1" height="3" border="0">
										</td>
									</tr>
									<tr>
										<td  background="graphics/line_dot_gray04.gif"><img src="graphics/spacer.gif" alt="" width="1" height="1" border="0"></td>
									</tr>
									<tr>
										<td>
										<img src="graphics/spacer.gif" alt="" width="1" height="3" border="0">
										</td>
									</tr>
									<tr>
										<td>
										<strong>Would you like to:</strong>
										</td>
									</tr>
									<tr>
										<td>
										<select name="DeliveryMethod">
											<option value="Pickup" >In Store Pickup</option>
											<option value="Delivery" >Delivery (store Service)</option>
											
										</select>
										</td>
									</tr>
									<tr>
										<td>
										<img src="graphics/spacer.gif" alt="" width="1" height="3" border="0">
										</td>
									</tr>
									<tr>
										<td  background="graphics/line_dot_gray04.gif"><img src="graphics/spacer.gif" alt="" width="1" height="1" border="0"></td>
									</tr>
									<tr>
										<td>
										<img src="graphics/spacer.gif" alt="" width="1" height="3" border="0">
										</td>
									</tr>
									<!--<tr>
										<td>
										<strong>Which store would you like to use?:</strong><BR>
										<input type="Radio" name="StoreID" value="Pickup"  >&nbsp;182 South Main Street, New City, NY <BR>
								        <input type="Radio" name="StoreID" value="Mail"    >&nbsp;312 Route 59, Central Nyack, NY<BR>
								        <input type="Radio" name="StoreID" value="Delivery">&nbsp;287 N. Main Street, Spring Valley, NY<BR>
								        <input type="Radio" name="StoreID" value="Mail"    >&nbsp;55 Chestnut Street, Cold Spring, NY<BR>
								        <input type="Radio" name="StoreID" value="Mail"    >&nbsp;5094 Route 22, Amenia, NY<BR>
								        <input type="Radio" name="StoreID" value="Mail"    >&nbsp;1004 Main Street, Fishkill, NY<BR>
								
										<INPUT type=hidden value=StoreID name=required> 
										<INPUT type=hidden value=radio name=StoreID.type> 
										<INPUT type=hidden value=3 name=StoreID.count> 
										<INPUT type=hidden value="You must indicate a method of receiving your order." name=StoreID.message> 
										</td>
									</tr> -->
									<tr>
										<td>
										<strong>Which store would you like to use?:</strong><BR>
										<select name=store>
											<option value =k4h52g42g5iy245yi252> Central Nyack 
											<option value =23fwpa23dfer239343hj> Spring Valley 
											<option value =fs23ksnfowkefwefoinw> Cold Spring 
										</select>
										</td>
									</tr>
									<tr>
										<td>
										<img src="graphics/spacer.gif" alt="" width="1" height="3" border="0">
										</td>
									</tr>
									<tr>
										<td background="graphics/line_dot_gray04.gif"><img src="graphics/spacer.gif" alt="" width="1" height="1" border="0"></td>
									</tr>
									<tr>
										<td>
										<img src="graphics/spacer.gif" alt="" width="1" height="3" border="0">
										</td>
									</tr>
									<tr>
										<td align="center"><input type="image" name="gobt" src="graphics/btn_submit.gif" alt="submit now!" onClick="return refillform(this);"></td>
									</tr>
									<tr>
										<td>
											&nbsp;<br>
											<font color="#FF0000">***Please click "Submit" only once and wait for confirmation. There will be a delay for processing</font>
											&nbsp;<br>
											***Please note that there are many possible reasons why we might not be able to fill your prescription for the time you requested. 
											Some of these reasons include: if there are no more refills allotted for that prescription, the prescription requested is over one (1) year old, or if we are out of stock. 
											
											<P>
										</td>
									</tr>
								</table>
								</form>		
							</td>
						</tr>	
					</table>	
				</td>
			</tr>
		</table>
		<!-------------##########end of content#########------------------------------->
		<!-----------gototop--------->
		<table border="0" cellpadding="0" cellspacing="0" width=789>
			<tr>
				<td align="right">
				&nbsp;<br>
				<a href="#top" class="link_orange_en">^ go to top</a></td>
			</tr>
		</table>
		<!-------------##########end of content#########------------------------------->
		</td>
		<td width=15 bgcolor="#ffffff"><img src="graphics/spacer.gif" alt="" width="15" height="1" border="0"></td>
	</tr>
	<tr>
		<td width=15><img src="graphics/corner_btm_left.gif" alt="" width="15" height="15" border="0"></td>
		<td width=770 bgcolor="#ffffff"><img src="images/spacer.gif" alt="" width="1" height="1" border="0"></td>
		<td width=15><img src="graphics/corner_btm_right.gif" alt="" width="15" height="15" border="0"></td>
	</tr>
</table>
<table border="0" cellpadding="0" cellspacing="0" width=810 align="center">
	<tr>
		<TD class="copyRight" align="center">&nbsp;</TD>
	</tr>
	<tr>
		<TD><img src="graphics/spacer.gif" alt="" width="1" height="10" border="0"></TD>
	</tr>
</table>


			
</body>
</html>
