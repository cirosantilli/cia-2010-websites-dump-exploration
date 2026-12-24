
<html>
<head>
<title>loginsimple</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<link href="templates/azules3/azules3.css" rel="stylesheet" type="text/css">
<style type="text/css">
<!--
body {
	background-color: #FFFFFF;
}
#Layer1 {
	position:absolute;
	left:26px;
	top:13px;
	width:375px;
	height:109px;
	z-index:1;
}
#Layer2 {
	position:absolute;
	left:717px;
	top:60px;
	width:251px;
	height:55px;
	z-index:2;
}
-->
</style>
<script type="text/javascript">
<!--
function MM_reloadPage(init) {  //reloads the window if Nav4 resized
  if (init==true) with (navigator) {if ((appName=="Netscape")&&(parseInt(appVersion)==4)) {
    document.MM_pgW=innerWidth; document.MM_pgH=innerHeight; onresize=MM_reloadPage; }}
  else if (innerWidth!=document.MM_pgW || innerHeight!=document.MM_pgH) location.reload();
}
MM_reloadPage(true);
function CheckCampos() {
  var usuario = document.getElementById("user_name");
  var email = document.getElementById("email");
  if ((usuario.value)||(email.value)) {
  	return true;
  } else {
  	return false;
  }
}
//-->
</script>
</head>
<body leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">
<div id="Layer2">
		<TABLE cellspacing="0" cellpadding="0" height="100%" border="0">
			<tr>
        <td><a border="0" target="_self" href="index2loginsimple.php?idioma=en"> <img border="0" id="pais0" name="pais0" src="images/flags/en_off.gif" width="34" height="24" onMouseOver="pais0.src='images/flags/en_on.gif';" onMouseOut="pais0.src='images/flags/en_off.gif';"></a></td>
        <td><a border="0" target="_self" href="index2loginsimple.php?idioma=es"> <img border="0" id="pais1" name="pais1" src="images/flags/es_off.gif" width="34" height="24" onMouseOver="pais1.src='images/flags/es_on.gif';" onMouseOut="pais1.src='images/flags/es_off.gif';"></a></td>
			</tr>
		</TABLE>
</div>
<form method="post" name="hacerlogin" action="loginsimple.php" id="hacerlogin">
<input name="idioma" id="idioma" type="hidden" value="es" />
<div id="Layer1"><img src="images/milogo.gif" border="0"></div>
<span class="Estilo1">
<!-- ImageReady Slices (loginsimple.psd) -->
</span>
<table id="Table_01" width="979" height="646" border="0" cellpadding="0" cellspacing="0">
	<tr>
		<td colspan="22" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_01.gif" width="978" height="139" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="139" alt=""></td>
	</tr>
	<tr>
		<td height="60" colspan="5" class="Estilo1">&nbsp;</td>
		<td height="60" colspan="12" class="Estilo1">&nbsp;</td>
		<td height="60" colspan="5" class="Estilo1">&nbsp;</td>
		<td height="60" class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="60" alt=""></td>
	</tr>
	<tr>
		<td height="220" colspan="5" rowspan="10" background="templates/azules3/loginsimple/loginsimple_05.gif" class="Estilo1">&nbsp;</td>
		<td colspan="12" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_06.gif" width="309" height="15" alt=""></td>
		<td colspan="5" rowspan="10" background="templates/azules3/loginsimple/loginsimple_07.gif" class="Estilo1" onmouseover="this.style.backgroundImage = 'url(templates/azules3/loginsimple/loginsimple_07upper.gif)';" onmouseout="this.style.backgroundImage = 'url(templates/azules3/loginsimple/loginsimple_07.gif)';">&nbsp;</td>
		<td width="305" class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="15" alt=""></td>
	</tr>
	<tr>
		<td rowspan="9" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_08.gif" width="11" height="205" alt=""></td>
		<td colspan="10" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_09.gif" width="286" height="4" alt=""></td>
		<td rowspan="9" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_10.gif" width="12" height="205" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="4" alt=""></td>
	</tr>
	<tr>
		<td colspan="10" class="letragrandegrisoscuro Estilo1"><div align="center" class="letragrandegrisoscuro">Login</div></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="27" alt=""></td>
	</tr>
	<tr>
		<td colspan="10" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_12.gif" width="286" height="45" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="45" alt=""></td>
	</tr>
	<tr>
		<td height="19" colspan="10" class="Estilo1">
			<table height="19" width="286" border="0" cellpadding="0" cellspacing="0"><tr>
			  <td class="letramedianalight">&nbsp;Introduzca su nombre de usuario </td>
			</tr></table></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="19" alt=""></td>
	</tr>
	<tr>
		<td colspan="10" class="Estilo1">
			<table height="22" width="286" border="0" cellpadding="0" cellspacing="0"><tr>
			  <td class="letramedianalight"><label>
			    <input type="text" name="user_name">
			    </label></td>
			</tr></table>		</td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="22" alt=""></td>
	</tr>
	<tr>
		<td height="19" colspan="10" class="Estilo1">
			<table height="19" width="286" border="0" cellpadding="0" cellspacing="0"><tr>
			  <td class="letramedianalight">Introduzca su clave de acceso</td>
			</tr></table>		</td>
		<td width="286" height="19" class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="19" alt=""></td>
	</tr>
	<tr>
		<td colspan="10" class="Estilo1">
			<table height="22" width="286" border="0" cellpadding="0" cellspacing="0"><tr>
			  <td class="letramedianalight"><label>
			    <input type="password" name="password">
			  </label></td>
			</tr></table>		</td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="22" alt=""></td>
	</tr>
	<tr>
		<td colspan="4" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_17.gif" width="60" height="39" alt=""></td>
		<td colspan="2" class="Estilo1">
			<a href="#" border="0" onClick="hacerlogin.submit();"><img src="templates/azules3/loginsimple/loginsimple_18.gif" width="35" height="39" alt="" border="0"></a></td>
		<td height="39" colspan="4" class="letrapequegrisacea"><a href="#" border="0" onClick="hacerlogin.submit();">Entrar</a></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="39" alt=""></td>
	</tr>
	<tr>
		<td colspan="10" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_20.gif" width="286" height="8" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="8" alt=""></td>
	</tr>
	<tr>
		<td colspan="5" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_21.gif" width="305" height="19" alt=""></td>
		<td colspan="12" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_22.gif" width="309" height="19" alt=""></td>
		<td colspan="5" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_23.gif" width="364" height="19" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="19" alt=""></td>
	</tr>
	<tr>
		<td rowspan="9" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_24.gif" width="44" height="161" alt=""></td>
		<td colspan="7" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_25.gif" width="310" height="19" alt=""></td>
		<td colspan="7" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_26.gif" width="236" height="19" alt=""></td>
		<td colspan="6" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_27.gif" width="236" height="19" alt=""></td>
		<td rowspan="10" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_28.gif" width="152" height="207" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="19" alt=""></td>
	</tr>
	<tr>
		<td rowspan="8" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_29.gif" width="10" height="142" alt=""></td>
		<td colspan="5" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_30.gif" width="292" height="4" alt=""></td>
		<td rowspan="8" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_31.gif" width="8" height="142" alt=""></td>
		<td rowspan="6" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_32.gif" width="11" height="108" alt=""></td>
		<td colspan="5" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_33.gif" width="215" height="4" alt=""></td>
		<td rowspan="6" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_34.gif" width="10" height="108" alt=""></td>
		<td rowspan="6" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_35.gif" width="12" height="108" alt=""></td>
		<td colspan="4" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_36.gif" width="214" height="4" alt=""></td>
		<td rowspan="6" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_37.gif" width="10" height="108" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="4" alt=""></td>
	</tr>
	<tr>
	  <td height="29" colspan="5" class="letragrandegrisoscuro"><div align="center">Olvide mi password</div></td>
		<td colspan="5" class="letragrandegrisoscuro Estilo1"><div align="center" class="letragrandegrisoscuro">Nuevo en</div></td>
	  <td height="29" colspan="4" class="letragrandegrisoscuro"><div align="center">Informese</div></td>
		<td width="215" class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="29" alt=""></td>
	</tr>
	<tr height="21">
		<td height="21" colspan="5" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_41.gif" width="292" height="21" alt=""></td>
		<td height="21" colspan="5" class="Estilo1">

			<table height="21" width="215" border="0" cellpadding="0" cellspacing="0"><tr>
			  <td class="letramedianalight"><div align="center">Registrese en solo unos minutos</div></td>
			</tr></table>		</td>
		<td height="21" colspan="4" class="Estilo1">
			<table height="21" width="214" border="0" cellpadding="0" cellspacing="0"><tr>
			  <td class="letramedianalight"><div align="center">Conoce la empresa</div></td>
			</tr></table>		
	  </td>
		<td height="21" class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="21" alt=""></td>
	</tr>
	<tr>
		<td colspan="5" class="Estilo1">
			
			<table height="17" width="292" border="0" cellpadding="0" cellspacing="0"><tr>
			  <td class="letramedianalight">Introduzca su correo electronico</td>
			</tr></table>		</td>
		<td colspan="2" rowspan="2" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_45.gif" width="24" height="40" alt=""></td>
		<td colspan="2" rowspan="2" class="Estilo1">
			<a href="alta.html" border="0"><img src="templates/azules3/loginsimple/loginsimple_46.gif" width="33" height="40" border="0" alt=""></a></td>
		<td width="158" height="40" rowspan="2" class="letrapequegrisacea"><a href="alta.html">Registrarse...</a></td>
		<td colspan="2" rowspan="2" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_48.gif" width="28" height="40" alt=""></td>
		<td rowspan="2" class="Estilo1">
			<a href="http://www.unitelexperts.com"><img src="templates/azules3/loginsimple/loginsimple_49.gif" alt="" width="35" height="40" border="0"></a></td>
		<td width="151" height="40" rowspan="2" class="letrapequegrisacea"><a href="http://www.unitelexperts.com">Visita nuestra web...</a></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="17" alt=""></td>
	</tr>
	<tr>
		<td colspan="5" class="Estilo1"><label>
		<input name="email" type="text" size="38">
		</label></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="23" alt=""></td>
	</tr>
	<tr>
		<td rowspan="2" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_52.gif" width="56" height="39" alt=""></td>
		<td rowspan="2" class="Estilo1">
			<a href="#" border="0" onClick="hacerlogin.submit();"><img src="templates/azules3/loginsimple/loginsimple_53.gif" width="35" height="39" border="0" alt=""></a></td>
		<td height="39" colspan="3" rowspan="2" class="letrapequegrisacea"><a href="#" border="0" onClick="hacerlogin.submit();">Enviarme mi clave...</a> </td>
		<td colspan="5" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_55.gif" width="215" height="14" alt=""></td>
		<td colspan="4" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_56.gif" width="214" height="14" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="14" alt=""></td>
	</tr>
	<tr>
		<td colspan="13" rowspan="3" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_57.gif" width="472" height="80" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="25" alt=""></td>
	</tr>
	<tr>
		<td colspan="5" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_58.gif" width="292" height="9" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="9" alt=""></td>
	</tr>
	<tr>
		<td colspan="8" class="Estilo1">
			<img src="templates/azules3/loginsimple/loginsimple_59.gif" width="354" height="46" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="1" height="46" alt=""></td>
	</tr>
	<tr>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="44" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="10" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="56" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="35" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="160" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="11" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="30" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="8" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="11" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="11" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="13" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="22" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="11" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="158" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="10" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="12" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="12" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="16" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="35" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="151" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="10" height="1" alt=""></td>
		<td class="Estilo1">
			<img src="templates/azules3/loginsimple/spacer.gif" width="152" height="1" alt=""></td>
		<td class="Estilo1"></td>
	</tr>
</table>
<span class="Estilo1">
<!-- End ImageReady Slices -->
</span>
</form>
</body>
</html>