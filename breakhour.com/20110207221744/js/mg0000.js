/*** Copyright of Omni Frontier LLC 2010  ***/
var pmanager=new YAHOO.widget.OverlayManager();

var app={
        // cfg
        lossColor:"#0000ff",
        winColor:"#ff0000",
        laAnotherGame:"Another Game?",
        laSave:"Save",

        // private
        id2panel:[],
        firstRow:true,
        sel2arr:[],
        sel2input:[],
        autoTmp:[],
        tmpList:[],
        name2H:[],
        tmpId:null,
        id2i:[],
        factory:"factory0",
        child:null,

          //  cmd:"",
        load:function(){
           var e=arguments[0];
           var name=arguments[1];
           var version=arguments[2];
           var arg=[];
           for(var i=3;i<arguments.length;i++){
               arg[i-3]=arguments[i];
           }
     	   var loader = new YAHOO.util.YUILoader({
	 	onSuccess:function(){
                     eval(name+".render(e,arg)");       
                }
 	   });
	   loader.addModule({
		name: name+version,
		type: 'js',
		varName: name,
		fullpath: 'js/'+name+version+'.js'
	   });
           loader.require(name+version);
           loader.insert();
         },
         loadIntro:function(e,name){
             return;
             var e1=di(name+"Inline");
             if(e1!=null){
               // yl("inline found");
                e1.parentNode.removeChild(e1);
                ds(e,e1);
                var e2=di(name+"Icon");
                e2.src="app/"+name+".jpg";
                return;
             }


             var loader = new YAHOO.util.YUILoader({
	 	onSuccess:function(){
                   // yl("name="+name);
                    var s=eval(name+"Intro.render()");
                 //   yl("s="+s);
                    dc(e,s);
                }
 	    });
	   loader.addModule({
		name: name+"Intro",
		type: 'js',
		varName: name,
		fullpath: 'app/'+name+'.js'
	   });
          // yl("loadIntro="+name);
           loader.require(name+"Intro");
           loader.insert();
         },
         loadJS:function(name,varName,path){
             var loader = new YAHOO.util.YUILoader({
	 	onSuccess:function(){
                    eval(name+".loaded();");
                }
 	    });
	   loader.addModule({
		name: name,
		type: 'js',
		varName: varName,
		fullpath: path
	   });
           loader.require(name);
           loader.insert();
         },
        renderPanel:function(e,o){
          var g=this;
          var xy=dg(e);
          xy[1]+=20;
          var name=o.name; //dA(e,"name");
          var pn=g.id2panel[name]; //index];
          if(pn==null){
             var e1=di(g.factory); //document.body;
             var id=sid();
             var e2=de("div");da(e2,"id",id);
             var e3=de("div");da(e3,"class","hd");da(e3,"id","hd"+id);ds(e2,e3);
             var e4=de("div");da(e4,"class","bd");da(e4,"id","bd"+id);ds(e2,e4);
             ds(e1,e2);
             pn=new YAHOO.widget.Panel(id,{ xy:xy});
             pn.render();
             g.id2panel[name]=pn;
             var bd=di("bd"+id);
             var hd=di("hd"+id);
             da(bd,"style",o.bdStyle);
             da(hd,"style",o.hdStyle);
             var sc="<div><span class='scoreboard' >Score:&nbsp;&nbsp;&nbsp;</span><input type='text' id='"+name+"Score' readonly='yes' class='score' /><span id='"+name+"Msg' readonly='yes' /><button class='listOn' >Submit to Scoreboard</button></div>";
             dc(bd,sc+o.bd);
             dc(hd,o.title);
             pn.hideEvent.subscribe(function() {
                o.close();
  	     });
          }
          else{
             pn.cfg.setProperty('xy',xy);
          }
          pn.show();
          return pn;
       },
       renderPanel1:function(o){
           return this.renderPanel2(o,true);
       },
       renderPanel2:function(o,flag){
          var g=this;
          var name=o.name; //dA(e,"name");
          var pn=g.id2panel[name]; //index];
          if(pn==null){
             var e1=di(g.factory); //document.body;
             var id=sid();
             o.tmpId=id;
             var e2=de("div");da(e2,"id",id);
             var e3=de("div");dC(e3,"hd");da(e3,"id","hd"+id);
             dc(e3,o.title);ds(e2,e3);//da(e3,"style",o.hdStyle);
             e3.style.color="#B22222";
             e3.style.font="14px Tahoma, Verdana, Geneva, Arial, Helvetica, sans-serif";
             e3.style.fontWeigt="900";

             var e4=de("div");dC(e4,"bd");da(e4,"id","bd"+id);
             //   if(o.save!=null){
            //      sc+="<button class='listOn' onClick='"+o.name+".save();' >"+g.laSave+"</button>";
            // }
             var sc="";
             if(flag){
                   sc="<div><span class='scoreboard' >Score:&nbsp;&nbsp;&nbsp;</span><input type='text' id='"+name+"Score' readonly='yes' class='score' />";
                   sc+=ws+ws+"<button  style='background:#FFF0F5;' onClick='callScore("+qqt(name)+",this);'  >Submit to Scoreboard</button>";
                   sc+="<span id='"+name+"Msg' readonly='yes' /></div>";
             }
             e4.style.backgroundColor=o.bdColor;
          //  e4.setStyle("background-color","#0000ff");
             dc(e4,sc+o.bd);ds(e2,e4);
             ds(e1,e2);
            // yl("e2="+o.bd);
          }
       },






       regPanel:function(e,o){
          var g=this;
          var xy=dg(e);
          var id=o.tmpId;
          xy[1]+=20;
        
          var name=o.name;
          var pn=g.id2panel[name]; //index];
          if(pn==null){

             pn=new YAHOO.widget.Panel(id,{ xy:xy});
             pn.render();
             g.id2panel[name]=pn;
             pn.hideEvent.subscribe(function() {
                o.close();
  	     });
          }
          else{
              pn.cfg.setProperty('xy',xy);
          }
          pn.show();
          return pn;
       },
       getXY:function(name){
            var pn=this.id2panel[name];
            if(pn!=null){
                return pn.cfg.getProperty('xy');
            }
            return null;
       },
       setHeight:function(name,H){
            var pn=this.id2panel[name];
            if(pn!=null){
                pn.cfg.setProperty('height',H);
            }
       },
       close:function(o){
          var pn=this.id2panel[o.name]; //index];
          if(pn!=null){
              pn.hide();
          }
          o.close();
       },
       tab:function(i){
          this.factory="factory"+i;
       },
       renderScore:function(id,style){
           return "<input type='text' id='"+id+"' readonly='yes' class='score' style='"+style+"' />";
       },
       postScore:function(o){
           var v=o.score;
           var e=di(o.name+"Score");
           e.value=addCommas(v);
           if(v<=0){
              e.style.color=this.lossColor;
           }
           else{
              e.style.color=this.winColor; 
           }
       },
       another:function(s,o){
          var g=this;
          var c=confirm(s+" "+g.laAnotherGame);
          if(!c){
              g.close(o);
              o.close();
          }
          return c;
       },
       confirm:function(o){
          var g=this;
          var c=confirm(g.laAnotherGame);
          if(!c){
              g.close(o);
              o.close();
          }
          return c;
       },
       postMsg:function(s,o){
          var e=di(o.name+"Msg");
          dc(e,s);
       },
       name2cashe:[],// test only
       save:function(o){
           var g=this;
          // var s=JSON.stringify(o);
           g.name2cashe[o.name]=o;
        //   callAppSave(o);
       },
       reload:function(o){
           var g=this;
           var p=g.name2cashe[o.name];
           if(p!=null){
               // yl("reloaed="+s);
          //    eval("var p="+s+";");
            //  yl("p="+p);
              o.reload(p);
            
              return true;
           }
           return false;
       }
  };

var gui={
   // cfg
   col:5,
   width:25,
   delimit:"",

   // private
   tmpArr:[],
   id2ids:[],
   name2ids:[],
   inputId:"",
   align:"center",
   id2menu:[],
   laExtraKey:["ENTER","DELETE"],
   expandable:function(s0,name){
      var s="<div ";
      s+=dt("name",name);
      s+=dt("style","height:0px;overflow:hidden;");
      s+=" >";
      s+=s0;
      s+"</div>";
   },
   inputSelected:function(name,id){
      var a=dN(name);
      if(a!=null){
           for(var i=0;i<a.length;i++){
              a[i].style.borderColor=this.inputOff;
           }
      }
     this.inputId=id;
     di(this.inputId).style.borderColor=this.inputOn;
   },
   smartType:function(arr,id,cb){
      return this.render(arr,id,cb);
   },
   render:function(arr,id,cb){
      var g=this;
      var s="";
      var W=this.width;
      s+="<table  cellspacing='0' cellpadding='0' >";
      var H=0;
      var useEmpty=false;
      var name=sid();
      for(var i=0;i<arr.length;i++){
         if(i%this.col==0){
             s+=(i==0)?"<tr>":"</tr><tr>";
         }
         s+="<td><div style='font-size:12px;cursor:pointer;list-style:none;height:22px;width:"+W+"px;text-align:"+(this.align)+";' ";
       //  s+=" ><div "
         s+=dt("class",this.listOff);
         var cellId=sid();
         var a=g.name2ids[name];
         if(a==null){
             a=[];
             g.name2ids[name]=a;
         }
         nxt(a,cellId);

         s+=dt("name",name);
         s+=dt("id",cellId);
         s+=dt("onClick","selectMg.selected("+qt(name)+cm()+qt(cellId)+cm()+qt(this.delimit)+cm()+qt(cb)+");");
         s+=" >"+arr[i]+"</div>";
         s+="</td>";
      }
      s+="</tr>";
      s+="</table>";
      return s;
   },
   renderKey:function(arr,obj,W,col,align){
      var s="";
      s+="<table  cellspacing='0' cellpadding='0' >";
      var H=0;
     // var name=sid();

      var I=arr.length/col;
       for(var i=0;i<arr.length;i++){
         if(i%col==0){
             s+=(i==0)?"<tr>":"</tr><tr>";
         }
         var c=(i==0)?obj.listOn:obj.listOff;
         var st="font-size:12px;cursor:pointer;list-style:none;height:22px;border:1px solid #FFFFFF;width:"+W+"px;text-align:"+(align)+";background:"+c+";";
         s+="<td style="+qt(st);
      //   s+=dt("class",obj.listOff);
         var cellId=sid();
         s+=dt("name",obj.name);
         s+=dt("id",cellId);
         s+=dt("onClick",obj.name+".keySelected("+qt(cellId)+");");
         s+=" >"+arr[i]+"</td>";
         if(i%col==col-1){
            var ind=Math.floor(i/col); 
            var st1="font-size:12px;cursor:pointer;list-style:none;height:22px;border:1px solid #FFFFFF;width:60px;text-align:"+(align)+";background:"+c+";";
            s+="<td ";
            s+=dt("onClick",obj.name+".keySelected("+qt(this.laExtraKey[ind])+");");
            s+=dt("style",st1);
            s+=">"+this.laExtraKey[ind]+"</td>";
         }
      //   s+="</div>";
      }
      s+="</tr>";
      s+="</table>";
      return s;
   },
   a:function(txt,cb){
      return "<span onClick='"+cb+"' class='ajax' >"+txt+"</span>";
   },
   selected:function(name,cellId,del,cb){
       var g=this;
       var a=g.name2ids[name]; //dN(name);
   //    yl("name="+a.length);
       if(a!=null){
           for(var i=0;i<a.length;i++){
              dC(di(a[i]),g.listOff);
           }
       }
       dC(di(cellId),g.listOn);
       var val=di(cellId).innerHTML;
       var id=g.inputId;
       di(id).value=val;
       var s=cb+".cb("+qt(id)+cm()+val+");";
       eval(s);
   },
   keySync:function(name,cellId,on,off){
       var a=dN(name);
       if(a!=null){
           for(var i=0;i<a.length;i++){
              a[i].style.background=off;//obj.listOff;
           }
       }
       di(cellId).style.background=on;//obj.listOn;
   },
   tmpId:null,
   renderButton:function(txt,cb,W){
       var s="<div ";
       s+=dt("onMouseOver","dC(this,"+qt(this.btOff)+");");
       s+=dt("onMouseOut","dC(this,"+qt(this.btOn)+");");
       s+=dt("onMouseUp","dC(this,"+qt(this.btOn)+");");
       this.tmpId=sid();
       s+=dt("id",this.tmpId);
       s+=dt("class",this.listOn);
       s+=dt("onClick",cb);
       var w=(W=="100%")?W:W+"px";
       s+=dt("style","width:"+W+";cursor:pointer;text-align:center");
       s+=">"+txt+"</div>";
       return s;
   },
   renderButton1:function(txt,cb,W){
       var s="<div ";
     //  s+=dt("onMouseOver","dC(this,"+qt(this.btOff)+");");
      // s+=dt("onMouseOut","dC(this,"+qt(this.btOn)+");");
     //  s+=dt("onMouseUp","dC(this,"+qt(this.btOn)+");");
       s+=dt("class",this.listOn);
       s+=dt("onClick",cb);
       s+=dt("style","width:"+W+"px;cursor:pointer;text-align:center");
       s+=">"+txt+"</div>";
       return s;
   },
   tmpId:null,
   renderTab:function(txt,W,obj){
       this.tmpId=sid();
       var s="<table id='"+this.tmpId+"' cellspacing='1' cellpadding='0' ><tr>";
       for(var i=0;i<txt.length;i++){
          s+="<td>"+this.renderButton1(txt[i],"selectMg.selectTab("+i+","+qt(this.tmpId)+");"+obj.name+".tabSelected("+i+");",W)+"</td>";
       }
       s+="</tr></table>";
       return s;
   },
   selectTab:function(k,id){
       var e=di(id);
       for(var i=0;i<e.rows[0].cells.length;i++){
          dC(matMg.inner(e,i,0),this.btOff);
       }
       dC(matMg.inner(e,k,0),this.btOn);
   },
   
   regMenu:function(id){
         YAHOO.util.Event.onContentReady(id, function () {
           var oMenu = new YAHOO.widget.Menu(id, { fixedcenter: false });
           oMenu.render();
          // oMenu.show();
          
           selectMg.id2menu[id]=oMenu;
       });
   },
   regClickXY:function(e,o){
        YAHOO.util.Event.addListener(e, "click",o.xySelected);
   },
   getClickXY:function(e){
       return YAHOO.util.Event.getXY(e);
   },
   dropdown:function(menuid,id){
      var e=di(id);
      var xy=YAHOO.util.Dom.getXY(e);
     // var oMenu=this.id2menu[menuid];
      xy[1]+=20;

      this.dropDown0(menuid,xy);
    //  oMenu.cfg.setProperty("xy",xy);
    //  oMenu.show();
   },
   dropdown1:function(menuid,e){
      var xy=YAHOO.util.Dom.getXY(e);
    //  var oMenu=this.id2menu[menuid];
     // yl("o="+oMenu);
      xy[1]+=20;
      this.dropDown0(menuid,xy);

    //  oMenu.cfg.setProperty("xy",xy);
    //  oMenu.show();
   },
   dropDown0:function(menuid,xy){
    
      var oMenu=this.id2menu[menuid];
        yl("xy="+oMenu);
      oMenu.cfg.setProperty("xy",xy);
      oMenu.show();
   },
   dropdownTable:function(menuid,e,X,Y,W){
      var xy=YAHOO.util.Dom.getXY(e);
      var oMenu=this.id2menu[menuid];
      xy[0]+=X*W+80;
      xy[1]+=Y*W;
      oMenu.cfg.setProperty("xy",xy);
      oMenu.show();
   },
   renderMenu:function(id,a){
       var s='<div id="'+id+'" class="yuimenu"><div class="bd"><ul class="first-of-type">';
       for(var i=0;i<a.length;i++){
           s+='<li class="yuimenuitem"><a class="yuimenuitemlabel" onClick="'+a[i][1]+'" href="#" >'+a[i][0]+'</a></li>';
       }
       s+="</ul></div></div>";
       return s;
   },
   renderNEWS:function(name,ids){
       var s="<table>";
       s+='<tr><td></td><td><button class="news" onClick="'+name+'.move(0,-1);" id="'+ids[0]+'">&uArr;</button></td><td></td></tr>';
       s+='<tr><td><button class="news" onClick="'+name+'.move(-1,0);"  id="'+ids[3]+'">&lArr;</button></td><td></td><td><button onClick="'+name+'.move(1,0);" class="news"  id="'+ids[1]+'">&rArr;</button></td></tr>';
       s+='<tr><td></td><td><button onClick="'+name+'.move(0,1);" class="news" id="'+ids[2]+'">&dArr;</button></td><td></td></tr>';
       s+='</table>';
       return s;
   },
   tmpS:null,
   renderCar:function(a,W,H,t){
      this.tmpId=sid();
      var s='<div id="'+this.tmpId+'" style="margin: 0 auto;"  ><ol>';
      for(var i=0;i<a.length;i++){
          s+="<li>";
          if(t!=null){
             s+=t[i]+"<br/>";   
          }
          s+=hi+hs(a[i])+he;
          s+="</li>";
      }
      var s0='border:1px solid #ccc;height:'+H+'px;margin:0px;padding:0px;width:'+W+'px;';
      s+='</ol></div>';
      this.tmpS='<div id="'+this.tmpId+'spot" style="'+s0+'" ></div>';
      return s;
   },


   nextCar:function(o){
      //o.scrollTo(i,null);
      o.selectNextItem();
   },
   prevCar:function(o){
      //o.scrollTo(i,null);
      o.selectPreviousItem();
   },
   indexCar:function(o,index){
      if(index>0){
         for(var i=0;i<index;i++){
             this.nextCar(o);
         }
      }
      else{
         var index1=-index;
         for(var i=0;i<index1;i++){
             this.prevCar(o);
         }
      }
   },
   regCar:function(id,o){
        return this.regCar0(id,o,3);
   },
   regCar0:function(id,o,vi){
    // 
      var spotlight   = YAHOO.util.Dom.get(id+"spot");
      var carousel    = new YAHOO.widget.Carousel(id,{numVisible:vi});

  //    carousel.numVisible
    

      carousel.on("itemSelected", function (index) {
                // item has the reference to the Carousel's item
          var item = carousel.getElementForItem(index);
          
          if (item) {
            
            //   spotlight.innerHTML = "<img src=\""+o.imgSelected(item)+"\">";
            selectMg.loadCar(id,o.imgSelected(item,index));
          }
      });

      carousel.render(); // get ready for rendering the widget
      carousel.show();   // display the widget

      return carousel;
   },
   loadCar:function(id,item){
        var spotlight   = YAHOO.util.Dom.get(id+"spot");
        if(spotlight!=null){
             
             spotlight.innerHTML = "<img src=\""+item+"\">";
        }
        
      
   }

 };

 var util={
    permute:function(a,times){
       var block=a.length;
       for(var i=0;i<times;i++){
          var index0=Math.floor(Math.random()*block);
          var index1=Math.floor(Math.random()*block);
          var tmp=a[index0];
          a[index0]=a[index1];
          a[index1]=tmp;
       }
    },
    merge:function(){
        var c=[];
        for(var j=0;j<arguments.length;j++){
           for(var i=0;i<arguments[j].length;i++){
              nxt(c,arguments[j][i]);
           }
        }
        return c;
    },
    sortNumber:function(a,b){//array.sort(sortfunc)
        return a - b;
     },
     unique:function(a,L){
        for(var i=0;i<a.length;){
           var num=Math.floor(Math.random()*L);
           var dup=false;
           for(var j=0;j<i;j++){
              if(a[j]==num){
                  dup=true;
                  break;
             }
           }
           if(dup==false){
              a[i]=num;
              i++;
           }
        }
     },
     animate:function(id,XY,obj,method){
        var anim;
        if(method=="to"){
             anim = new YAHOO.util.Motion(id,{ points: { to:XY}} );
        }
        else{
            anim = new YAHOO.util.Motion(id,{ points: { by:XY}} );
        }
        anim.animate();
        anim.onComplete.subscribe(function(){
            obj.animateComplete(obj);
        });
     },
     animate1:function(id,XY,obj,method,index){
        var anim;
        if(method=="to"){
             anim = new YAHOO.util.Motion(id,{ points: { to:XY}} );
        }
        else{
            anim = new YAHOO.util.Motion(id,{ points: { by:XY}} );
        }
        anim.animate();
        anim.onComplete.subscribe(function(){
            obj.animateComplete1(obj,index);
        });
     },


     rand:function(L){
         return Math.floor(Math.random()*L);
     },
     distr:function(a,m,L,N){
         var cumsum=[];
        // var prob=[];
         var sum=0;
         for(var i=0;i<L;i++){
            sum+=m[i];
            cumsum[i]=sum;
         }
         for(var i=0;i<L;i++){
            cumsum[i]/=sum;
         }
         //yl(cumsum);
         for(var i=0;i<N;){
            var index=Math.random();
           // yl("index="+index)
            a[i]=L-1;
            for(var j=0;j<L;j++){
                if(index<cumsum[j]){
                   a[i]=j;
                   break;
                }
           }
           var du=false;
           for(var j=0;j<i;j++){
              if(a[i]==a[j]){
                 du=true;
                 break;
              }
           }
           if(!du){
               i++;
           }
        }
     },
     gImgSize:function(e){
        var newImg = new Image();
        newImg.src = e.src;
        return [newImg.width,newImg.height];
     }

 };

 var mat={
 
  // required cfg
 // borderStyle:"dotted none none dotted",
 // borderWidth:"1px 1px 1px 1px",
 // borderColor:"#aaaaff #aaaaff #aaaaff #aaaaff",

  // private
  tmpId:null,
  allowedXY:null,
  renderCells:function(X,Y,W,cb,bkcolor,o){
    var g=this;
    var s="<table cellspacing='0' cellpadding='0' border='0' style='border-width:1px;' ";
    g.tmpId=sid();
    s+=dt("id",g.tmpId);
    s+=">";
    for(var i=0;i<Y;i++){
       s+="<tr>";
       for(var j=0;j<X;j++){
           s+="<td style='border-width:0px;' >";
           
           s+="<div ";
           var s0=dy("border-style",o.borderStyle);
           s0+=dy("border-width",o.borderWidth);
           s0+=dy("width",W+"px");
           s0+=dy("height",W+"px");
           s0+=dy("background-color",bkcolor);
           s0+=dy("border-color",o.borderColor);
           s+=dt("style",s0+";"+o.cellStyle);
          if(cb.length>0){
              s+=dt("onClick",cb+"("+j+cm()+i+")");
          }
          s+=" />";//</div>";
          s+="</td>";
       }
       s+="</tr>";
    }
    s+="</table>";
    return s;
  },
  table:function(){
    var g=this;
    var s="<table cellspacing='0' cellpadding='0' border='0' style='border-width:1px;' ";
    g.tmpId=sid();
    s+=dt("id",g.tmpId);
    s+=">";
    s+="</table>";
    return s;
  },
  insertRows:function(e,X,Y,y,cb){
    //var g=this;
    for(var i=0;i<Y;i++){
       var r=e.insertRow(e.rows.length);
       for(var j=0;j<X;j++){
           var c=r.insertCell(j);
           var s="";
           s+="<div ";
           s+=y;
          if(cb.length>0){
              s+=dt("onClick",cb+"("+j+cm()+i+")");
          }
          s+=" />";
          dc(c,s);
       }
    }
  },
  loadBlock:function(m,a,z,x,y){
       for(var i=0;i<a.length;i++){
           var X=(a[i][0]+x);
           var Y=(a[i][1]+y);
           m[X][Y]=z;
       }
  },
  shift:function(a,x,y,z){
       var b=[];
       for(var i=0;i<a.length;i++){
           b[i]=[];
           b[i][0]=(a[i][0]+x);
           b[i][1]=(a[i][1]+y);
           b[i][2]=z;
       }
       return b;
  },
 restoreB:function(a,table,backcolor,obj){
       for(var i=0;i<a.length;i++){
           var cell=dh(dd(table,a[i][0],a[i][1]),0);
           cell.style.borderStyle=obj.borderStyle;
           cell.style.backgroundColor=backcolor;
            cell.style.borderColor=obj.borderColor;
       }
  },
  restoreBlock:function(a,x,y,table,backcolor,obj){
       for(var i=0;i<a.length;i++){
           var X=(a[i][0]+x);
           var Y=(a[i][1]+y);
           var cell=dh(dd(table,X,Y),0);
           cell.style.borderStyle=obj.borderStyle;
           cell.style.borderColor=obj.borderColor;
           cell.style.backgroundColor=backcolor;
       }
  },
  cellStyle:function(o,backColor){
         var s0=dy("border-style",o.borderStyle);
         s0+=dy("border-width",o.borderWidth);
         s0+=dy("width",o.cell+"px");
         s0+=dy("height",o.cell+"px");
         s0+=dy("border-color",o.borderColor);

         s0+=dy("background-color",backColor);
         s0+=dt("style",s0+";"+o.cellStyle);
        return s0;
  },
  restore:function(t,m,o,backcolor){
      for(var i=0;i<m.length;i++){
          for(var j=0;j<m[i].length;j++){
              var cell=dh(dd(t,i,j),0);
              cell.style.borderStyle=o.borderStyle;
              cell.style.borderColor=o.borderColor;
              cell.style.backgroundColor=backcolor;
          }
      }
  },
  renderBlock:function(a,x,y,table,backcolor,obj){
       for(var i=0;i<a.length;i++){
            var E=[1,1,1,1];
            for(var j=0;j<a.length;j++){
               if(a[i][0]+1==a[j][0] && a[i][1]==a[j][1]){
                  E[1]=0;
               }
               else if(a[i][0]-1==a[j][0] && a[i][1]==a[j][1] ){
                  E[3]=0;
               }
               else if(a[i][1]+1==a[j][1] && a[i][0]==a[j][0]){
                  E[2]=0;
               }
              else if(a[i][1]-1==a[j][1] && a[i][0]==a[j][0]){
                  E[0]=0;
              }
           }
           var b="";
           var b1="";
           for(var j=0;j<4;j++){
              if(E[j]==1){
                 b+="solid ";
                 b1+="#000000 ";
              }
              else{
                 b+="solid ";
                 b1+=backcolor+" ";
              }
           }
          // yl(b1);
           var X=(a[i][0]+x);
           var Y=(a[i][1]+y);
           var cell=dh(dd(table,X,Y),0);
           cell.style.borderStyle=b;
           cell.style.borderColor=b1;
           cell.style.backgroundColor=backcolor;
       }
  },
 
  juggle:function(m,b,x,y){
       this.allowedXY=[];
       var search=[[0,0],[0,1],[1,0],[0,-1],[-1,0]];
       for(var i=0;i<search.length;i++){
           this.allowedXY[0]=x+search[i][0];
           this.allowedXY[1]=y+search[i][1];
           if(!this.occupied(m,b,this.allowedXY[0],this.allowedXY[1])){
              return true;
           }
       }
       return false;
  },
  step:function(m,b,now,x,y){
      return this.step0(m,b,now,x,y,0);
  },
  step0:function(m,b,now,x,y,type){
      //var m=this;
       this.allowedXY=[];
       var xx=x-now[0];
       var yy=y-now[1];
       var search=[];
       var px=xx>0?1:-1,py=yy>0?1:-1;
       if(Math.abs(xx)<Math.abs(yy)){
           if(yy!=0) nxt(search,[0,py]);
           if(xx!=0) nxt(search,[px,0]);
       }
       else{
           if(xx!=0) nxt(search,[px,0]);
           if(yy!=0) nxt(search,[0,py]);
       }
       for(var i=0;i<search.length;i++){
           this.allowedXY[0]=now[0]+search[i][0];
           this.allowedXY[1]=now[1]+search[i][1];
           if(type==0){
              if(!this.occupied(m,b,this.allowedXY[0],this.allowedXY[1])){
                 return true;
              }
           }
           else{
              if(!this.colide(m,b)){
                  return true;
              }
           }
       }
       return false;
  },
  d4:[[0,0],[1,0],[0,1],[1,1]],
  colide:function(a,b){
      var m=this;
      for(var i=0;i<a.length;i++){
         var x=false;
         for(var k=0;k<4;k++){
            var xy=[b[0]+m.d4[k][0]*b[2],b[1]+m.d4[k][1]*b[3]];
            var c=inZone(xy,a[i]);
            x=x || c;
         }
         if(x==true){
            return true;
         }
      }
      return false;
   },


  occupied:function(m,b,X,Y){

     for(var i=0;i<b.length;i++){
        var XX=b[i][0]+X;
        var YY=b[i][1]+Y;
        //yl(XX+" "+YY+" "+m[XX][YY]);
        if(XX>=m.length || YY>=m[0].length || XX<0 || YY<0){
            return true;
        }
        if(m[XX][YY]!=0){
            return true;
        }
     }
     return false;
  },
  rotate:function(a,ind){
     if(ind==0){
         return a;
     }

     var W=0;var H=0;
     for(var i=0;i<a.length;i++){
        var I=a[i][0];
        var Q=a[i][1];
        if(ind==1){
           a[i][0]=Q;
           a[i][1]=-I;
        }
        else if(ind==2){
           a[i][0]=-I;
           a[i][1]=-Q;
        }
        else if(ind==3){
           a[i][0]=-Q;
           a[i][1]=I;
        }
        
        if(a[i][0]<W){
           W=a[i][0];
        }
        if(a[i][1]<H){
           H=a[i][1];
        }
    }
    for(var i=0;i<a.length;i++){
       a[i][0]-=W;
       a[i][1]-=H;
    }
    return a;
  },
  inner:function(t,i,j){
     return dh(dd(t,i,j),0);
  }
};

var imgMg={
  // cfg
 // rec:[62,62],
 // offset:[10,10],
//  real:[310,387],
//  src:"stock.jpg",
  renderDivStyle:function(obj){
     var s=dy("position","relative");//absolute");//relative");
     s+=dy("width",obj.rec[0]+"px");
     s+=dy("height",obj.rec[1]+"px");
     s+=dy("margin","auto");
     return s;
  },
  renderImg1:function(src,e,i,obj,cb){
     var s="<img src="+qt(src+i+".jpg")+" style=";

     //s0+=dy("width",obj.real[0]+"px");
    // s0+=dy("heigh",obj.real[1]+"px");
    // s0+=dy("border-width","1px");
    // s0+=dy("border-style","solid");
     var s0="";
     if(cb!=null){
        s0=dy("cursor","pointer");
     }
     s+=qt(s0)+"/>";
     dc(e,s);
  },
  tmpId:null,
  renderImg:function(src,e,i,obj,cb){ // xy1: img  xy:mat
     var xy=dg(e);
  
     var xy1=obj.pn.cfg.getProperty('xy');
     xy[0]-=xy1[0];
     xy[1]-=xy1[1];

     xy1=this.getPos(i,obj);
     var x=xy1[0];
     var y=xy1[1];
 
     var s="<img src="+qt(src)+" style=";
     var s0=dy("position","absolute");
     s0+=dy("width",obj.real[0]+"px");
     s0+=dy("heigh",obj.real[1]+"px");
  
     s0+=dy("border-width","1px");
     s0+=dy("border-style","solid");
     if(cb!=null){
        s0+=dy("cursor","pointer");
     }
     
     var left=xy[0]-(obj.rec[0]*x+obj.offset[0]+obj.crop[0]);
     var top=xy[1]-(obj.rec[1]*y+obj.offset[1]+obj.crop[1]);

     //yl(top+" "+left);
     s0+=dy("left",left+"px");//obj.offset[0]
     s0+=dy("top",top+"px");//obj.offset[1]

    // s0+=dt("clip","rect(" 72px, 72px, 134px, 10px);
     // Top, Right, Bottom, Left
     var a=[obj.rec[1]*y+obj.offset[1]+obj.crop[1],
           obj.rec[0]*(x+1)+obj.offset[0]-obj.crop[0],
           obj.rec[1]*(y+1)+obj.offset[1]-obj.crop[1],
           obj.rec[0]*x+obj.offset[0]+obj.crop[0]];
     var s2="rect(";
     for(var i=0;i<4;i++){
        if(i!=0){
            s2+=cm();
        }
        s2+=a[i]+"px";
     }
     s2+=")";
     s0+=dy("clip",s2);
     s+=qt(s0);
     if(cb!=null){
        s+=" onClick="+qt(cb);
     }
   
     this.tmpId=sid();
     s+=dt("id",this.tmpId);
     s+=" />";
     dc(e,s);
     //return s;
  },
  getPos:function(i,obj){
     var p=[];
     p[0]=i%obj.dim[0];
     p[1]=Math.floor(i/obj.dim[0]);
     return p;
  }
};


  /*
#clipped {
    position:relative;
    width:62px;
    height:62px;
    border:1px double #666;
    margin:auto;
 }
#clipped img {
    position:absolute;
    width:310px;
    height:387px;
    left:-10px;
    top:-72px;
    clip:rect(72px, 72px, 134px, 10px);
 }
*/



var pageMg={
    rec:[60,41],//[60,60],
    offset:[0,0],//[5,15],
    real:[120,82],//[310,387],
    dim:[2,2],
    crop:[0,0],//[5,5],
    src:"img/page0.jpg",
    rowPerPage:4,
  first:function(img){
     var s='<table cellspacing="0" cellpadding="0">';
     s+='<tr><td>';
     s+='</td>';
     s+='<td rowspan="2" style="vertical-align:top;">';
     return s;

  },
  second:function(cb){
      var s='</td></tr>';
      s+='<tr><td><span class="ajax playnow" onClick="'+cb+'"  >Play now</span></td></tr>';
      s+='</table>';
      return s;
  },
  link:function(txt,cb){
      return '<br/><span  onClick="'+cb+'"  ><span style="color:#B22222;text-decoration:none;cursor:pointer;" >&#x25BA;&#x25BA;</span><span class="ajax playnow"  >Play "'+txt+'"</span></span>';
  },
  icon:function(s){
     return "<img src='app/"+s+".jpg' align='left' width='64' heigh='40' style='margin-right:5px;margin-top:5px;' >";
  },
  icon0:function(s){
      return "<img id='"+s+"Icon' align='left' width='64' heigh='40' style='margin-right:5px;margin-top:5px;' >";
  },
  tabIndex:0,
  title:function(s){
      return '<span class="title">'+s+'</span><br/>';
  },
  renderTab:function(i){
      var g=this;
      var s="";//'<div id="tab'+i+'" >';
      s+="<table><tr><td>";
       for(var j=0;j<g.rowPerPage;j++){
          s+='<div id="app'+i+'_'+j+'" ></div>';
       }
       s+='</td><td><div style="width:160px;height:600px;background:#eeeeee;border:solid 2px #e0e0e0;"></div></td></tr></table>';
       s+='<div class="hidden" id="factory'+i+'" ></div>';

     //  s+="</div>";
       return s;
  },
  visited:[0,0,0,0,0],
  selectTab:function(i){
      var g=this;
      g.tabIndex=i;
      appMg.tab(i);
      if(g.visited[i]==1){
          return;
      }

      for(var j=0;j<g.rowPerPage;j++){ //
 //        var e=di("app"+g.tabIndex+"_"+j);
   //      dC(e,"game");
          var name=cnt[g.tabIndex][j];
          var e2=di(name+"Icon");
          e2.src="app/"+name+".jpg";
         //app.loadIntro(e,cnt[g.tabIndex][j]);
      }
 
      g.visited[i]=1;
   }
 


};


var dayMg={
  aDay:(3600000*24),
  postTime:0,
  total:7,
  todayTime:0,
  day2obj:[],
  todayObj:null,
  visibleDays:[],
  occupy:[],
  id2pn:[],
  width:110,//169,
  day2list:[],
  calObj:null,
  regCalendar:function(id,page,o){
         var cal1 = new YAHOO.widget.CalendarGroup("cal1",id, {PAGES:page}); //"cal1Container"
         cal1.render();
         function selHandler(type,args,obj) {
              var selected = args[0];
              dayMg.ypostDays(selected[0],o);
              o.calSelected(dayMg.y2j(selected[0]));
         };
         cal1.selectEvent.subscribe(selHandler,o, true);
         cal1.show();
        // yl("show");
        this.calObj=cal1;
   },
  atNoon:function(d){
     d.setHours(12);
     d.setMilliseconds(0);
     d.setMinutes(0);
     return d;
  },
 atStart:function(d){
     d.setHours(0);
     d.setMilliseconds(0);
     d.setMinutes(0);
     return d;
  },
  init:function(){
      var m=this;
      m.todayObj=new Date();
      m.atNoon(m.todayObj);
      m.todayTime=m.todayObj.getTime();
      //this.postDays(this.todayObj,o);
  },
  offsetDate:function(offset,o){
      var m=this;
      m.todayTime+=m.aDay*offset;
      m.todayObj=new Date(m.todayTime);
    //  m.calObj.cfg.setProperty("today", m.todayObj);
      m.calObj.cfg.getProperty("today").setTime( m.todayTime);
      m.calObj.cfg.today=m.todayObj;
      m.calObj.select( m.todayObj);
      m.calObj.render();
    //  yl( m.calObj.cfg.getProperty("today"));
      m.postDays(m.todayObj,o);
  },
  renderSummary:function(){
     var cmd="<table style='margin-left:10px;margin-top:10px;margin-right:10px;margin-bottom:10px;'  cellpadding='0' cellspacing='0' >";
     for(var i=0;i<this.total;i++){
         cmd+='<tr><td id="wd'+i+'"  ></td><td id="summary'+i+'" style="width:100%;" ></td><td></td></tr>';
         cmd+='<tr><td colspan="3" id="s'+i+'" style="align:left"></td></tr>';
     }
     cmd+="</table>";
     return cmd;
  },
  mvTime:function(num){
     var d=new Date();
     d.setTime(this.postTime+num*this.aDay);
   //  pg.cal1.select("(08/20/2010)");
     //    yl("cal="+pg.cal1);
  //   this.postDays(d,true);

  },
  mvNow:function(){
     var d=new Date();
 //    var H=d.getHours()-2;
  //   H=H<0?0:H;
     d=this.atNoon(d);
  //   this.postDays(d,true);
    // pUp(H);
  },
  y2j:function(sel){
     var d=new Date();
     d.setYear(sel[0]);
     d.setMonth(sel[1]-1);
     d.setDate(sel[2]);
     d=this.atNoon(d);
     return d;
  },
  ypostDays:function(sel,o){
      this.postDays(this.y2j(sel),o);
  },
  visibleTime:[],
  postDays:function(d,o){
     var m=this;
     for(var i=0;i<m.total;i++){
        m.visibleTime[i]=d.getTime();
   
        dR(di("s"+i));
        var s=this.dayOfYear(d)+" ("+this.fromToday(d)+")";
        dc(di("summary"+i),s);
        var e2=di("wd"+i);
        e2.style.fontWeight="bolder";
        e2.style.color=m.getDayColor(d.getDay());    //    "bolder";
        dc(e2,m.dayOfWeek(d));
       
        var a=m.getEvents(d,o);
      //  yl("a="+a.length);
        m.loadEvents(a,i,o);
        d.setTime(d.getTime()+m.aDay);
     }
  },
  dayId:function(d){
      return d.getDate()+d.getMonth()*32+d.getFullYear()*400;
  },
  eq:function(d0,d1){
     for(var i=0;i<3;i++){
        if(d0[i]!=d1[i]){
            return false;
        }
     }
     return true;
  },
  renderEvent:function(a){
      // 0:id
   //  return ht+dt("id",a[0])+hee+htr+hee+htd+" style='width:150px;' "+hee+
     //    pad("",5,"&nbsp;")+a[1]+htde+htd+dt("style","padding-right:10px;width:240px;border-bottom:solid 1px #ffffff;")+hee
       //  +a[2]+htde+htd+dt("style","border-bottom:solid 1px #ffffff;")+hee
         //+a[3]+htde+htre+hte;

    return ht+dt("id",a[0])+hee+"<tr>"+htd+" style='width:150px;' "+hee+
         pad("",5,"&nbsp;")+a[1]+htde+htd+dt("style","padding-right:10px;width:300px;border-bottom:solid 1px #ffffff;")+hee
         +a[2]+htde+htre+"<tr><td></td>"+htd+dt("style","border-bottom:solid 1px #ffffff;")+hee
         +a[3]+"</tr>"+hte;
  },
  setAgen:function(t,txt,action,cb,o){// setAgenda
      //yl("txt="+txt);
     var m=this;
     var d=new Date();
     d.setTime(t[0]);
     var a=m.getEvents(d,o);
     nxt(a,t[0]);
    
     var s0=o.t2event[t[0]];
     if(s0==null){
        // e4=de("div");

         d.setTime(t[0]);
         var s="<span style='color:#B22222;' >"+m.renderTime(d);
         if(t.length==2){
             d.setTime(t[1]);
             s+="-"+m.renderTime(d);
         }
         s+="</span>";
         var a1=[t[0],s,txt,"-- <span class='ajax' onClick='"+cb+"' >"+action+"</span>"];
         s0=m.renderEvent(a1);
         o.t2event[t[0]]=a1;
     }
     var i=m.summaryIndex(t[0]);
     m.loadEvents(a,i,o);
  },
  getEvents:function(d,o){
     var m=this;
     var did=m.dayId(d); 
     var a=o.d2event[did];
     if(a==null){
         a=[];
         o.d2event[did]=a;
     }
     return a;
  },
  loadEvents:function(a,i,o){
     var m=this;
     if(a==null){
         return;
     }
     if(a.length==0){
         return;
     }

     if(i!=-1){
         var e=di("s"+i);
         a.sort(utilMg.sortNumber);
         e.innerHTML="";
         yl("a="+a.length);
         for(var i=0;i<a.length;i++){
             var s0=o.t2event[a[i]];
             if(s0!=null){
                 var e1=de("div");
                 dc(e1,m.renderEvent(s0));
                 ds(e,e1);
                 //yl("e="+e+" e1="+e1+" e1.inner="+e1.innerHTML);
             }
         }
     }
  },
  summaryIndex:function(t){
     var m=this;
     var d=new Date();
     d.setTime(t);
     var D=m.dayId(d);

     var i=0;
     for(i=0;i<m.total;i++){
         d.setTime(m.visibleTime[i]);
         var D1=m.dayId(d);
        // yl("D="+D+" D1="+D1);
        if(D==D1){
            break;
        }
     }
     if(i==m.total){
         return -1;
     }
     return i;
  },
  cancel:function(t,o){
    // yl("cancel");
     var m=this;
     var e=o.t2event[t];
     if(e==null){
         return;
     }

     var did=m.dayId(new Date(t));
     var a=o.d2event[did];
     if(a!=null){
        for(var i=0;i<a.length;i++){
           if(a[i]==t){
               a.splice(i,1);
              break;
           }
        }
     }

    


    // yl("e="+e);
     o.t2event[t]=null;
     var i=m.summaryIndex(t);
   //  yl("t="+t+" i="+i);
     if(i!=-1){
        var parent=di("s"+i);
        var nd=dh(parent);
        for(var i=0;i<nd.length;i++){
           var e2=dh(nd[i],0);
           if(e2.id==t){
              dr(parent,nd[i]);
              return;
           }
        }
        //   dr(di("s"+i),e);
     }
  },
  eDayId:function(y,m,d){
      return y+pad(m,2,"0")+pad(d,2,"0");
  },
  renderList:function(o){
      for(var i=0;i<o.list.EventEntity.length;i++){
         this.markEvent(o.list.EventEntity[i]);
      }
  },
  /*
  occupied:function(){
     var oc=this.getOccupy(this.visibleDays[0]);
     for(var j=0;j<48;j++){
                var e3=di("o"+j);
                if(e3!=null){
                    e3.style.backgroundColor=oc[j]?"#0000ff":"#ffffff";
                }
     }
  },
  getOccupy:function(eDay){
       var oc=this.occupy[eDay];
       if(oc==null){
            oc=this.occupy[eDay]=[];
            for(var i=0;i<48;i++){
               oc[i]=0;
            }
       }
       return oc;
  },
  */
  fromToday:function (d){
   var m=this;
   if(m.todayTime==0){
       m.init();
   }
   var dur=Math.round((d.getTime()-m.todayTime)/m.aDay);
 //   yl("dur="+dur);
   if(dur==0){
      return m.today();
   }
   else if(dur==1){
      return m.tomorrow();
   }
   else if(dur==-1){
       return m.yesterday();
   }
   else if(dur>0){
       return m.future(Math.floor(dur));
   }
   return m.past(Math.floor(dur));
 },
 insertSummary:function(obj,v,t){
 // renderSummary:function(obj,v,t){
    var p=di("s"+v);
    var DL=de("div");ds(p,DL);
    var DH=de("div");ds(DL,DH);dc(DH,pad("",2,"&nbsp;")+t+" "+obj.title);
    var cnt=0;
    var T="";
    var sp=pad("",24,"&nbsp;");
    for(var i=0;i<obj.descr.string.length;i++){
        if(cnt==0){
            T=obj.descr.string[i];
            cnt=1;
        }
        else{
            var DD=de("div");
            dc(DD,sp+T+":"+obj.descr.string[i]);
            ds(DL,DD);
            cnt=0;
        }
    }
    var more=de("div");ds(DL,more);
    var sp1=de("span");dc(sp1,sp);ds(more,sp1);
    var a=de("span");da(a,"class","ajax");dc(a,"more...");ds(more,a);
 },
 i2d:function(str){
    var n0=str.substr(4,2);
    var d0=str.substr(6,2);
    var y0=str.substr(0,4);

    var d=new Date();
    this.atNoon(d);
    d.setDate(d0);
    d.setMonth(n0-1);
    d.setYear(y0);
    return d;
 },

  dayOfWeek:function(d){
   var daysOfWeek=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
   return daysOfWeek[d.getDay()];
},
monthOfYear:function(m){
     var months=["January","February","March","April","May",
          "June","July","August","September","October","November","December"];
    return months[m];
},
dayOfYear:function (d){
    return this.monthOfYear(d.getMonth())+" "+d.getDate()+", "+d.getFullYear();
},
dayWoYear:function (d){
    return this.laMon[d.getMonth()]+" "+d.getDate();
},
renderDate:function (d){
   return this.dayOfWeek(d)+ws+this.dayOfYear(d);
},
renderTime:function(d){
     var h=d.getHours();
     var m=d.getMinutes();

     var ap=(h<12)?" am":" pm";
     return hourMin(h%12,m)+ap;
},
today:function(){
    return "today";
},
tomorrow:function(){
   return "tomorrow";
},
yesterday:function(){
  return "yesterday";
},
future:function(d){
  return "In "+d+" days";
},
past:function (d){
  return ""+(-d)+" days ago";
},
laMon:["Jan.","Feb.","Mar.","Apr.","May","Jun.","Jul.","Aug.","Sept.",
       "Oct.","Nov.","Dec."],
laWeek:[ "Sun","Mon","Tu","Wed","Thu","Fri","Sat"],
abrDate:function(month,date,day,year){
    return "<span style='"+getDayClass(day)+"'>"+this.laWeek[day]+"</span> "+(month+1)+"/"+date+", "+year;
},
renderAbrDate:function (d){
    return abrDate(d.getMonth(),d.getDate(),d.getDay(),d.getFullYear());
},
ampm:function(h){
    if(h<12){
        return "am";
    }
    return "pm";
},
getDayClass:function(day){
   return "color:"+this.getDayColor(day)+";";   //(day==0 || day==6)?"color:#ff4444;":"color:#222288;";
},
getDayColor:function(day){
   return (day==0 || day==6)?"#ff4444":"#222288";
}

};

var mapMg={
    tmpId:null,
    renderMap:function(obj){
       
        var s="<div ";
        this.tmpId=sid();
        s+=dt("id",this.tmpId);
        var s0=dy("width",(obj.width+obj.margin*2)+"px");
        s0+=dy("height",(obj.height+obj.margin*2)+"px");
        s0+=dy("border-style","solid solid solid solid");
        s0+=dy("background","#ffffee");
        
        s+=dt("style",s0);
        s+=" />";
          
        return s;
    },
    X:function(z,ref){
       // return -69.1 * (z.latitude - ref.latitude);
        return -69.1 * (z[3] - ref[3]);
    },

    Y:function(z,ref){
       
       // return 53.0 * (z.longtitude-ref.longtitude);
        return -53.0 * (z[2]-ref[2]);
    },
    plot:function(e,obj,ls,scale){
       
        var xy=dg(e);
        dc(obj.hidden,"");
 
        for(var i=0;i<ls.length;i++){
            // yl("e="+ls[0].city);
            var x=this.X(ls[i],ls[0])*scale+xy[0]+obj.width/2+obj.margin;
            var y=this.Y(ls[i],ls[0])*scale+xy[1]+obj.height/2+obj.margin;
            var xy1=[x,y];

            var e1=de("div");
            e1.style.width="5px";
            e1.style.height="5px";
            e1.style.background="#0000ff";
            e1.style.fontSize="8px";
            e1.style.cursor="pointer";
//            da(e1,"style","width:5px;height:5px;background:#0000ff;font-size:8px;cursor:pointer;");

            var e2=de("span");
            var w=(obj.mapName(ls[i])).length*14;
            //da(e2,"style","cursor:pointer;width:"+w+"px;");
            e2.style.cursor="pointer";
            e2.style.width=w+"px";
            dc(e2,obj.mapName(ls[i]));

            var e3=de("span");
            //da(e3,"style","cursor:pointer;width:"+w+"px;");
            e3.style.cursor="pointer";
            e3.style.width=w+"px";
            var id=sid();
            da(e2,"id",id);
            dc(e3,obj.mapInfo(ls[i]));
            
          

            ds(obj.hidden,e1);
            ds(obj.hidden,e2);
            ds(obj.hidden,e3);


           //  this.subscribe("click", onEweContextMenuClick);

            var xy2=[xy1[0]-30,xy1[1]-15];
            var xy3=[xy1[0]-16,xy1[1]+15];
            dp(e1,xy1);
            dp(e2,xy2);
            dp(e3,xy3);

            da(e1,"onclick",obj.name+".mapSelected("+qt(ls[i][0])+")");
            da(e2,"onclick",obj.name+".mapSelected("+qt(ls[i][0])+")");
            da(e3,"onclick",obj.name+".mapSelected("+qt(ls[i][0])+")");

          //  e1.onclick=clickTmp;
           // e2.onclick=clickTmp;
           // e3.onclick=clickTmp;
          //e.onclick=obj.name+".mapSelected("+qt(ls[i][0])+")";
       //   da(e1,"onclick",obj.name+".mapSelected("+qt(ls[i][0])+");");
        //  da(e2,"onclick",obj.name+".mapSelected("+qt(ls[i][0])+");");
        //  da(e3,"onclick",obj.name+".mapSelected("+qt(ls[i][0])+");");
      //    da(e1,"value",obj.name+".mapSelected("+qt(ls[i][0])+");");
//YAHOO.util.Event.addListener(e1, "click",helloWorld,"no way");

           // yl("E="+e1.onClick);

        }
    },
    focus:function(id){
     //   di(id).style.;

    }
};

var utilMg=util;
var appMg=app;
var selectMg=gui;
var matMg=mat;

function backAppSave(s){
    yl("back="+s);
}
function callAppSave(o){
  yl("call="+o);
  user.UserData.data=JSON.stringify(o);
  user.UserData.type=o.hashCode;
  var s=UserAPI.save(JSON.stringify(user));
  UserAPI.save(s,backAppSave);
}

function clickTmp(e){
    
    	var targ;
	if (!e) var e = window.event;
	if (e.target) targ = e.target;
	else if (e.srcElement) targ = e.srcElement;
	if (targ.nodeType == 3) // defeat Safari bug
		targ = targ.parentNode;



    yl("hellow "+targ);
}

var scoreTmp=null;
function backScore(s){
    eval("var o="+s+";");
    yl("o="+s);
  //  {"Score":{"name":"numGame","now":1290382609832,"score":0,"time":{"long":[1290382609832]},"scores":{"int":[0]}}}
    var o1={name:o.Score.name+"Scoreboard",bdColor:"#f8f8f8",title:"Scoreboard",
        close:function(){

        }
    };
    // app.renderPanel1(o1);
    var s="";
    s+=pageMg.icon(eval(o.Score.name+".name"));
    s+="<span class='title' >"+eval(o.Score.name+".title")+"</span><br/>";
    s+="<div>";
    var id=sid();
    s+="<table cellpadding='0' cellspacing='0' id='"+id+"' >";
    s+="<tr>"+td(["Score","Rank","Date"])+"</tr>";
    for(var i=0;i<o.Score.time.long.length;i++){
         s+="<tr>"+td([addCommas(o.Score.scores.int[i]),""+(i+1),new Date(o.Score.time.long[i])])+"</tr>";
    }
    s+="</table>";
    s+="<div>";
    o1.bd=s;


    app.renderPanel2(o1,false);
    app.regPanel(scoreTmp,o1);

    var tb=di(id);
    tcolor(tb);
    tdstyle(tb,1,"right");
    scoreTmp.style.background="#FFF0F5";
}


function callScore(name,e){
    e.style.background="#FFF8FF";
    eval("var s="+name+".score;");
    var n=(new Date()).getTime();
    var o={"Score":{"name":name,"now":n,"score":s}};
    user.UserData.data=JSON.stringify(o);
    scoreTmp=e;
    UserAPI.score(JSON.stringify(user),backScore);//JSON.stringify(user));
}

var user=null;
function backUserData(s){
    try{
    eval("user="+s+";");
    yl(user.UserData.user);
    }
    catch(ex){
        
    }
  //  yl(user.UserData.user);
}

function callUserData(){
    try{
    UserAPI.userData("",backUserData);
    }
    catch(e){

    }
}
