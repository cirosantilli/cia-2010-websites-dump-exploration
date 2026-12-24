
function loadCounter(name){var parm=new Array();if(name!=null&&name.length>0){parm[0]=new RequestParam("name",name);}
callGetJSON(parm,"Counter",function(o,t,e){if(o!=null){o.counter+='';var counterBuffer='';if(o.counter.length<7){var diff=7-o.counter.length;for(var i=0;i<diff;i++)
counterBuffer+=addCounterTd(0);}
for(var a=0;a<o.counter.length;a++){counterBuffer+=addCounterTd(o.counter.charAt(a));}
$('counterdiv').innerHTML='<table cellpadding="1" border="0"><tr>'+counterBuffer+'</tr></table>';}});}
function addCounterTd(val){return"<td class=\"pagecounter\">"+val+"</td>";}