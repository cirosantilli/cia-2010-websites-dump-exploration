



<link href="images/style.css" rel="stylesheet" type="text/css">
	<script>

function Send(){
 
	if(document.forms.pwd.email_1.value == "")
		{
			alert('Please enter an email address');
		
		}

			else
			{
				
				document.forms[0].submit();
			}
			
	
}
</script>
<form name="pwd" method="post" action="logon_memberEmailReminderRequest_process.php" enctype="multipart/form-data">
<table   width="100%"  align="right"  >
<TR>
      <TD height="30"  >
	  <img src="http://www.myworldsites.com/images/recover_password.jpg" >
	 </TD>
    </TR>
<TR><Td>
<table   width="100%" height="100%">             
  
	
	
		<TR><td height="170"  ><table width="98%">
  <tr>
    <td>
</TD></TR>
	<tr>
	              <td width="26%" class="white_main_heading"> E-Mail Address :</td>
	  <td width="74%" colspan="2"><input name="email_1" type="text"  size="30"></td>
	</tr>
	<tr>
	  <td rowspan="2">&nbsp;</td>
	  
	</tr>
	<tr>
	  <td colspan="2">
	   <br>
	   <input type="button" value="Continue" onClick="Send();" class="button">
	 
	  </td>
	</tr>
	<TR><TD>
	
	</TD></TR>				 
  </table>
  </td>
  </tr>
</table>
	</TD></TR>				 
  </table>			  
</form>
			
	