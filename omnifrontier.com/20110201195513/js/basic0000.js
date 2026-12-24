/*** Copyright of Omni Frontier LLC 2010  ***/
var ws="&nbsp;";
var hi="<img ";
var he=" />";
var hd="<div ";
var hsp="<span "
var hspe="</span>";
var hde="</div>";
var ht="<table cellspacing='0' celpadding='0' ";
var htd="<td ";
var htde="</td>";
var htr="<tr ";
var htre="</tr>";
var hee=" >";
var hte="</table>";

function dw(s){ document.write(s); }
function di(s){ return document.getElementById(s); }
function dN(s){ return document.getElementsByName(s); }
function dc(e,c){  e.innerHTML=c; }
function da(e,a,c){ e.setAttribute(a,c); }
function dA(e,a){ return e.getAttribute(a); }
function df(f,e){return document.forms[f].elements[e]; }
function dv(f,e){ return df(f,e).value; }
function de(e){ return document.createElement(e); }
function ds(e,e1){ e.appendChild(e1);}
function dx(s){ return document.createTextNode(s);}
function dp(e,xy){ YAHOO.util.Dom.setXY(e,xy); }
function dg(e){ return YAHOO.util.Dom.getXY(e); }
function dr(e,e1){ e.removeChild(e1); }
function dR(e){ e.innerHTML="";}
function dn(e){ return e.childNodes.length; }
function dh(e,i){ if(i==null){ return e.childNodes;}else{ return e.childNodes[i]; }}
function dH(e){ return YAHOO.util.Dom.getViewportHeight(e); }
function dC(e,c){ e.className=c; }
function dt(a,v){ return ' '+a+'='+'"'+v+'" '; }
function cm(){ return "," }
function dd(t,X,Y){  var r = t.rows[Y];
                     return r.cells[X]; }
function dy(a,v){ return a+":"+v+";" }
function df(e){ rm(e.parentNode,e); }

function rm(e,s){ e.removeChild(s); }
function js(o){ return JSON.stringify(o); }
function cssbc(e,s){ e.style.backgroundColor=s; }
function ajax(){
 // return "<span class='ajax' onClick='"+arguments[1]+"'>"+arguments[0]+"</span>";
  return '<span class="ajax" onClick="'+arguments[1]+'">'+arguments[0]+'</span>';
}
function now(){ return (new Date()).getTime();}

function nxt(arr,en){ arr[arr.length]=en; }
function nrm(arr,en){
    var ind=0;
    var b=[];
    for(var i=0;i<arr.length;i++){
       if(arr[i]!=en){
           b[ind++]=arr[i];
       }
    }
    return b;
}


function ncp(arr){
    var b=[];
    for(var i=0;i<arr.length;i++){
       b[i]=arr[i];
    }
    return b;
}



//var _stack=[];
//function push(e){ nxt(_stack,e); }
//function pop(){ var e=_stack[_stack.length-1]; _stack.splice(_stack.length-1,1);return e; }
function top(arr,en){
    var len=arr.length;
    if(len>0){ arr[len-1]=en; }
}
function str(){ return "\'"+arguments[0]+"\'";}
function sstr(){ return "\""+arguments[0]+"\""; }
String.prototype.trim = function () {
    return this.replace(/^\s*/, "").replace(/\s*$/, "");
}

String.prototype.hashCode = function(){
	    var hash = 0;
	    if (this.length == 0) return code;
	    for (var i = 0; i < this.length; i++) {
	        var c = this.charCodeAt(i);
	        hash = 31*hash+c;
	        hash = hash & hash; 
	    }
	    return hash;
}

function valEmail(s) {
   var r = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
   return r.test(s)
}

function yl(s){ YAHOO.log(s); }

function pad(s,digit,p){
   var s=""+s;
   var len=s.length;
   var ss="";
   for(var i=0;i<digit-len;i++){
       ss+=p;
   }
   return ss+s;
}

function pad1(s,digit,p){
   var s=""+s;
   var len=s.length;
   var ss=s;
   for(var i=0;i<digit-len;i++){
       ss+=p;
   }
   return ss;
}

function hourMin(h,m){
     h=(h<12)?h:(h-12);
     h=(h==0)?12:h;
     var s=pad(h,2," ")+":";
     s+=pad(m,2,"0");
     return s;
}

function iHourMin(h,m,append){
    
    var H=parseInt(h);
    var m=parseInt(m);
    var ap=append?ampm(H):"";
    var cl=(H<12)?"morning":"afternoon";
      
     H=(H<12)?H:(H-12);
     H=(H==0)?12:H;
     var s=pad(H,2," ")+":";
     s+=pad(m,2,"0");
     return "<span class='"+cl+"'>"+s+ap+"</span>";
}

function addCommas(nStr)
{
	nStr += '';
	x = nStr.split('.');
	x1 = x[0];
	x2 = x.length > 1 ? '.' + x[1] : '';
	var rgx = /(\d+)(\d{3})/;
	while (rgx.test(x1)) {
		x1 = x1.replace(rgx, '$1' + ',' + '$2');
	}
	return x1 + x2;
}

var idCnt=0;
var tmpId;
function sid(){
    idCnt++;
    tmpId="id"+idCnt;
    return tmpId;
}
function qt(s){ return "'"+s+"'"; }
function qqt(s){ return '\"'+s+'\"'; }

function createM(X,Y){
    var m=[];
    for(var i=0;i<X;i++){
       m[i]=[];
       for(var j=0;j<Y;j++){
          m[i][j]=0;
       }
    }
    return m;
}

function createA(X){
   var a=[];
   for(var v=0;v<X;v++){
       a[v]=0;
   }
   return a;
}
function zeros(a){
   for(var v=0;v<a.length;v++){
       a[v]=0;
   }
}


function hs(s){ return dt("src",s); }
function hw(x){ return dt("width",x+"px"); }
function hh(x){ return dt("height",x+"px"); }

function hth(a){
   var s="<tr>";
   for(var i=0;i<a.length;i++){
      s+="<th>"+a[i]+"</th>";
   }
   s+="</tr>";
   return s;
}

function tr1(t,a){
   var r=t.insertRow(t.rows.length);
   for(var i=0;i<a.length;i++){
      r.insertCell(i).innerHTML=a[i];
   }
}

function tb(c,s,p){
    return "<table cellpadding='"+p+"' cellspacing='"+s+"' >"+c+"</table>";
}
function tr(a){
    var s="";
    for(var i=0;i<a.length;i++){
        return "<tr>"+a[i]+"</tr>";
    }
    return s;
}
function tr2(a,cls){
    var s="<tr>";
    for(var i=0;i<a.length;i++){
       s+="<td class='"+cls+"'  >"+a[i]+"</td>";
    }
    s+="</tr>";
    return s;
}


function td(a){
    var s="";
    for(var i=0;i<a.length;i++){
       s+="<td>"+a[i]+"</td>";
    }
    return s;
}

function tdc(c,col){
   return "<td colspan='"+col+"' >"+c+"</td>";
}

function tdc(c,row){
   return "<td rowspan='"+row+"' >"+c+"</td>";
}

function tcolor(t){
   var r=t.rows;
   for(var i=0;i<r.length;i++){
      var d=r[i].cells;
      for(var j=0;j<d.length;j++){
          var c="tcell "+((i%2)?"todd":"teven");
          if(i==0){
             c+=" th";
          }
          dC(d[j],c);
      }
   }
   t.style.border="solid 1px #eeeeee";
}

function tdr(t){
  for(var i = t.rows.length - 1; i >=0; i--){
     t.deleteRow(i);
  }
}

function tdstyle(t,col,st){
    for(var i =0;i<t.rows.length;i++){
       dd(t,col,i).style.textAlign=st;
    }
}

// var tmpCashe=[];