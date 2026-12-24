<!--
function MM_reloadPage(init) {  //reloads the window if Nav4 resized
  if (init==true) with (navigator) {if ((appName=="Netscape")&&(parseInt(appVersion)==4)) {
    document.MM_pgW=innerWidth; document.MM_pgH=innerHeight; onresize=MM_reloadPage; }}
  else if (innerWidth!=document.MM_pgW || innerHeight!=document.MM_pgH) location.reload();
}
MM_reloadPage(true);
// -->

function MM_preloadimages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadimages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}

function MM_swapImgRestore() { //v3.0
  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;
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

function MM_showHideLayers() { //v3.0
  var i,p,v,obj,args=MM_showHideLayers.arguments;
  for (i=0; i<(args.length-2); i+=3) if ((obj=MM_findObj(args[i]))!=null) { v=args[i+2];
    if (obj.style) { obj=obj.style; v=(v=='show')?'visible':(v='hide')?'hidden':v; }
    obj.visibility=v; }
}

function openPop(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'card','toolbar=yes,menubar=no,location=yes,directories=no,status=no,scrollbars=yes,resizable=yes,copyhistory=yes,width=750,height=440,left=150,top=50');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openTell(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'tell','toolbar=yes,menubar=no,location=yes,directories=no,status=no,scrollbars=yes,resizable=yes,copyhistory=yes,width=750,height=700,left=150,top=50');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openLarge(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'large','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=no,width=550,height=475,left=350,top=150');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openLarge2(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'large','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=no,width=650,height=475,left=350,top=150');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openVmware1(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'large','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=no,width=650,height=350,left=350,top=150');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openVmware2(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'large','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=no,width=650,height=475,left=350,top=150');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openVmware3(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'large','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=no,width=650,height=500,left=350,top=150');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openVmware4(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'large','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=no,width=650,height=575,left=350,top=150');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openVmware5(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'large','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=no,width=650,height=525,left=350,top=150');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openVmware6(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'large','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=no,width=650,height=450,left=350,top=150');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openVideo2(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'Video2','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=no,width=820,height=630,left=350,top=150');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openChart(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'card','toolbar=yes,menubar=no,location=yes,directories=no,status=no,scrollbars=yes,resizable=yes,copyhistory=yes,width=800,height=600,left=150,top=50');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openScreenshot(url)
{
   var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'Screenshot','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=no,width=500,height=400,left=150,top=50')
   if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else aPopUp.focus();
}

function openMap(url)
{
   var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'Map','toolbar=yes,menubar=no,location=yes,directories=no,status=no,scrollbars=yes,resizable=yes,copyhistory=yes,width=785,height=600,left=150,top=50')
   if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else aPopUp.focus();
}

function openSiteguide() {
	var checkchild = new RegExp('object','gi');	// Regular expression
	aPopUp=
window.open('http://www.kla-tencor.com/company/siteguide.html','Siteguide','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=yes,resizable=yes,copyhistory=yes,width=580,height=650,left=150,top=20')
   	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else aPopUp.focus();
}

function openSiteguide2() {
	var checkchild = new RegExp('object','gi');	// Regular expression
	aPopUp=
window.open('/company/siteguide.html#pdf','Siteguide2','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=yes,resizable=yes,copyhistory=yes,width=580,height=650,left=150,top=20')
   	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else aPopUp.focus();
}

function opentroubledownloading() {
	var checkchild = new RegExp('object','gi');	// Regular expression
	aPopUp=
window.open('/usergroups/Finle/Usersonly/troubledownloading.html','Siteguide2','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=yes,resizable=yes,copyhistory=yes,width=580,height=650,left=150,top=20')
   	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else aPopUp.focus();
}

function openDisclaimer() {
	var checkchild = new RegExp('object','gi');	// Regular expression
	aPopUp=
window.open('http://www.kla-tencor.com/company/disclaimer.html','Siteguide','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=yes,resizable=yes,copyhistory=yes,width=580,height=650,left=150,top=20')
   	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else aPopUp.focus();
}
function openTellafriend()
{
	var urlToOpen, thisURL, thisHostname, Querystring, aPopUp;
	var checkchild = new RegExp('object','gi');	// Regular expression
	//live
	urlToOpen = 'http://tellafriend.newscale.com/tellafriend.asp';
	//temp cause live is not working.
	urlToOpen = 'http://tellafriend.newscale.boldfocus.com/tellafriend.asp';
	thisURL = location.href;
	if (thisURL.indexOf('?') != -1) {
	//We clear out the any variables off the end of the actual URL
		// modified on 5-22-2009, we need to keep the querystring
		//thisURL=thisURL.substring(0, thisURL.indexOf('?'));
		
		// added on 5-22-2009, url encode the querystring of the target page
		thisURL = escape(thisURL);
	}
	thisHostname = location.hostname;
	Querystring = '?url=' + thisURL + '&hostname=' + thisHostname;
	// Due to some smaller screens we check the hieght of the available sceen size
	// If we can't figure it out it will defualt to 500. 
	// We also always have the scrollbar.
	var thiswindowheight=""
	if(screen.availHeight){ 
		if (screen.availHeight > 750 ){
			thiswindowheight=750;
		}
		else
		{
			thiswindowheight=500;
		}
	}   
	else
	{
	thiswindowheight=500;
	} 
	aPopUp= window.open(urlToOpen + Querystring,'Tellafriend','toolbar=no,location=no,directories=no,status=yes,scrollbars=yes,resizable=no,copyhistory=yes,width=650,height='+thiswindowheight);
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else aPopUp.focus();
}

function goToPrintable()
{
	var aPopUp;
	var checkchild = new RegExp('object','gi');	// Regular expression
	var thisURL = location.href;
	thisURL = thisURL.substring(0, thisURL.length-6);
	thisURL = thisURL + "_print.shtml";
	aPopUp= window.open(thisURL ,'Printable','toolbar=no,location=no,directories=no,status=yes,scrollbars=yes,resizable=no,copyhistory=yes,width=540,height=600');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else aPopUp.focus();
}
function openDocument(URL)
{
	var aPopUp;
	aPopUp= window.open(URL,'Document','toolbar=no,location=no,directories=no,status=no,scrollbars=auto,resizable=yes,copyhistory=yes,width=470,height=660,left=200,top=30');
}

function openPrint(command)
{
	var location = document.location;					// complete URL of the current page
	//we need to remove any bookmarks from location
	myString = new String(location);
	if (myString.indexOf("#") > 0)
		{
		var newlocation = myString.slice(0,myString.indexOf("#"));
		location = newlocation;
		}
	var search = document.location.search;		// '?' + querystring
	var newUrl = '';
	
	// Strip the command of the leading '?" if it is present
	// For now, we assume the 'command' always has a leading '?'
	var commandCleaned = command.substr(1);
	
	//  Build the newUrl
	search == '' ? newUrl = location + '?' + commandCleaned : newUrl = location + '&' + commandCleaned;
   	
	// Open new window (print version of page) and give it the focus
	aPopUp=window.open(newUrl,'print','toolbar=yes,menubar=no,location=yes,directories=no,status=no,scrollbars=yes,resizable=yes,copyhistory=yes,width=1000,height=550,left=150,top=50')
   	self.aprintWin = aPopUp
   	aPopUp.focus();
}

function openClickHere(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'card','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=no,resizable=no,copyhistory=yes,width=350,height=350,left=350,top=350')
   if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
   else aPopUp.focus();
}
function openDefect(url)
{
	var checkchild = new RegExp('object','gi');	// Regular expression
   aPopUp=
window.open(url,'card','toolbar=no,menubar=no,location=no,directories=no,status=no,scrollbars=yes,resizable=yes,copyhistory=yes,width=700,height=650,left=150,top=50');
	if(!checkchild.test(String(aPopUp))) alert('Warning: A pop-up blocker is enabled! Please disable your pop-up blocker for this site.');
	else  aPopUp.focus();
}

function openPopVideo(url)
{
   aPopUp=
window.open(url,'card','copyhistory=yes,width=825,height=650,left=150,top=50')
   self.acardWin = aPopUp
}


// This is used for the expand and collapse function
function checkDiv(var1)
{
if (document.getElementById(var1).style.display=='none'){
	MM_swapImgRestore();
	}
}