var URL = location.href;
if  (location.href.indexOf ("http://www.madamdee.co.uk/cadiz-homes,http://www.madamdee.comk/cadiz-homes")==-1){
document.write("<Map name=translate>");
document.write("<AREA COORDS=0,0,32,21 SHAPE=rect alt =Chinese href='http://babelfish.altavista.com/babelfish/tr?doit=done&url="+URL+"&lp=en_zh' target=_blank>");
document.write("<AREA COORDS=38,0,71,21 SHAPE=rect alt =German href='http://babelfish.altavista.com/babelfish/tr?doit=done&url="+URL+"&lp=en_de' target=_blank>");
document.write("<AREA COORDS=76,0,107,21 SHAPE=rect alt =Japanese href='http://babelfish.altavista.com/babelfish/tr?doit=done&url="+URL+"&lp=en_ja' target=_blank>");
document.write("<AREA COORDS=112,0,144,21 SHAPE=rect alt =Korean href='http://babelfish.altavista.com/babelfish/tr?doit=done&url="+URL+"&lp=en_ko' target=_blank>");
document.write("<AREA COORDS=0,25,32,44 SHAPE=rect alt =French href='http://babelfish.altavista.com/babelfish/tr?doit=done&url="+URL+"&lp=en_fr' target=_blank>");
document.write("<AREA COORDS=38,25,71,44 SHAPE=rect alt =Italian href='http://babelfish.altavista.com/babelfish/tr?doit=done&url="+URL+"&lp=en_it' target=_blank>");
document.write("<AREA COORDS=76,25,107,44 SHAPE=rect alt =Portugese href='http://babelfish.altavista.com/babelfish/tr?doit=done&url="+URL+"&lp=en_pt' target=_blank>");
document.write("<AREA COORDS=112,25,144,44 SHAPE=rect alt =Spanish href='http://babelfish.altavista.com/babelfish/tr?doit=done&url="+URL+"&lp=en_es' target=_blank>");
document.write("</Map>");
document.write("<img src=http://www.cadiz-homes.com/images/translate.gif width=140 height=44 usemap=#translate border=0 alt='Translate this site with Babel Fish'>")
} 
else {
document.write( "<A target=_blank href='http://babel.altavista.com'>");
document.write( "<img src=http://www.cadiz-homes.com/images/translate.gif width=`140 height=44 usemap=#translate border=0 alt='Translate this site with Babel Fish'></A>")
}
