var h,w,l,t;
var topMar = 1;
var leftMar = -2;
var space = 1;
var isvisible;
var MENU_SHADOW_COLOR='#999999';
var global = window.document
global.fo_currentMenu = null
global.fo_shadows = new Array
var menu5="&nbsp;<a style=font-size:9pt;line-height:14pt; href='/Article/ShowClass.asp?ClassID=1'>时政</a><br>&nbsp;<a style=font-size:9pt;line-height:14pt; href='/Article/ShowClass.asp?ClassID=2'>要闻</a><br>&nbsp;<a style=font-size:9pt;line-height:14pt; href='/Article/ShowClass.asp?ClassID=3'>民生社会</a><br>&nbsp;<a style=font-size:9pt;line-height:14pt; href='/Article/ShowClass.asp?ClassID=4'>镇街</a><br>&nbsp;<a style=font-size:9pt;line-height:14pt; href='/Article/ShowClass.asp?ClassID=76'>财经</a><br>&nbsp;<a style=font-size:9pt;line-height:14pt; href='/Article/ShowClass.asp?ClassID=166'>思想</a><br>&nbsp;<a style=font-size:9pt;line-height:14pt; href='/Article/ShowClass.asp?ClassID=82'>金山时评</a><br>&nbsp;<a style=font-size:9pt;line-height:14pt; href='/Article/ShowClass.asp?ClassID=15'>舆论监督</a><br>&nbsp;<a style=font-size:9pt;line-height:14pt; href='/Article/ShowClass.asp?ClassID=188'>特别关注</a><br>&nbsp;<a style=font-size:9pt;line-height:14pt; href='/Article/ShowClass.asp?ClassID=327'>人物访谈</a><br>";

document.write("|<a href='/Article/Index.html'>&nbsp;新闻频道首页&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=8' onMouseOver='ShowMenu(menu5,100)'>&nbsp;南川新闻&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=9'>&nbsp;电视新闻&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=204'>&nbsp;金佛山手机报&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=11'>&nbsp;外埠媒体看南川&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=109'>&nbsp;视频南川&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=5'>&nbsp;重庆&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=6'>&nbsp;国内&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=12'>&nbsp;娱乐&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=13'>&nbsp;法制&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=71'>&nbsp;周边动态&nbsp;</a>|<a href='/Article/ShowClass.asp?ClassID=10'>&nbsp;南川日报&nbsp;</a>|");