// JavaScript Document

//<!CDATA[
function g(o){
return document.getElementById(o);
}
function HoverLi(n){
 for(var i=1;i<=2;i++){
  g('tb_'+i).className='normaltab';
  g('tbc_0'+i).className='undis';
 }
 g('tbc_0'+n).className='dis';
 g('tb_'+n).className='hovertab';
}


function lawHoverLi(n){
 for(var i=1;i<=5;i++){
  g('lawtb_'+i).className='law_normaltab';
  g('lawtbc_0'+i).className='law_undis';
 }
 g('lawtbc_0'+n).className='law_dis';
 g('lawtb_'+n).className='law_hovertab';
}




function newsbox1HoverLi(n){
 for(var i=1;i<=2;i++){
  g('tb01_'+i).className='normaltab01';
  g('tbc01_0'+i).className='undis01';
 }
 g('tbc01_0'+n).className='dis01';
 g('tb01_'+n).className='hovertab01';
}



function newsbox2HoverLi(n){
 for(var i=1;i<=2;i++){
  g('tb02_'+i).className='normaltab02';
  g('tbc02_0'+i).className='undis02';
 }
 g('tbc02_0'+n).className='dis02';
 g('tb02_'+n).className='hovertab02';
}



function newsbox3HoverLi(n){
 for(var i=1;i<=2;i++){
  g('tb03_'+i).className='normaltab03';
  g('tbc03_0'+i).className='undis03';
 }
 g('tbc03_0'+n).className='dis03';
 g('tb03_'+n).className='hovertab03';
}



function newsbox4HoverLi(n){
 for(var i=1;i<=2;i++){
  g('tb04_'+i).className='normaltab04';
  g('tbc04_0'+i).className='undis04';
 }
 g('tbc04_0'+n).className='dis04';
 g('tb04_'+n).className='hovertab04';
}





