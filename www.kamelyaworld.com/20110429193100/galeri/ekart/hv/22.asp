<html>

<head>
<meta http-equiv="Content-Type" content="text/html; charset=windows-1254">

</head>

<body>

<table border="0" width="43%" id="table1">
	<tr>
		<td>
		<img border="0" src="images/22.jpg" width="450" height="300"></td>
	</tr>
	<tr>
		<td><br>
			<table border="0" width="437" id="table2">
		<form method="POST" target="_self" action="mailform.asp" name="emailform" style="text-align: left" onSubmit="return checkData()">
 <input type="hidden" name="pict" size="3" tabindex="1" style="font-family: Tahoma; color: #808080; font-size: 8pt; " value="22">
		
<script language="JavaScript">

<!--
                        function checkData (){
                        
                         
                          if (document.emailform.name.value == "") {
                                        alert("Adınızı Girmediniz !")
                                        document.emailform.name.focus();
                                        return false;

                                }

                          
                          if (document.emailform.smail.value == "") {
                                        alert("Gönderilecek Adresi Girmediniz !")
                                        document.emailform.smail.focus();
                                        return false;

                                }
                       

                        }
// -->

</script>

				<tr>
					<td valign="top">&nbsp;</td>
					<td valign="top" width="85">
					<font face="Tahoma" style="font-size: 8pt">Name :</font></td>
					<td width="315" valign="top">
			<INPUT 
            style="border:1px solid #000080; PADDING-LEFT: 4px; FONT-SIZE: 9px; WIDTH: 143; PADDING-TOP: 3px; FONT-FAMILY: Tahoma; HEIGHT: 16; border-spacing: 0px" 
            name=name tabindex="1" size="15"></td>
				</tr>
				<tr>
					<td valign="top">&nbsp;</td>
					<td valign="top" width="85">
					<font face="Tahoma" style="font-size: 8pt">Your e-mail :</font></td>
					<td width="315" valign="top">
			<INPUT 
            style="border:1px solid #000080; PADDING-LEFT: 4px; FONT-SIZE: 9px; WIDTH: 143; PADDING-TOP: 3px; FONT-FAMILY: Tahoma; HEIGHT: 16; border-spacing: 0px" 
            name=ymail tabindex="2" size="15"></td>
				</tr>
				<tr>
					<td valign="top">&nbsp;</td>
					<td valign="top" width="85">
					<font face="Tahoma" style="font-size: 8pt">Send e-mail :</font></td>
					<td width="315" valign="top">
			<INPUT 
            style="border:1px solid #000080; PADDING-LEFT: 4px; FONT-SIZE: 9px; WIDTH: 143; PADDING-TOP: 3px; FONT-FAMILY: Tahoma; HEIGHT: 16; border-spacing: 0px" 
            name=smail tabindex="3" size="15"></td>
				</tr>
				<tr>
					<td valign="top">&nbsp;</td>
					<td valign="top" width="85">
					<font face="Tahoma" style="font-size: 8pt">Explanation :</font></td>
					<td width="315" valign="top">
						<textarea rows="5" name="expr" cols="48" style="font-family: Tahoma; font-size: 8pt; border: 1px solid #000080" tabindex="4"></textarea></td>

				</tr>
				<tr>
					<td valign="top">&nbsp;</td>
					<td valign="top" width="85">&nbsp;</td>
					<td width="315" valign="top">
					<p align="center">
              <input OnClick="return sil_onay()" type="submit" value="SEND MAIL" style="color: #000000; font-family: Tahoma; font-size: 8pt; " tabindex="20"></td>
				</tr>
				</form>
		</table>
</td>
	</tr>
</table>

</body>

</html>