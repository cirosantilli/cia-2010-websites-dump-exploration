var ecwcid = "";
// check if ecwuid is in the querystring
function extract_querystring(){
var thisDocument = document.location.href;
var site_index = thisDocument.indexOf("ecwuid=");
if (site_index == -1)
{
	return null;
}
site_string = thisDocument.substring(site_index+7);
amp_index = site_string.indexOf("&");
if (amp_index != -1)
{
site_string = site_string.substring(0,amp_index);
}
return site_string;
}

// check if ecwuid is in cookie
function extract_cookie(){
var bakedCookies = document.cookie;
var site_index = bakedCookies.indexOf("ecwuid=");
if (site_index == -1){
		return null;
	}
site_string = bakedCookies.substring(site_index+7);
colon_index = site_string.indexOf(";");
if (colon_index != -1){
		site_string = site_string.substring(0,colon_index);
	}
	return site_string;
}

// check existence of variable for the u1 value. Only when that fails do we try the querystring and finally the cookie.

try{
	if (ecwuid.length > 0){
		ecwcid = "&u1=" + ecwuid;
	}
	else{
		ecwcid = "";
	}
}
catch(err){ 
	if (extract_querystring() != null){
		ecwcid = "&u1=" + extract_querystring();
	}
	else if (extract_cookie() !=null){
		ecwcid = "&u1=" + extract_cookie();
	}
    else{
		var ecwcid = "";
	}
}
// ecwaid is the eid. we have to check if the ecwaid is there
if (ecwaid.length > 0){
	ecwaid;
}

document.write('<table border=0 cellpadding=0 cellspacing=0 width=468 background=http://www.improvementsaffiliates.com/emails/images/promo_display/9_10_03/background.gif><tr><td height=325 align=center valign=top>');
document.write('<table border=0 cellpadding=0 cellspacing=0><tr><td colspan=7 align=center valign=top>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000361&type=3&subid=0' + ecwcid + ' target=_blank>');
document.write('<img src=http://www.improvementsaffiliates.com/emails/images/promo_display/9_10_03/header.gif border=0 align=center></a><BR>&nbsp;&nbsp;');
document.write('</td></tr>');
document.write('<tr><td height=75 width=5>&nbsp;&nbsp;</td><td>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000355&type=3&subid=0' + ecwcid + ' target=_blank>');
document.write('<img src=http://www.improvementsaffiliates.com/emails/images/promo_display/9_10_03/206903zz.jpg height=60 width=60 border=1 align=left></a>');
document.write('</td><td>');
document.write('<font style=font-family:verdana,arial,geneva;font-size:10px;>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000355&type=3&subid=0' + ecwcid + ' target=_blank style=color:#000099;>');
document.write('<b><font style=color:#000000;text-decoration:none;>Squirrel Peanut &amp; Corn Feeder</font></b></a>');
document.write('<br><A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000355&type=3&subid=0' + ecwcid + ' target=_blank style=text-decoration:none;>');
document.write('<font color=#990033><b>$29.99  BUY NOW!</b></font></a><br></font></font>');
document.write('</td><td>&nbsp;&nbsp;</td><td>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000356&type=3&subid=0' + ecwcid + ' target=_blank>');
document.write('<img src=http://www.improvementsaffiliates.com/emails/images/promo_display/9_10_03/206854x.jpg height=60 width=60 border=1 align=left></a>');
document.write('</td><td>');
document.write('<font style=font-family:verdana,arial,geneva;font-size:10px;>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000356&type=3&subid=0' + ecwcid + ' target=_blank style=color:#000099;>');
document.write('<b><font style=color:#000000;text-decoration:none;>Absolute Bird Feeders</font><font style=color:#336633;text-decoration:none;> absolutely won’t feed squirrels!</font></b></a><br>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000356&type=3&subid=0' + ecwcid + ' target=_blank style=text-decoration:none;>');
document.write('<font color=#990033><b>$69.99 BUY NOW!</b></font></a><br></font></font>');
document.write('</td><td width=5>&nbsp;&nbsp;</td></tr>');
document.write('<tr><td height=75>&nbsp;&nbsp;</td><td>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000357&type=3&subid=0' + ecwcid + ' target=_blank>');
document.write('<img src=http://www.improvementsaffiliates.com/emails/images/promo_display/9_10_03/223084zz.jpg border=1 height=60 width=60 align=left></a>');
document.write('</td><td>');
document.write('<font style=font-family:verdana,arial,geneva;font-size:10px;>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000357&type=3&subid=0' + ecwcid + ' target=_blank style=color:#000099;>');
document.write('<b><font style=color:#000000;text-decoration:none;>Mesh Bird Feeder</font><font style=color:#336633;text-decoration:none;> has no wood or plastic that a squirrel can gnaw-away at!</font></b></a><br>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.110000357&type=3&subid=0' + ecwcid + ' target=_blank style=text-decoration:none;>');
document.write('<font color=#990033><b>$19.99 BUY NOW!!</b></font></a><br></font></font>');
document.write('</td><td>&nbsp;&nbsp;</td><td>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000358&type=3&subid=0' + ecwcid + ' target=_blank>');
document.write('<img src=http://www.improvementsaffiliates.com/emails/images/promo_display/9_10_03/156772x.jpg border=1 height=60 width=60 align=left></a>');
document.write('</td><td>');
document.write('<font style=font-family:verdana,arial,geneva;font-size:10px;>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000358&type=3&subid=0' + ecwcid + ' target=_blank style=color:#000099;><b>');
document.write('<font style=color:#000000;text-decoration:none;>Purple Martin Bird House</font><font style=color:#336633;text-decoration:none;> - invite Purple Martins to rid your yard of mosquitoes!</font></b></a><br>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000358&type=3&subid=0' + ecwcid + ' target=_blank style=text-decoration:none;>');
document.write('<font color=#990033><b>$79.99 BUY NOW!!</b></font></a><br></font></font>');
document.write('</td><td>&nbsp;&nbsp;</td></tr>');
document.write('<tr height=75><td>&nbsp;&nbsp;</td><td>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000359&type=3&subid=0' + ecwcid + ' target=_blank>');
document.write('<img src=http://www.improvementsaffiliates.com/emails/images/promo_display/9_10_03/206929x.jpg height=60 width=60 border=1 align=left></a>');
document.write('</td><td>');
document.write('<font style=font-family:verdana,arial,geneva;font-size:10px;>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000359&type=3&subid=0' + ecwcid + ' target=_blank style=color:#000099;><b>');
document.write('<font style=color:#000000;text-decoration:none;>Bird Feeder Mounting Accessories</font><font style=color:#336633;text-decoration:none;> of long-lasting, powder-coated steel</font></b></a>');
document.write('<br><A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000359&type=3&subid=0' + ecwcid + ' target=_blank style=text-decoration:none;>');
document.write('<font color=#990033><b>$5.99 Each BUY NOW!!</b></font></a><br></font></font>');
document.write('</td><td>&nbsp;&nbsp;</td><td>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000360&type=3&subid=0' + ecwcid + ' target=_blank>');
document.write('<img src=http://www.improvementsaffiliates.com/emails/images/promo_display/9_10_03/230484zz.jpg height=60 width=60 border=1 align=left></a>');
document.write('</td><td>');
document.write('<font style=font-family:verdana,arial,geneva;font-size:10px;>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000360&type=3&subid=0' + ecwcid + ' target=_blank style=color:#000099;><b>');
document.write('<font style=color:#000000;text-decoration:none;>Roosting Pockets</font><font style=color:#336633;text-decoration:none;> provide a safe haven for homeless or transient birds</b></a><br>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000360&type=3&subid=0' + ecwcid + ' target=_blank style=text-decoration:none;>');
document.write('<font color=#990033><b>$12.99 BUY NOW!</b></font></a><br></font></font>');
document.write('</td><td>&nbsp;&nbsp;</td><td>');
document.write('<tr><td colspan=7 align=center>');
document.write('<A href=http://click.linksynergy.com/fs-bin/click?id=' + ecwaid + '&offerid=17577.10000362&type=3&subid=0' + ecwcid + ' target=_blank style=text-decoration:none;>');
document.write('<img SRC=http://www.improvementsaffiliates.com/emails/images/promo_display/9_10_03/footer.gif border=0></a>');
document.write('</td></tr>');
document.write('<IMG border=0 width=1 height=1 src=http://ad.linksynergy.com/fs-bin/show?id=' + ecwaid + '&bids=17577.10000361&type=3&subid=0' +  ecwcid + '>');
document.write('<IMG border=0 width=1 height=1 src=http://ad.linksynergy.com/fs-bin/show?id=' + ecwaid + '&bids=17577.10000355&type=3&subid=0' +  ecwcid + '>');
document.write('<IMG border=0 width=1 height=1 src=http://ad.linksynergy.com/fs-bin/show?id=' + ecwaid + '&bids=17577.10000356&type=3&subid=0' +  ecwcid + '>');
document.write('<IMG border=0 width=1 height=1 src=http://ad.linksynergy.com/fs-bin/show?id=' + ecwaid + '&bids=17577.10000357&type=3&subid=0' +  ecwcid + '>');
document.write('<IMG border=0 width=1 height=1 src=http://ad.linksynergy.com/fs-bin/show?id=' + ecwaid + '&bids=17577.10000358&type=3&subid=0' +  ecwcid + '>');
document.write('<IMG border=0 width=1 height=1 src=http://ad.linksynergy.com/fs-bin/show?id=' + ecwaid + '&bids=17577.10000359&type=3&subid=0' +  ecwcid + '>');
document.write('<IMG border=0 width=1 height=1 src=http://ad.linksynergy.com/fs-bin/show?id=' + ecwaid + '&bids=17577.10000360&type=3&subid=0' +  ecwcid + '>');
document.write('<IMG border=0 width=1 height=1 src=http://ad.linksynergy.com/fs-bin/show?id=' + ecwaid + '&bids=17577.10000362&type=3&subid=0' +  ecwcid + '>');
document.write('</table></td></tr></table>');
document.close();