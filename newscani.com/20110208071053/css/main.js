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
////////////////////////////////// 네비게이션 스크립트
function Menu_imgHide(t){
	x = eval("topMenuImage"+t)
	sr = '/img/main/topmenu0'+t+'.gif';
	x.src= sr;
}

function Menu_imgview(t){
	topMenuImage1.src= '/img/main/topmenu01.gif';
	topMenuImage2.src= '/img/main/topmenu02.gif';
	topMenuImage3.src= '/img/main/topmenu03.gif';
	topMenuImage4.src= '/img/main/topmenu04.gif';
	topMenuImage5.src= '/img/main/topmenu05.gif';
	topMenuImage6.src= '/img/main/topmenu06.gif';

	x = eval("topMenuImage"+t)
	sr = '/img/main/topmenu0'+t+'_over.gif';
	x.src= sr;
}

function showAreaMenuLayer(x){
	lay = eval(x);
	lay.style.visibility ="visible";
}

function hideAreaMenuLayer(x){
	lay = eval(x);
	lay.style.visibility ="hidden";
}

function mainmenu_layerview(x){
	mainmenu_layer1.style.display ="none";
	mainmenu_layer2.style.display ="none";
	mainmenu_layer3.style.display ="none";
	mainmenu_layer4.style.display ="none";
	mainmenu_layer5.style.display ="none";
	mainmenu_layer6.style.display ="none";

	for(i=1;i<=5;i++){
	lay = eval("mainmenu_layer"+i);
		if(i == x){
		lay.style.display ="block";		
		}else{
		lay.style.display ="none";		
		}
	}
}

function mypagemenu_layerview(x){
	mypagemenu_layer1.style.display ="none";
	mypagemenu_layer2.style.display ="none";
	mypagemenu_layer3.style.display ="none";
	mypagemenu_layer4.style.display ="none";
	mypagemenu_layer5.style.display ="none";
	mypagemenu_layer6.style.display ="none";

	for(i=1;i<=6;i++){
	lay = eval("mypagemenu_layer"+i);
		if(i == x){
		lay.style.display ="block";		
		}else{
		lay.style.display ="none";		
		}
	}
}
////////////////////////////////// 네비게이션 스크립트 끝
/////////////////////////////////////////////
//새창뜨기
function MM_openBrWindow(theURL,winName,features) { //v2.0
  window.open(theURL,winName,features);
}
///가운데 검색
function Center_Search(){
 str=document.centersearch.q.value;
 if(str==''){
	 alert('검색어를 쓰세요');
		document.centersearch.q.focus();
	 return false;
 }
 document.centersearch.submit();
}
///다음페이지로 이동
function NextPage(NextURL,message){
	if(message){
		if(confirm(message)==1){
			location.href= NextURL;
		}
	}	
	else{location.href= NextURL;}
}
///입력시 자동으로 탭이동(주민번호 등)
var isNN = (navigator.appName.indexOf("Netscape")!=-1);

function autoTab(input,len, e) {
  var keyCode = (isNN) ? e.which : e.keyCode; 
  var filter = (isNN) ? [0,8,9] : [0,8,9,16,17,18,37,38,39,40,46];
  if(input.value.length >= len && !containsElement(filter,keyCode)) {
  input.value = input.value.slice(0, len);
  input.form[(getIndex(input)+1) % input.form.length].focus();
}

function containsElement(arr, ele) {
  var found = false, index = 0;
  while(!found && index < arr.length)
  if(arr[index] == ele)
  found = true;
  else
  index++;
  return found;
}

function getIndex(input) {
  var index = -1, i = 0, found = false;
  while (i < input.form.length && index == -1)
  if (input.form[i] == input)index = i;
  else i++;
  return index;
  }
return true;
}

///로그아웃
function logout(code){
	if(code){window.location.href = "/html/login.chk.php?md=lout&linkurl=/"+code;}
	else{window.location.href = "/html/login.chk.php?md=lout";}
}

///아이프레임 높이 자동
function resize_frame(obj){  
 var obj_document = obj.contentWindow.document; 
 if(obj_document.height){
  obj.style.height = obj_document.height;
  obj.style.width = obj_document.width; 
 } else {
  obj.style.height = obj_document.body.scrollHeight;
  obj.style.width = obj_document.body.scrollWidth; 
 }
}

//////////////////////////////////
///이미지 사이즈 줄이기
function fit_imgx(orgImgc, maxWidth) {
	if (document.all)
	{
	var orgWidth, orgHeight, newWidth, newHeight;
	newImgc = new Image();    newImgc.src = orgImgc.src;
    orgWidth = newImgc.width; orgHeight = newImgc.height;

	if (orgWidth > maxWidth) { newWidth = maxWidth; newHeight = orgHeight * (maxWidth/orgWidth); } 
	else { newWidth = orgWidth; newHeight = orgHeight; }

	orgImgc.onload = null;    orgImgc.src = newImgc.src;
	orgImgc.width = newWidth; orgImgc.height = newHeight;
	}
}
function fit_imgy(orgImgc, maxHeight) {
		if (document.all)
	{
	var orgWidth, orgHeight, newWidth, newHeight;
	
	newImgc = new Image();    newImgc.src = orgImgc.src;
    orgWidth = newImgc.width; orgHeight = newImgc.height;

	if (orgHeight > maxHeight) { newWidth = orgWidth * (maxHeight/orgHeight); newHeight = maxHeight; } 
	else { newWidth = orgWidth; newHeight = orgHeight; }

	orgImgc.onload = null;    orgImgc.src = newImgc.src;
	orgImgc.width = newWidth; orgImgc.height = newHeight;
	}
}
/////////메뉴탭5/////////////////
function menuTab(id, img1, img2, img3, img4, img5, id1, v1, v2, v3, v4, v5)
{
	document.getElementById(id1+'1').style.display = v1;
	document.getElementById(id1+'2').style.display = v2;
	document.getElementById(id1+'3').style.display = v3;
	document.getElementById(id1+'4').style.display = v4;
	document.getElementById(id1+'5').style.display = v5;
	
	document.getElementById(id+'1').src = img1;
	document.getElementById(id+'2').src = img2;
	document.getElementById(id+'3').src = img3;
	document.getElementById(id+'4').src = img4;
	document.getElementById(id+'5').src = img5;
}
/////////메뉴탭2/////////////////
function bestTab(id, no1, no2, id1, no11, no22)
{
	document.getElementById(id1+'1').style.display = no11;
	document.getElementById(id1+'2').style.display = no22;
	
	document.getElementById(id+'1').src = no1;
	document.getElementById(id+'2').src = no2;
}
/////////메뉴탭3/////////////////
function menuTab3(id, no1, no2, no3, id1, no11, no22, no33)
{
	document.getElementById(id1+'1').style.display = no11;
	document.getElementById(id1+'2').style.display = no22;
	document.getElementById(id1+'3').style.display = no33;
	
	document.getElementById(id+'1').src = no1;
	document.getElementById(id+'2').src = no2;
	document.getElementById(id+'3').src = no3;
}
/////////메뉴탭9/////////////////
function menuTab9(id, img1, img2, img3, img4, img5, img6, img7, img8, img9, id1, v1, v2, v3, v4, v5, v6, v7, v8, v9)
{
	document.getElementById(id1+'1').style.display = v1;
	document.getElementById(id1+'2').style.display = v2;
	document.getElementById(id1+'3').style.display = v3;
	document.getElementById(id1+'4').style.display = v4;
	document.getElementById(id1+'5').style.display = v5;
	document.getElementById(id1+'6').style.display = v6;
	document.getElementById(id1+'7').style.display = v7;
	document.getElementById(id1+'8').style.display = v8;
	document.getElementById(id1+'9').style.display = v9;
	
	document.getElementById(id+'1').src = img1;
	document.getElementById(id+'2').src = img2;
	document.getElementById(id+'3').src = img3;
	document.getElementById(id+'4').src = img4;
	document.getElementById(id+'5').src = img5;
	document.getElementById(id+'6').src = img6;
	document.getElementById(id+'7').src = img7;
	document.getElementById(id+'8').src = img8;
	document.getElementById(id+'9').src = img9;
}

///기사보기페이지(팝업창 이동함수)
function NewsViewPOP(mege){
	MM_openBrWindow('/news/view3.html?'+mege,'','titlebar=no, toolbar=no, status=yes,Internet Explorer 7.location=no,width=990,height=670');
}

///동영상보기페이지(팝업창 이동함수)
function DongViewPOP(mege){
	MM_openBrWindow('/dong/view.html?'+mege,'','titlebar=no, toolbar=no, status=yes,Internet Explorer 7.location=no,width=990,height=670');
}

///기사보기페이지에서 부모창으로 이동
function NewsViewLink(url){
	opener.location.href=url; 
	window.close();
}
