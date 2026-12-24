



<!--

function MM_findObj(n, d) { //v3.0

  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {

    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}

  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];

  for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document); return x;

}

function MM_swapImage() { //v3.0

  var i,j=0,x,a=MM_swapImage.arguments; document.MM_sr=new Array; for(i=0;i<(a.length-2);i+=3)

   if ((x=MM_findObj(a[i]))!=null){document.MM_sr[j++]=x; if(!x.oSrc) x.oSrc=x.src; x.src=a[i+2];}

}

function MM_swapImgRestore() { //v3.0

  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;

}



function MM_preloadImages() { //v3.0

 var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();

   var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)

   if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}

}





function open_pop(path,targ, w, h)

{

   litwin = window.open(path,targ,"width="+w+",height="+h+",toolbar=no,location=no,status=yes,menubar=no,scrollbars=yes,resizable=yes");

   if ((window.navigator.appName.indexOf("Microsoft")==0) & (window.navigator.appVersion.substring(0,1)=="4")) {

      damnBrowser = 1;

   }

   else if ((window.navigator.appName.indexOf("Netscape")==0) & (window.navigator.appVersion.substring(0,1)=="4")) {

      damnBrowser = 1;

   }

   else if (parseFloat(navigator.appVersion.substring(0,navigator.appVersion.indexOf(" ")))>=3.0)

  {

    litwin.focus();

  }

}



// for virtual tours

function open_tour_pop(path,targ, w, h)

{

   litwin = window.open(path,targ,"width="+w+",height="+h+",toolbar=no,location=no,status=yes,menubar=no,scrollbars=no,resizable=yes");

   if ((window.navigator.appName.indexOf("Microsoft")==0) & (window.navigator.appVersion.substring(0,1)=="4")) {

      damnBrowser = 1;

   }

   else if ((window.navigator.appName.indexOf("Netscape")==0) & (window.navigator.appVersion.substring(0,1)=="4")) {

      damnBrowser = 1;

   }

   else if (parseFloat(navigator.appVersion.substring(0,navigator.appVersion.indexOf(" ")))>=3.0)

  {

    litwin.focus();

  }

}



//Open large pop-up - 500x400

function open_bang(path,targ)

{

   litwin = window.open(path,targ,"width= 500,height=400,toolbar=no,location=no,status=yes,menubar=no,scrollbars=yes,resizable=yes");

   if ((window.navigator.appName.indexOf("Microsoft")==0) & (window.navigator.appVersion.substring(0,1)=="4")) {

      damnBrowser = 1;

   }

   else if ((window.navigator.appName.indexOf("Netscape")==0) & (window.navigator.appVersion.substring(0,1)=="4")) {

      damnBrowser = 1;

   }

   else if (parseFloat(navigator.appVersion.substring(0,navigator.appVersion.indexOf(" ")))>=3.0)

  {

    litwin.focus();

  }

}



//Close Window

function close_window(){



        parent.window.close();



}







//get values from query string

function get(val) {

  if (val != "undefined" && val != undefined) {

    querystring = window.location.search.substr(1).split(/&/);

    for (i=0; i<querystring.length; i++) {

      pairs = querystring[i].split(/=/);

      key = pairs[0];

      if (key == val) {

        query = pairs[1];

        break;

      }

      else {

        query = "undefined key";

      }

    }

  }

  else {

    query = window.location.search.substr(1);

  }

  return query;

 

  //alert (query);

}







//-->

