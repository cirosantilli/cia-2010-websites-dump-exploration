<script type="text/javascript" src="?ajaxagent=js&this_url=%2Fentry%2Faje_reserva.php%3F">
<!--
/*
--------------------------------------------------------------------
Ajax Agent for PHP v.0.3. Copyright (c) 2006 ajaxagent.org. 
@author: Steve Hemmady, Anuta Udyawar <contact at ajaxagent dot org>
This program is free software; you can redistribute it under the 
terms of the GNU General Public License as published by the Free 
Software Foundation; either version 2 of the License, or (at your 
option) any later version. This program is distributed in the hope 
that it will be useful, but WITHOUT ANY WARRANTY; without even the 
implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR 
PURPOSE. See the GNU General Public License for more info 
at http://www.gnu.org/licenses/gpl.txt
--------------------------------------------------------------------
*/
//-->
</script>
<html><head><title>Ficha reserva - Pagina 1 - Alco4Web</title>
    <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
    <meta http-equiv="Content-Script-Type" content="text/javascript; charset=iso-8859-1">
    <meta http-equiv="cache-control" content="no-cache">
    <meta http-equiv="pragma" content="no-cache">
    <link rel='stylesheet' href='/styles/a4w_header.css' type='text/css'>
    <link rel='stylesheet' href='/styles/menu.css' type='text/css'>
  </head>
 
  <SCRIPT language="JavaScript"> 
    window.moveTo(0,0);
    window.resizeTo(screen.availWidth,screen.availHeight);
  </SCRIPT>

  <script type='text/javascript' src='/java/reloj.js'></script>
  <script type='text/javascript' src='/java/menu.js'></script>


  <body onload='Reloj()'>

  <script type='text/javascript' src='/java/menu.js'></script>
  <script type='text/javascript' src='/ajax/alco4web_ajax.js'></script>
  <script type='text/javascript' src='/java_ajax/entry_aje_reserva.js'></script>

<form id='Header' name='Header'><div name='reloj_fecha' id='reloj_fecha'></div><div name='reloj_hora' id='reloj_hora'></div><img name='img_logo' id='img_logo' src='' width='210' height='69'><div name='usuario' id='usuario'>Usuario : </div><div name='modulo' id='modulo'>Modulo  : Ficha reserva - Pagina 1</div><div name='oficina' id='oficina'>Oficina  : </div><div name='ip' id='ip'>IP  : 174.129.228.67</div><div name='texto_error' id='texto_error'></div></form>

<script type='text/javascript'>

function cambio_pagina(pag_actualizar) {
  document.form_reservas.action = pag_actualizar;
  document.form_reservas.submit();
}

</script>

<form name='form_reservas' action='/entry/aje_reserva_1.php' method='post'><div style='position:absolute; top:80px; left:10px;'>
<button onClick='cambio_pagina("/entry/aje_reserva_1.php?pagina=general");' name='boton_general' id='boton_general'  class='basicbutton' onMouseOver='goLite(this.form.name,this.name)' onMouseOut='goDim(this.form.name,this.name)'>General</button>
<button onClick='cambio_pagina("/entry/aje_reserva_1.php?pagina=extras");' name='boton_extras' id='boton_extras'  class='basicbutton' onMouseOver='goLite(this.form.name,this.name)' onMouseOut='goDim(this.form.name,this.name)'>Extras</button>
<button onClick='cambio_pagina("/entry/aje_reserva_1.php?pagina=cambios");' name='boton_cambios' id='boton_cambios'  class='basicbutton' onMouseOver='goLite(this.form.name,this.name)' onMouseOut='goDim(this.form.name,this.name)'>Cambios</button>
<button onClick='cambio_pagina("/entry/aje_reserva_1.php?pagina=notas");' name='boton_notas' id='boton_notas'  class='basicbutton' onMouseOver='goLite(this.form.name,this.name)' onMouseOut='goDim(this.form.name,this.name)'>Notas</button>
<button onClick='cambio_pagina("/entry/aje_reserva_1.php?pagina=confirmar_cliente");' name='boton_confirmar' id='boton_confirmar'  class='basicbutton' onMouseOver='goLite(this.form.name,this.name)' onMouseOut='goDim(this.form.name,this.name)'>Confirmar al Cliente</button>
</div><input type='hidden' id='res_empresa' name='res_empresa' value=''>
<input type='hidden' id='res_identificador' name='res_identificador' value='0'>
<input type='hidden' id='res_id_cliente' name='res_id_cliente' value='0'>
<input type='hidden' id='res_reserva_fecha' name='res_reserva_fecha' value='28/01/2011'>
<input type='hidden' id='res_reserva_hora' name='res_reserva_hora' value='22:42'>
<input type='hidden' id='res_reserva_usuario' name='res_reserva_usuario' value=''>
<input type='hidden' id='res_anulado_fecha' name='res_anulado_fecha' value=''>
<input type='hidden' id='parm_origen' name='parm_origen' value=''>
<div style='position:absolute; top:110px; left:1px;'>
<table><tr><td><p>Fecha registro</p></td><td><p>28/01/2011 - 22:42</p></td></tr><tr><td><p class='obligatorio'>Apellido</p></td><td><p><input type='text' id='res_apellido' name='res_apellido' value='' size=50 maxlength=40>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_apellido' name='ajax_res_apellido' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Nombre</p></td><td><p><input type='text' id='cli_nombre' name='cli_nombre' value='' size=50 maxlength=40>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_cli_nombre' name='ajax_cli_nombre' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Rent-A-Car</p></td><td><p><select name='res_empresa_rentacar' id='res_empresa_rentacar'>
<option value='' selected>Seleccionar Rent-A-Car</option>
</select></p>
</td></tr><tr><td><p class='obligatorio'>Reserva confirmado</p></td><td><p><input type='text' id='res_confirmado_fecha' name='res_confirmado_fecha' value='' size=15 maxlength=10>(DD/MM/YYYY)
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_confirmado_fecha' name='ajax_res_confirmado_fecha' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Referencia reserva</p></td><td><p><input type='text' id='res_confirmado_referencia' name='res_confirmado_referencia' value='' size=30 maxlength=20>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_confirmado_referencia' name='ajax_res_confirmado_referencia' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p class='obligatorio'>Fecha entrega</p></td><td><p><input type='text' id='res_entrega_fecha' name='res_entrega_fecha' value='' size=15 maxlength=10>(DD/MM/YYYY)
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_entrega_fecha' name='ajax_res_entrega_fecha' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Hora entrega</p></td><td><p><input type='text' id='res_entrega_hora' name='res_entrega_hora' value='' size=9 maxlength=4>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_entrega_hora' name='ajax_res_entrega_hora' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Lugar entrega</p></td><td><p><input type='text' id='res_entrega_lugar' name='res_entrega_lugar' value='' size=30 maxlength=20>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_entrega_lugar' name='ajax_res_entrega_lugar' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Vuelo entrega</p></td><td><p><input type='text' id='res_entrega_vuelo' name='res_entrega_vuelo' value='' size=15 maxlength=10>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_entrega_vuelo' name='ajax_res_entrega_vuelo' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p class='obligatorio'>Fecha devolucion</p></td><td><p><input type='text' id='res_devolver_fecha' name='res_devolver_fecha' value='' size=15 maxlength=10>(DD/MM/YYYY)
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_devolver_fecha' name='ajax_res_devolver_fecha' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Hora devolucion</p></td><td><p><input type='text' id='res_devolver_hora' name='res_devolver_hora' value='' size=9 maxlength=4>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_devolver_hora' name='ajax_res_devolver_hora' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Lugar devolucion</p></td><td><p><input type='text' id='res_devolver_lugar' name='res_devolver_lugar' value='' size=30 maxlength=20>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_devolver_lugar' name='ajax_res_devolver_lugar' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Vuelo devolucion</p></td><td><p><input type='text' id='res_devolver_vuelo' name='res_devolver_vuelo' value='' size=15 maxlength=10>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_devolver_vuelo' name='ajax_res_devolver_vuelo' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Descuento %</p></td><td><p><input type='text' id='res_descuento_pct' name='res_descuento_pct' value='0' size=15 maxlength=10>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_descuento_pct' name='ajax_res_descuento_pct' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Categoria</p></td><td><p><select name='res_categoria' id='res_categoria'>
<option value='' selected>Seleccionar categoria</option>
</select></p>
</td></tr><tr><td><p>Precio</p></td><td><p><input type='text' id='res_precio' name='res_precio' value='0' size=15 maxlength=10>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_precio' name='ajax_res_precio' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Seguro</p></td><td><p><input type='text' id='res_seguro' name='res_seguro' value='0' size=15 maxlength=10>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_seguro' name='ajax_res_seguro' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Anular oferta</p></td><td><p><input type='checkbox' name='res_anulado' id='res_anulado' ></p></td></tr>
<tr><td><p>Anulado por</p></td><td><p><input type='text' id='res_anulado_razon' name='res_anulado_razon' value='' size=50 maxlength=40>
</p></td><td><p style=' border: none; visibility: hidden'><input type='text' id='ajax_res_anulado_razon' name='ajax_res_anulado_razon' ReadOnly size=40 tabindex='-1'></p></td></tr>
<tr><td><p>Comentarios</p></td><td><p><textarea id='res_comentarios' name='res_comentarios' COLS=80 ROWS=10 wrap='soft'></textarea>
</p></td></tr>
<tr><td><p>Notas internos</p></td><td><p><textarea id='res_nota_interno' name='res_nota_interno' COLS=80 ROWS=10 wrap='soft'></textarea>
</p></td></tr>
<input type='submit' value='Registrar datos' name='boton_enviar' id='boton_enviar' class='submitbutton' onMouseOver='goLite(this.form.name,this.name)' onMouseOut='goDim(this.form.name,this.name)'>
         <input type='reset' value='Restaurar formulario' name='boton_borrar' id='boton_borrar' class='submitbutton' onMouseOver='goLite(this.form.name,this.name)' onMouseOut='goDim(this.form.name,this.name)'></table></div></form>
<script type='text/javascript'>
  AttachEvent(document.form_ofertas.res_empresa_rentacar,'change',ajax_tabla_tarifas,true);
  AttachEvent(document.form_ofertas.res_entrega_fecha,'change',ajax_res_fechas,true);
  AttachEvent(document.form_ofertas.res_devolver_fecha,'change',ajax_res_fechas,true);
  AttachEvent(document.form_ofertas.res_apellido,'change',ajax_apellido,true);
  AttachEvent(document.form_ofertas.res_categoria,'change',ajax_res_precio,true);
  Enable_Enviar_Reserva();

  document.getElementById('res_apellido').focus();
  document.getElementById('res_apellido').select();

</script>

</body>
</html>
