 var NewWindow
 function gene2_windowid(title, imagename, width, height){
    NewWindow = window.open("image.asp?title="+title+"&imagename="+imagename, "", "top=80,left=80,height="+height+",width="+width+",status=no,toolbar=no,menubar=no,scrollbars=no,resizable=no,location=no");
    if (NewWindow.opener==null) NewWindow.opener=self;
}  

function MM_swapImgRestore() { //v3.0
  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;
}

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

function MM_callJS(jsStr) { //v2.0
  return eval(jsStr);
}

function deleterecord() {
   if (!confirm(document.ab.deletemsg.value))
      return;
   document.ab.deleteconfirm.value = "true";
   document.ab.submit();
}

function deletepost(forumid) {
   if (!confirm(document.ab.DeleteConfirmMsg.value))
	return;
   document.ab.deleteforumid.value = forumid;
   document.ab.submit();
}

function deletecustomer() {
   if (!confirm(document.ab.DeleteConfirmMsg.value))
      return;
   document.ab.submit();
}

function recoversize() {
   document.ab.height.value = document.ab.heightoriginal.value;
   document.ab.width.value = document.ab.widthoriginal.value;
}

function adjustheight() {
   if (document.ab.constrain.status)
      document.ab.height.value = Math.round(document.ab.heightoriginal.value * document.ab.width.value / document.ab.widthoriginal.value);
}

function adjustwidth() {
   if (document.ab.constrain.status)
      document.ab.width.value = Math.round(document.ab.widthoriginal.value * document.ab.height.value / document.ab.heightoriginal.value);
}

function setpage(page) {
   document.ab.page.value = page 
   document.ab.submit();
}

function postCheck() {	
   if (document.ab.title.value == "")	{
	alert(document.ab.TitleEmptyMsg.value);
	document.ab.title.focus();
	return false	}
return true;
}

function signInCheck() {	
   if (document.ab.userid.value == "")	{
	alert(document.ab.useridmsg.value);
	document.ab.userid.focus();
	return false	}
   if (document.ab.password.value == "")	{
	alert(document.ab.passwordmsg.value);
	document.ab.password.focus();
	return false	}
return true;
}

function emptyEmailCheck() {	
   if (document.ab.email.value == "")	{
	alert(document.ab.emptyemailmsg.value);
	document.ab.email.focus();
	return false	}
return true;
}

function registerCheck() {	
   if (document.ab.userid.value == "")	{
	alert(document.ab.useridmsg.value);
	document.ab.userid.focus();
	return false	}
   if (document.ab.password.value == "")	{
	alert(document.ab.passwordmsg.value);
	document.ab.password.focus();
	return false	}
   if (document.ab.password.value != document.ab.retypepassword.value)	{
	alert(document.ab.notmatchmsg.value);
	document.ab.password.focus();
	return false	}
   if (document.ab.nickname.value == "")	{
	alert(document.ab.nicknamemsg.value);
	document.ab.nickname.focus();
	return false	}
return true;
}

function registerUpdateCheck() {	
   if (document.ab.userid.value == "")	{
	alert(document.ab.useridmsg.value);
	document.ab.userid.focus();
	return false	}
   if (document.ab.nickname.value == "")	{
	alert(document.ab.nicknamemsg.value);
	document.ab.nickname.focus();
	return false	}
return true;
}

function plsSignIn() {	
   alert(document.ab.signinmsg.value);
}

function plsApply() {	
   alert(document.ab.applymsg.value);
}

function active(primaryid, activestatus) {
   document.ab.primaryid.value = primaryid;
   document.ab.active.value = activestatus;
   document.ab.submit();
}

function activebz(primaryid, activestatus) {
   document.ab.primaryid.value = primaryid;
   document.ab.activefield.value = "ownerid";
   document.ab.active.value = activestatus;
   document.ab.submit();
}

function up(primaryid, sortid) {
   document.ab.primaryid.value = primaryid;
   document.ab.sortid.value = sortid;
   document.ab.sorton.value = "up";
   document.ab.submit();
}

function down(primaryid, sortid) {
   document.ab.primaryid.value = primaryid;
   document.ab.sortid.value = sortid;
   document.ab.sorton.value = "down";
   document.ab.submit();
}

function edit(typename, primaryid) {
   document.ab.primaryid.value = primaryid;
   document.ab.pagestatus.value = "edit";
   document.ab.encoding = "application/x-www-form-urlencoded";
   document.ab.action = typename + "edit.asp";
   document.ab.submit();
}

function changelogo() {
   document.ab.uploadlogo.value = "no";
   document.ab.encoding = "application/x-www-form-urlencoded";
   document.ab.submit();
}

function sorton(sortname) {
   if (document.ab.sortin.value == "0") 
       document.ab.sortin.value = "1";
   else
       document.ab.sortin.value = "0";
   document.ab.sorton.value = sortname;
   document.ab.submit();
}

function discountblock() {
  if(discount2.style.display==""||discount2.style.display=="inline") {
    discount1.innerText=document.ab.advancedsearchmsg.value;
    discount1.style.display="inline";
    discount2.style.display="none";
  }
  else {
    discount1.innerText=document.ab.regularsearchmsg.value;
    discount1.style.display="inline";
    discount2.style.display="inline";
  }
}

function setSubmitValue(value) {
   document.ab.Submit.value = value 
   document.ab.submit();
}
function getmap(w,h,x,address,city,state,zip) {
  args="width="+w+",height="+h+",resizable=yes,scrollbars=yes,status=0,menubar=yes,location=yes";
  u="http://maps.yahoo.com/py/maps.py?BFCat=&Pyt=Tmap&newFL=Use+Address+Below&addr=";
  u=u+escape(address);
  u=u+"&csz="+escape(city+","+state+" "+zip);
  u=u+"&country=us&Get%A0Map=Get+Map";
  remote=window.open(u,"maps",args);
  if (remote != null) {
    if (remote.opener == null)
      remote.opener = self;
  }
  if (x == 1) { return remote; }
}

function getCheckedValue(radioObj) {
	if(!radioObj)
		return "";
	var radioLength = radioObj.length;
	if(radioLength == undefined)
		if(radioObj.checked)
			return radioObj.value;
		else
			return "";
	for(var i = 0; i < radioLength; i++) {
		if(radioObj[i].checked) {
			return radioObj[i].value;
		}
	}
	return "";
}


function definePop(w,h,counter) {
  args="width="+w+",height="+h+",resizable=yes,scrollbars=yes,status=0,menubar=no";
  if (counter==1)
	  u="viewpollpre.asp?pollCategoryId="+escape(document.form10.pollCategoryId.value);
  else
	  u="viewpoll.asp?pollCategoryId="+escape(document.form10.pollCategoryId.value);
  u=u+"&poll="+escape(getCheckedValue(document.form10.poll));
  remote=window.open(u,"poll",args);
  if (remote != null) {
    if (remote.opener == null)
      remote.opener = self;
  }
}

function definePopC(w,h,counter,cform) 
{
  var args="width="+w+",height="+h+",resizable=yes,scrollbars=yes,status=0,menubar=no";
  var pollCategoryIdValue, pollvalue;
  if (cform == 1)
  {
  	pollCategoryIdValue = escape(document.form11.pollCategoryId1.value);
	pollvalue = escape(getCheckedValue(document.form11.poll));
  }
  else 
  	if (cform == 2)
	{
	  	pollCategoryIdValue = escape(document.form12.pollCategoryId2.value);
		pollvalue = escape(getCheckedValue(document.form12.poll));
	}
	else
	{
	  	pollCategoryIdValue = escape(document.form13.pollCategoryId3.value);
		pollvalue = escape(getCheckedValue(document.form13.poll));
	}
  if (counter==1)
	  u="viewpollpre.asp?pollCategoryId="+pollCategoryIdValue;
  else
	  u="viewpoll.asp?pollCategoryId="+pollCategoryIdValue;
  u=u+"&poll="+pollvalue;
  remote=window.open(u,"poll",args);
  if (remote != null) {
    if (remote.opener == null)
      remote.opener = self;
  }
}
