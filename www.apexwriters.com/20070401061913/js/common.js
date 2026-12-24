function toptr() {
	dw('<TR><TD ROWSPAN=4><IMG SRC="images/spacer.gif" WIDTH=40 ALT=""></TD>');
	dw('<TD><IMG SRC="images/spacer.gif" ALT="" height="10" width="0"></TD>');
	dw('<TD ROWSPAN=4><IMG SRC="images/spacer.gif" WIDTH=40 ALT="">');
	dw('<IMG SRC="images/spacer.gif" WIDTH=1 HEIGHT=54 ALT=""></TD></TR>');
}
function btbl() {
	dw('<tr><TD><IMG SRC="images/hr.gif" WIDTH=916 HEIGHT=10 ALT=""></TD>');
	dw('</TR><TR><TD align="center" valign="top" class="text8">');
	dw('<span class="text7"><a href="index.html" class="btm">Home</a> ');
//	dw('| <a href="about.html" class="btm">About ApexWriters©</a> ');
//	dw('| <a href="services.html" class="btm">Services</a> ');
	dw('| <a href="contact.html" class="btm">Contact Us</a></span><br>');
	dw('<br>Copyright © ApexWriters.com</TD></tr>');
}
function ttbl_a() {
	dw('<tr><td width="20%" bgcolor="#E00000" rowspan="2">');
	dw('<object width="202" height="132">');
	dw('<param name="movie" value="js/apex.swf">');
	dw('<embed src="js/apex.swf" width="202" height="132">');
	dw('</embed></object></td>');
	dw('<td valign="top" bgcolor="#E00000">');
	dw('<object width="713" height="100">');
	dw('<param name="movie" value="js/top.swf">');
	dw('<embed src="js/top.swf" width="713" height="100">');
	dw('</embed></object></td></tr>');
	dw('<tr><td valign="top" bgcolor="#E00000" id="TopNavbar">');
}
function ttbl_b() {
	dw('</td></tr>');
}
function ltbl() {
	dw('<table width="100%" cellspacing="0" cellpadding="0">');
	dw('<tr><td bgcolor="#F2F8F4">&nbsp;</td><td>');
	//dw('<font color="#E00000" style="font-size: 15pt; text-decoration:underline">');
	//dw('Know it all Better...</font><br/><br/>');
	splinks();
	dw('</td></tr><tr><td bgcolor="#F2F8F4">');
	dw('<img src="images/spacer.gif" width="5" height="250"/></td>');
	dw('<td valign="top">');
//	dw('<object width="195" height="195"><param name="movie" value="js/switch.swf">');
//	dw('<embed src="js/switch.swf" width="195" height="195"></embed></object>');
	dw('</td></tr></table>');
}
function splinks() {
	/*var sp = new Array('Management Consulting','mc',
						'Corporate Finance','cf',
						'Investment Banking','ib',
						'Marketing','mkt',
						'Entrepreneurship','ent',
						'Business Technology','bt',
						'General Management','gm');
	*/
	var sp = new Array(
		'Essay Guidelines','goalses','gessay.jpg',50,50,
		'F.A.Q.s','faqs','faqs.jpg',50,50,
		'Tips for Applicants','tips','works.jpg',50,50,
		'Ask Our Experts','ask','query.jpg',50,50
	);

	dw('<table width="100%"');
	for (i=0;i<sp.length;i=i+5) {
		dw('<tr><td>');
		dw('<img border="0" src="images/'+sp[i+2]+'" width="'+sp[i+3]+'" height="'+sp[i+4]+'"> ');
		dw('</td><td>');
		dw('<a href="'+sp[i+1]+'.html">'+sp[i]+'</a>');
		dw('</tr></td>');
	}
	dw('</table><br/>');
}
function dw(textl) {
	document.write(textl);
}