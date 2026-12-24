/* 
***** 메뉴뎁스를 담는 변수 *****
hn : depth1
sn : depth2
cn : depth3
tn : depth4
statsName : 메뉴별 접속/통계를 위한 메뉴명
*/
var lineMapStr = "",currentPath = "",statsPath="";
var hn="0",sn="0",cn="0",tn="0",globalId="0",flaFarm="0";

function mnav() { // 메뉴초기화
	try {
		var Depth = arguments.length;	// mnav(인자,인자,인자) 인자갯수
		var DepthName = new Array("hn","sn","cn","tn");
		for(var i=0; i<Depth; i++) {
			if(i==0) hn = arguments[i];
			if(i==1) sn = arguments[i];
			if(i==2) cn = arguments[i];
			if(i==3) tn = arguments[i];
			globalId = (i==0) ? arguments[i] : globalId + "_" + arguments[i];
			flaFarm = (i==0) ? DepthName[i] + "=" + arguments[i] : flaFarm + "&" + DepthName[i] + "=" + arguments[i];
		}
//		type = (sn=="0") ? 'transparent' : 'none' ;
//		Flash('TnavCon','/inc/fla/mnav.swf?'+flaFarm,'980','100','#ffffff',type);		
	} catch(e) {}
}

function setString(node) {	// 바로가기 만들기
	var spStr = "" , last="";
	try {
		var url  = eval(node + "[0]");	// global_url.js 에 있는 배열에서 첫번째 링크주소를 가져옴. (u1_2[0] -> 이값이 만들어서 eval 처리함
		var name = eval(node + "[1]");	// global_url.js 에 있는 배열에서 두번째 제목을 가져옴.
		var target = eval(node + "[2]");	// global_url.js 에 있는 배열에서 3번째 타겟제목을 가져옴.
		url = url.replace(/\'/gi,"&#039;");
		url = url.replace(/\"/gi,"&quot;");
		url = url.replace(/\</gi,"&lt;");
		url = url.replace(/\>/gi,"&gt;");
		url = url.replace(/\>/gi,"&gt;");
	} catch(e) {
		document.write("해당메뉴가 없습니다 : " + node);
	}
	
	var tmp = "";
	var nodeId  = node;
	var spStr = " > ";	
	if(node.lastIndexOf('_') != -1) {
		setString(node.substring(0,node.lastIndexOf('_')));	// 재귀호출
	} else {
		lineMapStr += "<img src='../../image/home_icon.gif' /><a href='" + eval("u0[0]") + "'>HOME</a>" + spStr;	// home 바로가기
		//lineMapStr += "<a href='" + eval("u0[0]") + "'><img src='/image/ico_home.gif' />" + eval("u0[1]") + "</a>" + spStr;	// home 바로가기
		//lineMapStr += "<a href='" + eval("u0[0]") + "'>" + eval("u0[1]") + "</a>" + spStr;	// home 바로가기
		statsPath += "홈" + " > ";	// 메뉴별 웹로그분석을 위한 변수
	}	

	if(currentPath != nodeId) {
		if (url != "") lineMapStr += "<a href='" + url + "' target='" + target + "'>" + name + "</a>" + spStr;
		else lineMapStr += name + spStr;
		statsPath += name + " > ";	// 메뉴별 웹로그분석을 위한 변수
	} else {
//		if (url != "") lineMapStr += "<a href='" + url + "'><strong>" + name + "</strong></a>";
//		else lineMapStr += name;
		lineMapStr += name;
		statsPath += name;	// 메뉴별 웹로그분석을 위한 변수
	}
}

function getFlashNode(node) {	// 플래시에서 이 함수 실행
	var link = eval("u" + node + "[0]");	// global_url.js 에 있는 배열에서 첫번째 URL을 가져옴.
	var target = eval("u" + node + "[2]");	// global_url.js 에 있는 배열에서 세번째 URL을 가져옴.

	if(target == "_blank" || target == "_new") {	// 새창 또는 팝업창
		window.open(link);
	} else {	// 본창
		location.href = link;
	}

	return false;
}

function number_format(numstr) {
  var numstr = String(numstr);
  var re0 = /(\d+)(\d{3})($|\..*)/;
  if (re0.test(numstr))
    return numstr.replace(
      re0,
      function(str,p1,p2,p3) { return number_format(p1) + "," + p2 + p3; }
    );
  else
    return numstr;
}





function link() { //모든링크(플래쉬포함)
	var node = "";
	var depth = arguments.length;
	try {
		if(depth==0) return;

		else if(depth==1) node = arguments[0];
		else if(depth==2) node = arguments[0]+"_"+arguments[1];
		else if(depth==3) node = arguments[0]+"_"+arguments[1]+"_"+arguments[2];
		else if(depth==4) node = arguments[0]+"_"+arguments[1]+"_"+arguments[2]+"_"+arguments[3];
		else if(depth==5) node = arguments[0]+"_"+arguments[1]+"_"+arguments[2]+"_"+arguments[3]+"_"+arguments[4];

		var url = eval("u" + node + "[0]");	// global_url.js 에 있는 배열에서 첫번째 URL을 가져옴.
		var target = eval("u" + node + "[2]");	// global_url.js 에 있는 배열에서 세번째 URL을 가져옴.
		
		if(url == "") {
			alert("준비중입니다.");
		} else {
			if(target == "_blank" || target == "_new") {	// 새창 또는 팝업창
				window.open(url);
			} else {	// 본창
				location.href = url;
			}
		}
		return;
	} catch(e) {

	}
}

function link_param() { //모든링크(플래쉬포함)
	var node = "";
	var param = "";
	var depth = arguments.length;
	try {
		param = arguments[0];

		if(depth==0) return;

		else if(depth==1) param = arguments[0];
		else if(depth==2) node = arguments[1];
		else if(depth==3) node = arguments[1]+"_"+arguments[2];
		else if(depth==4) node = arguments[1]+"_"+arguments[2]+"_"+arguments[3];
		else if(depth==5) node = arguments[1]+"_"+arguments[2]+"_"+arguments[3]+"_"+arguments[4];

		var url = eval("u" + node + "[0]");	// global_url.js 에 있는 배열에서 첫번째 URL을 가져옴.
		var target = eval("u" + node + "[2]");	// global_url.js 에 있는 배열에서 세번째 URL을 가져옴.

		if(url == "") {
			alert("준비중입니다.");
		} else {
			if(target == "_blank" || target == "_new") {	// 새창 또는 팝업창
				window.open(url + "?" + param);
			} else {	// 본창
				location.href = url + "?" + param;
			}
		}
		return;
	} catch(e) {

	}
}



function path() { // 바로가기 표시
	try {
		index = 0;
		currentPath = "u" + globalId;	// u1_2_3 이렇게 값을 넘김
		setString("u" + globalId);
		document.write(lineMapStr);
	} catch(e){
		document.write("예외처리 발생 : " +  e);
	}
}

function getTitle(_cssPath) {	// 서브페이지에서 사용하는 타이틀 이미지
	document.write ('<img src="/' + _cssPath + '/image/title/title_'+sn+'_'+cn+'.gif" />');
}


function getSubTitle(_nPath) {	// 서브페이지에서 사용하는 타이틀 이미지
	var pageTitle = eval("u" + globalId + "[1]");	// global_url.js 에 있는 배열에서 두번째 제목을 가져옴.
	document.write ('<img src="/' + _nPath + '../../image/tit_' + globalId + '.gif" alt="' + pageTitle + '"  />');
}

function subVisual(_nPath) {
//	var pageTitle = eval("u" + globalId + "[1]");	// global_url.js 에 있는 배열에서 두번째 제목을 가져옴.
//	document.write ('<img src="/' + _nPath + '/image/sub_visual_' + globalId + '.gif" alt="' + pageTitle + '" width="980" height="267" />');

	flashWrite('/common/top-'+hn+'.swf',698,150,'','#ffffff','transparent');
}

function onClickEve() { 
	if(document.layers) {
		document.captureEvents(Event.MOUSEDOWN);
		document.onmousedown = hideLayer;
	} else if(document.all) {	// msie
		document.onmouseup = hideLayer; 
	}
}

// 6.0 에서 플리커현상(flicker prevent, 이미지가 깜빡이는 현상) 제거 //
try {
	document.execCommand('BackgroundImageCache', false, true);
} catch(e) {}

function flashWrite(url,w,h,id,bg,win){

	// 플래시 코드 정의
	var flashStr=
	"<object classid='clsid:d27cdb6e-ae6d-11cf-96b8-444553540000' codebase='http://fpdownload.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=8,0,0,0' width='"+w+"' height='"+h+"' id='"+id+"' align='middle'>"+
	"<param name='movie' value='"+url+"' />"+
	"<param name='wmode' value='"+win+"' />"+
	"<param name='menu' value='false' />"+
	"<param name='quality' value='high' />"+
	"<param name='bgcolor' value='"+bg+"' />"+
	"<param name='scale' value='noscale' />"+
	"<embed src='"+url+"' wmode='"+win+"' menu='false' quality='high' bgcolor='"+bg+"' width='"+w+"' height='"+h+"' name='"+id+"' align='middle' type='application/x-shockwave-flash' pluginspage='http://www.macromedia.com/go/getflashplayer' />"+
	"</object>";
	// 플래시 코드 출력
	document.write(flashStr);

}

// onload 이벤트 함수 //
function addLoadEvent(func) {
	var oldonload = window.onload;
	if(typeof window.onload != 'function') {
		window.onload = func;
	} else {
		window.onload = function () {
			oldonload();
			func();
		}
	}
}

// 소문자영문과 숫자만 받기 //
function valiCheckField2(obj) {
	var str = obj.value;
	var valid = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_"
	var rtnVal = "Y";
	var tmp;

	for (var i=0; i<str.length; i++) {
		tmp = "" + str.substring(i, i+1);
		if (valid.indexOf(tmp) == "-1") rtnVal = "N";
	}

	if (rtnVal == "N") {
		alert("소문자 영문과 숫자만 입력할 수 있습니다");
		obj.value = "";
		obj.focus();
		return false;
	} else {
		return true;
	}
}

// 소문자영문과 숫자만 받기 //
function valiCheckField(obj) {
	var str = obj.value;
	var valid = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
	var rtnVal = "Y";
	var tmp;

	for (var i=0; i<str.length; i++) {
		tmp = "" + str.substring(i, i+1);
		if (valid.indexOf(tmp) == "-1") rtnVal = "N";
	}

	if (rtnVal == "N") {
		alert("소문자 영문과 숫자만 입력할 수 있습니다");
		obj.value = "";
		obj.focus();
		return false;
	} else {
		return true;
	}
}

/// 양쪽 공백없애기 ///
function trim(strSource) {
	re = /^\s+|\s+$/g;
	return strSource.replace(re, '');
}

// 좌측공백없애기 //
function ltrim (strSource) {
	re = /^\s+/g;
	return strSource.replace(re, '');
}

// 우측공백없애기 //
function rtrim (strSource) {
	re = /\s+$/g;
	return strSource.replace(re, '');
}

// 래디오버튼 체크유무 //
function IsRadioRtnMsg(obj,msg) {
	if(obj) {
		var result = "N";
		for(var i=0; i<obj.length; i++) {
			if(obj[i].checked) result = "Y";
		}

		if(result == "Y") {	// 체크가 되어있다면
			return false;
		} else {	// 체크가 안되어 있다면
			alert(msg + " 선택해주세요.");
			return true;
		}
	} else {
		return true;
	}
}

// 빈 아이템을 확인하고 오류메시지 //
function IsEmptyRtnMsg(obj,msg) {
	if(obj) {
//		var toCheck = obj.getAttribute("value");	 // 객체의 value값을 취득
		var toCheck = obj.value;
		var chkStr = toCheck.toString();	// 값을 문자열로 변환

		chkStr = trim(chkStr);	// 공백제거

		if (chkStr =="" || chkStr == null) {
			obj.style.backgroundColor = "#FFFFCC";
			alert(msg + " 넣어주세요.");
			obj.focus();

			return true;
		} else {
			obj.style.backgroundColor = "#FFFFFF";
			return false;
		}
	} else {
		return true;
	}
}

// 쿠키 굽는 함수 //
function setCookie(name,value,expiredays) { 
	var todayDate = new Date(); 
    todayDate.setDate(todayDate.getDate() + expiredays); 
    document.cookie = name + "=" + escape( value ) + "; path=/; expires=" + todayDate.toGMTString() + ";" 
}

// 쿠키 얻어오는 함수
function getCookie(name) { 
	var nameOfCookie = name + "="; 
    var x = 0; 
    while ( x <= document.cookie.length ) 
    { 
		var y = (x+nameOfCookie.length); 
        if ( document.cookie.substring( x, y ) == nameOfCookie )
		{ 
			if ( (endOfCookie=document.cookie.indexOf( ";", y )) == -1 ) 
				endOfCookie = document.cookie.length; 
                return unescape( document.cookie.substring( y, endOfCookie ) ); 
		} 
        x = document.cookie.indexOf( " ", x ) + 1; 
        if ( x == 0 ) 
			break; 
	} 
    return; 
}

// 비어 있는지를  확인
function IsEmpty(toCheck) {
	var chkstr = toCheck + "";
	var is_Space = true;
	if ((chkstr =="")||(chkstr == null)) {
		return true;
	}
	for (j=0; is_Space && (j<chkstr.length); j++)	{
		if (chkstr.substring(j,j+1) != "")
			is_Space = false;
	}
    return ( is_Space );
}

//숫자인지 확인
function IsInteger(st)
{
    if (!IsEmpty(st)){
       for (j=0; j<st.length; j++){
         if (((st.substring(j, j+1) < "0") || (st.substring(j, j+1) > "9")))
	     return false;
       }
    } else {
       return false ;
    }
    return true ;
}

// 새창띄우기 //
function newOpen(url,name,mwidth,mheight,top,left,resizable,scrollbars,status,position,msg) {
	// 창 화면가운데로 띄우기 //
	if(position=="CENTER") {
		top = (window.screen.availHeight - mheight) / 2;
		left = (window.screen.availWidth - mwidth) / 2;
		if (top < 0) Top = 0;
		if (left < 0) Left = 0;
	}
		
	if(msg.length > 0) {
		alert(msg);
		eval('window.open(url,name,"top='+top+'px,left='+left+'px,width='+mwidth+'px,height='+mheight+'px,resizable='+resizable+',scrollbars='+scrollbars+',status='+status+'")');
	} else {
		eval('window.open(url,name,"top='+top+'px,left='+left+'px,width='+mwidth+'px,height='+mheight+'px,resizable='+resizable+',scrollbars='+scrollbars+',status='+status+'")');
	}
}
// 새창띄우기 //

// 금액에 "," 표시하기 함수
function Comma(number) {
	number = CommaRemove(number);
	number = '' + number;

	if (number.length > 3) 
	{
		var mod = number.length % 3;
		var output = (mod > 0 ? (number.substring(0,mod)) : '');
		for (i=0 ; i < Math.floor(number.length / 3); i++) 
		{
			if ((mod == 0) && (i == 0)) output += number.substring(mod+ 3 * i, mod + 3 * i + 3);
			else output+= ',' + number.substring(mod + 3 * i, mod + 3 * i + 3);
		}
		return (output);
	}
	else return number;
}

// 금액에 "," 제거하는 함수
function CommaRemove(number) {
	number = number.replace(/,/g,""); // "," 을 제거
	return number;
}

function numOnly(obj,isCash) { 
    //사용예 : <input type="text" name="text" onKeyUp="javascript:numOnly(this,true);"> 
    //세자리 콤마 사용시 true , 숫자만 입력 시 false 

    var returnValue = ""; 
    for (var i = 0; i < obj.value.length; i++){ 
        if (obj.value.charAt(i) >= "0" && obj.value.charAt(i) <= "9")
		{ 
            returnValue += obj.value.charAt(i); 
        }
		else
		{ 
            returnValue += ""; 
        } 
    } 

    if (isCash)
	{ 
        obj.value = Comma(returnValue); 
        return; 
    } 
    obj.focus(); 
    obj.value = returnValue; 
} 

// 문자,숫자 갯수 체크
function isEngNum(str) {
	var numCount = 0;
	var strCount = 0;
    for (var i=0; i<str.length; i++) {
		if (str.charAt(i) >= "0" && str.charAt(i) <= "9") numCount++;
		else strCount++;
	} 

	if(numCount == 0) {
		alert("비밀번호는 영문 + 숫자 조합으로 넣어주세요.");
		return false;
	} else if(strCount == 0) {
		alert("비밀번호는 영문 + 숫자 조합으로 넣어주세요.");
		return false;
	} else {
		return true;
	}
}

// 숫자만 입력을 체크
function isPassnumChk(str) {
	var numCount = 0;
	var strCount = 0;
    for (var i=0; i<str.length; i++) {
		if (str.charAt(i) >= "0" && str.charAt(i) <= "9") numCount++;
		else strCount++;
	} 

	if(strCount != 0) {
		alert("비밀번호는 숫자로만 입력 해 주세요.");
		return false;
	} else {
		return true;
	}
}

// abcuplaod input 박스로 업로드 //
function abcInputFile(attachType,attachNum) {
	newOpen('/common/abcUpload/fileUpload.asp?attachType=' + attachType + '&attachNum=' + attachNum + '&objType=INPUT','fileUpload','440','180','0','0','0','0','0','CENTER','');
}

// abcuplaod select 박스로 업로드 //
function abcSelectFile(frmObj,attachType,objType) {
	var attachCount = frmObj.attachedFileList.length;	// 현재첨부한 파일갯수
	var limitCount = frmObj.attachFileTotal.value;	// 첨부가능한 파일첨부갯수
	attachCount--;	// 한줄을 뺀다.
	if(parseInt(attachCount) >= parseInt(limitCount)) {	// 첨부가능한 횟수를 초과했는지 체크
		alert(limitCount + "개 이상 첨부하실수 없습니다."); 
		return false;
	} else {
		newOpen('/common/abcUpload/fileUpload.asp?attachType=' + attachType + '&objType=' + objType,'fileUpload','440','180','0','0','0','0','0','CENTER','');
	}
}

// dextuplaod input 박스로 업로드 //
function dextInputFile(attachType,attachNum) {
	newOpen('/common/dextUpload/fileUpload.asp?attachType=' + attachType + '&attachNum=' + attachNum + '&objType=INPUT','fileUpload','440','180','0','0','0','0','0','CENTER','');
}

// dextuplaod select 박스로 업로드 //
function dextSelectFile(frmObj,attachType,objType) {
	var attachCount = frmObj.attachedFileList.length;	// 현재첨부한 파일갯수
	var limitCount = frmObj.attachFileTotal.value;	// 첨부가능한 파일첨부갯수
	attachCount--;	// 한줄을 뺀다.
	if(parseInt(attachCount) >= parseInt(limitCount)) {	// 첨부가능한 횟수를 초과했는지 체크
		alert(limitCount + "개 이상 첨부하실수 없습니다."); 
		return false;
	} else {
		newOpen('/common/dextUpload/fileUpload.asp?attachType=' + attachType + '&objType=' + objType,'fileUpload','440','180','0','0','0','0','0','CENTER','');
	}
}

// remove 업로드
function inputRemoveFile(attachNum) {
	var attachStats = document.getElementById("attachStats"+attachNum);
	var txtObj = document.getElementById("attachFile"+attachNum);
	var btnObj = document.getElementById("btnRemoveFile"+attachNum);
	
	if(IsEmpty(txtObj.getAttribute("value").toString())) {
		alert("첨부하신 파일이 없습니다.");
		return false;
	} else {
		if(attachStats && txtObj && btnObj) {
			if(attachStats.getAttribute("value") == "N") {	// 현재상태 N:첨부파일사용상태에서 클릭을 했다는건 첨부파일을 삭제하겠다는 애기
				txtObj.style.color = "#FF0000";
				txtObj.style.textDecoration = "line-through";
				attachStats.value = "Y";
//				btnObj.src="/common/admin/btn/btn_fileCancel.gif";
			} else {
				txtObj.style.color = "#000000";
				txtObj.style.textDecoration = "none";
				attachStats.value = "N";
//				btnObj.src="/common/admin/btn/btn_fileDelete.gif";
			}
		}
	}
}

// 멀티 파일업로드삭제 //
function selectRemoveFile(frmObj,attachType) {
	if (attachType == "FILE") {
		var selObj = frmObj.attachedFileList;
		var selNum = frmObj.attachedFileList.selectedIndex;
	} else if(attachType == "IMG") {
		var selObj = frmObj.attachedImgList;
		var selNum = frmObj.attachedImgList.selectedIndex;
	}

	if(selNum <= 0) {
		alert("삭제하실 파일을 선택해 주세요.");
		return false;
	} else {
		removeOption(selObj,selNum);
	}
}

// 글등록,수정시 첨부파일 '|^|' 를 구분자로 해서 히든필드로 넘김 //
function getAttachFile() {
	var oriAttachFile = document.getElementById("oriAttachFile");
	var newAttachFile = document.getElementById("newAttachFile");
	var attachedFileList = document.getElementById("attachedFileList");
	var oriFile = "";
	var newFile = "";
	
	if(oriAttachFile && newAttachFile && attachedFileList) {
		for(var i=0; i<attachedFileList.length; i++) {
			if(attachedFileList[i].value != "") {
				oriFile += attachedFileList[i].text + "|^|";
				newFile += attachedFileList[i].value + "|^^|";
			}
		}
		oriFile = oriFile.substr(0,oriFile.length-3);
		newFile = newFile.substr(0,newFile.length-4);
		oriAttachFile.value = oriFile;
		newAttachFile.value = newFile;
	}
}

/* 
ext 에서 지정한 확장자를 가진 파일만 업로드 가능하게 체크 하는 함수 
첫번째 인자 : 파일명
두번째 인자 : 업로드 가능한 확장자
*/
function chkFileExt(fileName,ext) {
	if(fileName.length > 0 && ext.length > 0) {
		var lastIndex = fileName.lastIndexOf(".");

		if(lastIndex < 0) {
			alert("확장자가 없는 파일은 업로드 할 수 없습니다.");
			return true;
		} else {

			var chkFlag = "N";				
			var fileExt = fileName.substring(lastIndex+1);
			fileExt = fileExt.toLowerCase();	// 소문자로 변환			
			for(var i=0; i<ext.length; i++) {
				if(fileExt == ext[i]) chkFlag = "Y";
			}

			if(chkFlag == "N") {
//				alert("확장자가 'xls' 인 엑셀파일만 업로드 가능합니다.");
				alert("선택하신 파일은 업로드 할수 없습니다.");
				return true;
			} else {
				return false;
			}
		}

	} else {
		alert("확장자가 없는 파일은 업로드 할 수 없습니다.");
		return false;
	}
}

/*
ext에서 지정한 확장자를 가진 파일은 업로드 불가
*/
function chkFileExtNot(fileName,ext) {
	if(fileName.length > 0 && ext.length > 0) {
		var lastIndex = fileName.lastIndexOf(".");

		if(lastIndex < 0) {
			alert("확장자가 없는 파일은 업로드 할 수 없습니다.");
			return true;
		} else {
			var chkFlag = "Y";
			var fileExt = fileName.substring(lastIndex+1);
			fileExt = fileExt.toLowerCase();	// 소문자로 변환			
			for(var i=0; i<ext.length; i++) {
				if(fileExt == ext[i]) chkFlag = "N";
			}

			if(chkFlag == "N") {
//				alert("확장자가 'xls' 인 엑셀파일만 업로드 가능합니다.");
				alert("선택하신 파일은 업로드 할수 없습니다.");
				return true;
			} else {
				return false;
			}
		}

	} else {
		alert("확장자가 없는 파일은 업로드 할 수 없습니다.");
		return false;
	}
}

function isMSIE() {	// 현재 브라우저가 MSIE 이라면 true 리턴
	var useragent = navigator.userAgent;
	var pos = useragent.indexOf('MSIE');
	if (pos > -1) return true;
	else return false;
}

// 셀렉트박스에서 옵션추가 //
function addOption(selObj,val,txt,cLoc) {
	if(selObj) {
		if(cLoc == "parent") var opt = document.createElement("OPTION");
		else var opt = opener.document.createElement('OPTION');
		opt.value = val;
		opt.text = txt;

		if(isMSIE()) selObj.add(opt);
		else selObj.appendChild(opt);
		return true;
	} else {
		return false;
	}
}

// 셀렉트박스에서 옵션지우기 //
function removeOption(selObj,selNum) {
	if(selObj) {
		selObj.remove(selNum);
		return true;
	} else {
		alert("셀렉트객체가 선택되지 않았습니다.");
		return false;
	}
}

// 셀렉트박스의 모든 항목지우기 //
function removeAllOption(selObj) {
	if(selObj) {
		for(var i=0; i<selObj.options.length; i++) {
			selObj.options[i] = null;
		}
	}
}

// 수동링크 다운로드 //
function download(fn,fp) {
	location.href="/common/include/download.asp?fn=" + fn + "&fp=" + fp;
}

// 메인 input 클릭안되는 안된는점 해결 //
function IDFocus() {
	document.loginForm.ID.focus();
}
function PWFocus() {
	document.loginForm.PASS.focus();
}
function LoginFocus() {
	document.CheckForm.LOGIN.focus();
}


// 셀렉트 박스 메뉴 점프
function MM_jumpMenu(targ,selObj,restore,url){ //v3.0
  eval(targ+".location='"+ url +selObj.options[selObj.selectedIndex].value+"'");
  if (restore) selObj.selectedIndex=0;
}
// 롤오버 //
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

// 조합수정팝업 //
function Winopen(url){
 win = window.open(url,"win","width=720,height=500,toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=yes,resizable=yes,top=0,left=0")
}

 // 결과수정팝업 //
function Editopen(){
 win = window.open("../analysis/edit_pop.html","win","width=700,height=500,toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=no,top=0,left=0")
}

 //가운데로 새창 띄우기
var win= null;
function Open_Win(mypage,myname,w,h,scroll){
  var winl = (screen.width-w)/2;
  var wint = (screen.height-h)/2;
  var settings  ='height='+h+',';
      settings +='width='+w+',';
      settings +='top='+wint+',';
      settings +='left='+winl+',';
      settings +='scrollbars='+scroll+',';
      settings +='resizable=no';
  win=window.open(mypage,myname,settings);
}

//로그인 안했을시 로그인페이지로 이동
function loginMsg(msg,ret){
		if(confirm("  "+msg+"을 이용하시려면 로그인이 필요합니다.      \n\n  로그인을 하시겠습니까?  ")){
			location.href="/member/login.php?goURL="+ret;
		}else{
			return;
		}
}


// 특정부분 인쇄  table div   id="DaeRewPrint"   onclick="printdaerew();"
var initBody
function beforePrint(){
 initBody = document.body.innerHTML;
 document.body.innerHTML = DaeRewPrint.innerHTML;
}
function afterPrint(){
 document.body.innerHTML = initBody;
}
function printdaerew(){
 window.print();
}
window.onbeforeprint = beforePrint;
window.onafterprint = afterPrint;
