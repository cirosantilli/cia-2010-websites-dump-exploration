<html><head><title>Lista clientes - Alco4Web</title>
    <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
    <meta http-equiv="Content-Script-Type" content="text/javascript; charset=iso-8859-1">
    <meta http-equiv="cache-control" content="no-cache">
    <meta http-equiv="pragma" content="no-cache">
    <link rel='stylesheet' href='/styles/alco4web_header.css' type='text/css'>
    <link rel='stylesheet' href='/styles/alco4web_body.css' type='text/css'>
    <link rel='stylesheet' href='/styles/menu.css' type='text/css'>
  </head>
 
  <SCRIPT language="JavaScript"> 
    window.moveTo(0,0);
    window.resizeTo(screen.availWidth,screen.availHeight);
  </SCRIPT>

  <script type='text/javascript' src='/java/reloj.js'></script>
  <script type='text/javascript' src='/java/menu.js'></script>


<script type="text/javascript">
function set_browse(busca_cli)
{
  parent.browse_clientes.location = "/browse/tabla_clientes.php?filtro=" + busca_cli;
}
</script>

  <body onload='Reloj()'>

<div style='position:absolute; top:1px; left:140px;'>
<img src='' width='210' height='69'></div><div name='reloj_fecha' id='reloj_fecha' class='reloj_fecha'></div><div name='reloj_hora' id='reloj_hora' class='reloj_hora'></div><div class='cab_usuario'>Usuario : </div><div class='cab_modulo'>Modulo  : Lista clientes</div><div class='cab_oficina'>Oficina  : </div><div class='cab_ip'>IP  : 174.129.228.67</div>

<div style='position:absolute; top:100px; left:100px;'>
'' no tiene permisos para modulo de clientes