<!--
/*
common.js 
Revision 03-27-2003
04-18-2003 	fixed some potentially bad code that might cause strict interpreters to error.
03-27-2003	function showLayer :: added leftpos check in the dropdown menu cude for better 
			resizing behavior
03-27-2003	syntax error fixed: replaced assignments to 'undefined' with 'null'... was causing mac
			dropdown menu not to work on less forgiving VMs
*/


/*When used in test environment, change rootdir */
rootdir="";


/* CSI Customer Login */
function Login(form) {
	var account = document.login.account.value;
	if (account) {
		var site = "http://www.cubicle-solutions.com/clients/" + account;
		window.location = site;
	}
	else {
		alert("Please enter your account name for access entry");
	}
	
	return(false);
}


/* Test Environment:  If rootdir is not specified, assume that we are in test mode  
   and set the "rootdir" variable based on a relative path scheme - DG (ActiveEdge) */
/* removed by Duncan for CSI  
   
if (rootdir == "") {
   if (page == "Home") {
		rootdir = "";
   }
   else {
		rootdir = "../";
   }
   if (pageX == "case_studies") {
	   	rootdir = "../../";
   }

}

*/

flashfound  = "";
noflashfound= "";



// Additional Rollover JavaScript added by ActiveEdge 2004 

function MM_swapImgRestore() { //v3.0
  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;
}

function MM_preloadimages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadimages.arguments; for(i=0; i<a.length; i++)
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


// This code tells the navigation what page it's on
function highlight_nav() {
   // Check that the variable exists
   if (typeof(page) != "undefined") {
   	// Check that the variable is not empty
   	if (page != "nil" && page != "") {	
	   // create the variables for the images to be swapped
	   thisImage = "nav_" + page;
	   newImage = rootdir + "images/navigation/" + thisImage + "O.gif";


	   // Swap the images
	   MM_swapImage(thisImage,'',newImage,1);
	}
   }
//   alert (newImage);
}



//-->