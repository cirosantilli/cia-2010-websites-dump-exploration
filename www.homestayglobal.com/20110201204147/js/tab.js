// JavaScript Document

<!-- 
/*tabÇÐ»»½Å±¾*/ 
function setTab(name,cursel,n){ 
for(i=1;i<=n;i++){ 
var menu=document.getElementById(name+i); 
var con=document.getElementById("tab_"+name+"_"+i); 
menu.className=i==cursel?"tabfirst":""; 
con.style.display=i==cursel?"block":"none"; 
} 
} 
//--> 


    function nTabs(thisObj,Num){
        if(thisObj.className == "active")return;
        var tabObj = thisObj.parentNode.id;
        var tabList = document.getElementById(tabObj).getElementsByTagName("li");
        for(i=0; i <tabList.length; i++)
        {
            if (i == Num)
            {
               thisObj.className = "active"; 
                  document.getElementById(tabObj+"_Content"+i).style.display = "block";
            }else{
               tabList[i].className = "normal"; 
               document.getElementById(tabObj+"_Content"+i).style.display = "none";
            }
        } 
    }

    function nTabs2(thisObj,Num){
        if(thisObj.className == "active2")return;
        var tabObj = thisObj.parentNode.id;
        var tabList = document.getElementById(tabObj).getElementsByTagName("li");
        for(i=0; i <tabList.length; i++)
        {
            if (i == Num)
            {
               thisObj.className = "active2"; 
                  document.getElementById(tabObj+"_Content"+i).style.display = "block";
            }else{
               tabList[i].className = "normal2"; 
               document.getElementById(tabObj+"_Content"+i).style.display = "none";
            }
        } 
    }
    
    function search(KoJina)
    {
 
       var skeyval=document.getElementById(KoJina).value;
       if(skeyval!="")
       {
         skeyval =skeyval.replace(new RegExp("<", 'g'), "");
          document.getElementById(KoJina).value=skeyval.replace(new RegExp(">", 'g'), "");
       }
    } 
 

 
