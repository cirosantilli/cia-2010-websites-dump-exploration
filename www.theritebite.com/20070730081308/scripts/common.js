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


/*Depending on environment, rootdir can change
*/


rootdir="";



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


// This is the code for swapping images in the pages (used in all pages EXCEPT index.htm)

function switchImage(whichImage) {
   document.theImage.src = imageArray[whichImage];
   document.getElementById("mainContent").innerHTML = contentArray[whichImage];
}

function prevImage() {
	currentPage--;
	if (currentPage == -1) { currentPage = imageArray.length - 1; }
	switchImage(currentPage);
}

function nextImage() {
	currentPage++;
	if (currentPage == imageArray.length) { currentPage = 0; }
	switchImage(currentPage);

}


// This is the code for spawning the pop up window

function AEWindow(mypage,myname,w,h,scroll)
{
	LeftPosition = (screen.width) ? (screen.width-w)/2 : 0;
	TopPosition = (screen.height) ? (screen.height-h)/2 : 0;
	params =	'height='+h+',width='+w+',top='+TopPosition+',left='+LeftPosition+',scrollbars='+scroll+',noresize,status=0';
	win = window.open(mypage, myname, params);
	if(win.window.focus)
	{
		win.window.focus();
	}

}


// Check valid email addresses.  Takes in the value and returns true or false.
function isEmail(e) {
	var filter  = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;

	if (e == "" || ! filter.test(e)) {
		return false;
	}
	return true;
}		







//-->