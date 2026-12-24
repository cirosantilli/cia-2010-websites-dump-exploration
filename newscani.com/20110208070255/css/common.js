////필명, 글쓴이 입력시 특정문자 제외
function chr_filter(s){
	if ((s == "NEWSCAN" || s == "newscan" || s == "뉴스캔" || s == "관리자" || s == "운영자" || s == "편집자")) {
		return false;
	} else {
		return true;
	}
}
////제목, 글쓴이에 금지단어 체크
function chr_Check(str) {
	var wordList = /(야동|무삭제|최대규모|19금|좆|씨팔|씹팔|씨발|무제한||씹할|비아그라|viagra|카지노|야마토|물뽕|블랙잭|씨알리스|시알리스|대포통장|한성기획|포커게임)/gi;
	var subValue = str;
	if (wordList.test(subValue)) {
 		alert("욕설 또는 금지된 단어가 포함되어 있습니다."); 
		return false;
	}else{
		return true;
	}
}
///////////////////////////////
///게시판,토론방
function free_write(mode){
 form=document.free; 
 str=form.sbj;
 if(str.value==''){ alert('제목을 쓰세요'); str.focus(); return; }
 str=form.writer;
 if(str.value==''){ alert('이름을 쓰세요'); str.focus(); return; }
 if(str.value!=''){
   st=chr_filter(str.value);
	 if (st==false) {
		alert("제한된 이름입니다. 다른 이름을 입력해 주세요."); str.value=''; str.focus(); return;}
 }
 str=form.passwd;
 if(str.value==''){ alert('비밀번호를 쓰세요'); str.focus(); return; }
 str=form.descr;
 if(str.value==''){ alert('내용을 쓰세요'); str.focus(); return; }

 if(mode=='elect'){
		form.realauth.value = 'Y';
	}
 form.submit();
}
////////////////////////////
// 글 삭제
function free_del(){
	form=document.free; 
	str=form.passwd;
	if(str.value==''){ alert('비밀번호를 쓰세요'); str.focus(); return; }
	form.submit();
}
//////////////////////////
///게시판댓글
function re_check(mode){
	form=document.reform;
	str=form.writer;
	if(str.value==''){ alert('필명을 쓰세요'); str.focus(); return; }
	
	if(str.value!=''){
		st=chr_filter(str.value);
		if (st==false) {
			alert("제한된 필명입니다. 다른 필명을 입력해 주세요.");
			str.value='';
			str.focus();
			return
		}
 }
 str=form.passwd;
 if(str.value==''){ alert('비밀번호를 쓰셔야 수정, 삭제가 가능합니다'); str.focus(); return; }
 str=form.descr;
 if(str.value==''){ alert('내용을 쓰세요'); str.focus(); return; }
   if(str.value.length>730){ alert('내용은 500자 이내로 쓰세요.'); return;}
 
 if(mode=='elect'){
		form.realauth.value = 'Y';
	}
 form.submit();
}

///기사댓글 수정
function NewsCommentE(Url){
		document.all.CommWin.src = Url;
		document.all.CommWin.width = "570";
		document.all.CommWin.height = "180";

		document.all.DIV_ID.style.left= document.body.clientWidth/2 - 350/2;
		document.all.DIV_ID.style.top = document.body.scrollTop + 150;
		document.all.DIV_ID.style.visibility="visible";
}

///기사댓글 삭제
function NewsCommentD(Url){
		document.all.CommWin.src = Url;
		document.all.CommWin.width = "300";
		document.all.CommWin.height = "123";

		document.all.DIV_ID.style.left= document.body.clientWidth/2 - 350/2;
		document.all.DIV_ID.style.top = document.body.scrollTop + 150;
		document.all.DIV_ID.style.visibility="visible";
}

///////////////////////////////
///기사제보
function jebo_check(){
	form=document.free; 
	
	if(form.agree[0].checked==true){}
	else{
		alert("먼저 취급방침 약관에 동의하세요.");	
		return;
	}
	
	str=form.writer;
	if(str.value==''){alert('이름을 쓰세요'); str.focus(); return;}
	
	str=form.email;
	if(str.value==''){alert('이메일을 쓰세요'); str.focus(); return;}
	if(!EmailCheck(str)){ str.focus(); return;}

  str=form.tel1;
	if(str.value==''){alert('연락처를 쓰세요'); str.focus(); return;}
  str=form.tel2;
	if(str.value==''){alert('연락처를 쓰세요'); str.focus(); return;}
	str=form.tel3;
	if(str.value==''){alert('연락처를 쓰세요'); str.focus(); return;}
 
	str=form.sbj;
	if(str.value==''){alert('제목를 쓰세요'); str.focus(); return;}
	//if(!chr_Check(str.value)){ str.focus(); return;}
	
	str=form.descr;
	if(str.value==''){alert('내용을 쓰세요'); str.focus(); return;}
	form.submit();
}
///////////////////////////////
///마이페이지-기사제안
function news_sug_check(){
	form=document.free; 
	str=form.cate;
	if(str.value==''){alert('분류를 선택하세요'); str.focus(); return;}
	str=form.sbj;
	if(str.value==''){alert('제목을 쓰세요'); str.focus(); return;}
  str=form.summary;
	if(str.value==''){alert('기사내용요약 쓰세요'); str.focus(); return;}
  if(str.value.length>152){alert('글자수 초과! 250byte까지 쓸수 있습니다.'); str.focus(); return;}

	str=form.img_summary;
	if(str.value!=''){if(str.value.length>152){alert('글자수 초과! 250byte까지 쓸수 있습니다.'); str.focus(); return;}}
/*
	str=form.s_name;
	if(str.value==''){alert('취재원이름를 쓰세요'); str.focus(); return;}
	str=form.s_company;
	if(str.value==''){alert('회사명을 쓰세요'); str.focus(); return;}
 
	str=form.s_tel1;
	if(str.value==''){alert('연락처를 쓰세요'); str.focus(); return;}
	str=form.s_tel2;
	if(str.value==''){alert('연락처를 쓰세요'); str.focus(); return;}
	str=form.s_tel3;
	if(str.value==''){alert('연락처를 쓰세요'); str.focus(); return;}

	str=form.s_date;
	if(str.value==''){alert('취재날짜를 쓰세요'); str.focus(); return;}
	str=form.s_email;
	if(str.value==''){alert('이메일을 쓰세요'); str.focus(); return;}
	if(!EmailCheck(str)){ str.focus(); return;}
*/
	str=form.hope_date;
	if(str.value==''){alert('게재희망일시를 쓰세요'); str.focus(); return;}
	
	str=form.pay_way;
	for (var i = 0; i < str.length; i++) { 
		if (str[i].checked == true) break;
	}
	if(i == str.length){
		alert("지불방법을 선택하세요");
		return;
	}
	if(str[0].checked==true){
		str1=form.money1;
		if(str1.value=='' || str1.value=='0'){alert('희망기사료를 쓰세요'); str1.focus(); return;}
	}
	form.submit();
}
///////////////////////////////
///마이페이지-리포트제안
function rpt_sug_check(){
	form=document.free; 
	str=form.cate;
	if(str.value==''){alert('분류를 선택하세요'); str.focus(); return;}
	str=form.sbj;
	if(str.value==''){alert('제목을 쓰세요'); str.focus(); return;}
  str=form.summary;
	if(str.value==''){alert('기사내용요약 쓰세요'); str.focus(); return;}
  if(str.value.length>152){alert('글자수 초과! 250byte까지 쓸수 있습니다.'); str.focus(); return;}

	str=form.img_summary;
	if(str.value!=''){if(str.value.length>152){alert('글자수 초과! 250byte까지 쓸수 있습니다.'); str.focus(); return;}}

	str=form.year;
	if(str.value==''){alert('년도를 쓰세요'); str.focus(); return;}
	str=form.money1;
	if(str.value==''){alert('희망기사료를 쓰세요'); str.focus(); return;}
	form.submit();
}
///////////////////////////////
///마이페이지-리포트제안
function ad_apply_check(){
	form=document.free; 
	str=form.ad_url;
	if(str.value==''){alert('광고게재주소를 쓰세요'); str.focus(); return;}
	str=form.upfile;
	str1=form.old_file;
	if(str.value=='' && str1.value==''){alert('캡쳐파일을 올리세요'); str.focus(); return;}
	form.submit();
}
///////////////////////////////
////기사 이미지 올리기
function imgmake(){
	var str =""
	tmp =  document.free.inum.value;
	for(i=0;i<tmp;i++){
		j=i+1
		str = str + j +") <input type='file' name='img[" + j +"]' size=20 class=form01><br>&nbsp;&nbsp;&nbsp;저작권자/출처 : <input type='text' name='owner[" + j +"]' size=20 value='ⓒ ' maxlength=40 class=form01>&nbsp;&nbsp;&nbsp;위치 : <input type=radio name=align[" + j +"] value='L' checked> 왼쪽&nbsp;&nbsp;<input type=radio name=align[" + j +"] value='C'> 가운데&nbsp;&nbsp;<input type=radio name=align[" + j +"] value='R'> 오른쪽<br> &nbsp;&nbsp;&nbsp;설명 : <input type='text' name='img_c[" + j +"]' size=75 maxlength=140 class=form01><p style=margin-top:5px;>";
	}
	imgnum.innerHTML =str;
}
function filemake(){
	var str =""
	tmp =  document.free.fnum.value;
	for(i=0;i<tmp;i++){
		j=i+1
		str = str + j +") <input type='file' name='data[" + j +"]' size=20 class=form01>&nbsp;&nbsp;&nbsp;파일제목 : <input type='text' name='data_c[" + j +"]' size=30 maxlength=100 class=form01><br>";
	}
	filenum.innerHTML =str;
}
////////////////////////////////
///마이페이지 기사쓰기
function news_write(ct){
 form=document.free; 
 if(ct=='edit'){
	str=form.cate1;
	str1=form.old_cate1;
	if(str.value=='' && str1.value==''){ alert('전문분류를 선택하세요'); str.focus(); return; }
 }else{
	 str=form.cate1;
	if(str.value==''){ alert('전문분류를 선택하세요'); return; }
}
 str=form.b_sbj;
 if(str.value==''){ alert('제목을 쓰세요'); str.focus(); return; }
 str=form.descr;
 if(str.value==''){ alert('내용을 쓰세요'); str.focus(); return; }
 str=form.key1;
	if(str.value==''){alert('첫번째 키워드를 입력하세요'); str.focus(); return; }
	
	if(ct!='edit'){
		str=form.mthumb;
		if(str.value==''){ alert('메인썸네일은 필수입니다.'); str.focus(); return; } 
	}
  form.submit();
}
////////////////////////////
///마이페이지 리포트쓰기
function rpt_write(ct){
	form=document.free; 
	str=form.year;
	if(str.value==''){alert('년도를 쓰세요'); str.focus(); return;}
	str=form.cate;
	if(str.value==''){ alert('분류를 선택하세요'); str.focus(); return; }
	str=form.sbj;
	if(str.value==''){ alert('제목을 쓰세요'); str.focus(); return; }
	str=form.descr;
	if(str.value==''){ alert('내용을 쓰세요'); str.focus(); return; }
	form.submit();
}
////////////////////////////
///결제 영수증 출력(이니시스)
function show_receipt(tid) // 영수증 출력
{
	if(tid)
	{
		var receiptUrl = "https://iniweb.inicis.com/DefaultWebApp/mall/cr/cm/mCmReceipt_head.jsp?noTid=" + tid + "&noMethod=1";
		window.open(receiptUrl,"receipt","width=430,height=700");
	}
	else
	{
		alert("해당하는 결제내역이 없습니다");
	}
}
///////////////////////////
///선관위 실명인증함수 호출
function rnchk(){
 var form=document.forms[0]; 
 form.action="https://rcen.egov.go.kr/rnchk/servlets/rnchk/chkRNMain";
 form.submit();
 form.target="_self";

}
//////////////////////////
///지인 등록
function source_write(){
	var form=document.free;
	str=form.writer;
		if(str.value==''){alert('이름을 쓰세요'); str.focus(); return; }
	/*
	str=form.company;
		if(str.value==''){alert('회사명을 선택하세요'); str.focus(); return; }
	str=form.position;
		if(str.value==''){alert('직책을 쓰세요'); str.focus(); return; }
	str=form.com1;
		if(str.value==''){alert('회사전화를 쓰세요'); str.focus(); return; }
	str=form.com2;
		if(str.value==''){alert('회사전화를 쓰세요'); str.focus(); return; }
	str=form.com3;
		if(str.value==''){alert('회사전화를 쓰세요'); str.focus(); return; }
*/
	str=form.cel1;
		if(str.value==''){alert('휴대전화를 쓰세요'); str.focus(); return; }
	str=form.cel2;
		if(str.value==''){alert('휴대전화를 쓰세요'); str.focus(); return; }
	str=form.cel3;
		if(str.value==''){alert('휴대전화를 쓰세요'); str.focus(); return; }
	str=form.email;
		if(str.value==''){alert('이메일을 쓰세요'); str.focus(); return; }

 form.submit();
}
///////////////////////////////
///기사제보
function cjebo_write(){
	form=document.free; 
	str=form.sbj;
	if(str.value==''){alert('제목를 쓰세요'); str.focus(); return;}
	//if(!chr_Check(str.value)){ str.focus(); return;}
	
	str=form.descr;
	if(str.value==''){alert('내용을 쓰세요'); str.focus(); return;}
	form.submit();
}
/////////////////////////////
///마이페이지 > 광고제안
function ad_sug_write(mode,pid){
 form=document.free; 
 kind=form.kind;
	for (var i = 0; i < kind.length; i++) { 
		if (kind[i].checked == true) break;
	}
 
 if(pid=='pid'){
	str=form.pid1; if(str.value==''){ alert('주민번호를 쓰세요'); str.focus(); return; }
	str=form.pid2; if(str.value==''){ alert('주민번호를 쓰세요'); str.focus(); return; }
 }
 str=form.sbj;
 if(str.value==''){ alert('제목을 쓰세요'); str.focus(); return; }

 str=form.start_date2;
 if(str.value>=24){ alert('시간은 23까지 입력가능합니다'); str.focus(); return; }

 str=form.end_date2;
 if(str.value>=24){ alert('시간은 23까지 입력가능합니다'); str.focus(); return; }
 
 str=form.ad_type;
	for (var i = 0; i < str.length; i++) { 
		if (str[i].checked == true) break;
	}
	if(str[0].checked==true){
		str1=form.ad_way;

		for (var i = 0; i < str1.length; i++) { 
			if (str1[i].checked == true) break;
		}
		if(i == str1.length){alert("배너일 경우 게재방식을 선택하세요");	return;	}
	}
 
	if(str[0].checked==true || str[1].checked==true){
		str1=form.w_size; if(str1.value==''){ alert('광고 가로사이즈를 쓰세요'); str1.focus(); return; }
		str1=form.h_size; if(str1.value==''){ alert('광고 세로사이즈를 쓰세요'); str1.focus(); return; }
	}

	if(str[2].checked==true){
		if(kind[0].checked==true || kind[2].checked==true){
			str2=form.pay_way;
			for (var i = 0; i < str2.length; i++) { 
				if (str2[i].checked == true) break;
			}
			
			if(str2[1].checked==true){alert('세금정산방법이 광고주나 회원본인일 경우 클릭광고는 후결제가 안됩니다. 선결제 선택하세요.'); return;}
		}
	}
	
	if(kind[0].checked==true || kind[1].checked==true){
		str=form.company; if(str.value==''){alert('업체명을 쓰세요'); str.focus(); return;}
		str=form.ceo_name; if(str.value==''){alert('대표자명을 쓰세요'); str.focus(); return;}
		str=form.com_num1; if(str.value==''){alert('사업자번호를 쓰세요'); str.focus(); return;}
		str=form.com_num2; if(str.value==''){alert('사업자번호를 쓰세요'); str.focus(); return;}
		str=form.com_num3; if(str.value==''){alert('사업자번호를 쓰세요'); str.focus(); return;}
		str=form.com_jong; if(str.value==''){alert('업종을 쓰세요'); str.focus(); return;}
		str=form.com_tae; if(str.value==''){alert('업태를 쓰세요'); str.focus(); return;}
		str=form.com_zip1; if(str.value==''){alert('회사우편번호를 선택하세요');	str.focus(); return;}
		str=form.com_zip2; if(str.value==''){alert('회사우편번호를 선택하세요');	str.focus(); return;}
		str=form.com_addr1; if(str.value==''){alert('회사주소를 쓰세요'); str.focus(); return;}
		str=form.com_addr2; if(str.value==''){alert('회사주소를 쓰세요');	str.focus(); return;}
		str=form.com_writer; if(str.value==''){alert('담당자명을 쓰세요'); str.focus(); return;}
		str=form.com_tel1; if(str.value==''){alert('담당자 회사전화번호를 쓰세요'); str.focus(); return;}
		str=form.com_tel2; if(str.value==''){alert('담당자 회사전화번호를 쓰세요'); str.focus(); return;}
		str=form.com_tel3; if(str.value==''){alert('담당자 회사전화번호를 쓰세요'); str.focus();	return;}
		str=form.com_cel1; if(str.value==''){alert('담당자 핸드폰번호를 쓰세요'); str.focus(); return;}
		str=form.com_cel2; if(str.value==''){alert('담당자 핸드폰번호를 쓰세요'); str.focus(); return;}
		str=form.com_cel3; if(str.value==''){alert('담당자 핸드폰번호를 쓰세요'); str.focus(); return;}
	}
 form.submit();
}
///////////////////////////////
///마이페이지 - 협찬기사 제안
function spnews_sug_check(){
	form=document.free; 
	str=form.sbj;
	if(str.value==''){alert('제목를 쓰세요'); str.focus(); return;}
	str=form.sponsor;
	if(str.value==''){alert('협찬사명을 쓰세요'); str.focus(); return;}
	str=form.descr;
	if(str.value==''){alert('내용을 쓰세요'); str.focus(); return;}
	
	form.submit();
}