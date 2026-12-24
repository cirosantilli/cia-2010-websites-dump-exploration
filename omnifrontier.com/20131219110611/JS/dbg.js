/*!  Copyright of Omni Frontier LLC 2010  ***/

var debug={
   op:[["delete account",""],["Unpaid","debug.unpaid();"],["view account","debug.view();"],
       ["not admin","debug.simNonAdmin();"],["reset UD0","Rr.resetUD('0');"],
       ["reset UD brain","Rr.resetUD('brain');"]
       ],
   id:null,
   tables:["login","UD","UDPaid","billing","0","brain","love"],
   init:function(){
      var m=this;

      var a=m.op,i;
      var s="";
      m.id=sid();
      for(i=0;i<a.length;i++){
         s+=el("option",a[i][0],["value",a[i][1]]);
      }
      s=el("select",s,["id",m.id]);
      dw('<button onClick="debug.handle();" />debug</button>');
      dw(s);
      s="";
      a=m.tables;
      for(i=0;i<a.length;i++){
         s+=el("option",a[i],["value",a[i]]);
      }
      s=el("select",s,["id","admin"]);
      dw('<button onClick="debug.admin();" />debug</button>');
      dw(s);
   },
   admin:function(){
      var m=this;
      var e=di("admin");
      var f=e.options[e.selectedIndex].value;
      yl("dbg admin="+f);
      if(e.selectedIndex>=5){
          f=""+f.hashCode();
      }
     // eval(f);
     //
      AdminAPI.selectAll(f,cbSave);
     // yl("handle0="+f);
   },


   handle:function(){
      var m=this;
      var e=di(m.id);
      var f=e.options[e.selectedIndex].value;
      yl("dbg handle="+f);
      eval(f);
     // 
     // AdminAPI.selectAll("hi",cbSave);
     // yl("handle0="+f);
   },
   unpaid:function(){
     var m0=Rr;
     var n=m0.obj.n;
     var m=this;
     yl("unpaid="+n);
     m.simPaid(n,'r');
   },
   view:function(){
     user.UserData.type=0;
     AdminAPI.test0(user.UserData.user,"0",cbEcho);
   },
   simNonAdmin:function(){
      Rr.setCookie("admin","");  
   },
    simPaid:function(n,p){
               var m=this,i;
               var m0=Rr;
               var a=m0.UD0.map.entry;
               var found=false;
               for(i=0;i<a.length;i++){
                  if(a[i].string[0]==n){
                     a[i].string[1]=found?"x":p;
                     //break;
                     found=true;
                  }
               }
               user.UserData.type=0;
               user.UserData.data=js(m0.UD0);
               UserAPI.updateUD(js(user),cbSave);
   },
     simQ:function(md){
                var m=this;
                //var m.
                var a1=m.qobj.Q,i;
                for(i=0;i<a1.length;i++){
                   var a=dN("Ans"+m.currPage);
                   //yl("a="+a);
                   var index=Math.floor(a.length*Math.random());
                   if(md!=0){
                      index=2*(i%2);
                   }
                   //yl("index="+index);
                   a[index].checked=true;
                   m.renderA();
                }
             },
             simUD:function(s){
                var m=this;
                if(s=="0"){
                   user.UserData.type=0;
                }
                else{
                   user.UserData.type=s.hashCode();
                }
                UserAPI.deleteUD(js(user),cbEcho);
             },
              resetAlert:function(c){
            if(c=="0"){
               user.UserData.type=0;
            }
            else{
               user.UserData.type=c.hashCode();
            }
            user.UserData.data="";
            UserAPI.updateAlert(js(user),cbSave);
         }
   


};