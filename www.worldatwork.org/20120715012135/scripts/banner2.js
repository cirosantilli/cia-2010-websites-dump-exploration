var nav = (document.layers || document.getElementById) ? true : false;
var iex = (document.all) ? true : false;
<!-- Don't let the next 2 statements wrap... They must be one line each, otherwise they will not run, and you will get javascript errors. Var J is always 1 less than the number of ads in the queue--> 
var j = Math.round(Math.random()*2)+1;
if(iex) document.write('<ID:banner; visibility:visible; z-index:100"><a style="border-bottom-width=0; border-bottom-style=none; margin-bottom=0;" href="" onClick="clickLink(); return false;"><img style="margin-bottom=0;" src="'+eval("banner" + j + ".src")+'" border=0 name="banner"></a>')
else
  document.write('<a href="" onClick="clickLink(); return false;" onMouseOver="descript(); return true;" onmouseout="nothing()"><img src="'+eval("banner" + j + ".src")+'" border=0 name="banner"></a>')

