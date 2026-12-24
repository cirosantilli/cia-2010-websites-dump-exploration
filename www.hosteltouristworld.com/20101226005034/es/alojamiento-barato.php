<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<title>Elije tu Alojamiento y Reserva Hostales y Albergues Baratos</title>
			<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
			<meta http-equiv="Content-Language" content="es"/>
			<meta http-equiv="Content-Style-Type" content="text/css"/>
			<meta http-equiv="Content-Script-Type" content="type"/>
			<meta lang="es" name="title" content="Elije tu Alojamiento y Reserva Hostales y Albergues Baratos"/>
			<meta lang="es" name="keywords" content="hostales, albergues, alojamiento, hostales baratos, albergues baratos, alojamiento barato, hoteles baratos, reserva hostal, reserva albergue, reserva hotel, reserva alojamiento, albergues para jovenes, hostales para jovenes, alojamiento para jóvenes"/>
			<meta lang="es" name="description" content="Albergues, hostales y hoteles para reservar online. Alojamiento barato en todo el mundo con fotos, características y comentarios de los clientes. Ofertas todo el año" />
			<meta name="robots" content="all" />
		
<link rel="icon" href="http://www.hosteltouristworld.com/favicon.ico"  type="image/x-icon" />
<link rel="shortcut icon" href="http://www.hosteltouristworld.com/favicon.ico" type="image/x-icon" />

<link rel="stylesheet" type="text/css" href="css/general.css" />
<link rel="stylesheet" type="text/css" href="css/inc_menu.css" />
<link rel="stylesheet" type="text/css" href="css/hostel.css" />
<link rel="stylesheet" type="text/css" href="css/hostel2.css" />

<script type="text/javascript" src="http://www.hosteltouristworld.com/js/moo.rd_1.3.2_mootools_1.2.js"></script>

<script type="text/javascript" src="http://www.hosteltouristworld.com/js/flashobject.js"></script>
<script type="text/javascript" src="http://www.hosteltouristworld.com/js/funciones.js"></script>
<script type="text/javascript" src="http://www.hosteltouristworld.com/select_dependientes_3_niveles.js"></script>

<script  type="text/javascript" language="javascript">

function SH2(id) {	
	
    if(document.getElementById(id).style["display"] =="none"){
		document.getElementById(id).style["display"] = "block";
	} else {
	    document.getElementById(id).style["display"] = "none";
	}
}

function envia_form() {	
	with (document.forms['forme']) {
		action='/es/alojamiento-barato.php';
		target='_self';
		submit();
	}
}

function comprobar_fecha(f){
	
	/* la forma de verificar el formato es la que ya comentamos */
	re=/^[0-9][0-9]\/[0-9][0-9]\/[0-9][0-9][0-9][0-9]$/
	if(f.length==0 || !re.exec(f))
	{
		alert("La fecha no tiene formato correcto.")
		return
	}
	 
	/* comprobamos que la fecha es válida */
	var d = new Date()
	/* la función tiene como entrada: año, mes, día */
	d.setFullYear(f.substring(6,10), 
			  f.substring(3,5)-1,
			  f.substring(0,2))
	 
	/* ¿el mes del objeto Date es el mes introducido por el usuario?
	   OJO: getMonth() devuelve el número de mes del 0 al 11
	 
	   ¿el día del objeto Date es el día introducido por el usuario?
	   OJO: getDate() devuelve el día del mes */
	if(d.getMonth() != f.substring(3,5)-1 
		|| d.getDate() != f.substring(0,2))
	{
		alert("Fecha no válida.")
		return
	}
}

function anula_opciontodos(){
	
	//<![CDATA[
	if (document.forms['formh'].elements[8].checked=1)
	{
		for (i=0;i<document.forms['formh'].elements.length;i++) 
		{
		  if(document.forms['formh'].elements[i].type == "checkbox") 
		  {
		  	 document.forms['formh'].elements[i].checked=0;
		  }
		}
		document.forms['formh'].elements[8].checked=1;
	} 
	//]]>
}

function anula_todos(){
	document.forms['formh'].elements[8].checked=0;
}

function comprobar_form(){
	
	//<![CDATA[
	var id_pais=document.forms['formh'].id_pais.options[document.forms['formh'].id_pais.selectedIndex].value;
	var id_ciudad=document.forms['formh'].id_ciudad.options[document.forms['formh'].id_ciudad.selectedIndex].value;
	var mes=document.forms['formh'].mes.options[document.forms['formh'].mes.selectedIndex].value;
	var dia=document.forms['formh'].dia.options[document.forms['formh'].dia.selectedIndex].value;
	var ano=document.forms['formh'].ano.options[document.forms['formh'].ano.selectedIndex].value;
	var noches=document.forms['formh'].noches.options[document.forms['formh'].noches.selectedIndex].value;
	var huespedes=document.forms['formh'].huespedes.options[document.forms['formh'].huespedes.selectedIndex].value;
	
	if(id_pais == 0){
		alert('Debe indicar el país en el que desea realizar la búsqueda');//Debe indicar el país en el que desea realizar la búsqueda
	}else if(id_ciudad == 0){
		alert('Debe indicar la ciudad en la que desea realizar la búsqueda');//Debe indicar la ciudad en la que desea realizar la búsqueda
	}else if(mes == ""){
		alert('Debe indicar el mes en el que quiere realizar el viaje');//Debe indicar el mes en el que quiere realizar el viaje
	}else if(dia == 0){
		alert('Debe indicar el día en el que quiere realizar el viaje');//Debe indicar el día en el que quiere realizar el viaje
	}else if(ano == 0){
		alert('Debe indicar el año en el que quiere realizar el viaje');//Debe indicar el año en el que quiere realizar el viaje
	}else if(noches == 0){
		alert('Debe indicar las noches que desea realizar la reserva');//Debe indicar las noches que desea realizar la reserva
	}else if(huespedes == 0){
		alert('Debe indicar los huéspedes que realizarán la reserva');//Debe indicar los huéspedes que realizarán la reserva
	}else{
		return true;
	}
	return false;
	
	//]]>
}

function ShowPriceDiv(Id) {
	var div = document.getElementById(Id);
	if(div.style) {
		div.style.display = 'inline';
	} else {
		div.display = 'inline';
	}
}
function HidePriceDiv(Id) {
	var div = document.getElementById(Id);
	if(div.style) {
		div.style.display = 'none';
	} else {
		div.display = 'none';
	}
}
</script>

</head>
<body >
<div id="container">
	<div id="intro">
		<div class="logo"><h2><a href="http://www.hosteltouristworld.com/es/index.php" title="Hosteltouristworld"><span>HOSTELTOURISTWORLD</span></a></h2>
<script language="javascript"  type="text/javascript">

function SHlog(id) {	
	
    if(document.getElementById(id).style["display"] =="none"){
	
		document.getElementById(id).style["display"] = "block";


   
    } else {
	
        document.getElementById(id).style["display"] = "none";
		
    }
}

function comprueba_nombre(){

	var usu=document.forms['formin1'].usuario.value;
	if(usu==""){
		alert("Debes introducir tu usuario para poder recibir el password");
	}else{
			location.href='index.php?usu=' + document.forms['formin1'].usuario.value; 
	}
	return false;

}
function comprueba_form12(){

	var nombre=document.forms['formin1'].usuario.value;
	var pass=document.forms['formin1'].pass.value;
	if(nombre==""){
		alert("");
	} else if(pass==""){
		alert("");
	 } else{
			return true;
	}
	return false;

}
</script>


<div class="log">
<img src="img/mu.jpg" class="mu" alt=""  />
<a href="javascript:SHlog('logdesplegado');">Entrar</a></div>
		<div id="logdesplegado" style="display:none;" >
		
			<form action="http://www.hosteltouristworld.com/mireserva.php" method="post" name="formin1" id="formin1" >
	
						<table width="310">
							<tr>
			<td colspan="2"><a href="javascript:SHlog('logdesplegado');" class="cerrar"> X</a></td>
</tr>
							<tr>
								<td>Usuario</td>
								<td>Contraseña</td>
							</tr>
							<tr>
								<td><input type="text" value="" name="usuario" id="usuario" /></td>
								<td><div align="right">
								  <input type="password" value="" name="pass" id="pass" />
								  </div></td>
							</tr>
							<tr>
								<td> <a  onclick="return comprueba_nombre()" href="#">¿Olvidaste la contraseña?</a></td>
								<td>
		<div class="right"><div class="bz"><img src="img/btniz_01.jpg" alt="" /></div>
								  <div class="bc">
								    <input name="submit" value="Entrar" type="submit" align="right" onclick="return comprueba_form12();" />
								  </div>
								  <div class="bd"><img src="img/btnder_03.jpg" alt="" /></div></div></td>
							</tr>
					  </table>
					</form>
</div>			
	
	<div class="abajo"></div>
		<div class="idiomas">
		<a href="#" title="Russian"><img src="img/ruso_05.jpg" alt="Russian" /></a>
		<a href="/hn/alojamiento-barato.php" title="Hungarian"><img src="img/hungary.gif" alt="Hungary" /></a>
		<a href="/tk/alojamiento-barato.php" title="Turkish"><img src="img/turco_03.jpg" alt="Turkish" /></a>
		<a href="/it/alojamiento-barato.php" title="Italiano"><img src="img/mexico_13.gif" alt="Italiano" /></a>
		<a href="/fr/alojamiento-barato.php" title="Fran&ccedil;ais"><img src="img/francia_11.gif" alt="Fran&ccedil;ais" /></a>
		<a href="/pt/alojamiento-barato.php" title="Portugues"><img src="img/portugal_11.gif" alt="Portugues" /></a>
		<a href="/de/alojamiento-barato.php" title="Deutsch"><img src="img/alemania_09.gif" alt="Deutsch" /></a>
		<a href="/en/alojamiento-barato.php" title="English"><img src="img/reino-unido_07.gif" alt="English" /></a>
		<a href="/es/alojamiento-barato.php" title="Espa&ntilde;ol"><img src="img/spain_05.gif" alt="Espa&ntilde;ol" /></a>
</div>
		</div>
		<div class="abajo"></div>
		<div class="fondomenu">
		
		<!--<div id="menu"><div class="boton_1"></div>		<div class="boton_3"></div></div>-->
		
				<div id="menu">
				
				
				<div class="right">				<div  class="boton_off" id="boton_off_0"  >
					
					<a href="http://www.hosteltouristworld.com/es/index.php"><span class="imgbtn"></span></a>	<div class="boton_2" ><a href="http://www.hosteltouristworld.com/es/index.php" title="Inicio">Inicio</a></div>
		
				</div>
								<div   class="boton_on" id="boton_on_1">
					
					<a style="cursor:pointer;" href="http://www.hosteltouristworld.com/es/alojamiento-barato.php"><span class="imgbtn"></span></a>	<div class="boton_2" ><a style='color:#FFFFFF;display:block;height:27px;cursor:pointer;float:left;text-decoration:none;' href="http://www.hosteltouristworld.com/es/alojamiento-barato.php" title="Hostels">Hostels</a></div>
				</div>
								<div  class="boton_off" id="boton_off_2"  >
					
					<a href="http://www.hosteltouristworld.com/es/guias-hostales.php"><span class="imgbtn"></span></a>	<div class="boton_2" ><a href="http://www.hosteltouristworld.com/es/guias-hostales.php" title="Guías">Guías</a></div>
		
				</div>
				</div><!--<div class="indexon"><a href="index.php">Inicio</a></div><div class="alberof" onmouseover="this.className='alberover'" onmouseout="this.className='alberof'"><a href="hostel.php">Hostels</a></div><div class="guiasof" onmouseover="this.className='guiasover'" onmouseout="this.className='guiasof'"><a href="guias.php">Guías</a>--></div>
		
		
		
		</div>
		</div>
		
		<div class="abajo"></div>
		
		<div id="supportingText">
		
			<div class="izq">
				﻿<script type="text/javascript" src="http://www.hosteltouristworld.com/select_dependientes_3_niveles.js"></script>
<form action="http://www.hosteltouristworld.com/es/alojamiento-barato.php" method="post" name="formh" id="formh" accept-charset="UTF-8">
	<input type="hidden" name="busc" value="1" />
	<div class="cajon1">
		<table class="tabusq" cellpadding="0" cellspacing="0" summary="busqueda de albergues">
		<tr>
		<td height="20" class="tit" colspan="3">Buscador</td>
		</tr>
			<tr>
				<td colspan="3" height="27">
					<select class="size" name="id_pais" id="id_pais"  onchange='cargaContenido(this.id)' >
						<option value="0">Elija un País</option>
						<option value='54'>Albania</option><option value='20'>Alemania</option><option value='46'>Andorra</option><option value='5'>Argentina</option><option value='7'>Australia</option><option value='8'>Austria</option><option value='76'>Azerbaijan</option><option value='9'>Bélgica</option><option value='51'>Bolivia</option><option value='90'>Bosnia i Hercegovina</option><option value='10'>Brasil</option><option value='11'>Bulgaria</option><option value='98'>Camboya</option><option value='12'>Canada</option><option value='13'>Chile</option><option value='14'>China</option><option value='56'>Chipre</option><option value='15'>Colombia</option><option value='53'>Córcega</option><option value='16'>Costa Rica</option><option value='70'>Croatia</option><option value='63'>Cuba</option><option value='17'>Czech Republic</option><option value='57'>Dinamarca</option><option value='52'>Ecuador</option><option value='18'>Egipto</option><option value='65'>Emiratos Árabes Unidos</option><option value='36'>Escocia</option><option value='91'>Eslovenia</option><option value='1'>España</option><option value='45'>Estados Unidos</option><option value='103'>Estonia</option><option value='81'>Fiji</option><option value='100'>Filipinas</option><option value='58'>Finlandia</option><option value='47'>Francia</option><option value='67'>Gales</option><option value='80'>Georgia </option><option value='21'>Ghana</option><option value='22'>Grecia</option><option value='101'>Guatemala</option><option value='48'>Holanda</option><option value='23'>Hungría</option><option value='24'>India</option><option value='73'>Indonesia</option><option value='19'>Inglaterra (Reino Unido)</option><option value='25'>Irlanda</option><option value='59'>Islandia</option><option value='71'>Israel</option><option value='2'>Italia</option><option value='99'>Jamaica</option><option value='66'>Japón</option><option value='69'>Jordania</option><option value='26'>Kenia</option><option value='83'>Letonia</option><option value='74'>Líbano</option><option value='96'>Macedonia</option><option value='92'>Madagascar</option><option value='27'>Malasia</option><option value='85'>Mauritius</option><option value='28'>México</option><option value='29'>Mongolia</option><option value='55'>Morocco</option><option value='82'>Nepal</option><option value='84'>Nicaragua</option><option value='62'>Noruega</option><option value='30'>Nueva Zelanda</option><option value='31'>Panamá</option><option value='79'>Pattaya Jomtien </option><option value='32'>Perú</option><option value='64'>Polinesia</option><option value='33'>Polonia</option><option value='34'>Portugal</option><option value='61'>Romania</option><option value='35'>Rusia</option><option value='75'>Saint Lucía</option><option value='97'>Senegal</option><option value='37'>Serbia</option><option value='38'>Singapur</option><option value='77'>Siria</option><option value='78'>Sri Lanka</option><option value='49'>Suecia</option><option value='39'>Suiza</option><option value='41'>Tailandia</option><option value='40'>Taiwán</option><option value='93'>Tanzania</option><option value='42'>Turquía</option><option value='60'>Ucrania</option><option value='89'>Uganda</option><option value='87'>Uruguay</option><option value='50'>Venezuela</option><option value='72'>Vietnam</option>	 
					</select>
									</td>
			</tr>
				
			<tr>
				<td height="27" colspan="3">
						  
					<select disabled="disabled" name="id_ciudad" id="id_ciudad" style="width:150px">
						<option value="0">Seleccione país...</option>
			</select>  
								  </td>
			</tr>
				
			<tr>
				<td height="19" colspan="3">	Llegada</td>
			</tr>
				
			<tr>
				<td height="28"> 
				 
					<select name="mes" id="mes"  >
												<option value="1" >Ene</option>
												<option value="2" >Feb</option>
												<option value="3" >Mar</option>
												<option value="4" >Abr</option>
												<option value="5" >May</option>
												<option value="6" >Jun</option>
												<option value="7" >Jul</option>
												<option value="8" >Ago</option>
												<option value="9" >Sep</option>
												<option value="10" >Oct</option>
												<option value="11" >Nov</option>
												<option value="12" selected="selected">Dic</option>
										   </select></td><td>
				   <select name="dia" id="dia"  > 
												<option value="1" >1</option>
												<option value="2" >2</option>
												<option value="3" >3</option>
												<option value="4" >4</option>
												<option value="5" >5</option>
												<option value="6" >6</option>
												<option value="7" >7</option>
												<option value="8" >8</option>
												<option value="9" >9</option>
												<option value="10" >10</option>
												<option value="11" >11</option>
												<option value="12" >12</option>
												<option value="13" >13</option>
												<option value="14" >14</option>
												<option value="15" >15</option>
												<option value="16" >16</option>
												<option value="17" >17</option>
												<option value="18" >18</option>
												<option value="19" >19</option>
												<option value="20" >20</option>
												<option value="21" >21</option>
												<option value="22" >22</option>
												<option value="23" >23</option>
												<option value="24" >24</option>
												<option value="25" >25</option>
												<option value="26" >26</option>
												<option value="27" >27</option>
												<option value="28" >28</option>
												<option value="29" selected="selected">29</option>
												<option value="30" >30</option>
												<option value="31" >31</option>
										   </select></td><td>
				   <select name="ano" id="ano"  > 
				   														<option value="2010" selected="selected">2010</option>
												<option value="2011" >2011</option>
												<option value="2012" >2012</option>
												<option value="2013" >2013</option>
												<option value="2014" >2014</option>
										   </select>
			  </td>
			</tr>
			
			
	  </table>
			<table class="busalber" width="166" summary="busqueda de albergues"><tr>
				<td width="101" >Huéspedes</td>
				<td width="58" >
				
					<select name="huespedes" id="huespedes" onchange='checkGroup(this)' > 
												<option value="1" >1</option>
												<option value="2" selected="selected">2</option>
												<option value="3" >3</option>
												<option value="4" >4</option>
												<option value="5" >5</option>
												<option value="6" >6</option>
												<option value="7" >7</option>
												<option value="8" >8</option>
												<option value="9" >9</option>
												<option value="10" >10</option>
											</select>			  </td>	
			</tr>
			<tr>
				<td >Nº de noches</td>
				<td>
					<select name="noches" id="noches" > 
						<option value="1">1</option><option value="2">2</option><option value="3" selected="selected" >3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option><option value="13">13</option><option value="14">14</option><option value="15">15</option>					</select>				
					</td>
			</tr>
			<tr>
					<td colspan="2">
						<div class="supcheck">
							<div class="titcheck">Tipo de alojamiento</div>
						</div>
						<div class="abajo"></div>
						<div class="fondocheck">
							<input type="checkbox" name="t_alojamiento[]" onclick="anula_opciontodos();" value="0"  checked="checked" />Todos														
							<br />
															<input type="checkbox" onclick="anula_todos();" name="t_alojamiento[]" value="1" />Albergues<br />
															<input type="checkbox" onclick="anula_todos();" name="t_alojamiento[]" value="6" />Apartamentos<br />
															<input type="checkbox" onclick="anula_todos();" name="t_alojamiento[]" value="10" />Bed&amp;Breakfast<br />
															<input type="checkbox" onclick="anula_todos();" name="t_alojamiento[]" value="7" />Casas Rurales<br />
															<input type="checkbox" onclick="anula_todos();" name="t_alojamiento[]" value="2" />Hostales<br />
															<input type="checkbox" onclick="anula_todos();" name="t_alojamiento[]" value="5" />Hoteles<br />
															<input type="checkbox" onclick="anula_todos();" name="t_alojamiento[]" value="11" />Pension-Residencia<br />
												  </div>
						<div class="abajo"></div>
						<div class="abajocheck"></div>					</td>
				</tr>
	  </table>	
	</div>
				
	<div class="abajo"></div>
	<div class="cajondes">
		<a href="javascript:SH2('formulario')">Búsqueda Avanzada</a>
		
				<div class="abajo"></div>	
		<div id="formulario" style="display:none;">
		
			<table class="busavan" width="177" summary="busqueda avanzada">
						
				<tr>
					<td colspan="2">
						<div class="supcheck" id="ser">
							<div class="titcheck">Servicios Adicionales</div>
						</div>
						<div class="abajo"></div>
						<div class="fondocheck2">
															<input type="checkbox" name="facilidades[]" value="6"  />Acceso a internet<br />
															<input type="checkbox" name="facilidades[]" value="65"  />Aceptamos American Express<br />
															<input type="checkbox" name="facilidades[]" value="64"  />Aceptamos MasterCard<br />
															<input type="checkbox" name="facilidades[]" value="63"  />Aceptamos VISA<br />
															<input type="checkbox" name="facilidades[]" value="1"  />Aire acondicionado<br />
															<div id="divfacilidades" style="display:none;">
																		<input type="checkbox" name="facilidades[]" value="50"  />Ascensor<br />
																	<input type="checkbox" name="facilidades[]" value="5"  />Bar<br />
																	<input type="checkbox" name="facilidades[]" value="44"  />Cafeteria Publica<br />
																	<input type="checkbox" name="facilidades[]" value="45"  />Caja Fuerte<br />
																	<input type="checkbox" name="facilidades[]" value="16"  />Calefaccion<br />
																	<input type="checkbox" name="facilidades[]" value="21"  />Car rental<br />
																	<input type="checkbox" name="facilidades[]" value="10"  />Cocina<br />
																	<input type="checkbox" name="facilidades[]" value="14"  />Cocina de uso compartido<br />
																	<input type="checkbox" name="facilidades[]" value="56"  />Cocina Independiente<br />
																	<input type="checkbox" name="facilidades[]" value="2"  />Desayuno incluido<br />
																	<input type="checkbox" name="facilidades[]" value="62"  />Desayuno Incluido de Lunes a Viernes solo en Habt. Doble Superior<br />
																	<input type="checkbox" name="facilidades[]" value="54"  />DVD<br />
																	<input type="checkbox" name="facilidades[]" value="38"  />Excursiones<br />
																	<input type="checkbox" name="facilidades[]" value="7"  />Gimnasio<br />
																	<input type="checkbox" name="facilidades[]" value="61"  />Guarda Skis<br />
																	<input type="checkbox" name="facilidades[]" value="49"  />Guardaequipajes<br />
																	<input type="checkbox" name="facilidades[]" value="48"  />Habitaciones para discapacitados<br />
																	<input type="checkbox" name="facilidades[]" value="51"  />Habitaciónes para no fumadores<br />
																	<input type="checkbox" name="facilidades[]" value="12"  />Internet en Habitacion<br />
																	<input type="checkbox" name="facilidades[]" value="39"  />Jacuzzi en habitacion<br />
																	<input type="checkbox" name="facilidades[]" value="58"  />Lavadora<br />
																	<input type="checkbox" name="facilidades[]" value="55"  />Menaje Incluido<br />
																	<input type="checkbox" name="facilidades[]" value="24"  />Mini Market<br />
																	<input type="checkbox" name="facilidades[]" value="47"  />Parkin bici Free<br />
																	<input type="checkbox" name="facilidades[]" value="18"  />Parking bicis<br />
																	<input type="checkbox" name="facilidades[]" value="17"  />Parking Privado<br />
																	<input type="checkbox" name="facilidades[]" value="42"  />Parking Publico<br />
																	<input type="checkbox" name="facilidades[]" value="11"  />Piscina<br />
																	<input type="checkbox" name="facilidades[]" value="27"  />Piscina Climatizada<br />
																	<input type="checkbox" name="facilidades[]" value="59"  />Plancha para ropa<br />
																	<input type="checkbox" name="facilidades[]" value="3"  />recepción 24h<br />
																	<input type="checkbox" name="facilidades[]" value="22"  />Rent bici<br />
																	<input type="checkbox" name="facilidades[]" value="23"  />Rent motocicleta<br />
																	<input type="checkbox" name="facilidades[]" value="35"  />Restaurante<br />
																	<input type="checkbox" name="facilidades[]" value="4"  />Sábanas incluidas<br />
																	<input type="checkbox" name="facilidades[]" value="26"  />Salon de Convivencia<br />
																	<input type="checkbox" name="facilidades[]" value="25"  />Salon de Reuniones<br />
																	<input type="checkbox" name="facilidades[]" value="57"  />Salon Equipado<br />
																	<input type="checkbox" name="facilidades[]" value="8"  />Sauna<br />
																	<input type="checkbox" name="facilidades[]" value="46"  />Secador de Pelo<br />
																	<input type="checkbox" name="facilidades[]" value="29"  />Servicio de Fax<br />
																	<input type="checkbox" name="facilidades[]" value="30"  />Servicio de Habitaciones<br />
																	<input type="checkbox" name="facilidades[]" value="34"  />Sitio Historico<br />
																	<input type="checkbox" name="facilidades[]" value="33"  />Sitio Paisajistico<br />
																	<input type="checkbox" name="facilidades[]" value="37"  />Sitio pie de playa<br />
																	<input type="checkbox" name="facilidades[]" value="15"  />T.V<br />
																	<input type="checkbox" name="facilidades[]" value="60"  />T.V de Plasma<br />
																	<input type="checkbox" name="facilidades[]" value="52"  />Te y café incluido<br />
																	<input type="checkbox" name="facilidades[]" value="19"  />Telefono habitaciones<br />
																	<input type="checkbox" name="facilidades[]" value="20"  />Telefono uso publico<br />
																	<input type="checkbox" name="facilidades[]" value="53"  />Toallas Incluidas<br />
																	<input type="checkbox" name="facilidades[]" value="13"  />WIFI<br />
																	<input type="checkbox" name="facilidades[]" value="36"  />Wifi habitaciones<br />
																	<input type="checkbox" name="facilidades[]" value="43"  />Zona Comercial<br />
																	<input type="checkbox" name="facilidades[]" value="31"  />Zona Cultural<br />
																	<input type="checkbox" name="facilidades[]" value="41"  />Zona de Caza<br />
																	<input type="checkbox" name="facilidades[]" value="40"  />Zona Deportiva<br />
																	<input type="checkbox" name="facilidades[]" value="32"  />Zona Rural<br />
																	<input type="checkbox" name="facilidades[]" value="28"  />Zona Spa<br />
																</div>
														<a href="javascript:SH2('divfacilidades');">Más facilidades...</a>
											</div>
						<div class="abajo"></div>
						<div class="abajocheck2"></div>
					</td>
				</tr>	
					
				<tr>
					<td width="100">Puntuación mínima de los usuarios</td>
					<td width="71">
						<select name="id_valoraciones_usuario" id="id_valoraciones_usuario"  > 
							<option value="0" selected="selected">0%</option>
							<option value="15" >15%</option>
							<option value="50" >50%</option>
							<option value="75" >75%</option>
							<option value="100" >100%</option>
						</select>
						<input type="hidden" name='orden' value='ini' />
				  </td>
				</tr>
		  </table>
		</div>
		<div class="abajo"></div>
		<table class="tabenviar" width="177" summary="enviar">
			<tr>
				<td width="173" height="41">
			  	<div class="cajonbuscar2">	<div  class="btnc3"><input    name='chhab' type="submit" onclick='return comprobar_form()' value='Buscar' /></div><div class="btnizq2"><img src="img/buscariz_05.gif" alt="" /></div></div>	<!--<input name="Submit" type="image" class="boton_enviar"  onclick="return comprobar_form();" value="Buscar" src="img/busca_05.gif" align="right" />-->
				</td>
			</tr>
		</table>
		</div>
		<div class="abajo"></div>
		<div class="cajoninf"></div>
		<div class="abajo"></div>
	</form>	

					<div class="abajo"></div>
				<script type="text/javascript">
function verifica()
{
	var user = document.getElementById('user').value;
	var tel = document.getElementById('tel').value;
	var ciudad = "";
	
	if (user == "") {
		alert ("Debe indicar su nombre");
	} else if (tel == ""){
		alert ("Debe indicar el telefono de contacto");
	} else {
		var myRequest = new Request(
		{
			method: 'get',
			data:  $('formulario_login'),  
			url: 'http://www.hosteltouristworld.com/telefono.php?&ciudad='+ciudad+'&user='+user+'&tel='+tel			
		});
		myRequest.addEvent('complete', function(respuesta){
			alert("Tu peticion ha sido enviada.");
			
		});
		myRequest.send();
		return true;
	}
	return false;
}

</script>
<div class="login">
			<h2>Te llamamos y<br /><span class="f15">gestionamos tu reserva</span></h2>
			<div class="abajo"></div><br />
	<form id="formulario_login" name="formulario_login" action="" method="POST">
	<table>
			
		<tr>
			<td>*Nombre&nbsp;&nbsp;</td><td><input class="inlog" id="user" name="user" /></td>
		</tr>
		<tr>
			<td>*Telefono&nbsp;&nbsp;</td><td><input class="inlog" id="tel" name="tel" /></td>
		</tr>
				
		<tr>
				
			<td colspan="2">
			<div align="right">
				<img src="img/img_derecha_enviar_05.jpg" alt="" class="right" />		
				<input type="button" class="btnenviar" onclick="return verifica();" id="valor" name="valor" value="Enviar" />
				<img src="img/img_enviar_left_03.jpg" alt="" class="right" />
			</div>
			</td>
		</tr>
	</table>
	</form>
</div>
				<div class="abajo"></div>
									
			<div class="publi">
				<h2><center>CONSIGUE CON TU RESERVA<BR />UNO DE ESTOS REGALOS</center></h2>
				<a href="http://www.hosteltouristworld.com/es/noticias-Premios-HostelTouristWorldcom_1052.php"><img align="left" src="http://www.hosteltouristworld.com/boletines/premio1.jpg" /></a>
				<a href="http://www.hosteltouristworld.com/es/noticias-Premios-HostelTouristWorldcom_1053.php"><img style='margin-left:2px;' align="left" src="http://www.hosteltouristworld.com/boletines/premio2.jpg" /></a>
			</div>
			
			
	<div class="sup"></div>
				
								<div class="fondo"><b>Los 10 hoteles más populares!!</b><br /><br />
						<ul class="diez">
						<li><a href="http://www.hosteltouristworld.com/es/Hostales-MADRID/Hostal-Patria_19056.php">Hostal Patria</a></li>
						<li><a href="http://www.hosteltouristworld.com/es/Hostales-MADRID/Hostal-Welcome_14678.php">Hostal Welcome</a></li>
						<li><a href="http://www.hosteltouristworld.com/es/Hostales-MADRID/Hostal-Pacios_2411.php">Hostal Pacios</a></li>
						<li><a href="http://www.hosteltouristworld.com/es/Hostales-BARCELONA/Hostal-Las-Ramblas-10_17030.php">Hostal Las Ramblas 10</a></li>
						<li><a href="http://www.hosteltouristworld.com/es/Hostales-SEVILLA/H-Vincent-Van-Gogh-_799.php">H. Vincent Van Gogh **</a></li>
						<li><a href="http://www.hosteltouristworld.com/es/Hostales-SEVILLA/H-Dalis-Sevilla-_789.php">H. Dalis Sevilla **</a></li>
						<li><a href="http://www.hosteltouristworld.com/es/Albergues-SEVILLA/Hostel-Friends-Backpackers_2240.php">Hostel Friends Backpackers</a></li>
						<li><a href="http://www.hosteltouristworld.com/es/Albergues-SEVILLA/Hostel-Ole-Backpackers_2237.php">Hostel Ol&eacute; Backpackers</a></li>
						<li><a href="http://www.hosteltouristworld.com/es/Hoteles-MADRID/Hostel-Stadmadrid_14719.php">Hostel Stadmadrid</a></li>
						<li><a href="http://www.hosteltouristworld.com/es/Hoteles-SEVILLA/H-Leonardo-Da-Vinci-_2248.php">H. Leonardo Da Vinci **</a></li>
				</ul>
	</div>
<div class="abajo"></div>
				<div class="inf"></div>			<div class="nosup"></div>
						<div class="abajo"></div>
			
			<div class="fondono"><h1>Web Site</h1>
<br />
	<div class="abajo"></div>
		<div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hotelmontparnassealesia.hosteltouristworld.com">Hotel Montparnasse Alesia</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://jardinesarenal.hosteltouristworld.com">Jardines Arenal</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://betianayak.hosteltouristworld.com">Beti Anayak</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hostel20691.hosteltouristworld.com">El Carrascal</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hostel20721.hosteltouristworld.com">Rambla Romantic</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hostel20670.hosteltouristworld.com">Hospederia San Martin Pinario</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hostel20713.hosteltouristworld.com">Buone Vacanze</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hostel19565.hosteltouristworld.com">Hotel Cortijo El Sotillo</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hng.hosteltouristworld.com">Hotel Naviglio Grande</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hostel20715.hosteltouristworld.com">Bed & Breakfast Pegaso</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://ringhostel.hosteltouristworld.com">Ring Hostel Ischia </a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hostelelf.hosteltouristworld.com"></a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hostel20654.hosteltouristworld.com">Hotel Segles</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://bbnapolidayresidence.hosteltouristworld.com">B&B Napoliday Residence</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hostalnersan2.hosteltouristworld.com">Hostal Nersan II</a></div><div class="textonoticiab"><img src="img/img_flecha_azul.jpg" alt="" class="img_not"/><a target="_blank" href="http://hostel20702.hosteltouristworld.com">Hotel Ossidiana</a></div><div class="abajo"></div></div>
			<div class="noinf"></div>
			<div class="abajo"></div>
<br />
			<div class="nosup"></div>
			<div class="fondono"><h1>Noticias</h1>
								

<div class="abajo"></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>29/12/2010 
<a href="http://www.hosteltouristworld.com/es/noticias-El-Maestranza-pone-a-la-venta-este-martes-225-abonos-para-menores-de-26-anos-a-un-precio-de-36-euro_1803.php">El Maestranza pone a la venta este ...</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>30/12/2010 
<a href="http://www.hosteltouristworld.com/es/noticias-lSicab-abre-hoy-su-XX-edicion-con-Sevilla-como-protagonista_1802.php">lSicab abre hoy su XX edicion con S...</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>03/01/2011 
<a href="http://www.hosteltouristworld.com/es/noticias-Espartaco-reaparece-a-menos-de-un-mes-de-su-juicio-de-separacion_1804.php">Espartaco reaparece a menos de un m...</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>03/01/2011 
<a href="http://www.hosteltouristworld.com/es/noticias-Jesus-Quintero-celebra-por-todo-lo-alto-con-Fran-Rivera-que-el-flamenco-sea-declarado-patrimonio-de-la-humanidad_1806.php">Jesús Quintero celebra por todo lo...</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>05/01/2011 
<a href="http://www.hosteltouristworld.com/es/noticias-Martes-Santo-en-Granada_1144.php">Martes Santo en Granada</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>12/01/2011 
<a href="http://www.hosteltouristworld.com/es/noticias-Semana-Santa-Granada_1141.php">Semana Santa Granada</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>13/01/2011 
<a href="http://www.hosteltouristworld.com/es/noticias-Domingo-de-Ramos-en-Granada_1143.php">Domingo de Ramos en Granada</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>20/01/2011 
<a href="http://www.hosteltouristworld.com/es/noticias-Granada-Semana-Santa_1142.php">Granada Semana Santa</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>16/08/2011 
<a href="http://www.hosteltouristworld.com/es/noticias-hostels-guide-barcelona_823.php">hostels guide barcelona</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>27/10/2011 
<a href="http://www.hosteltouristworld.com/es/noticias-Recetas-Hostales-Amposta_1059.php">Recetas Hostales Amposta</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>02/12/2011 
<a href="http://www.hosteltouristworld.com/es/noticias-Recetas-Hostales-Aracena_986.php">Recetas Hostales Aracena</a></div>
<div class="textonoticia">
<img src="img/img_flecha_azul.jpg" alt="" class="img_not"/>24/12/2011 
<a href="http://www.hosteltouristworld.com/es/noticias-Recetas-Hostales-A-Cruz_899.php">Recetas Hostales A Cruz</a></div>


	<div class="abajo"></div>
<div class="btnstandar">
	<div class="latiz"><img src="img/btnizq_14.jpg" alt="" /></div>
<div class="btcentral"><a href="http://www.hosteltouristworld.com/es/listado_noticias.php">Ver +</a></div>
<div class="latder"><img src="img/btndere_15.jpg" alt="" /></div>
</div>
</div>
						
						
								<div class="abajo"></div>
								<div class="noinf"></div>
<div class="abajo"></div>
<br />
				


	
			<div class="abajo"></div>
		
					
								
								</div><div class="der">
					<h1>Hostels</h1>
					<div class="abajo"></div>
					<img src="img/imghostel_05.jpg" alt="" />
					<div class="abajo"></div>
					
					
										
					<div class="destinos">
						<strong>Los 10 destinos más POPULARES</strong><br /><br />
													<a href="alojamiento-barato/alojamiento-MADRID_57.php">MADRID</a> / 
													<a href="alojamiento-barato/alojamiento-SEVILLA_2.php">SEVILLA</a> / 
													<a href="alojamiento-barato/alojamiento-BARCELONA_1.php">BARCELONA</a> / 
													<a href="alojamiento-barato/alojamiento-Granada_103.php">Granada</a> / 
													<a href="alojamiento-barato/alojamiento-ROMA_385.php">ROMA</a> / 
													<a href="alojamiento-barato/alojamiento-Ypres_1196.php">Ypres</a> / 
													<a href="alojamiento-barato/alojamiento-MALAGA_38.php">MÁLAGA</a> / 
													<a href="alojamiento-barato/alojamiento-VALENCIA_140.php">VALENCIA</a> / 
													<a href="alojamiento-barato/alojamiento-Cordoba_101.php">Córdoba</a> / 
													<a href="alojamiento-barato/alojamiento-Rimini_506.php">Rimini</a> / 
												
					</div>	
					
					<div class="abajo"></div><br />
				
					<div class="destinos">
						<strong>Los 10 hostales más POPULARES</strong><br />
						<br />
							
								<a href="Hostales-MADRID/Hostal-Patria_19056.php">Hostal Patria</a>
														
								<a href="Hostales-MADRID/Hostal-Welcome_14678.php">Hostal Welcome</a>
														
								<a href="Hostales-MADRID/Hostal-Pacios_2411.php">Hostal Pacios</a>
														
								<a href="Hostales-BARCELONA/Hostal-Las-Ramblas-10_17030.php">Hostal Las Ramblas 10</a>
														
								<a href="Hostales-SEVILLA/H-Vincent-Van-Gogh-_799.php">H. Vincent Van Gogh **</a>
														
								<a href="Hostales-SEVILLA/H-Dalis-Sevilla-_789.php">H. Dalis Sevilla **</a>
														
								<a href="Albergues-SEVILLA/Hostel-Friends-Backpackers_2240.php">Hostel Friends Backpackers</a>
														
								<a href="Albergues-SEVILLA/Hostel-Ole-Backpackers_2237.php">Hostel Ol&eacute; Backpackers</a>
														
								<a href="Hoteles-MADRID/Hostel-Stadmadrid_14719.php">Hostel Stadmadrid</a>
														
								<a href="Hoteles-SEVILLA/H-Leonardo-Da-Vinci-_2248.php">H. Leonardo Da Vinci **</a>
															
					</div>
					<div class="abajo"></div><br />
											
					<div class="destinos">
						<strong>Hostales en  Europa</strong><br />
						<br />
						
							<table cellpadding="2">
							<tr><td height="0"></td>
							</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/54_alojamiento-Albania.php">Hostales en Albania</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/20_alojamiento-Alemania.php">Hostales en Alemania</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/46_alojamiento-Andorra.php">Hostales en Andorra</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/8_alojamiento-Austria.php">Hostales en Austria</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/9_alojamiento-Belgica.php">Hostales en Bélgica</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/90_alojamiento-Bosnia-i-Hercegovina.php">Hostales en Bosnia i Hercegovina</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/11_alojamiento-Bulgaria.php">Hostales en Bulgaria</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/56_alojamiento-Chipre.php">Hostales en Chipre</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/53_alojamiento-Corcega.php">Hostales en Córcega</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/70_alojamiento-Croatia.php">Hostales en Croatia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/17_alojamiento-Czech-Republic.php">Hostales en Czech Republic</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/57_alojamiento-Dinamarca.php">Hostales en Dinamarca</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/36_alojamiento-Escocia.php">Hostales en Escocia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/91_alojamiento-Eslovenia.php">Hostales en Eslovenia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/1_alojamiento-Espana.php">Hostales en España</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/103_alojamiento-Estonia.php">Hostales en Estonia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/47_alojamiento-Francia.php">Hostales en Francia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/22_alojamiento-Grecia.php">Hostales en Grecia</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/48_alojamiento-Holanda.php">Hostales en Holanda</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/23_alojamiento-Hungria.php">Hostales en Hungría</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/19_alojamiento-Inglaterra-Reino-Unido-.php">Hostales en Inglaterra (Reino Unido)</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/25_alojamiento-Irlanda.php">Hostales en Irlanda</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/59_alojamiento-Islandia.php">Hostales en Islandia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/2_alojamiento-Italia.php">Hostales en Italia</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/83_alojamiento-Letonia.php">Hostales en Letonia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/96_alojamiento-Macedonia.php">Hostales en Macedonia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/33_alojamiento-Polonia.php">Hostales en Polonia</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/34_alojamiento-Portugal.php">Hostales en Portugal</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/61_alojamiento-Romania.php">Hostales en Romania</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/35_alojamiento-Rusia.php">Hostales en Rusia</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/37_alojamiento-Serbia.php">Hostales en Serbia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/49_alojamiento-Suecia.php">Hostales en Suecia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/39_alojamiento-Suiza.php">Hostales en Suiza</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/60_alojamiento-Ucrania.php">Hostales en Ucrania</a></td>
															</tr>
							</table>
					</div>	
					
					
					
						
					
					<div class="abajo"></div><br />
											
					<div class="destinos">
						<strong>Hostales en  Asia</strong><br />
						<br />
						
							<table cellpadding="2"><tr><td height="0"></td></tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/76_alojamiento-Azerbaijan.php">Hostales en Azerbaijan</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/98_alojamiento-Camboya.php">Hostales en Camboya</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/14_alojamiento-China.php">Hostales en China</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/65_alojamiento-Emiratos-Arabes-Unidos.php">Hostales en Emiratos Árabes Unidos</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/100_alojamiento-Filipinas.php">Hostales en Filipinas</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/80_alojamiento-Georgia-.php">Hostales en Georgia </a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/24_alojamiento-India.php">Hostales en India</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/73_alojamiento-Indonesia.php">Hostales en Indonesia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/71_alojamiento-Israel.php">Hostales en Israel</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/66_alojamiento-Japon.php">Hostales en Japón</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/69_alojamiento-Jordania.php">Hostales en Jordania</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/74_alojamiento-Libano.php">Hostales en Líbano</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/27_alojamiento-Malasia.php">Hostales en Malasia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/29_alojamiento-Mongolia.php">Hostales en Mongolia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/82_alojamiento-Nepal.php">Hostales en Nepal</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/79_alojamiento-Pattaya-Jomtien-.php">Hostales en Pattaya Jomtien </a></td>
																<td style='width:150px;'><a href="alojamiento-barato/38_alojamiento-Singapur.php">Hostales en Singapur</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/78_alojamiento-Sri-Lanka.php">Hostales en Sri Lanka</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/41_alojamiento-Tailandia.php">Hostales en Tailandia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/40_alojamiento-Taiwan.php">Hostales en Taiwán</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/42_alojamiento-Turquia.php">Hostales en Turquía</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/72_alojamiento-Vietnam.php">Hostales en Vietnam</a></td>
															</tr>
							</table>
					</div>	
										
					<div class="abajo"></div><br />
											
					<div class="destinos">
						<strong>Hostales en  Africa</strong><br />
						<br />
						
							<table cellpadding="2"><tr><td height="0"></td></tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/18_alojamiento-Egipto.php">Hostales en Egipto</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/26_alojamiento-Kenia.php">Hostales en Kenia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/92_alojamiento-Madagascar.php">Hostales en Madagascar</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/85_alojamiento-Mauritius.php">Hostales en Mauritius</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/55_alojamiento-Morocco.php">Hostales en Morocco</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/97_alojamiento-Senegal.php">Hostales en Senegal</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/77_alojamiento-Siria.php">Hostales en Siria</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/93_alojamiento-Tanzania.php">Hostales en Tanzania</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/89_alojamiento-Uganda.php">Hostales en Uganda</a></td>
															</tr>
							</table>
					</div>	
										
					<div class="abajo"></div><br />
											
					<div class="destinos">
						<strong>Hostales en  America</strong><br />
						<br />
						
							<table cellpadding="2"><tr><td height="0"></td></tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/5_alojamiento-Argentina.php">Hostales en Argentina</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/51_alojamiento-Bolivia.php">Hostales en Bolivia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/10_alojamiento-Brasil.php">Hostales en Brasil</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/12_alojamiento-Canada.php">Hostales en Canada</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/13_alojamiento-Chile.php">Hostales en Chile</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/15_alojamiento-Colombia.php">Hostales en Colombia</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/16_alojamiento-Costa-Rica.php">Hostales en Costa Rica</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/63_alojamiento-Cuba.php">Hostales en Cuba</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/52_alojamiento-Ecuador.php">Hostales en Ecuador</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/45_alojamiento-Estados-Unidos.php">Hostales en Estados Unidos</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/101_alojamiento-Guatemala.php">Hostales en Guatemala</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/99_alojamiento-Jamaica.php">Hostales en Jamaica</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/28_alojamiento-Mexico.php">Hostales en México</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/84_alojamiento-Nicaragua.php">Hostales en Nicaragua</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/31_alojamiento-Panama.php">Hostales en Panamá</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/32_alojamiento-Peru.php">Hostales en Perú</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/75_alojamiento-Saint-Lucia.php">Hostales en Saint Lucía</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/87_alojamiento-Uruguay.php">Hostales en Uruguay</a></td>
								</tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/50_alojamiento-Venezuela.php">Hostales en Venezuela</a></td>
															</tr>
							</table>
					</div>	
										
					<div class="abajo"></div><br />
											
					<div class="destinos">
						<strong>
						Hostales en  Australia</strong><br />
						<br />
						
							<table cellpadding="2"><tr><td height="0"></td></tr><tr>								<td style='width:150px;'><a href="alojamiento-barato/7_alojamiento-Australia.php">Hostales en Australia</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/81_alojamiento-Fiji.php">Hostales en Fiji</a></td>
																<td style='width:150px;'><a href="alojamiento-barato/30_alojamiento-Nueva-Zelanda.php">Hostales en Nueva Zelanda</a></td>
															</tr>
							</table>
					</div>	
										
									<br />
					
						</div>
		<div class="abajo">
	
	<img src="img/marca-de-agua_20_h.jpg" alt="" />
		
	<h3>Utilizando nuestro sistema de reserva puedes reservar hostales en HostelTouristWorld.com. Estamos especializados en hostales baratos para jóvenes en HostelTouristWorld.com.Tu reserva inmediata en HostelTouristWorld.com..</h3>
	<br />	<div class="metodos"><p>Métodos de pago aceptados crédito y débito&nbsp;:</p>

<img src="img/tarjetas_01.jpg"  alt="" />

</div>						
</div>
	
<div class="abajo"></div>
<div class="enlacesgoogle" style="padding-bottom:10px;">	
<a target="_blank" href="http://hotelmontparnassealesia.hosteltouristworld.com">Hotel Montparnasse Alesia</a><a target="_blank" href="http://jardinesarenal.hosteltouristworld.com">Jardines Arenal</a><a target="_blank" href="http://betianayak.hosteltouristworld.com">Beti Anayak</a><a target="_blank" href="http://hostel20691.hosteltouristworld.com">El Carrascal</a><a target="_blank" href="http://hostel20721.hosteltouristworld.com">Rambla Romantic</a><a target="_blank" href="http://hostel20670.hosteltouristworld.com">Hospederia San Martin Pinario</a><a target="_blank" href="http://hostel20713.hosteltouristworld.com">Buone Vacanze</a><a target="_blank" href="http://hostel19565.hosteltouristworld.com">Hotel Cortijo El Sotillo</a><a target="_blank" href="http://hng.hosteltouristworld.com">Hotel Naviglio Grande</a><a target="_blank" href="http://hostel20715.hosteltouristworld.com">Bed & Breakfast Pegaso</a><a target="_blank" href="http://ringhostel.hosteltouristworld.com">Ring Hostel Ischia </a><a target="_blank" href="http://hostelelf.hosteltouristworld.com"></a><a target="_blank" href="http://hostel20654.hosteltouristworld.com">Hotel Segles</a><a target="_blank" href="http://bbnapolidayresidence.hosteltouristworld.com">B&B Napoliday Residence</a><a target="_blank" href="http://hostalnersan2.hosteltouristworld.com">Hostal Nersan II</a><a target="_blank" href="http://hostel20702.hosteltouristworld.com">Hotel Ossidiana</a>	


</div>
<div class="abajo"></div>
<div class="menu_abajo" style="margin-top:20px;">
<center>
	<a href="http://www.hosteltouristworld.com/es/index.php">Inicio</a>|
		<a href="http://www.hosteltouristworld.com/es/alojamiento-barato.php">Albergues</a>|
		<a href="http://www.hosteltouristworld.com/es/trabajar-hosteltouristworld.php">¿Quieres trabajar con nosotros?</a>|
		<a href="http://www.hosteltouristworld.com/es/aviso_legal.php">Aviso Legal</a>
		<img align='middle' src="img/unicef_09.jpg" alt="" />
</center>
	</div>	
	<div class="unicef"><img src="img/unicef_08.jpg" alt="" /></div>
	
	<div class="abajo"></div>
	<br />
	<div class="copy">HostelTouristWorld.com &copy; 2009</div>
	
	</div>
	
	<div class="abajo"></div>
	
	
	<div class="pie"></div>

		<div class="abajo"></div>
<div id="footer"><div id="img_pie"></div>

<div id="cw">
  <div id="cw_logo">
    <h2><a href="http://www.comunica-web.com/paginas-web.php" title="Paginas web" ><span>Dise&ntilde;o p&aacute;ginas web Sevilla</span></a></h2>
  </div>
  <div id="cw_texto">
    <h3 id="cw_marca"><a href="http://www.comunica-web.com/paginas-web.php" title="Paginas web" >Comunica-web </a></h3>
    <h3 id="cw_tagline"><a href="http://www.comunica-web.com/diseno-web.php" title="Diseño paginas web" > Diseño web</a> y <a href="http://www.comunica-web.com/promocion-web.php" title="Diseño paginas web" > Promoción web</a></h3>
  </div>
</div></div>

</div>

<script type="text/javascript">
var gaJsHost = (("https:" == document.location.protocol) ? "https://ssl." : "http://www.");
document.write(unescape("%3Cscript src='" + gaJsHost + "google-analytics.com/ga.js' type='text/javascript'%3E%3C/script%3E"));
</script>
<script type="text/javascript">
try {
var pageTracker = _gat._getTracker("UA-8045503-1");
pageTracker._setDomainName("hosteltouristworld.com");
pageTracker._trackPageview();
} catch(err) {}</script>

</body>
</html>
