//if(!swfDivId)swfDivId
document.write('<div align=center style="width:'+flashW+';height:'+flashH+';" >');
document.write('<a href="'+ clickURL  +'" target=_blank>');
document.write('<OBJECT classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000"');
document.write('codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,0,0" ');
document.write(' ID=AMSBanner WIDTH=' + flashW + ' HEIGHT=' + flashH + '>');
document.write('<PARAM NAME=movie VALUE="'+ flashIMG +'" clickthru='+clickURL+'><PARAM NAME=quality VALUE=high>');


document.write('</OBJECT></a> <center><a href="'+ clickURL +'" target=_blank>');
document.write('<font style="font-size:9pt;line-height:140%;">' + ALT_Text + '</font></a></font></div>');
