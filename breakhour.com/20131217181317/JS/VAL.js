var VAL={
  redirect:function(p,u){
    var S=window.location;
    S=""+S;
    var a=S.split(":");
    var P=(p=="https")?"":":80";
    if(a[0]!=p){
       window.location=p+"://www.aidmypath.com/"+u+P;//login.html";
    }
     a=S.split("www.");
     a=a[1].split(".");
    // yl("a="+a[0]);
     if(a[0]!="aidmypath"){
         window.location=p+"://www.aidmypath.com/"+u+P;
     }
  },
  reformat:function(e){
     e.value=e.value.split(' ').join('');
  },
  email:function (s) {
    s=s.split(' ').join('');
    var r = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
    return r.test(s)
  },
  dic:function(id,s){
     document.getElementById(id).innerHTML=s;
  },
  validate:function(){
       //alert("p");
       var m=this;
       var d=document;
       var id=d.forms["login"]["id"].value;
       var ps=d.forms["login"]["ps"].value;
       if(!m.email(id)){
           alert("Please use a valid e-mail address.");
           m.dic("_id","*");
           document.forms["login"]["id"].style.background="#fff0f0";
           return false;
        }

        if(ps.length<4){
           alert("Password length is too short.");
           d.forms["login"]["ps"].value="";
           m.dic("_ps","*");
           document.forms["login"]["ps"].style.background="#fff0f0";
           return false;
        }
        if(ps.length>12){
           alert("Password length is too long.");
           d.forms["login"]["ps"].value="";
           m.dic("_ps","*");
           d.forms["login"]["ps"].style.background="#fff0f0";
           return false;
        }
       d.forms["login"]["id"].value=id;//.toLowerCase();
      //  var T=(new Date()).getTime();
      //  document.forms["login"]["c1"].value=T+"";
        return true;
    }
     
};


