///회원약관 동의 체크
function RegNextPage(NextURL){
	if(document.free.agree[0].checked==true){
		location.href= NextURL
	}
	else{
		alert("먼저 회원약관에 동의하세요.");	
		return false;
	}
}
function getHttprequest(URL)
{ 
	// 기본적인 변수 선언 
	var xmlhttp = null;
	// FF일 경우 window.XMLHttpRequest 객체가 존재한다. 
	if(window.XMLHttpRequest) { 
		// FF 로 객체선언 
		xmlhttp = new XMLHttpRequest(); 
	} else { 
		// IE 경우 객체선언 
		xmlhttp = new ActiveXObject("Microsoft.XMLHTTP"); 
	} 

	// GET 모드로 URL 주소의 값을 가져온다 
	// 주의 해야 할점은 무조건 UTF 로 값이 들어옴 
	 xmlhttp.open('GET', URL,false); 

	// 값을 가져 왔을경우 호출할 메소드를 바로 선언 
	xmlhttp.onreadystatechange = function() { 

	// readyState 가 4 고 status 가 200 일 경우 올바르게 가져옴 
		if(xmlhttp.readyState==4 && xmlhttp.status == 200 && xmlhttp.statusText=='OK') { 
			// responseText 에 값을 저장 
		 responseText = xmlhttp.responseText; 
		} 
	} 
	xmlhttp.send(''); 

	 // 가져온 xmlhttp 객체의 responseText 값을 반환 
	return responseText = xmlhttp.responseText; 
} 

///아이디 유효성 체크
var arrBanUserID = new Array("관리자","admin","help","helper","뉴스캔","newscan","NEWSCAN","NEWS캔","뉴스CAN");
function IsUserID(UserID){
	//if( UserID.match(/^0[17][016789][0-9]{3,4}[0-9]{4}$/) == UserID )
	//	return true;
	//else
	//	return false;

	if (UserID.length < 6 || UserID.length > 12)
	{
		alert('아이디는 6자이상 12자 이하입니다.');
		return false;
	}
	if ( UserID.search(/[\W]/) != -1 )
	{
		alert("아이디는 영어/숫자/_ 만 사용할 수 있읍니다.");
		return false;
	}
	// 금지 id 검색 
	for (var i=0;i<arrBanUserID.length;i++)
	{
		if (UserID == arrBanUserID[i])
		{
			alert("금지된 아이디 입니다.");
			return false;
		}
	}
	return true;
}

function IsUserPW(UserPW){
	if (UserPW.length < 6 || UserPW.length > 12)
	{
		alert('비밀번호는 6자이상 12자 이하입니다.');
		return false;
	}
	if ( UserPW.search(/[\W]/) != -1 )
	{
		alert("아이디는 영어/숫자/_ 만 사용할 수 있읍니다.");
		return false;
	}
	return true;
}
///아이디/별명/이메일 중복체크
function idDchk(){
	from = document.free;
	var v=from.id.value;

	if( !IsUserID(v) ){
		from.id.select();
		from.id.focus();
		return;
	}
	
	if( getHttprequest('/lib/_doublecheck.php?qe=id&vl='+v) == 'N' ){
		alert( '입력하신 아이디는 이미 사용중인 아이디 입니다.' );
		from.idcheck.value = 'N';
		from.id.select();
		from.id.focus();
	}else{
		alert( '입력하신 아이디는 사용가능한 아이디 입니다.' );
		from.idcheck.value = 'Y';
	}
}
///별명중복체크
function aliasDchk(){
	from = document.free;
	var v=from.alias.value;
	
	if (v.length == 0){
		alert('별명을 쓰세요');
		from.alias.focus();
		return false;
	}
	
	if( getHttprequest('/lib/_doublecheck.php?qe=alias&vl='+v) == 'N' ){
		alert( '입력하신 별명은 이미 사용중인 별명 입니다.' );
		from.aliascheck.value = 'N';
		from.alias.select();
		from.alias.focus();
	}else{
		alert( '입력하신 별명은 사용가능한 별명 입니다.' );
		from.aliascheck.value = 'Y';
	}
}
///이메일중복체크
function emailDchk(){
	from = document.free;
	var v=from.email.value;

	if (v.length == 0){
		alert('이메일을 쓰세요');
		from.email.focus();
		return false;
	}
	
	if( getHttprequest('/lib/_doublecheck.php?qe=email&vl='+v) == 'N' ){
		alert( '입력하신 이메일은 이미 사용중인 이메일 입니다.' );
		from.emailcheck.value = 'N';
		from.email.select();
		from.email.focus();
	}else{
		alert( '입력하신 이메일은 사용가능한 이메일 입니다.' );
		from.emailcheck.value = 'Y';
	}
}
////숫자만 입력
function isNumber(key){
	if (navigator.appName == 'Netscape')
		keyValue = key.which;
	else
		keyValue = key.keyCode;

	if (keyValue >= 48 && keyValue <= 57)
		return true;
	else
	{
		alert("숫자만 입력가능합니다.");	
		return false;
	}
}
///우편번호 찾기
function Zipopen(chr){
	window.open('/member/zip.html?chr='+chr,'','width=430, height=260, scrollbars=yes, copyhistory=no')
}
////////////////////////////////////
///이메일 체크
function EmailCheck(str){
	var atsign = str.value.indexOf('@');
	var period = str.value.lastIndexOf('.');
	var space  = str.value.indexOf(' ');
	var length = str.value.length - 1;
	if (( atsign < 1 ) || ( period <= atsign + 1 ) || ( period == length ) || ( space  != -1 )) {
		alert ("메일주소의 형식이 잘못되었습니다. 바르게 입력해 주세요.");
		return false;
	}
	return true;
}
////////////////////////////////////
////회원가입
function pmCheck(ct,ty){
 	form=document.free;

	str=form.id;
 	if(str.value==''){alert('아이디를 쓰세요'); str.focus(); return;}
	
	str=form.idcheck;
	if(str.value!='Y'){alert('아이디 중복확인을 하세요.'); return;}
	
	str1=form.passwd1;
	if(str1.value==''){alert('비밀번호를 쓰세요'); str1.focus(); return;}
 
	if(!IsUserPW(str1.value)){str1.focus(); return;}
	
	str2=form.passwd2; 
	if(str2.value==''){alert('비밀번호를 쓰세요'); str2.focus(); return; }
  if(str1.value!=str2.value){ alert('비밀번호가 서로 틀립니다.'); str1.focus(); return;}

	str=form.writer;
 	if(str.value==''){alert('이름을 쓰세요'); str.focus(); return;}
	
	str=form.alias;
 	if(str.value==''){alert('별명을 쓰세요'); str.focus(); return;}
	str=form.aliascheck;
	if(str.value!='Y'){alert('별명 중복확인을 하세요.'); return; }
	
	str=form.job;
 	if(str.value==''){alert('직업을 쓰세요'); str.focus(); return;}

	str=form.email; 
	if(str.value==''){alert('메일주소를 쓰세요'); str.focus(); return;}
	if(!EmailCheck(str)){ str.focus(); return;}

	str=form.emailcheck;
	if(str.value!='Y'){alert('메일 중복확인을 하세요.'); return;}

	str=form.zip1;
	if(str.value==''){alert('우편번호를 선택하세요');	str.focus(); return;}
	str=form.zip2;
	if(str.value==''){alert('우편번호를 선택하세요');	str.focus(); return;}
  str=form.addr1;
 	if(str.value==''){alert('주소를 쓰세요'); str.focus(); return;}
	str=form.addr2;
	if(str.value==''){alert('주소를 쓰세요');	str.focus(); return;}

	str=form.cel1;
 	if(str.value==''){alert('휴대폰번호를 쓰세요'); str.focus(); return;}

	str=form.cel2;
 	if(str.value==''){alert('휴대폰번호를 쓰세요'); str.focus(); return;}
	
	str=form.cel3;
 	if(str.value==''){alert('휴대폰번호를 쓰세요'); str.focus(); return;}

	if(ty=='2'){   //기자회원
		str=form.rpt_career; 
		if(str.value==''){alert('경력사항을 쓰세요'); str.focus(); return;}

		str=form.rpt_url1; 
		if(str.value==''){alert('최근작성기사를 쓰세요'); str.focus(); return;}
		str=form.rpt_url2; 
		if(str.value==''){alert('최근작성기사를 쓰세요'); str.focus(); return;}
		str=form.rpt_url3; 
		if(str.value==''){alert('최근작성기사를 쓰세요'); str.focus(); return;}
		str=form.rpt_url4; 
		if(str.value==''){alert('최근작성기사를 쓰세요'); str.focus(); return;}
		str=form.rpt_url5; 
		if(str.value==''){alert('최근작성기사를 쓰세요'); str.focus(); return;}

		str=form.cate1;
		if(str.value==''){alert('전문분야를 선택하세요'); return;}

		str=form.cate2;
		if(str.value==''){alert('전문분야를 선택하세요'); return;}

		str=form.pid1; if(str.value==''){alert('주민등록번호를 쓰세요'); str.focus(); return;}
		str=form.pid2; if(str.value==''){alert('주민등록번호를 쓰세요'); str.focus(); return;}
		str=form.bank; if(str.value==''){alert('은행명을 쓰세요'); str.focus(); return;}
		str=form.account; if(str.value==''){alert('계좌번호를 쓰세요'); str.focus(); return;}
		str=form.owner; if(str.value==''){alert('예금주를 쓰세요'); str.focus(); return;}
	}

	if(ct=='2'){   //언론사회원
		str=form.company; 
		if(str.value==''){alert('언론사명을 쓰세요'); str.focus(); return;}

		str=form.reg_num; 
		if(str.value==''){alert('정간물등록번호를 쓰세요'); str.focus(); return;}

		str=form.com_num1;
		if(str.value==''){alert('사업자등록번호를 쓰세요'); str.focus(); return;}

		str=form.com_num2;
		if(str.value==''){alert('사업자등록번호를 쓰세요'); str.focus(); return;}
		
		str=form.com_num3;
		if(str.value==''){alert('사업자등록번호를 쓰세요'); str.focus(); return;}
		str=form.com_jong; 
		if(str.value==''){alert('업종을 쓰세요'); str.focus(); return;}

		str=form.com_tae; 
		if(str.value==''){alert('업태를 쓰세요'); str.focus(); return;}
		str=form.cycle; 
		if(str.value==''){alert('발행주기를 선택하세요'); str.focus(); return;}

		str=form.kind; 
		if(str.value==''){alert('종류를 선택하세요'); str.focus(); return;}

		str=form.area; 
		if(str.value==''){alert('지역을 선택세요'); str.focus(); return;}
		str=form.ceo_name; 
		if(str.value==''){alert('대표자이름을 쓰세요'); str.focus(); return;}

		str=form.com_tel1;
		if(str.value==''){alert('회사전화번호를 쓰세요'); str.focus(); return;}
		
		str=form.com_tel2;
		if(str.value==''){alert('회사전화번호를 쓰세요'); str.focus(); return;}
		
		str=form.com_tel3;
		if(str.value==''){ alert('회사전화번호를 쓰세요'); str.focus();	return;}

		str=form.com_zip1;
		if(str.value==''){alert('회사우편번호를 선택하세요');	str.focus(); return;}
		str=form.com_zip2;
		if(str.value==''){alert('회사우편번호를 선택하세요');	str.focus(); return;}
		str=form.com_addr1;
		if(str.value==''){alert('회사주소를 쓰세요'); str.focus(); return;}
		str=form.com_addr2;
		if(str.value==''){alert('회사주소를 쓰세요');	str.focus(); return;}

		str=form.com_email;
		if(str.value==''){alert('회사이메일을 쓰세요');	str.focus(); return;}
		if(!EmailCheck(str)){ str.focus(); return;}

		str=form.com_site;
		if(str.value==''){alert('회사 홈페이지주소를 쓰세요');	str.focus(); return;}
	}
	form.submit();
}
///////////////////////////////////
////회원정보수정
function pmEdit(ct,ty){
 	form=document.free;
	
	str=form.passwd;
	if(str.value==''){alert('비밀번호를 쓰세요'); str.focus(); return;}
 
	str=form.npasswd;
	if(str.value!=''){ if(!IsUserPW(str.value)){ str.focus();	return;} }

	str=form.alias;
 	if(str.value==''){alert('별명을 쓰세요'); str.focus(); return;}
	
	str=form.job;
 	if(str.value==''){alert('직업을 쓰세요'); str.focus(); return;}

	str=form.email; 
	if(str.value==''){alert('메일주소를 쓰세요'); str.focus(); return;}
	if(!EmailCheck(str)){ str.focus(); return;}

	str=form.zip1;
	if(str.value==''){alert('우편번호를 선택하세요');	str.focus(); return;}
	str=form.zip2;
	if(str.value==''){alert('우편번호를 선택하세요');	str.focus(); return;}
  str=form.addr1;
 	if(str.value==''){alert('주소를 쓰세요'); str.focus(); return;}
	str=form.addr2;
	if(str.value==''){alert('주소를 쓰세요');	str.focus(); return;}

	str=form.cel1;
 	if(str.value==''){alert('휴대폰번호를 쓰세요'); str.focus(); return;}

	str=form.cel2;
 	if(str.value==''){alert('휴대폰번호를 쓰세요'); str.focus(); return;}
	
	str=form.cel3;
 	if(str.value==''){alert('휴대폰번호를 쓰세요'); str.focus(); return;}

	if(ty=='2'){   //기자회원
		str=form.rpt_career; 
		if(str.value==''){alert('경력사항을 쓰세요'); str.focus(); return;}
		str=form.rpt_url1; 
		if(str.value==''){alert('최근작성기사를 쓰세요'); str.focus(); return;}
		str=form.rpt_url2; 
		if(str.value==''){alert('최근작성기사를 쓰세요'); str.focus(); return;}
		str=form.rpt_url3; 
		if(str.value==''){alert('최근작성기사를 쓰세요'); str.focus(); return;}
		str=form.rpt_url4; 
		if(str.value==''){alert('최근작성기사를 쓰세요'); str.focus(); return;}
		str=form.rpt_url5; 
		if(str.value==''){alert('최근작성기사를 쓰세요'); str.focus(); return;}

		str=form.cate1;
		str1=form.old_cate1;
		if(str.value=='no'){alert('전문분야를 선택하세요'); return;}
		if(str.value=='' && (str1.value=='0' || str1.value=='')){alert('전문분야를 선택하세요'); return;}

		str=form.cate2;
		str1=form.old_cate2;
		if(str.value=='no'){alert('전문분야를 선택하세요'); return;}
		if(str.value=='' && (str1.value=='0' || str1.value=='')){alert('전문분야를 선택하세요'); return;}
	}

	if(ct=='2'){   //언론사회원
		str=form.com_jong; 
		if(str.value==''){alert('업종을 쓰세요'); str.focus(); return;}

		str=form.com_tae; 
		if(str.value==''){alert('업태를 쓰세요'); str.focus(); return;}
		
		str=form.cycle; 
		if(str.value==''){alert('발행주기를 선택하세요'); str.focus(); return;}

		str=form.kind; 
		if(str.value==''){alert('종류를 선택하세요'); str.focus(); return;}

		str=form.area; 
		if(str.value==''){alert('지역을 선택세요'); str.focus(); return;}
		str=form.ceo_name; 
		if(str.value==''){alert('대표자이름을 쓰세요'); str.focus(); return;}

		str=form.com_tel1;
		if(str.value==''){alert('회사전화번호를 쓰세요'); str.focus(); return;}
		
		str=form.com_tel2;
		if(str.value==''){alert('회사전화번호를 쓰세요'); str.focus(); return;}
		
		str=form.com_tel3;
		if(str.value==''){ alert('회사전화번호를 쓰세요'); str.focus();	return;}

		str=form.com_zip1;
		if(str.value==''){alert('회사우편번호를 선택하세요');	str.focus(); return;}
		str=form.com_zip2;
		if(str.value==''){alert('회사우편번호를 선택하세요');	str.focus(); return;}
		str=form.com_addr1;
		if(str.value==''){alert('회사주소를 쓰세요'); str.focus(); return;}
		str=form.com_addr2;
		if(str.value==''){alert('회사주소를 쓰세요');	str.focus(); return;}

		str=form.com_email;
		if(str.value==''){alert('회사이메일을 쓰세요');	str.focus(); return;}
		if(!EmailCheck(str)){ str.focus(); return;}

		str=form.com_site;
		if(str.value==''){alert('회사 홈페이지주소를 쓰세요');	str.focus(); return;}
	}else{
		//PidCheck2(form);
	
	}
	form.submit();
}
///주민번호 체크
function PidCheck(){
	fm=document.free;
	if( fm.pid1.value == '' ) {
		alert("주민등록번호 앞자리를 입력하세요");
		fm.pid1.focus();
	}else if ( fm.pid1.value.length != 6 ) {
		alert("유효한 주민등록번호가 아닙니다");
		fm.pid1.value='';
		fm.pid1.focus();
	}else if ( fm.pid2.value == '' ) {
		alert("주민등록번호 뒷자리를 입력하세요");
		fm.pid2.focus();
	}else if ( fm.pid2.value.length != 7 ) {
		alert("유효한 주민등록번호가 아닙니다");
		fm.pid2.value='';
		fm.pid2.focus();
	}else if ( fm.pid2.value.charAt(0)!='1' &&
			fm.pid2.value.charAt(0)!='2' &&
			fm.pid2.value.charAt(0)!='3' &&
			fm.pid2.value.charAt(0)!='4' &&
			fm.pid2.value.charAt(0)!='5' &&
			fm.pid2.value.charAt(0)!='6'
		){
		alert("유효한 주민등록번호가 아닙니다");
		fm.pid2.value='';
		fm.pid2.focus();
	}else if( fm.pid2.value.charAt(0)=='1' ||
			fm.pid2.value.charAt(0)=='2' ||
			fm.pid2.value.charAt(0)=='3' ||
			fm.pid2.value.charAt(0)=='4'
			) {
		if ( !checkSumSocno(fm.pid1.value+fm.pid2.value) ) {
			alert("주민등록번호가 유효하지 않습니다. 다시 입력하세요");
			fm.pid1.value='';
			fm.pid2.value='';
			fm.pid1.focus();
			return false;
		}
		else {
			return true;
		}
	} /*else if( fm.pid2.value.charAt(0)=='5' ||
				fm.pid2.value.charAt(0)=='6'
			  ) {
		if ( !checkSumFgnno(fm.pid1.value+fm.pid2.value) ) {
			alert("주민등록번호가 유효하지 않습니다. 다시 입력하세요");
			fm.pid1.value='';
			fm.pid2.value='';
			fm.pid1.focus();
			return false;
		}
		else {
			return true;
		}
	}*/
	else {
		return true;
	}
	return false;
}
/*
///주민번호 체크
function PidCheck2(fm){
	
	if( fm.pid1.value != '' ){
		if ( fm.pid1.value.length != 6 ) {
			alert("유효한 주민등록번호가 아닙니다");
			fm.pid1.value='';
			fm.pid1.focus();
			 return;
		}else if ( fm.pid2.value == '' ) {
			alert("주민등록번호 뒷자리를 입력하세요");
			fm.pid2.focus();
			 return;
		}else if ( fm.pid2.value.length != 7 ) {
			alert("유효한 주민등록번호가 아닙니다");
			fm.pid2.value='';
			fm.pid2.focus();
			 return;
		}else if ( fm.pid2.value.charAt(0)!='1' &&
				fm.pid2.value.charAt(0)!='2' &&
				fm.pid2.value.charAt(0)!='3' &&
				fm.pid2.value.charAt(0)!='4' &&
				fm.pid2.value.charAt(0)!='5' &&
				fm.pid2.value.charAt(0)!='6'
			){
			alert("유효한 주민등록번호가 아닙니다");
			fm.pid2.value='';
			fm.pid2.focus();
			return;
		}else if( fm.pid2.value.charAt(0)=='1' ||
				fm.pid2.value.charAt(0)=='2' ||
				fm.pid2.value.charAt(0)=='3' ||
				fm.pid2.value.charAt(0)=='4'
				) {
			if ( !checkSumSocno(fm.pid1.value+fm.pid2.value) ) {
				alert("주민등록번호가 유효하지 않습니다. 다시 입력하세요");
				fm.pid1.value='';
				fm.pid2.value='';
				fm.pid1.focus();
				return;
			}
			else {
				return false;
			}
		}
		else {
			return false;
		}
		return;
	}
}
*/
