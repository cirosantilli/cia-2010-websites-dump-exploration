// JobsNTravel JavaScript Document
var mycontent=new Array()
mycontent[0]='<img src="./img/slide2.gif" width="476" height="208" border="0"/>'
var i=0
function altercontent(){
if (document.all)
dcontent.innerHTML=mycontent[i];
else if (document.getElementById){
rng = document.createRange();
el = document.getElementById("dcontent");
rng.setStartBefore(el);
htmlFrag = rng.createContextualFragment(mycontent[i]);
while (el.hasChildNodes()) el.removeChild(el.lastChild);
el.appendChild(htmlFrag);}
i=(i==mycontent.length-1)? 0 : i+1
}