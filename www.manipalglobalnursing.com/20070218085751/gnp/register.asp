
<html>
<head>
	<link rel="Stylesheet" type="text/css" href="/style.css">
	<title>Manipal Universal Learning</title>
	<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">	
	<script type="text/javascript" language="JavaScript1.2" src="/gnp/stm31.js"></script>	
	<script src="/gnp/validation_edited.js" type="text/javascript" language="javascript"></script>
	<script>
		function formCheck(theform) {
			if (!validRadioSelected(theform.sidneeded,"Do your have a SID Number"))
				return false;
				
			if (theform.sidneeded[0].checked) {
				if (!validRequired(theform.sidid,"SID Registration No."))
				return false;
			}
				
			if (!validRequired(theform.username,"User Name"))
				return false;
			
			if (!validRequired(theform.password,"Password"))
				return false;	
				
			if (!validRequired(theform.firstname,"First Name"))
				return false;
			
			if (!validRequired(theform.surname,"Surname"))
				return false;
			
			if (!validRequired(theform.regno,"Reg. No."))
				return false;	
			
			if (!validEmail(theform.emailid,"Email id",true))
				return false;
			
			if (!validRequired(theform.phoneno,"Phone Number"))
				return false;
					
			if (!validSelection(theform.profession,"profession"))
				return false;
			
			if (!validRequired(theform.hospitalname,"Name of the Hospital"))
				return false;
			
			if (!validRequired(theform.city,"City/State"))
				return false;
		}
		</script>
</head>
<SCRIPT language=JavaScript src="Templates/menu_array.js"type=text/javascript>
</SCRIPT>
<SCRIPT language=JavaScript src="mmenu.js" type=text/javascript>
</SCRIPT>
<body leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">
<table width="780" border="0" align="center" cellpadding="0" cellspacing="0">
  <tr> 
    <td> <table width="100%" border="0" cellspacing="0" cellpadding="0">
        <tr>
		  <td width="18%"><img src="../images/index(s)_01.jpg" width="139" height="116"></td>      
          <td width="16%"><img src="../images/index(s)_02.jpg" width="124" height="116"></td>      
          <td width="19%"><img src="../images/index(s)_03.jpg" width="178" height="116"></td>
          <td width="29%"><img src="../images/index(s)_04.jpg" width="117" height="116"></td>
          <td width="18%" valign="top">
<table width="100%" border="0" cellspacing="0" cellpadding="0">
        <tr>
                <td width="60%"><a href="../index.htm"><img src="../images/kmc_07.jpg" width="63" height="18" border="0"></a></td>
       <td width="5%">&nbsp;</td>
                <td width="35%"><a href="../site.htm"><img src="../images/kmc_08.jpg" width="64" height="18" border="0"></a></td>
        </tr>
        <tr>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
        </tr>
      </table></td>
		 </tr>
      </table>
    
  </tr>
  <tr> 
    <td height="23" colspan="5">&nbsp;</td>
  </tr>
  <tr> 
    <td colspan="5"><img src="../images/spacer.gif" width="100" height="5"></td>
  </tr>
	<tr> 
    <td colspan="5"><table width="100%" border="0" cellspacing="0" cellpadding="0">
        <tr> 
          <td align="center" valign="top"><table width="100%" border="0" cellspacing="0" cellpadding="0">
              <tr> 
                <td width="82%" valign="top"><!-- InstanceBeginEditable name="content" -->
                  <table width="100%" border="0" cellspacing="0" cellpadding="3" class="content_new">
                    <tr> 
                      <td class="head">REGISTRATION FORM</td>
                    </tr>
                    <tr> 
                      <td>&nbsp;</td>
                    </tr>
                    <tr> 
                      <td>
												
	
									
						<p class="m10" align="justify">To take a Free sample test you will have to register by filling up the form given below with all the neccesary details. With the completion of this registration form you will be able to take the sample test which has been provided explicilty for those who <I> don't have a SID registration number.</I> </p>
						<p class="m10" align="justify">However, if you have a SID registration number, you can attend all the tests available in Testing Services. <a href="/gnp/sid.asp")'>Click here to know more about SID registration number.</a>
						</p>
							
							<form name="theform" method="post" action="register.asp" onSubmit="return formCheck(this)">
													<TABLE width="100%" border=1 align=center cellPadding=3 cellSpacing=0 borderColor=#e0e0e0 class="content_new">
                          <TBODY>
													
                            <TR rowspan="2" bgcolor="#A2BCE7">
														
															<td class="m8b" colspan="3">
																Do you have a SID registration number? <span class="needed">*</span>
																YES<input type="radio" name="sidneeded" class="m8" value="Yes" >									
																NO<input type="radio" name="sidneeded" class="m8" value="No" >
																<br><br>SID Registration Number
																<input type="text" name="sidid" size="16" class="m8" value="">						
														 </td>
														</tr>
														
														<tr bgcolor="#A2BCE7">
															<td class="m8b">User Name <span class="red">*</span></td>
															<td colspan=3 bgcolor=#F0F5FA><input type="text" name="username" size="20" class="m8" value=""></td>
														</tr>
														<tr bgcolor="#F8F8F8">
															<td class="m8b" bgcolor="#A2BCE7">Password<span class="red">*</span></td>
															<td colspan=3 bgcolor=#F0F5FA><input type="password" name="password" size="20" class="m8" value=""></td>
														</tr>
														<tr bgcolor="#E0E0E0">
															<td class="m8b" bgcolor="#A2BCE7">First Name <span class="red">*</span></td>
															<td colspan=3 bgcolor=#F0F5FA><input type="text" name="firstname" size="20" class="m8" value=""></td>
														</tr>
														<tr  bgcolor="#F8F8F8">
															<td class="m8b" bgcolor="#A2BCE7">Surname <span class="red">*</span></td>
															<td colspan=3 bgcolor=#F0F5FA><input type="text" name="surname" size="20" class="m8"  value=""></td>
														</tr>										
														<tr bgcolor="#E0E0E0">
															<td class="m8b" bgcolor="#A2BCE7">Nursing Council Registration No <span class="red">*</span></td>
															<td colspan=3 bgcolor=#F0F5FA><input type="text" name="regno" size="20" class="m8" value=""></td>
														</tr>
														<tr bgcolor="#F8F8F8">
															<td class="m8b" bgcolor="#A2BCE7"width="35%">E-mail ID<span class="red">*</span></td>
															<td colspan=3 bgcolor=#F0F5FA><input type="text" name="emailid" size="25" class="m8" value=""></td>
														</tr>			
														<tr bgcolor="#E0E0E0">
															<td class="m8b" bgcolor="#A2BCE7"width="30%">Contact No<span class="red">*</span></td>
															<td colspan=3 bgcolor=#F0F5FA><input type="text" name="phoneno" size="20" class="m8" value=""></td>
														</tr>	
														<tr bgcolor="#F8F8F8">
															<td class="m8b" bgcolor="#A2BCE7"width="30%">Profession<span class="red">*</span></td>
															<td colspan=3 bgcolor=#F0F5FA>
																<select name="profession" class="m8" width="40">
																	<option value="">--Select--</option>
																	<option value="Student" >Student</option>
																	<option value="Staff Nurse" >Staff Nurse</option>
																	<option value="Nurse Administrator" >Nurse Administrator</option>
																	<option value="Nursing Facility" >Nursing Faculty</option>														
																</select>
															</td>
														</tr>	
														<tr bgcolor="#E0E0E0">
															<td class="m8b" bgcolor="#A2BCE7"width="20%" rowspan="2">Practice Region <span class="red">*</span></td>
															<td class="m8b"bgcolor=#F0F5FA>Name of the Hospital</td>
															<td bgcolor=#F0F5FA><input type="text" name="hospitalname" size="20" class="m8" value=""></td>
														</tr>
														<tr bgcolor="#E0E0E0">
															<td bgcolor=#F0F5FA class="m8b" width="30%">City/State </td>
															<td bgcolor=#F0F5FA><input type="text" name="city" size="20" class="m8" value=""></td>
														</tr>			
														<tr bgcolor="#F8F8F8">
															<td colspan="4" bgcolor="#A2BCE7"align="center"><input type="submit" class="m8" name="submit" value="Submit"></td>
														</tr>
													</table>
												</form>

</td>
                    </tr>

                    <tr> 
                      <td>&nbsp;</td>
                    </tr>                    
                  </table>
                  <!-- InstanceEndEditable --></td>
                <td width="0%" valign="top" bgcolor="#999999"><img src="../images/spacer.gif" width="1" height="1"></td>
               <td width="" align="right" valign="top"> <table width="131" border="0" cellspacing="1" cellpadding="1">
                    <tr> 
                      <td width="86%" align="right"> <table width="98%" border="0" cellspacing="0" cellpadding="0">
                          <tr> 
                            <td colspan="2" class="education">Immigration Forms</td>
                          </tr>
                          <tr bgcolor="5889EF"> 
                            <td colspan="2"><img src="../images/spacer.gif" width="1" height="1"></td>
                          </tr>
                          <tr> 
                            <td width="28%" bgcolor="5889EF"><img src="../images/spacer.gif" width="1" height="1"></td>
                            <td width="52%"><img src="  ../images/spacer.gif" width="1" height="2"></td>
                          </tr>
                          <tr> 
                            <td colspan="2"><a href="../immigration.htm"><img src="../images/img1.jpg" alt="" width=75 height=70 border="0"></a></td>
                          </tr>
                        </table></td>
                    </tr>
                    <tr> 
                      <td align="right"> <table width="98%" border="0" cellspacing="0" cellpadding="0">
                          <tr> 
                            <td colspan="2" class="education">FAQ's</td>
                          </tr>
                          <tr bgcolor="5889EF"> 
                            <td colspan="2"><img src="../images/spacer.gif" width="1" height="1"></td>
                          </tr>
                          <tr> 
                            <td width="28%" bgcolor="5889EF"><img src="../images/spacer.gif" width="1" height="1"></td>
                            <td width="72%"><img src="  ../images/spacer.gif" width="1" height="2"></td>
                          </tr>
                          <tr> 
                            <td colspan="2"><a href="../faq.htm"><img src="../images/img2.jpg" alt="" width=75 height=70 border="0"></a></td>
                          </tr>
                        </table></td>
                    </tr>
                    <tr> 
                      <td align="right"> <table width="98%" border="0" cellspacing="0" cellpadding="0">
                          <tr> 
                            <td colspan="2" class="education">Testimonials</td>
                          </tr>
                          <tr bgcolor="5889EF"> 
                            <td colspan="2"><img src="../images/spacer.gif" width="1" height="1"></td>
                          </tr>
                          <tr> 
                            <td width="28%" bgcolor="5889EF"><img src="../images/spacer.gif" width="1" height="1"></td>
                            <td width="72%"><img src="  ../images/spacer.gif" width="1" height="2"></td>
                          </tr>
                          <tr> 
                            <td colspan="2"><a href="../testimonials.htm"><img src="../images/img3.jpg" alt="" width=75 height=70 border="0"></a></td>
                          </tr>
                        </table></td>
                    </tr>
				</table></td>
              </tr>
            </table></td>
        </tr>
        <tr> 
          <td>&nbsp;</td>
        </tr>
      </table></td>
  </tr>
  <tr> 
    <td colspan="5"><img src="../images/spacer.gif" width="100" height="5"></td>
  </tr>
  <tr> 
    <td height="20" colspan="5" bgcolor="0F73B9" class="copyright"> 
      <table width="100%" border="0" cellspacing="0" cellpadding="0">
        <tr class="copyright"> 
          <td>@2006 Manipal Group</td>
        </tr>
      </table></td>
  </tr>
</table>
</body>
<!-- InstanceEnd --></html>
