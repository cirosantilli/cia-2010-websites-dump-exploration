function swfins(_l,_w,_h){
 _l += (_l.indexOf("?")>-1) ?'&':'?';
 _l += "rand="+(new Date()).getTime();
 document.write('<div style="background-color:#FFFFFF;width:'+_w+'px;height:'+_h+'px;"><OBJECT classid=\'clsid:D27CDB6E-AE6D-11cf-96B8-444553540000\' codebase=\'http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,0,0\' WIDTH='+_w+' HEIGHT='+_h+'><PARAM NAME=movie VALUE=\''+_l+'\'><PARAM NAME=quality VALUE=high><PARAM NAME=wmode VALUE=\'transparent\'><PARAM NAME=bgcolor VALUE=#FFFFFF><EMBED src=\''+_l+'\' quality=high bgcolor=#FFFFFF WIDTH='+_w+' HEIGHT='+_h+' VSPACE=\'0\' wmode=\'transparent\' TYPE=\'application/x-shockwave-flash\' PLUGINSPAGE=\'http://www.macromedia.com/shockwave/download/index.cgi?P1 Prod Version=ShockwaveFlash\'></EMBED></OBJECT></div>');
}
 
function onGolos(obj){
  var jsel = document.createElement('SCRIPT');
  jsel.type = 'text/javascript';
  jsel.src = "http://vinmag.info/cgi-bin/golos.pl?golos="+obj.id+"&t="  +(new Date()).getTime();
  document.body.appendChild (jsel);
  return false;
}
