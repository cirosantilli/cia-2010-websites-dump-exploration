/*---------------------------------------------------------------------------------------------
                                      JAVASCRIPT CODE                                          
  ---------------------------------------------------------------------------------------------
	function name						| description				| use process
  ---------------------------------------------------------------------------------------------
	checkMotion()	                  	| 약관 동의 검사         			| 회원가입
	memberCheck()						| 주민등록번호로 중복 가입 검사	| 회원가입
	findId()							| ID 중복 검사				| 회원가입
	findNickname()						| 필명 중복 검사				| 회원가입·정보수정
	findAddress()						| 주소 검색					| 회원가입·정보수정
	memberSubmit()						| 회원가입 입력 항목 검사			| 회원가입
	checkNum()							| 주민번호 유효성 검사			| 회원가입·정보수정
	memberModSubmit()					| 회원 정보수정 입력 항목 검사		| 정보수정
	bbsWriteSubmit()					| 게시물 등록 검사				| 게시판
	articlePrint()						| 인쇄창 오픈					| 기사인쇄
  	pollSubmit()						| 투표항목체크					| 투표항목체크
	pollReplySubmit()					| 투표리플입력					| 투표리플입력
	ISCookie()							| 쿠키가 있는지 확인			| 쿠키가 있는지 확인
	DateCheck()							| 해당날짜확인					| 해당날짜확인  	
  ---------------------------------------------------------------------------------------------*/



/*---------------------------------------------------------------------------------------------
@ 함수 이름: checkAgree()
@ 함수 설명: 변경된 개인정보취급방침 적용을 위한 동의 체크여부를 확인한다.
 - 이용약관에 동의
 - 수집하는 개인정보 항목에 동의
 - 개인정보의 수집 및 이용목적에 동의
 - 개인정보의 보유 및 이용기간에 동의
@ 작성자: 박예진
@ 작성일 : 2008-05-20
  ---------------------------------------------------------------------------------------------*/
function checkAgree() {
	var form = document.memberRegInfo;

	if( document.getElementById("check1").checked &&
		document.getElementById("check2").checked &&
		document.getElementById("check3").checked &&
		document.getElementById("check4").checked
	) {
		//return;
		form.submit();
	}
	else
	{
		alert("이용약관과 개인정보취급방침 대한 안내를 모두 동의해 주세요.");
		return;
	}
}




/*
* 컴폴더 등 개인정보취급동의
* 작성자 : 박예진 (2008-10-29)
*/
function checkAgreeSingle() {
	var form = document.agreeCheck;
	form.submit();

	/*
	if( document.getElementById("agreeCheck").checked ) {
		form.submit();
	}
	else
	{
		alert("개인정보보호를 위한 이용자 동의사항을 읽고 동의해 주세요.");
		return;
	}
	*/
}



// 약관 동의 검사
function checkMotion() {
	var form = document.memberRegInfo;

	if( form.motion.checked == true ) {
		form.submit();		
	} else {
		alert('약관에 동의 하셔야 회원에 가입 하실수 있습니다.');
		return;
	}
}


// 주민등록번호로 중복 가입 검사
function memberCheck() {
	var form = document.memberRegInfo;
	var flag = true;
	
	var user_name = form.user_name.value;
	var jcode1 = form.jcode1.value;
	var jcode2 = form.jcode2.value;
	
	if( !user_name || !jcode1 || !jcode2 ){
		alert( '정보를 바르게 입력해 주세요.' );
		flag = false;
		return;
	}
	
	if( flag ){
		window.open( '/member/memberCheck.html?user_name=' + user_name + '&jcode1=' + jcode1 + '&jcode2=' + jcode2, 'memberCheck', 'width=310, height=168, scrollbars=no' );	
	}	
}


// ID 중복 검사
function findId(){
	var form = document.memberRegForm;
	var flag = 0;
	
	var user_id = form.user_id.value;
	
	if(!user_id){
		alert('정보를 바르게 입력해 주세요.');
		flag=1;
		return;
	}
		
	if(flag == 0) {
		window.open('/member/findId.html?user_id='+user_id, 'findid', 'width=310,height=168,scrollbars=no');
	}
}


// 필명 중복 검사
function findNickname(){
	var form = document.memberRegForm;
	var flag = 0;
	
	var nickname = form.nickname.value;
	
	if(!nickname){
		alert('정보를 바르게 입력해 주세요.');
		flag=1;
		return;
	}
		
	if(flag == 0) {
		window.open('/member/findNickname.html?nickname='+nickname, 'findNickname', 'width=310,height=168,scrollbars=no');
	}
}


// 주소 검색
function findAddress() {
	window.open('/member/findAddress.html', 'findAddress', 'width=467,height=300,scrollbars=yes');
}


// 회원가입 항목 검사
function memberSubmit(){
	var form = document.memberRegForm;
	var flag = 0;

	var j1 = form.jcode1.value;
	var j2 = form.jcode2.value;
	
	if(!form.user_name.value){
		alert("성명을 바르게 입력하세요.");
        form.user_name.focus();
        flag=1;       
		return;      
	}
	         
	if(!form.jcode1.value){
		alert('주민등록번호를 바르게 입력해 주세요.');
		form.jcode1.focus();
		flag=1;
		return;
	} else if(!form.jcode2.value) {
		alert('주민등록번호를 바르게 입력해 주세요.');
		form.jcode2.focus();
		flag=1;
		return;
	} else {
		isNum1 = checkNum(j1);
		isNum2 = checkNum(j2);

		if(!isNum1 || !isNum2){
			alert('주민등록번호는 숫자만 가능합니다.');
			form.jcode1.focus();
			flag=1;
			return;
		} else {
			if(j1.length != 6){
				alert('주민등록번호의 자리수가 틀립니다.');
				form.jcode1.focus();
				flag=1;
				return;
			} else if(j2.length != 7){
				alert('주민등록번호의 자리수가 틀립니다.');
				form.jcode2.focus();
				flag=1;
				return;
			}
		}

	   	var a1=j1.substring(0,1)
	   	var a2=j1.substring(1,2)
	   	var a3=j1.substring(2,3)
	   	var a4=j1.substring(3,4)
	   	var a5=j1.substring(4,5)
	   	var a6=j1.substring(5,6)

		var check_digit=a1*2+a2*3+a3*4+a4*5+a5*6+a6*7

	   	var b1=j2.substring(0,1)
	   	var b2=j2.substring(1,2)
	   	var b3=j2.substring(2,3)
	   	var b4=j2.substring(3,4)
	   	var b5=j2.substring(4,5)
	   	var b6=j2.substring(5,6)
	   	var b7=j2.substring(6,7)

	   	var check_digit=check_digit+b1*8+b2*9+b3*2+b4*3+b5*4+b6*5

	   	check_digit = check_digit%11
	   	check_digit = 11 - check_digit
	   	check_digit = check_digit%10

	   	if (check_digit != b7){
			alert('주민등록번호를 바르게 입력해 주세요.');
			form.jcode1.focus();
			flag=1;
			return;
	   	}
	}                  	
	
    if(!form.user_id.value){
		alert("아이디를 바르게 입력하세요.");
		form.user_id.focus();
    	flag=1;
		return;            	
	}else if(!form.nickname.value){
    	alert("필명을 바르게 입력하세요.");
        form.nickname.focus();
        flag=1;      
		return;
	}else if(!form.passwd1.value){
    	alert("비밀번호를 바르게 입력하세요.");
        form.passwd1.focus();
        flag=1;      
		return;            	
	}else if(!form.passwd2.value){
       	alert("비밀번호를 바르게 입력하세요.");
      	form.passwd2.focus();
       	flag=1;            
		return;            	
	}else if(form.passwd1.value != form.passwd2.value){
     	alert("비밀번호가 일치하지 않습니다.");
      	form.passwd1.focus();
       	flag=1;         
		return;            	
  	}else if(form.passwd_hint.value == "NOTSET"){
     	alert("질문을 선택해 주세요.");
       	form.passwd_hint.focus();
      	flag=1;          
		return;            	
  	}else if(!form.passwd_response.value){
     	alert("질문의 답을 바르게 입력하세요.");
      	form.passwd_response.focus();
      	flag=1;         
		return;       		   
 	}else if(!form.email.value){
        alert("이메일을 바르게 입력하세요.");
    	form.email.focus();
      	flag=1;
		return;
	} 
	
//	var hanmail = form.email.value.replace('@hanmail.net', '');
//	hanmail = hanmail.replace('@daum.net', '');
//	if(form.email.value != hanmail) {
//      	alert("본 홈페이지에서는 hanmail.net 이나 daum.net 의 메일 서버로 메일 발송이 되지 않습니다. 회원가입시 hanmail.net 이나 daum.net의 메일을 사용하지 말고 다른 메일을 사용해 주시기 바랍니다.");
//      	form.email.focus();
//      	flag=1;
//		return;             		
//	}
	
	if(!form.addcode1.value){
      	alert("우편번호를 바르게 입력하세요.");
      	form.addcode1.focus();
      	flag=1;
		return;             	
	}else if(!form.addcode2.value){
      	alert("우편번호를 바르게 입력하세요.");
       	form.addcode2.focus();
       	flag=1;        
		return;             	
	}else if(!form.address1.value){
      	alert("주소를 바르게 입력하세요.");
    	form.address1.focus();
    	flag=1;
		return;        
	}else if(!form.address2.value){
     	alert("나머지 주소를 바르게 입력하세요.");
       	form.address2.focus();
       	flag=1;
		return;      
 	}else if(!form.tel2.value){
     	alert("연락처를 바르게 입력하세요.");
       	form.tel2.focus();
       	flag=1;
		return;      
	}else if(!form.tel3.value){
       	alert("연락처를 바르게 입력하세요.");
       	form.tel3.focus();
      	flag=1;
		return;      		
	}else if(form.job.value == "NOTSET"){
      	alert("직종을 바르게 입력하세요.");
       	form.job.focus();
       	flag=1;
		return;          		
	}  
         
	if(flag == 0){
    	form.submit();
	}
         
  	return;
}


// 주민등록 번호 검사
function checkNum(tocheck) {
	var isnum = true;
    if (( tocheck ==null ) || ( tocheck == "" )) {
		isnum = false;
        return isnum;
    }

    for (var j= 0 ; j< tocheck.length; j++ ) {
        if ( ( tocheck.substring(j,j+1) != "0" ) &&
             ( tocheck.substring(j,j+1) != "1" ) &&
             ( tocheck.substring(j,j+1) != "2" ) &&
             ( tocheck.substring(j,j+1) != "3" ) &&
             ( tocheck.substring(j,j+1) != "4" ) &&
             ( tocheck.substring(j,j+1) != "5" ) &&
             ( tocheck.substring(j,j+1) != "6" ) &&
             ( tocheck.substring(j,j+1) != "7" ) &&
             ( tocheck.substring(j,j+1) != "8" ) &&
             ( tocheck.substring(j,j+1) != "9" ) ) {
             isnum = false;
        }
    }
    return isnum;
}


// 회원 정보수정 항목 검사
function memberModSubmit(){
	var form = document.memberRegForm;
	var flag = 0;

	if(!form.nickname.value){
    	alert("필명을 바르게 입력하세요.");
        form.nickname.focus();
        flag=1;      
		return;
	}else if(!form.passwd1.value){
    	alert("비밀번호를 바르게 입력하세요.");
        form.passwd1.focus();
        flag=1;      
		return;            	
	}else if(!form.passwd2.value){
       	alert("비밀번호를 바르게 입력하세요.");
      	form.passwd2.focus();
       	flag=1;            
		return;            	
	}else if(form.passwd1.value != form.passwd2.value){
     	alert("비밀번호가 일치하지 않습니다.");
      	form.passwd1.focus();
       	flag=1;         
		return;            	
  	}else if(form.passwd_hint.value == "NOTSET"){
     	alert("질문을 선택해 주세요.");
       	form.passwd_hint.focus();
      	flag=1;          
		return;            	
  	}else if(!form.passwd_response.value){
     	alert("질문의 답을 바르게 입력하세요.");
      	form.passwd_response.focus();
      	flag=1;         
		return;       		   
 	}else if(!form.email.value){
        alert("이메일을 바르게 입력하세요.");
    	form.email.focus();
      	flag=1;
		return;
	} 
	
//	var hanmail = form.email.value.replace('@hanmail.net', '');
//	hanmail = hanmail.replace('@daum.net', '');
//	if(form.email.value != hanmail) {
//      	alert("본 홈페이지에서는 hanmail.net 이나 daum.net 의 메일 서버로 메일 발송이 되지 않습니다. 회원가입시 hanmail.net 이나 daum.net의 메일을 사용하지 말고 다른 메일을 사용해 주시기 바랍니다.");
//      	form.email.focus();
//      	flag=1;
//		return;             		
//	}
	
	if(!form.addcode1.value){
      	alert("우편번호를 바르게 입력하세요.");
      	form.addcode1.focus();
      	flag=1;
		return;             	
	}else if(!form.addcode2.value){
      	alert("우편번호를 바르게 입력하세요.");
       	form.addcode2.focus();
       	flag=1;        
		return;             	
	}else if(!form.address1.value){
      	alert("주소를 바르게 입력하세요.");
    	form.address1.focus();
    	flag=1;
		return;        
	}else if(!form.address2.value){
     	alert("나머지 주소를 바르게 입력하세요.");
       	form.address2.focus();
       	flag=1;
		return;      
 	}else if(!form.tel2.value){
     	alert("연락처를 바르게 입력하세요.");
       	form.tel2.focus();
       	flag=1;
		return;      
	}else if(!form.tel3.value){
       	alert("연락처를 바르게 입력하세요.");
       	form.tel3.focus();
      	flag=1;
		return;      		
	}else if(form.job.value == "NOTSET"){
      	alert("직종을 바르게 입력하세요.");
       	form.job.focus();
       	flag=1;
		return;          		
	}  
         
	if(flag == 0){
    	form.submit();
	}
         
  	return;
}


// 게시물 등록 검사
function bbsWriteSubmit( form )
{
	var flag = 0;	
	
	if( !form.name.value ) {
      	alert("이름을 바르게 입력해 주세요.");
      	form.name.focus();
      	flag=1;
		return;   	          	
	} else if( !form.title.value ) {
      	alert("제목을 바르게 입력해 주세요.");
      	form.title.focus();
      	flag=1;
		return;  
	/*} else if( !form.content.value ) {
      	alert("내용을 바르게 입력해 주세요.");
      	form.content.focus();
      	flag=1;
		return;  */
	} else if( !form.password.value ) {
      	alert("비밀번호를 바르게 입력해 주세요.");
      	form.password.focus();
      	flag=1;
		return;  				 	          	
	}

	if(flag == 0){
    	form.submit();
	}
         
  	return;	
}


// 앨범 등록 검사
function bbsAlbumWriteSubmit( form )
{
	var flag = 0;	
	
	if( !form.name.value ) {
      	alert("이름을 바르게 입력해 주세요.");
      	form.name.focus();
      	flag=1;
		return;   	          	
	} else if( !form.title.value ) {
      	alert("제목을 바르게 입력해 주세요.");
      	form.title.focus();
      	flag=1;
		return;  
  	}else if( !form.uploadFile1.value && form.mode.value != "modify") {
		alert("파일을 바르게 선택하세요.");
   		form.uploadFile1.focus();
      	flag=1;  
      	return;
	} else if( !form.content.value ) {
      	alert("내용을 바르게 입력해 주세요.");
      	form.content.focus();
      	flag=1;
		return;  
	} else if( !form.password.value ) {
      	alert("비밀번호를 바르게 입력해 주세요.");
      	form.password.focus();
      	flag=1;
		return;  				 	          	
	}

	if(flag == 0){
    	form.submit();
	}
         
  	return;	
}


// 기사 댓글 등록폼 검사
function articleReplySubmit(form)
{
	var flag = 0;	
	
    if(!form.name.value){
		alert("이름을 바르게 입력하세요.");
		form.name.focus();
    	flag=1;
		return;    
	}else if(!form.password.value){
    	alert("비밀번호를 바르게 입력하세요.");
        form.password.focus();
        flag=1;      
		return;		        	
	}else if(!form.email.value){
    	alert("이메일을 바르게 입력하세요.");
        form.email.focus();
        flag=1;      
		return;
	}else if(!form.title.value){
    	alert("제목을 바르게 입력하세요.");
        form.title.focus();
        flag=1;      
		return;            	
	}else if(!form.content.value){
       	alert("내용을 바르게 입력하세요.");
      	form.content.focus();
       	flag=1;            
		return;            	
	}
	         
	if(flag == 0){
    	form.submit();
	}
         
  	return;
}


/*
*	인쇄창 오픈
*/
function articlePrint( idxno )
{
	window.open('http://www.tongilnews.com/news/articlePrint.html?idxno='+idxno, 'articlePrint', 'width=660,height=500,scrollbars=yes');
}


/*
*	메일보내기창 오픈
*/
function articleMail( idxno )
{
	window.open('http://www.tongilnews.com/news/articleMail.html?idxno='+idxno, 'articleMail', 'width=660,height=500,scrollbars=yes');
}


/*
*	오류신고창 오픈
*/
function articleErr( idxno )
{
	window.open('http://www.tongilnews.com/news/articleErr.html?idxno='+idxno, 'articleErr', 'width=660,height=500,scrollbars=yes');
}


/*
*	댓글신고창 오픈
*/
function articleSingo( idxno )
{
	window.open('http://www.tongilnews.com/news/articleSingo.html?idxno='+idxno, 'articleSingo', 'width=660,height=500,scrollbars=yes');
}



/*
* 기사등록 검사
*/
function newsWriteFormSubmit( form ) 
{
	var flag = 0;
	
	
	if( !form.serial_number.value ) {
      	alert("호수를 바르게 입력하세요.");
      	form.serial_number.focus();
      	flag=1;
		return;             	
	} else if( !form.page.value ) {
      	alert("면정보를 바르게 입력하세요.");
      	form.page.focus();
      	flag=1;
		return;
	} else if( !form.sectionCode.value ) {
      	alert("섹션을 바르게 입력하세요.");
      	form.sectionCode.focus();
      	flag=1;
		return;   
	} else if( !form.user_name.value ) {
      	alert("필자를 바르게 입력하세요.");
      	form.user_name.focus();
      	flag=1;
		return;   
	} else if( !form.user_email.value ) {
      	alert("이메일을 바르게 입력하세요.");
      	form.user_email.focus();
      	flag=1;
		return;   				          	
	} else if( !form.title.value ) {
      	alert("제목을 바르게 입력하세요.");
      	form.title.focus();
      	flag=1;
		return; 			
	}

	if(flag == 0){
    	form.submit();
	}
         
  	return;	
}



// 사진등록 검사
function photoWriteFormSubmit( form ) 
{
	var flag = 0;
	
	
	if( form.mode.value != "modify" && !form.uploadFile1.value ) {
      	alert("이미지를 바르게 입력하세요.");
      	form.uploadFile1.focus();
      	flag=1;
		return;             	
	}

	if(flag == 0){
    	form.submit();
	}
         
  	return;	
}


var Init, OptValue = 100, GrayScaleValue = 0, InverseValue = 0, ComValue;

/*
// 편집기에 사진 삽입
function autoInsertImg(img, content, tbwidth, imgalign, imgname, idxno) 
{
	var inHtml = "<table width=\""+tbwidth+"\" cellpadding=\"0\" cellspacing=\"0\" align=\""+imgalign+"\" border=\"0\"><tr><td width=\"10\">&nbsp;</td><td align=\"center\"><img src=\"/news/"+img+"\" border=\"1\"></td><td width=\"10\">&nbsp;</td></tr><tr><td colspan=\"3\" style='padding: 10px 10px 10px 10px'><font color=\"#000000\">"+content+"</font></td></tr></table>";	
	parent.InsertHTML( inHtml );	// 편집창에 삽입

	invert(imgname);				// 썸네일 사진 역상 처리	
	
	if(document.all) {
		parent.document.photoinvert.form.idxno.value = idxno;
		parent.document.photoinvert.form.submit();
	} else {
		var iframeObject =  parent.document.getElementById("photoinvert"); 
  		iframeObject.contentDocument.form.idxno.value = idxno;
	  	iframeObject.contentDocument.form.submit();
	}	
}
*/
// 편집기에 사진 삽입
function autoInsertImg(img, content, tbwidth, imgalign, imgname, idxno) 
{
	var inHtml = "<table width=\""+tbwidth+"\" cellpadding=\"0\" cellspacing=\"0\" align=\""+imgalign+"\" border=\"0\"><tr><td width=\"10\">&nbsp;</td><td align=\"center\"><img src=\"/news/"+img+"\" border=\"1\"></td><td width=\"10\">&nbsp;</td></tr><tr><td colspan=\"3\" style='padding: 10px 10px 10px 10px' id=\"font_imgdown\"><font color=\"#306F7F\">"+content+"</font></td></tr></table>";	
	parent.InsertHTML( inHtml );	// 편집창에 삽입

	invert(imgname);				// 썸네일 사진 역상 처리	
	
	if(document.all) {
		parent.document.photoinvert.form.idxno.value = idxno;
		parent.document.photoinvert.form.submit();
	} else {
		var iframeObject =  parent.document.getElementById("photoinvert"); 
  		iframeObject.contentDocument.form.idxno.value = idxno;
	  	iframeObject.contentDocument.form.submit();
	}	
}

// 본문에 삽입한 경우 필터효과 처리
function invert( img ) 
{
	var temp_img = document.getElementById(img); 
	
	if(document.all) {
		temp_img.style.filter = action();
		//temp_img.style.borderColor = "red";
	} else {
		temp_img.style.borderColor = "red";
	}
}


// 역상
function action() 
{
	ComValue = 'alpha(opacity=100, style=3, finishopacity=' + OptValue +') '	;
	ComValue += ('Invert');
	return ComValue;
}


// rolling("div태그 id", 배너1개높이, 딜레이, 1칸이동속도, 0);
function rolling(div_id, banner_height, banner_delay, banner_speed, this_height) {
    var div_tag = document.getElementById(div_id);
    var a_tag, i;
    
    this_height ++;
    if(this_height < banner_height) {
        div_tag.style.top = -this_height;
        setTimeout("rolling('" + div_id + "', " + banner_height + ", " + banner_delay + ", " + banner_speed + ", " + this_height + ");", banner_speed);
    } else {
        a_tag = div_tag.getElementsByTagName("A");
        div_tag.appendChild(a_tag[0]);
        div_tag.style.top = 0;
        setTimeout("rolling('" + div_id + "', " + banner_height + ", " + banner_delay + ", " + banner_speed + ", 0);", banner_delay);
    }

    return true;
}


function findMyInfoId()
{
	var form = document.findId;
	var flag = 0;
	
	var user_name = form.user_name.value;
	var jcode1 = form.jcode1.value;
	var jcode2 = form.jcode2.value;
	
	if(!user_name) {
		alert('정보를 바르게 입력해 주세요.');
		form.user_name.focus();
		flag=1;
		return;
	} else if(!jcode1) {
		alert('정보를 바르게 입력해 주세요.');
		form.jcode1.focus();
		flag=1;
		return;	
	} else if(!jcode2) {
		alert('정보를 바르게 입력해 주세요.');
		form.jcode2.focus();
		flag=1;
		return;
	}
		
	if(flag == 0) {
		window.open('/member/findMyInfoId.html?user_name='+user_name+'&jcode1='+jcode1+'&jcode2='+jcode2, 'findMyInfoId', 'width=370,height=140,scrollbars=no');
	}
}



function findMyInfoPw()
{
	var form = document.findPw;
	var flag = 0;		
	
	if(!form.user_id.value) {
		alert('정보를 바르게 입력해 주세요.');
		form.user_id.focus();
		flag=1;
		return;
	} else if(!form.user_name.value) {
		alert('정보를 바르게 입력해 주세요.');
		form.user_name.focus();
		flag=1;
		return;
	} else if(!form.jcode1.value) {
		alert('정보를 바르게 입력해 주세요.');
		form.jcode1.focus();
		flag=1;
		return;	
	} else if(!form.jcode2.value) {
		alert('정보를 바르게 입력해 주세요.');
		form.jcode2.focus();
		flag=1;
		return;
	}
		
	if(flag == 0){
    	form.submit();
	}
         
  	return;	
}



function findMyInfoPwHint()
{
	var form = document.findPw;
	var flag = 0;
	
	var user_id = form.user_id.value;
	var user_name = form.user_name.value;
	var email = form.email.value;
	var jcode1 = form.jcode1.value;
	var jcode2 = form.jcode2.value;
	var passwd_response = form.passwd_response.value;
	
	if(!form.user_id.value) {
		alert('정보를 바르게 입력해 주세요.');
		flag=1;
		return false;
	} else if(!form.user_name.value) {
		alert('정보를 바르게 입력해 주세요.');
		flag=1;
		return false;
	} else if(!form.jcode1.value) {
		alert('정보를 바르게 입력해 주세요.');
		flag=1;
		return false;	
	} else if(!form.jcode2.value) {
		alert('정보를 바르게 입력해 주세요.');
		flag=1;
		return false;
	} else if(!form.passwd_response.value) {
		alert('정보를 바르게 입력해 주세요.');
		form.passwd_response.focus();
		flag=1;
		return false;
	}
		
	if(flag == 0) {
		window.open('/member/findMyInfoPwHint.html?user_id='+user_id+'&user_name='+user_name+'&email='+email+'&jcode1='+jcode1+'&jcode2='+jcode2+'&passwd_response='+passwd_response, 'findMyInfoPwHint', 'width=370,height=140,scrollbars=no');
	}
	
	return false;
}


// 댓글과 투표 동시 등록시 체크
function pollReplySubmit(form) {
	
	// 일단 종료일부터 체크해서 지난설문이면 메세지를 띄운다 - 시작
	DateCheck();
	// 일단 종료일부터 체크해서 지난설문이면 메세지를 띄운다 - 시작
	
	var flag = 0;	
	
    if(!form.name.value){
		alert("이름을 바르게 입력하세요.");
		form.name.focus();
    	flag=1;
		return;
	}else if(!form.password.value){
    	alert("비밀번호를 바르게 입력하세요.");
        form.password.focus();
        flag=1;
		return;
	}else if(!form.email.value){
    	alert("이메일을 바르게 입력하세요.");
        form.email.focus();
        flag=1;
		return;
	}else if(!form.title.value){
    	alert("제목을 바르게 입력하세요.");
        form.title.focus();
        flag=1;
		return;
	}else if(!form.content.value){
       	alert("내용을 바르게 입력하세요.");
      	form.content.focus();
       	flag=1;
		return;
	}
	
	// 투표항목체크
	var gr_checked = 0; 
	for(i=0; i<form.answer.length; i++) {
		if(form.answer[i].checked==true) {
			gr_checked=1;
			break;
		}
	}

	// 투표 할건지 댓글만쓸건지를 결정해~
	if(flag == 0) {
		if(form.ans_type.value=="A" && gr_checked==0) {						// 찬반타입인데 찬반이 없으면 메세지
			alert("찬성/반대 의견구분을 체크해주세요.");
			return;
		} else if(form.ans_type.value=="A" && gr_checked!=0) {				// 찬반타입인데 찬반을 선택했으면 메세지
			if(confirm("투표와 의견등록을 함께 하시겠습니까?")==true) {				// 투표도 하고 의견등록도 하고~
				form.reply_mode.value="N";
				form.submit();
			} else {
				form.reply_mode.value="Y";
				form.submit();
			}
		} else if(form.ans_type.value=="Q" && gr_checked==0) {				// 설문타입인데 찬반이 없으면 메세지
			if(confirm("투표를 하지 않고 의견등록만 하시겠습니까?")==true) {		// 투표를 안한다고 했을때
				form.reply_mode.value="Y";
				form.submit();
			} else {
				return;
			}
		} else {
			/*
			form.reply_mode.value="N";
			form.submit();
			*/
			var getCookie = document.cookie; 
			if(getCookie.indexOf("VOTE"+form.idxno.value) != -1) {		// 요건 쿠키가 있다는 뜻
				form.reply_mode.value="A";
				form.submit();
			} else {
				form.reply_mode.value="N";
				form.submit();
			}
		}
	}
  	return;
}


//쿠키가 있는지 체크
function ISCookie() {
	var getCookie = document.cookie; 
	if(getCookie.indexOf("VOTE"+form.idxno.value) != -1) {		// 요건 쿠키가 있다는 뜻
		alert("오늘은 이미 설문에 참여하셨습니다.");
		//return false;
	}
}


function DateCheck() {
	var form=document.voteForm;
	
	var end_date=form.end_date.value;	// 종료일

	// 오늘 날짜를 구합니다.
	var now=new Date();

	var Y=now.getYear(); //년
	var M=now.getMonth()+1; //월
	var D=now.getDate(); //일
	
	// 월이 한자리면 0을 붙여준다
	if(M <= 9) Mon="0"+M;
	else Mon=M;
	// 일이 한자리면 0을 붙여준다
	if(D <= 9) Day="0"+D;
	else Day=D;

	//Cutdate=end_date.split("-");
	//eval()

	var today=Y +"-"+ Mon +"-"+ Day

	if(end_date.value != "N") {
		if(end_date < today) {
			alert("투표가 종료되었습니다.");
			return;
		}
	}	
}


// 투표만 할 때 항목 체크
//기본은 쿠키 체크하고
function pollSubmit() {

	// 일단 종료일부터 체크해서 지난설문이면 메세지를 띄운다 - 시작
	DateCheck();
	// 일단 종료일부터 체크해서 지난설문이면 메세지를 띄운다 - 시작

	var form=document.voteForm;
	/*
	// 회원제인데 로그인을 안했어
	if(form.poll_permi.value=="M" && !form.user_id.value) {
		alert("회원전용 설문입니다. 로그인 해주세요.");
		return false;
	}
	
	// 쿠키로 막을때
	var getCookie = document.cookie; 
	if(getCookie.indexOf("VOTE"+form.idxno.value) != -1) {		// 요건 쿠키가 있다는 뜻
		alert("오늘은 이미 설문에 참여하셨습니다.");
		return false;
	}

	//아이피로 막을때
	*/


	// 항목 선택했는지 체크
	var gr_checked = 0; 

	for(i=0; i<form.answer.length; i++) {
		if(form.answer[i].checked==true) {
			gr_checked=1;
			break;
		}
	}
	
	if(gr_checked==0) {
		alert("투표할 항목을 선택해주세요.");
		return false;
	} else {
		form.reply_mode.value="A";
	}
}

