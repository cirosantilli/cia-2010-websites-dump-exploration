var browName = navigator.appName;
var browDateTime = (new Date()).getTime();
var browVersion = parseInt(navigator.appVersion);
var ua=navigator.userAgent.toLowerCase();
var adcode='';
if (browName=='Netscape'){
     if ((browVersion>=4)&&(ua.indexOf("mac")==-1))
          { document.write('<s'+'cript src="http://hosts.findmyhost.com/a.aspx?ZoneID=318&amp;Task=Get&amp;Browser=NETSCAPE4&amp;SiteID=1&amp;X=' + browDateTime  + '">');
          document.write('</'+'scr'+'ipt>');
          document.write(adcode); }
     else if (browVersion>=3) 
          { document.write('<a href="http://hosts.findmyhost.com/a.aspx?ZoneID=318&amp;Task=Click&amp;Mode=HTML&amp;SiteID=1&amp;PageID=' + browDateTime + '&RandomNumber=' + browDateTime  + '" target="_blank"><img src="http://hosts.findmyhost.com/a.aspx?ZoneID=318&amp;Task=Get&amp;Mode=HTML&amp;SiteID=1&PageID=' + browDateTime + '&RandomNumber=' + browDateTime  + '" width="300" height="30" border="0" alt=""></a>'); } }
else
     { document.write('<ifr'+'ame src="http://hosts.findmyhost.com/a.aspx?ZoneID=318&amp;Task=Get&amp;SiteID=1&amp;X=' + browDateTime  + '" width=300 height=30 Marginwidth=0 Marginheight=0 Hspace=0 Vspace=0 Frameborder=0 Scrolling=No></ifr'+'ame>'); }