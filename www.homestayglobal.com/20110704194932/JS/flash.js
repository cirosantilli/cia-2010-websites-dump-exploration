function setTab1(name,cursel,n){
 for(i=1;i<=n;i++){
  var menu=document.getElementById(name+i);
  var con=document.getElementById("con_"+name+"_"+i);
menu.className=i==cursel?"hover":"";
  con.style.display=i==cursel?"block":"none";
 }
}


function setTab(name,cursel,n){
 for(i=1;i<=n;i++){
  var menu=document.getElementById(name+i);
  var con1=document.getElementById("con1_"+name+"_"+i);
menu.className=i==cursel?"hover":"";
  con1.style.display=i==cursel?"block":"none";
 }
}