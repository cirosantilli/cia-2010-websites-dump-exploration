var DisplayMenu;
var UseMenu;
var page;
var bannerAE;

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

function MM_reloadPage(init) {  //reloads the window if Nav4 resized
  if (init==true) with (navigator) {if ((appName=="Netscape")&&(parseInt(appVersion)==4)) {
    document.MM_pgW=innerWidth; document.MM_pgH=innerHeight; onresize=MM_reloadPage; }}
  else if (innerWidth!=document.MM_pgW || innerHeight!=document.MM_pgH) location.reload();
}
MM_reloadPage(true);


//--------------------------------------------------------------
function click() {
	if (event.button==2) alert('Copyright istationnews.com');
} 

document.onmousedown=click
//--------------------------------------------------------------



function writetext(text)
{
	document.write(text);
}
    
function  CreateControl(DivID,CodeBase,ClassID,Width,Height,URL,PLAY)
{
  var p = document.getElementById(DivID);
  p.innerHTML ='<OBJECT codeBase='+CodeBase+' classid='+ClassID+' width='+Width+' height='+Height+'><PARAM NAME="movie" VALUE='+URL+'><PARAM NAME="play" VALUE= '+PLAY+'><embed src='+URL+' quality="high" pluginspage="http://www.macromedia.com/shockwave/download/index.cgi?P1_Prod_Version=ShockwaveFlash" type="application/x-shockwave-flash" width='+Width+' height='+Height+'></embed></OBJECT>';
}

function FindControl(SearchStr)
{				
    if(document.getElementsByTagName)
    {
        elements = document.forms[0].elements;
     
        for( i=0, elm; elm=elements.item(i++); )
        {		
            if ((elm.id).indexOf(SearchStr)>-1)
            {   
                if ((SearchStr.indexOf("sex")>-1)||(SearchStr.indexOf("salary")>-1))
                {
                    return elm.name;
                }else
                {
                    return elm.id;
                }                
            }
        }
    }
}	
//--------------------------------------------------------------
function click() {
	if (event.button==2) alert('Copyright IstationNews.com');
} 

//document.onmousedown=click
//--------------------------------------------------------------

function GetVal(objectID)

{
	var a = '';
	var f = document.forms[0];
	var e = f.elements[objectID];
   
	for (var i=0; i < e.length; i++)
	{
		if (e[i].checked)
		{
			a = e[i].value;
			break;
		}
	}
	//alert(a);
	return a;
	
}

function checkFrm(formIdent)
{
	var flagReturn=true;	
	var flagChk=true;
	var strFind='Require';
	var strCommentID;
	var form, elements, i, elm; 
	form = document.getElementById 
    ? document.getElementById(formIdent) 
    : document.forms[formIdent]; 
    var str_firstname=form.elements(FindControl("txt_FirstNameRequire")).value;
    var str_lastname=form.elements(FindControl("txt_LastNameRequire")).value;
    var str_Email=form.elements(FindControl("txt_EmailRequire")).value;
    var str_CFEmail=form.elements(FindControl("txt_CFEmailRequire")).value;
	var str_Btnday=form.elements(FindControl("txt_BtndayRequire")).value;
	var str_job=form.elements(FindControl("ddl_job")).value;

	if (document.getElementsByTagName)
	{
	    document.getElementById("notAllowEmail").style.display='none';
	    document.getElementById("div_gender").style.display='none';
		document.getElementById("div_FirstNameRequire").style.display='none';
		document.getElementById("div_LastnameRequire").style.display='none';
		document.getElementById("div_EmailRequire").style.display='none';
		
		//--- Update For INVESTOR STATION PHASE 2
		document.getElementById("div_CFEmailRequire").style.display='none';
		//--- End Update For INVESTOR STATION PHASE 2
		
		document.getElementById("div_BtndayRequire").style.display='none';
		document.getElementById("div_Job").style.display='none';
		document.getElementById("div_Salary").style.display='none';
        
		if (GetVal(FindControl("rbt_sex"))=='')
		{			
			if(flagReturn==true)
			{	
			    document.getElementById("div_gender").style.display="block";
				flagReturn=false;//form.elements(FindControl("rbt_sex")).focus();
				flagChk=false;				
			}
		}
			
		if(str_firstname=='')
		{
			if(flagReturn==true)
			{	document.getElementById("div_FirstNameRequire").style.display="block";
				flagReturn=false;form.elements(FindControl("txt_FirstNameRequire")).focus();
				flagChk=false;	
			}
		}
		
		if(str_lastname=='')
		{
			if(flagReturn==true)
			{	document.getElementById("div_LastnameRequire").style.display="block";
				flagReturn=false;form.elements(FindControl("txt_LastNameRequire")).focus();
				flagChk=false;	
			}
		}	
		
		
		if(str_Email=='')
		{
			if(flagReturn==true)
			{	document.getElementById("div_EmailRequire").style.display="block";
				flagReturn=false;form.elements(FindControl("txt_EmailRequire")).focus();
				flagChk=false;	
			}
		}else
		{
			if ((str_Email.indexOf("@")) == -1 || (str_Email.indexOf(".")) == -1 ) 
			{
				//form.elements(FindControl("lbl_EmailRequire")).text='test';
				document.getElementById("div_EmailRequire").style.display="block";
				flagReturn=false;form.elements(FindControl("txt_EmailRequire")).focus();
				flagChk=false;
			}
			//else
			//{		
			//	var emailsubscribe = str_Email.toLowerCase();
				
			//	if((emailsubscribe.indexOf("hotmail.com") > -1)||(emailsubscribe.indexOf("windowlive.com") > -1)||(emailsubscribe.indexOf("msn.com") > -1))
			//	{
			//		document.getElementById("notAllowEmail").style.display='block';
			//		flagReturn=false;form.elements(FindControl("txt_EmailRequire")).focus();
			//		flagChk=false;
			//	}
				
			//}
		}
		
		//--- Update For INVESTOR STATION PHASE 2
		if(str_CFEmail!=str_Email)
		{
			if(flagReturn==true)
			{   document.getElementById("div_CFEmailRequire").style.display="block";
				flagReturn=false;form.elements(FindControl("txt_CFEmailRequire")).focus();
				flagChk=false;
			}
		}		
		//--- End Update For INVESTOR STATION PHASE 2
		
		if(str_Btnday=='')
		{
			if(flagReturn==true)
			{	document.getElementById("div_BtndayRequire").style.display="block";
				flagReturn=false;form.elements(FindControl("txt_BtndayRequire")).focus();
				flagChk=false;	
			}
		}

		if (str_job==-1)
		{
			if (GetVal(FindControl("ddl_job"))=='')
			{
				
				if(flagReturn==true)
				{	
					document.getElementById("div_Job").style.display="block";
					flagReturn=false;form.elements(FindControl("ddl_job")).focus();
					flagChk=false;
				}
			}
		}
		        
		if (GetVal(FindControl("rbt_salary"))=='')
		{			
			if(flagReturn==true)
			{	document.getElementById("div_Salary").style.display="block";
				flagReturn=false;//form.elements(FindControl("rbt_salary")).focus();
				flagChk=false;
			}
		}		
	}	
	return flagChk;
}

function OpenPopup(filename,w,h) { 
try {

	var WindowName="ServRadio"; 
	var left=((screen.width)/2)-(w/2); 
	var top =((screen.height)/2)-(h/2);
    strFeatures = "toolbar=0,scrollbars=0,location=0,statusbar=0,menubar=0,resizable=0,width="+w+",height="+h+",left="+left+",top="+top+""; 
    ServRadio = window.open(filename, WindowName, strFeatures); 
    
    ServRadio.focus(); 
    } catch(err) {}
} 

// Left Menu
function mouse_over_leftmenu(id){
	reset_menu();
	var menu =document.getElementById(id);
	menu.className='LeftMenuMouseOver';
	
	UseMenu=1;
}

function mouse_out_leftmenu(id){

    var menu =document.getElementById(id);
    menu.className='LeftMenu';
    
    UseMenu=0;
}

function mouse_over_leftsubmenu(id){
	//hide_submenu();
	var menu =document.getElementById(id);
	menu.className='LeftSubMenuMouseOver';
	
	UseMenu=1;
}

function mouse_out_leftsubmenu(id){

    var menu =document.getElementById(id);
    menu.className='LeftSubMenu';
    
    UseMenu=0;
}

function expand_submenu(id,subid)
{
    var menu =document.getElementById(id);
    var submenu =document.getElementById(subid);
    if(page=='index')    {
        if(bannerAE==1) {
            submenu.style.top=menu.offsetTop+268+86; // for display Special Menu + Height of Banner 
        }else{
            submenu.style.top=menu.offsetTop+268; // for Default
        }
        submenu.style.left=169;
    }
    
	submenu.style.display='block';
    DisplayMenu = 1;	
}

// Hide Top Sub Menu Auto
function timer_hide_subitem(){
    if(UseMenu==0){
        if(DisplayMenu==1)
	    {
	        reset_menu();
	    }	
    }
	
	window.setTimeout("timer_hide_subitem()",2000);
}

function reset_menu()
{
    aboutus_submenu.style.display = 'none';
    howtouse_submenu.style.display = 'none';
    contactus_submenu.style.display = 'none';
    
    DisplayMenu = 0;
}

function openlink_menu(URL, windowFeatures){
   // Set the optional parameter if needed   
   if ( windowFeatures === undefined ) {
      windowFeatures = '_self';
   }
   
   opennew = window.open(URL,windowFeatures);
	
}

function getCheckedValue(Ctrl)
{
	var a = '';
	var f = document.forms[0];
	var e = f.elements[Ctrl.name];

	for (var i=0; i < e.length; i++)	{
		if (e[i].checked)	{
			a = e[i].value;
			break;
		}
	}
	return a;				
}

function ChkMail(txtemail)
{
	var flagChk=false;
	var strMail=txtemail;

	if((strMail.indexOf("@")!=-1)&&(strMail.indexOf(".")!=-1))	{flagChk=true;}
	else{flagChk=false;	}				
	return flagChk;
}		

function ValidateChkRequire(formIdent)
{
    var flagReturn=true;
    var form, elements, i, elm; 
	form = document.getElementById 
	? document.getElementById(formIdent) 
	: document.forms[formIdent]; 
    isCheckEmail = false;	

	if (document.getElementsByTagName)	{
		elements = form.elements;
		for( i=0, elm; elm=elements.item(i++); )	{
			//Loop for get Element of All Control in Form
			
			if ((elm.name).indexOf("requirefield") > -1) {
			    
			    if ((elm.getAttribute('type') == "text")||(elm.getAttribute('type') == "textarea")) {		
					if(elm.value=='')	{
						document.getElementById(elm.name).focus();
						flagReturn=false;
						break;
					}
					
					if (((elm.name).indexOf("email") > -1)&&(elm.value != ""))	{									
			            if(ChkMail(elm.value)==false){
					        isCheckEmail=true;
					        document.getElementById(elm.name).focus();
					        flagReturn=false;
					        break;
				        }
			        }								
				}else if (elm.getAttribute('type') == "radio") {								
				    if(getCheckedValue(elm)==""){
							document.getElementById(elm.id).focus();
							flagReturn=false;
							break;									
					}																	
				} 
			
			}						
		}
	}
	return flagReturn;

}

function ShowAddInquiryComplete()
{
    document.getElementById("tb_inquiry").style.display = 'none';
    document.getElementById("tb_showcomplete").style.display = 'block';
    
    window.setTimeout("ShowDefaultInquiryForm()",5000)
}

function ShowDefaultInquiryForm()
{
    window.location.href = "frameInquiry.aspx"
}

function PlayMultiMedia(file,width,height) {
	var file;
	var r;

	r="<object id='WinMedia' codebase='http://activex.microsoft.com"
	r=r+"/activex/controls/mplayer/en/nsmp2inf.cab#Version=5,1,52,701,902' "
	r=r+"type='application/x-oleobject' height='"+height+"' standby='Loading Microsoft? "
	r=r+"Windows? Media Player components...' width='"+width+"' classid='CLSID:22D6F312"
	r=r+"-B0F6-11D0-94AB-0080C74C7E95' VIEWASTEXT>"
	r=r+"	<param name='FileName' value='"+file+"'>"
	r=r+"	<param name='AutoStart' value='true'>"
	r=r+"	<param name='ShowControls' value='True'>"
	r=r+"	<param name='ShowStatusBar' value='True'>"
	r=r+"	<param name='ShowDisplay' value='False'>"
	r=r+"	<param name='AutoRewind' value='True'>"
	r=r+"	<param name='enableContextMenu' value='True'>"
	r=r+"	<param name='Volume' value='150'>"
	r=r+"</object>"
	
	writetext(r);

	//window.radio.innerHTML=r;
}


		






