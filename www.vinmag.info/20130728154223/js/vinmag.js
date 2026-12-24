function swfins(_l,_w,_h){
 _l += (_l.indexOf("?")>-1) ?'&':'?';
 _l += "rand="+(new Date()).getTime();
 document.write('<div style="background-color:#FFFFFF;width:'+_w+'px;height:'+_h+'px;"><OBJECT classid=\'clsid:D27CDB6E-AE6D-11cf-96B8-444553540000\' codebase=\'http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,0,0\' WIDTH='+_w+' HEIGHT='+_h+'><PARAM NAME=movie VALUE=\''+_l+'\'><PARAM NAME=quality VALUE=high><PARAM NAME=wmode VALUE=\'transparent\'><PARAM NAME=bgcolor VALUE=#FFFFFF><EMBED src=\''+_l+'\' quality=high bgcolor=#FFFFFF WIDTH='+_w+' HEIGHT='+_h+' VSPACE=\'0\' wmode=\'transparent\' TYPE=\'application/x-shockwave-flash\' PLUGINSPAGE=\'http://www.macromedia.com/shockwave/download/index.cgi?P1 Prod Version=ShockwaveFlash\'></EMBED></OBJECT></div>');
}


function Set_Cookie( name, value, expires, path, domain, secure )  
 { 
 var today = new Date(); 
 today.setTime( today.getTime() ); 
 if ( expires ) 
 { 
expires = expires * 1000 * 60 * 60 * 24; 
 } 
 var expires_date = new Date( today.getTime() + (expires) ); 
 document.cookie = name + "=" +escape( value ) + 
 ( ( expires ) ? ";expires=" + expires_date.toGMTString() : "" ) +  
 ( ( path ) ? ";path=" + path : "" ) +  
 ( ( domain ) ? ";domain=" + domain : "" ) + 
 ( ( secure ) ? ";secure" : "" ); 
 } 
  
 function Get_Cookie( name ) { 
 var start = document.cookie.indexOf( name + "=" ); 
 var len = start + name.length + 1; 
 if ( ( !start ) && 
 ( name != document.cookie.substring( 0, name.length ) ) ) 
 {return null;} 
 if ( start == -1 ) return null; 
 var end = document.cookie.indexOf( ";", len ); 
 if ( end == -1 ) end = document.cookie.length; 
 return unescape( document.cookie.substring( len, end ) ); 
 }