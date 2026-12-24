var ns4 = (document.layers)? 1 : 0 ;
var ie = (document.all)? 1 : 0 ;
var usr = navigator.userAgent
var objns6 = (usr.indexOf('Netscape6')!=-1)? 1 : 0 ;
var ns = (document.getElementById)? 1 : 0 ;
var isMac = (navigator.userAgent.indexOf('Mac')!=-1) ;
var brsr = (navigator.appName.indexOf("Netscape")!=-1) ;


//PRELOADING IMAGES
function MM_swapImgRestore() { //v3.0
  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;
}

function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}

function MM_findObj(n, d) { //v4.01
  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}
  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
  for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document);
  if(!x && d.getElementById) x=d.getElementById(n); return x;
}

function MM_swapImage() { //v3.0
  var i,j=0,x,a=MM_swapImage.arguments; document.MM_sr=new Array; for(i=0;i<(a.length-2);i+=3)
   if ((x=MM_findObj(a[i]))!=null){document.MM_sr[j++]=x; if(!x.oSrc) x.oSrc=x.src; x.src=a[i+2];}
}


function MM_showHideLayers() {
  var i,p,v,obj,args=MM_showHideLayers.arguments;
  for (i=0; i<(args.length-2); i+=3) if ((obj=MM_findObj(args[i]))!=null) { v=args[i+2];
    if (obj.style) { obj=obj.style; v=(v=='show')?'visible':(v='hide')?'hidden':v; }
    obj.visibility=v; }
}

//set a property to a layer
function setLay(name, prop, val){
  	if(!ns4) {
   		if(ns6) obj = eval('document.getElementById("'+name+'").style');
		   else obj = eval('document.all("'+name+'").style');
		obj[prop] = val;
	}
}



function fNewsletter()
{
  win = window.open("newsletter/newsletter_form.htm","mail","width=400,height=230,left=17,top=17,statusbar=no,toolbar=no,scrollbars=no,navbar=no");
  win.focus();
}


function newsletter()
{
  win = window.open("newsletter.htm","mail","width=400,height=230,left=17,top=17,statusbar=no,toolbar=no,scrollbars=no,navbar=no");
  win.focus();
}


function getParameter(str, name)
{
  var res = "";
  if (str.indexOf("?")!=-1)
  {
    str = str.substring(str.indexOf("?")+1, str.length);
    if (str.indexOf(name)!=-1)
    {
      if (str.indexOf("&", str.indexOf(name)+name.length)!=-1)
        res = str.substring(str.indexOf(name)+name.length+1, str.indexOf("&"))
	  else
        res = str.substring(str.indexOf(name)+name.length+1, str.length);
	}
  }
  return res;
}

function showImage(id, src)
{
  if (ie)
	document.all[id].src = src;
  else if (ns)
	document.getElementById(id).src = src;
}

function showMessage(id, text)
{
  if(ie)
	document.all[id].innerHTML = text;
  else if (ns)
	document.getElementById(id).innerHTML = text;
}

function loadfocus()
{
  if ((navigator.appName== "Netscape" && parseInt(navigator.appVersion) >= 4)|| (navigator.appName.indexOf("Microsoft") != -1 && parseInt(navigator.appVersion) > 3))
    browserVer = '1';
  else
    browserVer = '2';
  if (browserVer == 1)
	window.focus();
  return true;
}

function checkEmail() {
	 if (document.fnewsletter.email.value == '')	{
 	 	alert('Your email, please!');
 	 	document.fnewsletter.email.focus();
   	return false;
  }
}



 var message = 
    "   For More Information About Us   " + String.fromCharCode(13,10)
  + " Call 800 741-2861 or Visit Us at: " + String.fromCharCode(13,10)
  + "      www.clearimaging.com         " + String.fromCharCode(13,10)
  + "   All Source Code Copyrighted     " + String.fromCharCode(13,10)
  + "    by Clearimaging.com © 2006     ";
  
function clickIE4(){
  if (event.button==2){
    alert(message);
    return false;
  }
}

function clickNS4(e){
  if (document.layers||document.getElementById&&!document.all){
    if (e.which==2||e.which==3){
      alert(message);
      return false;
    }
  }
}

if (document.layers){
  document.captureEvents(Event.MOUSEDOWN);
  document.onmousedown=clickNS4;
}
else if (document.all&&!document.getElementById){
  document.onmousedown=clickIE4;
}

document.oncontextmenu=new Function("alert(message);return false");




function fPopup(adresa,w,h)
{
	var scr="yes";
	var l=(screen.availWidth-w)/2 , t=(screen.availHeight-h)/2;
	w=w+20;
	wPP=window.open(adresa,"wPP","width="+w+",height="+h+",left="+l+",top="+t+",statusbar=1,toolbar=1,scrollbars="+scr+",navbar=no");
	wPP.focus();
}



function fHomeScreen(f)
{
	if(f=='')
		f = 'ten.pdf';
	wHP=window.open('pdf/'+f,"wHP","width=800,height=550,statusbar=1,toolbar=1,scrollbars=1,resizable=1");
	wHP.focus();
}

function fPaper(f)
{
	wPP=window.open('pdf/' + f,"wPP","width=800,height=550,statusbar=1,toolbar=1,scrollbars=1,resizable=1");
	wPP.focus();
}


function fImgBig(img)
{
	wIMG=window.open('property_img.php?img=' + img,"wIMG","width=520,height=350,statusbar=1,toolbar=1,scrollbars=1,resizable=1");
	wIMG.focus();
}


