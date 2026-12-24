var g_auth_type;
var check_nick_name_essn = false;
var essn_array = null;

// 필수항목 체크 변수 세팅
set_essn();

function is_ssn_check( ssn1, ssn2 )
{
        check_arr = new Array( 2, 3, 4, 5, 6, 7, 8, 9, 2, 3, 4, 5 )
        buff = new Array()

        ssn_len = 13
        ssn = ssn1 + ssn2

        for ( i = 0; i < ssn_len; i++ )
        {
                buff[i] = ssn.substr( i, 1 )
        }

        for ( i = sum = 0; i < 12; i++ )
        {
                sum += ( buff[i] *= check_arr[i] );
        }

        if ( ( ( 11 - ( sum % 11 ) ) % 10 ) != buff[12] )
                return false

        return true
}

function ch_email_form( form )
{
    email2 = form.email2.options[form.email2.selectedIndex].value;

    if ( email2 == "etc" )
    {
        document.all['etc_email'].style.display = "block";
    }
    else
    {
        document.all['etc_email'].style.display = "none";
        form.email3.value = email2;
    }
}

function name_authed()
{
        if ( document.frm.name_authed.value == 'F' )
        {
                return false ;
        }

        return true ;
}

function agreement_move( href )
{
        document.frames['agreement'].location.href = href
}

function checkSocialReferer()
{
    var social = location.href.indexOf('from=social');
    var f = document.frm;

    if (social > 0) {
        if (!f.from) {
            var doc = document.createElement('DIV');
            doc.innerHTML = '<input type="hidden" name="from" value="social">';
            document.forms['frm'].insertBefore(doc, document.forms['frm'].firstChild);
        }
    }

}

if ( window.attachEvent ) { // IE의 경우
    window.attachEvent( "onload", checkSocialReferer);
} else {  // IE가 아닌 경우.
    window.addEventListener( "load", checkSocialReferer, false );
}

var obj_checkessn = {

        getradioinx : function(obj_name) {
            var obj = document.getElementsByName(obj_name);
            for ( var i = 0; i < obj.length; i++) {
                if (obj[i].checked == true) { return i; }
            }
        },

        init : function() {
            String.prototype.trim=function() {
                  var str=this.replace(/(\s+$)/g,"");
                  return str.replace(/(^\s*)/g,"");
            }

            // 회원 가입 폼
            this.registForm = document.frm;
            this.msg_tail = "은(는) 필수 항목 입니다.";
        },

        // 각 항목별로 체크로직 호출 성공 시 this.successCnt 증가
        switch_action : function( key ) {
            var result = eval('this.check_'+key+'();');
            if ( result == false ) { return false; }
        },

        // 닉네임 체크
        check_nick_name_flag : function( ) {

            check_nick_name_essn = true; // 닉네임이 필수항목이라고 알려줌.
            if ( this.registForm.nick_name.value.trim() == "" ) {
                alert('별명'+this.msg_tail );
                this.registForm.nick_name.focus();
                return false;
            }
        },

        // 생일 체크
        check_is_birthday : function() {
            if ( this.registForm.lunar_calendar1.value.trim() == "" || this.registForm.lunar_calendar2.value.trim() == "" || this.registForm.lunar_calendar3.value.trim() == "") {
                alert('생년월일'+this.msg_tail );
                this.registForm.lunar_calendar1.focus();
                return false;
            }
        },

        // 배우자 생일 체크
        check_is_life_partner : function() {
            if ( this.registForm.life_partner_birthday1.value.trim() == "" || this.registForm.life_partner_birthday2.value.trim() == "" || this.registForm.life_partner_birthday3.value.trim() == "") {
                alert('배우자생일'+this.msg_tail );
                this.registForm.life_partner_birthday1.focus();
                return false;
            }
        },

        // 결혼 기념일 체크
        check_is_wedding_anniversary : function() {
            if ( this.registForm.wedding_anniversary1.value.trim() == "" || this.registForm.wedding_anniversary2.value.trim() == "" || this.registForm.wedding_anniversary3.value.trim() == "") {
                alert('결혼기념일'+this.msg_tail );
                this.registForm.wedding_anniversary1.focus();
                return false;
            }
        },

        // 추가항목1 체크
        check_add1 : function() {
            if ( this.registForm.add1.value.trim() == "" ) {
                alert(this.registForm.add1_name.value+this.msg_tail );
                this.registForm.add1.focus();
                return false;
            }
        },

        // 추가항목2 체크
        check_add2 : function() {
            if ( this.registForm.add2.value.trim() == "" ) {
                alert(this.registForm.add2_name.value+this.msg_tail );
                this.registForm.add2.focus();
                return false;
            }
        },

        // 추가항목3 체크
        check_add3 : function() {
            if ( this.registForm.add3.value.trim() == "" ) {
                alert(this.registForm.add3_name.value+this.msg_tail );
                this.registForm.add3.focus();
                return false;
            }
        },

        // 추가항목4 체크
        check_add4 : function() {
            if ( this.registForm.add4.value.trim() == "" ) {
                alert(this.registForm.add4_name.value+this.msg_tail );
                this.registForm.add4.focus();
                return false;
            }
        },

        // 영문이름 체크
        check_name_en : function() {
            if ( this.registForm.name_en.value.trim() == "" ) {
                alert('영문이름'+this.msg_tail );
                this.registForm.name_en.focus();
                return false;
            }
        },

        //  인터넷 사용장소
        check_internet : function() {
            if ( this.registForm.internet.value.trim() == "internet_00" ) {
                alert('인터넷 이용장소'+this.msg_tail );
                this.registForm.internet.focus();
                return false;
            }
        },

        //  자동차
        check_car : function() {

            if ( this.registForm.car.value.trim() == "car_00" ) {
                alert('자동차'+this.msg_tail );
                this.registForm.car.focus();
                return false;
            }
        },

        //  자녀
        check_child : function() {
            if ( this.registForm.child.value.trim() == "child_00" ) {
                alert('자녀'+this.msg_tail );
                this.registForm.child.focus();
                return false;
            }
        },

        //  연소득
        check_earning : function() {
            if ( this.registForm.earning.value.trim() == "earning_00" ) {
                alert('연소득'+this.msg_tail );
                this.registForm.earning.focus();
                return false;
            }
        },

        //  직종
        check_job_class : function() {
            if ( this.registForm.job_class.value.trim() == "job_class_04" ) {
                alert('직종'+this.msg_tail );
                this.registForm.job_class.focus();
                return false;
            }
        },

        //  지역
        check_region : function() {
            if ( this.registForm.region.value.trim() == "region_00" ) {
                alert('지역'+this.msg_tail );
                this.registForm.region.focus();
                return false;
            }
        },

        //  관심분야
        check_interest : function() {

            for ( var i = 0; i < this.registForm.length; i++) {
                if ( this.registForm[i].type == 'checkbox') {
                    if ( this.registForm[i].name == 'inter_check[]') {
                        if ( this.registForm[i].checked == true ) { var check_value = true;break; }
                    }
                }
            }

            if ( check_value != true ) {
                alert('관심분야'+this.msg_tail );
                return false;
            }
        },

        //  성별
        check_sex : function() {

            var result_sex = this.getradioinx('is_sex');

            if ( isNaN( result_sex ) == true  ) {
                alert('성별'+this.msg_tail );
                this.registForm.is_sex[0].focus();
                return false;
            }
        },

        // 전화번호
        check_phone : function() {
            if ( this.registForm.phone1.value.trim() == "" || this.registForm.phone2.value.trim() == "" || this.registForm.phone3.value.trim() == "") {
                alert('전화번호'+this.msg_tail );
                this.registForm.phone1.focus();
                return false;
            }
        },

        // 추천인아이디
        check_reco_id : function() {
            if ( this.registForm.reco_id.value.trim() == "" ) {
                alert('추천인ID'+this.msg_tail );
                this.registForm.reco_id.focus();
                return false;
            }
        },

        //  최종학력
        check_school : function() {
            if ( this.registForm.school.value.trim() == "school_00" ) {
                alert('최종학력'+this.msg_tail );
                this.registForm.school.focus();
                return false;
            }
        },

        //  직업
        check_job : function() {
            if ( this.registForm.job.value.trim() == "job_00" ) {
                alert('직업'+this.msg_tail );
                this.registForm.job.focus();
                return false;
            }
        }


// end - obj
}

function set_essn() {

    var params = "&mode=getMemberFormInfo";
    sendRequest( callback_essn, params, 'GET', '/common/api/apiGetMemberFormInfo.php?mode=getMemberFormInfo', true, true ) ;

}

// 필수항목로딩 후 변수에 세팅
function callback_essn(oj) {

    if (!oj) return;
    if (!oj.responseText) return;
    try{ eval( 'var aResData =' + oj.responseText ); }catch(e) { return; }
    if (!aResData) return;

    if ( aResData.code == '0000') { essn_array = aResData.value; }
    else{ essn_array = null; }

}

function check_essn(  ) {

    try {
        if ( essn_array != null ) {

            // 체크 객체 초기화
            obj_checkessn.init();

            // 체크항목 탐색
            for ( var i = 0; i < essn_array.length; i++) {
                var result = obj_checkessn.switch_action( essn_array[i] );
                if ( result == false ) { break; }
            }
            return result;
        }

    } catch (e) { return true; }


}


function member_agreement( login_check, is_name_auth )
{
        var f = document.frm;
        var f2 = document.frm2;

        if (typeof(f.is_name_auth_use) != "undefined" && f.mode.value != 'del') {
            if (f.name_authed.value != 'T') {
                alert("실명인증을 하셔야 합니다.");
                return false;
            }
        }

        // 사업자 회원의 경우 상호명, 사업자 번호 필수체크
        try{
            if (typeof(f.member_type) != "undefined" && f.member_type.value == 'c') {

                if (getCheckedValue(f2.company_type) == 'p' && trim(f.cname.value) == '') {
                    alert('상호명은 필수입력사항입니다.');
                    f.cname.focus();
                    return false;
                }
                if (trim(f.cssn.value) == '') {
                    alert('사업자 번호는 필수입력사항입니다.');
                    f.cssn.focus();
                    return false;
                }
            }
        }catch(e) {}

        // 중복확인 여부 체크
        if (typeof(f2) != "undefined" && f.mode.value == 'add') {

            var member_type = getCheckedValue(f2.member_type);
            var company_type = getCheckedValue(f2.company_type);
            var personal_type = getCheckedValue(f2.personal_type);
            var foreigner_type = getCheckedValue(f2.foreigner_type);

            var alertMsg = '';

            if (member_type == 'p' || (member_type == 'c' && company_type == 'p')) {

                if (personal_type == 'n') { alertMsg = '실명인증'; }else if (personal_type == 'i') { alertMsg = '아이핀 인증'; }
                else if (personal_type == 'm') { alertMsg = '휴대폰 인증'; }

            }else if (member_type == 'c' && company_type == 'c') {
                alertMsg = '법인번호 중복확인';
            }else if (member_type == 'f') {
                if (foreigner_type == 'f') {
                    alertMsg = '외국인등록번호 중복확인';
                }else if (foreigner_type == 'p') {
                    alertMsg = '여권번호 중복확인';
                }else if (foreigner_type == 'd') {
                    alertMsg = '국제운전면허증 중복확인';
                }
            }

            if (f.registNameAUTH.value == '' && alertMsg != '') {
                alert(alertMsg+"을 하셔야 합니다.");
                return false;
            }

            // 개인회원 실명인증 사용 시, 주민번호 수집 동의체크
            try{
                if (document.getElementById("name_view").style.display == '' && f2.default_agreement_p.type == 'checkbox') {
                    if ( !f2.default_agreement_p.checked ) {
                        alert( '고유식별정보 처리에 동의 하셔야 합니다.' );
                        return false;
                    }
                }
            }catch(e) {
            }

            // 외국인회원 주민번호 수집 동의체크
            try{
                if (document.getElementById("foreigner_type_view").style.display == '' && f2.default_agreement_f.type == 'checkbox') {
                    if ( !f2.default_agreement_f.checked ) {
                        alert( '고유식별정보 처리에 동의 하셔야 합니다.' );
                        return false;
                    }
                }
            }catch(e) {
            }
        }


        // 개인회원 실명인증 사용안함시, 주민번호 수집 동의 체크
        try{
            if (document.getElementById("ssn_input_view").style.display == '' && f.default_agreement.type == 'checkbox') {
                if ( !f.default_agreement.checked ) {
                    alert( '고유식별정보 처리에 동의 하셔야 합니다.' );
                    return false;
                }
            }
        }catch(e) {
        }


        // 국적은 필수 입력이다.
        if (typeof(f.citizenship) != 'undefined') {
            var citizenship = f.citizenship.options[f.citizenship.selectedIndex].value;
            if (member_type == 'f' && citizenship == '') {
                alert("국적을 선택 하셔야 합니다.");
                return false;
            }
        }


        // 신규 가입일 경우
        if ( f.mode.value == 'add' ) {
            // 실명인증 설정 폼이 있을 경우 인증을 체크한다.
            if (typeof(f2) != "undefined") {

                if (typeof(f.registNameAUTH) != 'undefined') {
                    var registNameAUTH = f.registNameAUTH.value;
                    if (registNameAUTH) {
                        sendRequest(on_loaded_1, '&auth_type=check&registNameAUTH='+registNameAUTH, 'GET', '/front/php/c/member_regist_ajax.php', true, true);
                        is_name_auth = 'T';
                    }
                }
            }
        }

        if ( login_check != "T" )
        {
                if ( f.is_id_check.value != "T" )
                {
                        alert( "아이디 중복 확인을 체크해 주세요." );
                        return false;
                }
        }

        // 필수항목 체크 필터 성공시 이후 진행 // 2012.11.07 : jhpark04
        var checked_essn = check_essn();
        if ( checked_essn == false) { return false; }

        if (typeof(f.nick_name_flag) != "undefined" ) {

            if (f.nick_name_flag.value == 'F') {
                alert("잘못된 별명 입니다.");
                return false;
            } else if (f.nick_name_flag.value == 'H') {
                alert("별명에 태그는 상용 할 수 없습니다.");
                return false;
            } else if (f.nick_name_flag.value == 'E') {
                alert("별명 글자 수 가 초과 되었습니다.");
                return false;
            } else if (f.nick_name_flag.value == 'B' && check_nick_name_essn != false ) {

                if ( trim(f.nick_name.value) == "" ) {
                    alert("별명을 입력해 주세요.");
                    return false;
                }
                alert("별명 글자 수 가 지정된 글자 수 보다 이하 입니다.");
                return false;
            }
        }

        // 상점이 실명 인증을 하는 경우, 실명 인증을 했는지 검사
        if ( is_name_auth == 'T' )
        {
                // 실명 검사 상점의 경우, 실명 체크했는지 검사하기 . 허정수. 03.04.21
                if ( !name_authed() )
                {
                        alert( "실명 확인을 하세요" ) ;
                        return false ;
                }
        }

        try{
            if (f.agreement_check[0].type == 'radio') {
                if (document.getElementsByName("agreement_check")[0].checked == false) {
                    alert('이용약관에 동의하셔야 합니다.');
                    document.getElementsByName("agreement_check")[0].focus();
                    return false;
                }
            }
            if (f.infomation_check[0].type == 'radio') {
                if (document.getElementsByName("infomation_check")[0].checked == false) {
                    alert('개인정보 수집 및 이용에 동의하셔야 합니다.');
                    document.getElementsByName("infomation_check")[0].focus();
                    return false;
                }
            }
        }catch(e) {
        }

        try{
            if (f.agreement_check.type == 'checkbox') {
                if ( f.agreement_check ) {
                    if ( !f.agreement_check.checked ) {
                        alert( '이용약관에 동의하셔야 합니다.' );
                        return false;
                    }
                }
            }

            if (f.infomation_check.type == 'checkbox') {
                if ( f.infomation_check ) {
                    if ( !f.infomation_check.checked ) {
                        alert( '개인정보 수집 및 이용에 동의하셔야 합니다.' );
                        return false;
                    }
                }
            }
        }catch(e) {
        }
    if (typeof(f.reco_id) != "undefined"
            && f.reco_id.value == f.mall_id.value) {
        alert('추천인 ID가 잘못되었습니다.');
        return false;
    }

        form_len = f.length

        // syjung201008 : add3, add4
        for ( i = 0; i < form_len; i++ )
        {
                obj = f.elements[i]

                if ( obj.type == "text" || obj.type == "password" || obj.type == "select" )
                {
                        if ( obj.name == "zip1" || obj.name == "zip2" || obj.name == "addr1" || obj.name == "addr2" ||
                                obj.name == "mobile1" || obj.name == "mobile2" || obj.name == "mobile3" || obj.name == "reco_id" ||
                                obj.name == "add1" || obj.name == "add2" || obj.name == 'email3' ||
                                obj.name == "lunar_calendar1" || obj.name == "nick_name" ||
                                obj.name == "lunar_calendar2" ||
                                obj.name == "lunar_calendar3" ||
                                obj.name == "phone1" ||
                                obj.name == "phone2" ||
                                obj.name == "phone3" ||
                                obj.name == "wedding_anniversary1" ||
                                obj.name == "wedding_anniversary2" ||
                                obj.name == "wedding_anniversary3" ||
                                obj.name == "life_partner_birthday1" ||
                                obj.name == "life_partner_birthday2" ||
                                obj.name == "life_partner_birthday3" ||
                                obj.name == "cname" ||
                                obj.name == "cssn" ||
                                obj.name == "registNameAUTH" ||
                                obj.name == "add3" ||
                                obj.name == "add4" || obj.name == "name_en"
                                )
                        {
                                if (obj.name=="add1" && obj.value.length > 30)
                                {

                                    alert( f.add1_name.value+'는 한글15또는 영문 30자까지입니다.' );
                                    f.add1.focus();

                                    return false;
                                }
                                if (obj.name=="add2" && obj.value.length > 30)
                                {

                                    alert( f.add2_name.value+'는 한글15 또는 영문 30자까지입니다.' );
                                    f.add2.focus();

                                    return false;
                                }
                                if (obj.name=="add3" && obj.value.length > 30)
                                {

                                    alert( f.add3_name.value+'는 한글15 또는 영문 30자까지입니다.' );
                                    f.add3.focus();

                                    return false;
                                }
                                if (obj.name=="add4" && obj.value.length > 30)
                                {

                                    alert( f.add4_name.value+'는 한글15 또는 영문 30자까지입니다.' );
                                    f.add42.focus();

                                    return false;
                                }
                                continue;
                        }

                        //실명인증확인 안하는 몰의 주민등록번호 필드 검사
                        if (is_name_auth != "T" && (obj.name == 'ssn1' || obj.name == 'ssn2') && obj.readOnly) {
                            //continue
                        } else if ( !obj.value || obj.value == "" ) {

                            try{
                                if (obj.offsetHeight == 0) {
                                    continue;
                                }
                            }catch(e) {}

                            try {
                                obj.focus();
                            } catch(e) {
                                continue;
                            }
                            alert( '필수 입력사항은 모두 입력해 주세요.' );
                            return false;
                        }
                }



                if ( obj.name == 'email3' )
                {
                        break;
                }
        }

        /*if (f.passwd.value.length < 4 || f.passwd.value.length > 16)
        {
            alert( '비밀번호는 4~16자입니다.' );
            f.passwd.focus();

            return false;
        }*/

        // TPL 상에 hidden 필드가 들어가 있는 경우와, php 단에서 hidden 필드를 같이 부여해주는 부분의 호환성을 위함
        // 즉, passwd_type 이라는 input 이 중복해서 나타날 경우를 체크하기 위함
        if (f.passwd_type == undefined || f.passwd_type == null || f.passwd_type == '') {
            var passwd_type = 'A';
        } else if (f.passwd_type.length >= 1) {
            var passwd_type = f.passwd_type[0].value;
        } else {
            var passwd_type = f.passwd_type.value;
        }

        if (passwd_type == '') {
            passwd_type = 'A';
        }

        var passwd_chk = ckPwdPattern(f.passwd.value, passwd_type);
        if (passwd_chk !== true) {
            if (passwd_type == 'A')
                alert( "비밀번호는 4~16자로 설정하셔야 합니다." );
            if (passwd_type == 'B')
            {
                if (passwd_chk == 'F')
                    alert("공백 또는 허용된 특수문자(~ ` ! @ # $ % ^ ( ) _ - = { [ } ] | ; : < > , . ? /)외의 특수문자는 사용할 수 없습니다.");
                else
                    alert( "비밀번호는 영문 대소문자/숫자/특수문자 중 2가지 이상 조합, 8자~16자로 설정하셔야 합니다." );
            }
            if (passwd_type == 'C')
            {
                if (passwd_chk == 'F')
                    alert("공백 또는 허용된 특수문자(~ ` ! @ # $ % ^ ( ) _ - = { [ } ] | ; : < > , . ? /)외의 특수문자는 사용할 수 없습니다.");
                else
                    alert( "비밀번호는 영문 대소문자/숫자/특수문자 중 2가지 이상 조합, 10자~16자로 설정하셔야 합니다." );
            }
            f.passwd.focus();
            return false;
        }

        if ( f.mobile1.value == "" || f.mobile2.value == "" || f.mobile3.value == "")
        {
            alert( '필수 입력사항은 모두 입력해 주세요.' );
            f.mobile1.focus();
            return false;
        }

        if ( f.email2.value == "" )
        {
            alert( '필수 입력사항은 모두 입력해 주세요.' );
            f.email2.focus();
            return false;
        }
        // f.email2.value가 etc라면 직접입력이다.
        if ( f.email2.value == "etc" )
        {
                if ( !f.email3.value )
                {
                        alert( '필수 입력사항은 모두 입력해 주세요.' );
                        f.email3.focus();

                        return false;
                }

                if ( f.is_refusal_email )
                {
                        email3 = f.email3.value.toLowerCase();

                        if ( email3 == "daum.net" || email3 == "hanmail.net" )
                        {
                                alert( '한메일은 입력 할 수 없습니다.(hanmail.net, daum.net)' );
                                f.email3.focus();

                                return false;
                        }
                }
        }

        check_arr = new Array( f.zip1, f.zip2, f.addr1, f.addr2 );
        check_err = new Array( "우편번호1", "우편번호2", "집 주소1", "집 주소2" );
        check_len = check_arr.length

        for ( i = 0; i < check_len; i++ )
        {
                if ( !check_arr[i].value || check_arr[i].value == "" )
                {
                        alert( check_err[i] + "을(를) 입력해 주세요." )
                        check_arr[i].focus();
                        return false;
                }
        }

          //생년월일 검사
          if (typeof(f.lunar_calendar1)=='object' && typeof(f.lunar_calendar2)=='object' && typeof(f.lunar_calendar3)=='object') {
              if (f.lunar_calendar1.value || f.lunar_calendar2.value || f.lunar_calendar3.value) {
                  if (!chkDateType(f.lunar_calendar1.value, f.lunar_calendar2.value, f.lunar_calendar3.value)) {
                      f.lunar_calendar1.focus();
                      return false;
                  }
              }
          }

          //결혼기념일 검사
          if (typeof(f.wedding_anniversary1)=='object' && typeof(f.wedding_anniversary2)=='object' && typeof(f.wedding_anniversary3)=='object') {
              if (f.wedding_anniversary1.value || f.wedding_anniversary2.value || f.wedding_anniversary3.value) {
                  if (!chkDateType(f.wedding_anniversary1.value, f.wedding_anniversary2.value, f.wedding_anniversary3.value)) {
                      f.wedding_anniversary1.focus();
                      return false;
                  }
              }
          }

          //배우자 생일 검사
          if (typeof(f.life_partner_birthday1)=='object' && typeof(f.life_partner_birthday2)=='object' && typeof(f.life_partner_birthday3)=='object') {
              if (f.life_partner_birthday1.value || f.life_partner_birthday2.value || f.life_partner_birthday3.value) {
                  if (!chkDateType(f.life_partner_birthday1.value, f.life_partner_birthday2.value, f.life_partner_birthday3.value)) {
                      f.life_partner_birthday1.focus();
                      return false;
                  }
              }
          }

        if ( f.passwd.value != f.passwd_check.value )
        {
                alert( "비밀번호와 비밀번호 확인이 틀립니다." );

                return false
        }


       if ( f.mode.value == 'add' )
       {
        if (typeof(f.ssn1) != "undefined" && typeof(f.ssn2) != "undefined") {
               if ( f.ssn1.value && f.ssn2.value )
               {
                       if ( !is_ssn_check( f.ssn1.value, f.ssn2.value ) )
                       {
                                  alert( '올바른 주민등록번호 조합이 아닙니다.' )

                                  return false
                       }
               }
        }
       }

    // 회원 탈퇴시 적립금이 있다면
    // 적립금 표시 후
    // 삭제여부를 한번 더 묻는다.
    if ( f.mode.value == 'del' )
    {
        // 소셜에서 넘어온 값인지 확인
        var social = location.href.indexOf('from=social');

            // 소셜에서 온경우 알럿없이 요청되어지게 한다
            if (social > 0) {
                encryptSubmit();
                return true;
            }
            else {
                if ( typeof( f.avail_mileage ) == "object" )
                {
                    if ( f.avail_mileage.value )
                    {
                        if (typeof(f.mall_id) == "object" && f.mall_id.value=='happygoodshop') {
                                msg = '현재 적립금 : ' + f.avail_mileage.value +'\n';
                                msg +='탈퇴하면 적립금이 삭제되며'+'\n';
                                msg += '동일 아이디로는 재가입이 불가능합니다.'+'\n';
                                msg += '정말로 탈퇴 하시겠습니까?';
                        } else {
                                msg = '현재 적립금 : ' + f.avail_mileage.value +'\n';
                                msg += '탈퇴하면 적립금이 삭제 됩니다.' + '\n';
                                msg += '정말로 탈퇴 하시겠습니까?';
                        }

                        if ( !confirm( msg ) )
                        {
                            return false;
                        }
                    }
                }
            }
    }
    if (sAuthSSLFlag == 'T') {
        encryptSubmit();
    } else {
        document.frm.submit();
    }

    return false;
}


function ckPwdPattern(sPwd, sPwdType)
{
    if (sPwdType == 'A') {
        var pattern = /^[a-zA-Z0-9]{4,16}$/; //조합없이 4~16
        var chk = (pattern.test(sPwd)) ? true : false;
        return chk;
    } else {
        var chars1 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'; //영대소문자
        var chars2 = '0123456789'; //숫자
        var chars3 = '\~\`\!\@\#\$\%\^\(\)\_\-\=\{\}\[\]\|\;\:\<\>\,\.\?\/';

        var s = containsChar(sPwd, chars1, chars2, chars3);
        var s1 = s.split("/");
        var check_length = 0;

        if (s1[0] > 0) {
            check_length = parseInt(check_length)+parseInt(s1[0]);
            s1[0] = 1;
        }
        if (s1[1] > 0) {
            check_length = parseInt(check_length)+parseInt(s1[1]);
            s1[1] = 1;
        }
        if (s1[2] > 0) {
            check_length = parseInt(check_length)+parseInt(s1[2]);
            s1[2] = 1;
        }

        //영대문자, 숫자, 특수문자 중 2가지 이상 조합이면
        if (( parseInt(s1[0]) + parseInt(s1[1]) + parseInt(s1[2]) ) >= 2) {
            if (sPwdType == 'B') {
                if (sPwd.length >= 8 && sPwd.length <=16) {
                    if (sPwd.length > check_length) {//허용되지 않은 문자가 포함된 경우
                        return 'F';//허용되지 않은 문자가 포함됨
                    }else{
                        return true;
                    }
                }else {
                    return false;//8자~16자가 안됨
                }
            } else if (sPwdType == 'C') {
                if (sPwd.length >= 10 && sPwd.length <=16) {
                    if (sPwd.length > check_length) {
                        return 'F';
                    }else{
                        return true;
                    }
                }else {
                    return false;//10자~16자가 안됨
                }
            } else {
                return false;
            }
        } else {
            return false; //영문대소문자, 숫자, 특수문자 2가지 조합이 안됨
        }
    }
}

function containsChar(input, chars1, chars2, chars3)
{
    var cnt1 = 0;
    var cnt2 = 0;
    var cnt3 = 0;

    for (var i=0;i<input.length;i++)
    {
        //영대소문자 포함여부
        if (chars1.indexOf(input.charAt(i))!= -1) {
            cnt1++;
        }
        //숫자 포함여부
        if (chars2.indexOf(input.charAt(i))!= -1) {
            cnt2++;
        }
        //특수문자 포함여부
        if (chars3.indexOf(input.charAt(i))!= -1) {
            cnt3++;
        }
    }
    return (cnt1+"/"+cnt2+"/"+cnt3);
}


/**
 * 암호화 요청방법
 */
function encryptSubmit()
{
	AuthSSLManager.weave({
		// encrypt / decrypt
		'auth_mode': 'encrypt'
		// 엘리먼트 아이디 혹은 라디오박스는 name
		, 'aEleId': ['frm::name','frm::passwd','frm::passwd_check','frm::ssn1','frm::ssn2','frm::zip1','frm::zip2','frm::addr1','frm::addr2','frm::phone1','frm::phone2','frm::phone3','frm::mobile2','frm::mobile3','frm::email1','email2','frm::email3','frm::bname', 'frm::bssn1', 'frm::bssn2', 'frm::fname', 'frm::fssn', 'lunar_calendar1', 'lunar_calendar2', 'lunar_calendar3', 'wedding_anniversary1', 'wedding_anniversary2', 'wedding_anniversary3', 'job', 'job_class', 'school', 'region', 'internet', 'child', 'car', 'earning', 'life_partner_birthday1', 'life_partner_birthday2', 'life_partner_birthday3','hint_answer','hint','is_sex','is_solar_calendar']
		// callback function-name
		, 'auth_callbackName': 'encryptSubmit_Complete'
	});
}
/**
 * callback
 * @param String output
 */
function encryptSubmit_Complete(output) {

    var oBjencode_str = document.createElement("input");
    oBjencode_str.name = "encode_str";
    oBjencode_str.id = "encode_str";
    oBjencode_str.type = "hidden";
    document.frm.appendChild(oBjencode_str);

    if ( AuthSSLManager.isError(output) == true ) {
        alert("개인정보 암호화 실패. 관리자에게 문의해 주세요.");
        return false;
    }

    try {
        document.frm.passwd.value = '';
    } catch(e) {}
    try {
        document.frm.passwd_check.value = '';
    } catch(e) {}
    try {
        document.frm.name.value = '';
    } catch(e) {}
    try {
        document.frm.ssn1.value = '';
    } catch(e) {}
    try {
        document.frm.ssn2.value = '';
    } catch(e) {}
    try {
        document.frm.zip1.value = '';
    } catch(e) {}
    try {
        document.frm.zip2.value = '';
    } catch(e) {}
    try {
        document.frm.addr1.value = '';
    } catch(e) {}
    try {
        document.frm.addr2.value = '';
    } catch(e) {}
    try {
        document.frm.phone1.value = '';
    } catch(e) {}
    try {
        document.frm.phone2.value = '';
    } catch(e) {}
    try {
        document.frm.phone3.value = '';
    } catch(e) {}
    try {
        document.frm.mobile2.value = '';
    } catch(e) {}
    try {
        document.frm.mobile3.value = '';
    } catch(e) {}
    try {
        document.frm.email1.value = '';
    } catch(e) {}
    try {
        document.frm.email2.value = '';
    } catch(e) {}
    try {
        document.frm.email3.value = '';
    } catch(e) {}
    try {
        document.frm.lunar_calendar1.value = '';
    } catch(e) {}
    try {
        document.frm.lunar_calendar2.value = '';
    } catch(e) {}
    try {
        document.frm.lunar_calendar3.value = '';
    } catch(e) {}
    try {
        document.frm.wedding_anniversary1.value = '';
    } catch(e) {}
    try {
        document.frm.wedding_anniversary2.value = '';
    } catch(e) {}
    try {
        document.frm.wedding_anniversary3.value = '';
    } catch(e) {}
    try {
        document.frm.job.value = '';
    } catch(e) {}
    try {
        document.frm.job_class.value = '';
    } catch(e) {}
    try {
        document.frm.school.value = '';
    } catch(e) {}
    try {
        document.frm.region.value = '';
    } catch(e) {}
    try {
        document.frm.internet.value = '';
    } catch(e) {}
    try {
        document.frm.child.value = '';
    } catch(e) {}
    try {
        document.frm.car.value = '';
    } catch(e) {}
    try {
        document.frm.earning.value = '';
    } catch(e) {}
    try {
        document.frm.earning.value = '';
    } catch(e) {}
    try {
        document.frm.earning.value = '';
    } catch(e) {}
    try {
        document.frm.life_partner_birthday1.value = '';
    } catch(e) {}
    try {
        document.frm.life_partner_birthday2.value = '';
    } catch(e) {}
    try {
        document.frm.life_partner_birthday3.value = '';
    } catch(e) {}
    try {
        document.frm.hint_answer.value = '';
    } catch(e) {}
    try {
        document.frm.hint.value = '';
    } catch(e) {}


    document.getElementById('encode_str').value = output;
    document.frm.submit();
}

if (typeof(lpinfo) != "undefined") {
    document.cookie = 'lpinfo=' + lpinfo;
}

function getCheckNickName(sNickName)
{
    var iBtye = 0;
    for (var i =0; i<sNickName.length; i++) {
        if (sNickName.charCodeAt(i) > 128) {
            iBtye += 2;
        } else {
            iBtye += 1;
        }
    }
    if (iBtye < 4) {
        document.getElementById("nickNameCheckMsg").innerHTML = "한글 2자 이상/영문 대소문자 4자/숫자 혼용 사용 가능합니다."
    }
    if (iBtye > 4 && iBtye < 20) {
        document.getElementById("nickNameCheckMsg").style.display = "inline";
        document.getElementById("nickNameCheckMsg").innerHTML = "";
    }
    if (iBtye > 20) {
        document.getElementById("nickNameCheckMsg").innerHTML = "한글 10자 이하/영문 대소문자 20자/숫자 혼용 사용 가능합니다."
    }
}

//2009-12-31 jykim 별명 체크
var checkNickName = {
    getCheckNickName : function (sNickName)
    {
        var iBtye = 0;
        for (var i =0; i<sNickName.length; i++) {
            if (sNickName.charCodeAt(i) > 128) {
                iBtye += 2;
            } else {
                iBtye += 1;
            }
        }
        if (iBtye < 4) {
            document.getElementById("nickNameCheckMsg").innerHTML = "한글 2자 이상/영문 대소문자 4자/숫자 혼용 사용 가능합니다.";
            document.getElementById("nick_name_flag").value = "B";  //글자 수 이하 사용 불가
            return false;
        }
        if (iBtye > 3 && iBtye <= 20) {
            document.getElementById("nickNameCheckMsg").innerHTML = "";
            return true;
        }
        if (iBtye > 20) {
            document.getElementById("nickNameCheckMsg").innerHTML = "한글 10자 이하/영문 대소문자 20자/숫자 혼용 사용 가능합니다.";
            document.getElementById("nick_name_flag").value = "E";  //글자 수 초과
            return false;
        }
    },
    setNickNameFlag : function (obj)
    {
        /**
         *  obj.responseText;
         *  0 -> 정상
         *  1 -> valid 오류
         *  2 -> 사용중인 별명
         *  3 -> 태그 사용(태그 사용 불가)
         */
        var iCheckFlag = obj.responseText;

        if (iCheckFlag == 0) {
            document.getElementById("nick_name_flag").value = "P";  //별명 사용가능
            document.getElementById("nickNameCheckMsg").innerHTML = "기재하신 별명 사용이 가능합니다.";
            return;
        } else if (iCheckFlag == 2) {
            document.getElementById("nick_name_flag").value = "F";  //별명 불가능
            document.getElementById("nickNameCheckMsg").innerHTML = "동일한 별명을 사용중인 고객이 있습니다.";
            return false;
        } else if (iCheckFlag == 3) {
            document.getElementById("nick_name_flag").value = "H";  //태그 사용 불가능
            alert("별명에 태그를 사용할 수 없습니다.");
            document.getElementById("nickNameCheckMsg").innerHTML = "별명에 태그를 사용할 수 없습니다.";
            return false;
        } else {
            document.getElementById("nick_name_flag").value = "F";  //별명 불가능
            document.getElementById("nickNameCheckMsg").innerHTML = "잘못된 별명 입니다.";
            return false;
        }
    },
    ajaxRequest : function (sNickName)
    {
        if (this.getCheckNickName(sNickName) === false) {
            return false;
        }
        var sParam = "&sNickName="+sNickName+"&sUserId="+document.forms['frm'].member_id.value;
        sendRequest(checkNickName.setNickNameFlag, sParam, 'get','/front/php/c/member_nickname_check.php', false, true);
    }
}

// 회원 가입시 회원정보 레이어 조절
function member_typeLayer(mode) {

    var f = document.frm;
    var f2 = document.frm2;

    var mode = f.mode.value;

    // 회원구분
    var member_type = getCheckedValue(f2.member_type);
    var company_type = getCheckedValue(f2.company_type);
    var personal_type = getCheckedValue(f2.personal_type);
    var foreigner_type = getCheckedValue(f2.foreigner_type);

    // 실명인증을 사용하지 않을 경우를 위해서
    f.member_type.value = member_type;
    f.company_type.value = company_type;

    document.getElementById("auth_tr").style.display = '';

    // 신규 가입이 아니고 첫 접속일 경우
    if (typeof(mode) != 'undefined' && mode == 'update') {

    }

    switch(member_type) {
        case 'p':
            allHidden();
            document.getElementById("name_type_view").style.display = '';
            _personal_type(personal_type, member_type, company_type, mode);
        break;

        case 'c':
            allHidden();
            document.getElementById("company_type_view").style.display = '';
            _personal_type(personal_type, member_type, company_type, mode);
            _company_type(company_type);
        break;

        case 'f':
            allHidden();
            document.getElementById("foreigner_type_view").style.display = '';
            if (document.getElementById('citizenship') != null) {
                document.getElementById("citizenship").style.display = '';
            }
            if (document.getElementById('name_field') != null) {
                document.getElementById('name_field').style.display = '';
                document.getElementById('name_key_display_name').style.display = '';
            }
            _foreign_type(foreigner_type);
        break;
    }
}

function allHidden() {

    document.getElementById("name_type_view").style.display = 'none';
    document.getElementById("company_type_view").style.display = 'none';
    document.getElementById("foreigner_type_view").style.display = 'none';
    document.getElementById("name_view").style.display = 'none';
    document.getElementById("bname_view").style.display = 'none';

    try{ document.getElementById("mauth_view").style.display = 'none';}catch(e) {}
    try{ document.getElementById("ipin_view").style.display = 'none';}catch(e) {}

    if (document.getElementById('citizenship') != null) {
        document.getElementById("citizenship").style.display = 'none';
    }

    if (document.getElementById('name_field') != null) {
        document.getElementById("name_field").style.display = 'none';
    }

    if (document.getElementById('ssn_field') != null) {
        document.getElementById("ssn_field").style.display = 'none';
    }

    if (document.getElementById('cname_field') != null) {
        document.getElementById("cname_field").style.display = 'none';
    }

    if (document.getElementById('cssn_field') != null) {
        document.getElementById("cssn_field").style.display = 'none';
    }

    if (document.getElementById('cname_field2') != null) {
        document.getElementById("cname_field2").style.display = 'none';
    }

    if (document.getElementById('name_input_view') != null) {
        document.getElementById('name_input_view').style.display = 'none';
    }
    if (document.getElementById('ssn_input_view') != null) {
        document.getElementById('ssn_input_view').style.display = 'none';
    }

    if (document.getElementById('name_key_display_name') != null) {
        document.getElementById('name_key_display_name').style.display = 'none';
    }
    if (document.getElementById('name_key_display_bname') != null) {
        document.getElementById('name_key_display_bname').style.display = 'none';
    }
    if (document.getElementById('ssn_key_display_bssn') != null) {
        document.getElementById('ssn_key_display_bssn').style.display = 'none';
    }
    if (document.getElementById('ssn_key_display_fssn') != null) {
        document.getElementById('ssn_key_display_fssn').style.display = 'none';
    }
    if (document.getElementById('ssn_key_display_pssn') != null) {
        document.getElementById('ssn_key_display_pssn').style.display = 'none';
    }
    if (document.getElementById('ssn_key_display_dssn') != null) {
        document.getElementById('ssn_key_display_dssn').style.display = 'none';
    }
    if (document.getElementById('ssn_key_display_ssn') != null) {
        document.getElementById('ssn_key_display_ssn').style.display = 'none';
    }

}

function _foreign_type(foreigner_type) {
    switch(foreigner_type) {
        case 'f':
            if (document.getElementById('ssn_field') != null) {
                document.getElementById('ssn_field').style.display = '';
                document.getElementById('ssn_key_display_fssn').style.display = '';
            }
        break;

        case 'p':
            if (document.getElementById('ssn_field') != null) {
                document.getElementById('ssn_field').style.display = '';
                document.getElementById('ssn_key_display_pssn').style.display = '';
            }
        break;

        case 'd':
            if (document.getElementById('ssn_field') != null) {
                document.getElementById('ssn_field').style.display = '';
                document.getElementById('ssn_key_display_dssn').style.display = '';
            }
        break;
    }
}

function _company_type(company_type) {
    switch(company_type) {
        case 'p':
            document.getElementById("name_type_view").style.display = '';
            if (document.getElementById('cname_field') != null) {
                document.getElementById("cname_field").style.display = '';
            }
            if (document.getElementById('cssn_field') != null) {
                document.getElementById("cssn_field").style.display = '';
            }
        break;

        case 'c':
            document.getElementById("bname_view").style.display = '';
            try{document.getElementById("mauth_view").style.display = 'none';}catch(e) {}
            try{document.getElementById("ipin_view").style.display = 'none';}catch(e) {}
            document.getElementById("name_view").style.display = 'none';
            if (document.getElementById('name_field') != null) {
                document.getElementById('name_field').style.display = '';
                document.getElementById('name_key_display_bname').style.display = '';
            }
            if (document.getElementById('ssn_field') != null) {
                document.getElementById('ssn_field').style.display = '';
                document.getElementById('ssn_key_display_bssn').style.display = '';
            }
            if (document.getElementById('cname_field2') != null) {
                document.getElementById('cname_field2').style.display = '';
            }
            if (document.getElementById('cssn_field') != null) {
                document.getElementById('cssn_field').style.display = '';
            }
        break;

        default:
            document.getElementById("ipin_view").style.display = 'none';
            document.getElementById("name_view").style.display = 'none';
        break;
    }
}

function _personal_type(personal_type, member_type, company_type, mode) {
    switch(personal_type) {
        case 'n':
            document.getElementById("name_view").style.display = '';
            document.getElementById("ipin_view").style.display = 'none';

            if (company_type == 'p') {
                if (document.getElementById('name_field') != null) {
                    document.getElementById('name_field').style.display = '';
                    document.getElementById('name_key_display_name').style.display = '';
                }
                if (document.getElementById('ssn_field') != null) {
                    document.getElementById('ssn_field').style.display = '';
                    document.getElementById('ssn_key_display_ssn').style.display = '';
                }
            }
        break;

        case 'i':
            document.getElementById("name_view").style.display = 'none';
            try{document.getElementById("ipin_view").style.display = '';}catch(e) {}
            try{document.getElementById("mauth_view").style.display = 'none';}catch(e) {}

            if (company_type == 'p') {
                if (document.getElementById('name_field') != null) {
                    document.getElementById('name_field').style.display = '';
                    document.getElementById('name_key_display_name').style.display = '';
                }
                if (document.getElementById('ssn_field') != null) {

                    if (mode == 'add') {
                        document.getElementById('ssn_field').style.display = 'none';
                        document.getElementById('ssn_key_display_ssn').style.display = 'none';
                    }else{
                        document.getElementById('ssn_field').style.display = '';
                        document.getElementById('ssn_key_display_ssn').style.display = '';
                    }
                }
            }
        break;

        case 'm':
            try{document.getElementById("mauth_view").style.display = '';}catch(e) {}
            document.getElementById("name_view").style.display = 'none';
            try{document.getElementById("ipin_view").style.display = 'none';}catch(e) {}

            if (company_type == 'p') {
                if (document.getElementById('name_field') != null) {
                    document.getElementById('name_field').style.display = '';
                    document.getElementById('name_key_display_name').style.display = '';
                }
                if (document.getElementById('ssn_field') != null) {

                    if (mode == 'add') {
                        document.getElementById('ssn_field').style.display = 'none';
                        document.getElementById('ssn_key_display_ssn').style.display = 'none';
                    }else{
                        document.getElementById('ssn_field').style.display = '';
                        document.getElementById('ssn_key_display_ssn').style.display = '';
                    }
                }
            }
        break;

        case '':
            if (member_type == 'p' || company_type == 'p') {
                if (document.getElementById('name_input_view') != null) {
                    document.getElementById('name_input_view').style.display = '';
                }
                if (document.getElementById('ssn_input_view') != null) {
                    document.getElementById('ssn_input_view').style.display = '';
                }
                document.getElementById("auth_tr").style.display = 'none';
            }
        break;
    }
}

function getCheckedValue(radioObj) {
    if (!radioObj)
        return "";
    var radioLength = radioObj.length;
    if (radioLength == undefined)
        if (radioObj.checked)
            return radioObj.value;
        else
            return "";
    for (var i = 0; i < radioLength; i++) {
        if (radioObj[i].checked) {
            return radioObj[i].value;
        }
    }
    return "";
}


function on_loaded_1(oj) {
    eval(oj.responseText);
}

// 실명인증
function check_name_auth(auth_type) {

    var f = document.frm;
    var f2 = document.frm2;

    if (auth_type == 'ssn') {

        if ( f2.name.value == '' ) {
            alert("실명을 입력하세요" ) ;
            f2.name.focus() ;

            return false;
        }

        if ( f2.name.value.match(/\s/)) {
            alert("이름에 공백이 들어 갈 수 없습니다." ) ;
            f2.name.focus();

            return false;
        }

        if ( f2.ssn1.value == '' ) {
            alert("주민 번호 앞 자리를 입력하세요" ) ;
            f2.ssn1.focus() ;

            return false;
        }

        if ( f2.ssn2.value == '' ) {
            alert("주민 번호 뒷 자리를 입력하세요" ) ;
            f2.ssn2.focus() ;

            return false;
        }



    }else if (auth_type == 'bssn') {

        if ( f2.bname.value == '' ) {
            alert("법인명을 입력하세요" ) ;
            f2.bname.focus() ;

            return false;
        }

        if ( f2.bname.value.match(/\s/)) {
            alert("법인명에 공백이 들어 갈 수 없습니다." ) ;
            f2.bname.focus();

            return false;
        }

        if ( f2.bssn1.value == '' ) {
            alert("법인 번호 앞 자리를 입력하세요" ) ;
            f2.bssn1.focus() ;

            return false;
        }

        if ( f2.bssn2.value == '' ) {
            alert("법인 번호 뒷 자리를 입력하세요" ) ;
            f2.bssn2.focus() ;

            return false;
        }



    }else if (auth_type == 'foreign') {

        if ( f2.fname.value == '' ) {
            alert("실명을 입력하세요" ) ;
            f2.fname.focus() ;

            return false;
        }
/*
        if ( f2.fname.value.match(/\s/)) {
            alert("실명에 공백이 들어 갈 수 없습니다." ) ;
            f2.fname.focus();

            return false;
        }
*/
        var auth_type = getCheckedValue(f2.foreigner_type);

        if (auth_type == 'f') {
            var title = '외국인등록번호';
        }else if (auth_type == 'p') {
            var title = '여권번호';
        }else if (auth_type == 'd') {
            var title = '국제운전면허증';
        }

        if ( f2.fssn.value == '' ) {
            alert(title+"번호를 입력하세요" );
            f2.fssn.focus() ;
            return false;
        }

    }


    g_auth_type = auth_type;

    if (sAuthSSLFlag == 'T') {

        AuthSSLManager.weave({
            // encrypt / decrypt
            'auth_mode': 'encrypt'
            // 엘리먼트 아이디 혹은 라디오박스는 name
            , 'aEleId': ['frm2::name','frm2::ssn1', 'frm2::ssn2', 'frm2::bname', 'frm2::bssn1', 'frm2::bssn2', 'frm2::fname', 'frm2::fssn']
            // callback function-name
            , 'auth_callbackName': 'sendNameAuthSSL'
        });

    } else {
        sendNameAuth();
    }

    return true;
}

function sendNameAuthSSL(output)
{
    if ( AuthSSLManager.isError(output) == true ) {
        alert("개인정보 암호화 실패. 관리자에게 문의해 주세요.");
        return false;
    }

    f2 = document.frm2;
    var member_type = getCheckedValue(f2.member_type);
    var auth_type = getCheckedValue(f2.foreigner_type);

    var registNameAUTH = '';
    if (typeof(document.frm.registNameAUTH) != 'undefined') {
        registNameAUTH = document.frm.registNameAUTH.value;
    }
    var sValue = '&encode_str='+output;
    if (g_auth_type == 'ssn') {
        sValue += '&registNameAUTH='+registNameAUTH;
    }


    sendRequest(on_loaded_1, '&member_type='+member_type+'&auth_type='+g_auth_type+sValue, 'POST', '/front/php/c/member_regist_ajax.php', true, true);
}

function sendNameAuth()
{
    f2 = document.frm2;
    var member_type = getCheckedValue(f2.member_type);
    var auth_type = getCheckedValue(f2.foreigner_type);

    var registNameAUTH = '';
    if (typeof(document.frm.registNameAUTH) != 'undefined') {
        registNameAUTH = document.frm.registNameAUTH.value;
    }
    'frm2::name','frm2::ssn1', 'frm2::ssn2', 'frm2::bname', 'frm2::bssn1', 'frm2::bssn2', 'frm2::fname', 'frm2::fssn'

    var sValue = '&name='+f2.name.value+'&ssn1='+f2.ssn1.value+'&ssn2='+f2.ssn2.value+'&bname='+f2.bname.value+'&bssn1='+f2.bssn1.value+'&bssn2='+f2.bssn2.value+'&fname='+f2.fname.value+'&fssn='+f2.fssn.value;
    if (g_auth_type == 'ssn') {
        sValue += '&registNameAUTH='+registNameAUTH;
    }
    sendRequest(on_loaded_1, '&member_type='+member_type+'&auth_type='+g_auth_type+sValue, 'POST', '/front/php/c/member_regist_ajax.php', true, true);
}


function fnIpinPopup() {
    var f2 = document.frm2;
    var f3 = document.frmIpin;

    // 회원구분
    var member_type = getCheckedValue(f2.member_type);
    f3.ipin_param1.value=member_type;

    window.name ="ipin_parent_window";
    window.open('', 'popupIpin','width=448, height=500');
    document.frmIpin.target = "popupIpin";
    document.frmIpin.action = "http://i-pin.cafe24.com/ipin/ipin_auth_request.php";
    document.frmIpin.submit();
}

function chkDateType(y,m,d) {//날짜형식 체크
    var yy,mm,dd;

    if (!isNumber(y) || !isNumber(m) || !isNumber(d)) {
        alert('2010-01-01 형식으로 입력해주세요');
        return false;
    }

    if (m.substr(0,1) == '0' && m.length > 1) {
        m = m.substr(1,1);
    }
    if (d.substr(0,1) == '0' && d.length > 1) {
        d = d.substr(1,1);
    }

    yy = parseInt(y);
    mm = parseInt(m);
    dd = parseInt(d);

    if ((yy < 1900) || (mm < 1 || mm > 12) || (dd < 1 || dd > 31)) {
        alert('입력하신 날짜를 다시 확인해 주세요');
        return false;
    }

    return true;
}

function isNumber(num) {//숫자여부 체크
    return (/^[0-9]+$/).test(num);
}

function decryptSubmit_Complete(output) {
    var output = decodeURIComponent(output);

    if ( AuthSSLManager.isError(output) == true ) {
        alert(output);
        return;
    }

    var parseStr = AuthSSLManager.unserialize(output);


    try {
        document.getElementById('name_val').innerHTML = parseStr.aMemberSecret.name;
    } catch(e) {}

    try {
        document.frm.name.value = parseStr.aMemberSecret.name;
    } catch(e) {}

    try {
        if (parseStr.aMemberSecret.ssn1 == undefined) {
            parseStr.aMemberSecret.ssn1='';
        }
        document.frm.ssn1.value = parseStr.aMemberSecret.ssn1;
    } catch(e) {}
    try {
        if (parseStr.aMemberSecret.ssn2 == undefined) {
            parseStr.aMemberSecret.ssn2='';
        }
        document.frm.ssn2.value = parseStr.aMemberSecret.ssn2;
    } catch(e) {}
    try {
        document.frm.zip1.value = parseStr.aMemberSecret.zip1;
    } catch(e) {}
    try {
        document.frm.zip2.value = parseStr.aMemberSecret.zip2;
    } catch(e) {}
    try {
        document.frm.addr1.value = parseStr.aMemberSecret.addr1;
    } catch(e) {}
    try {
        document.frm.addr2.value = parseStr.aMemberSecret.addr2;
    } catch(e) {}
    try {
        document.frm.phone1.value = parseStr.aMemberSecret.phone1;
    } catch(e) {}
    try {
        document.frm.phone2.value = parseStr.aMemberSecret.phone2;
    } catch(e) {}
    try {
        document.frm.phone3.value = parseStr.aMemberSecret.phone3;
    } catch(e) {}
    try {
        document.frm.mobile2.value = parseStr.aMemberSecret.mobile2;
    } catch(e) {}
    try {
        document.frm.mobile3.value = parseStr.aMemberSecret.mobile3;
    } catch(e) {}
    try {
        document.frm.email1.value = parseStr.aMemberSecret.email1;
    } catch(e) {}
    try {
        document.frm.email3.value = parseStr.aMemberSecret.email3;
    } catch(e) {}
    try {
        document.frm.lunar_calendar1.value = parseStr.aMemberSecret.lunar_calendar1;
    } catch(e) {}
    try {
        document.frm.lunar_calendar2.value = parseStr.aMemberSecret.lunar_calendar2;
    } catch(e) {}
    try {
        document.frm.lunar_calendar3.value = parseStr.aMemberSecret.lunar_calendar3;
    } catch(e) {}
    try {
        document.frm.wedding_anniversary1.value = parseStr.aMemberSecret.wedding_anniversary1;
    } catch(e) {}
    try {
        document.frm.wedding_anniversary2.value = parseStr.aMemberSecret.wedding_anniversary2;
    } catch(e) {}
    try {
        document.frm.wedding_anniversary3.value = parseStr.aMemberSecret.wedding_anniversary3;
    } catch(e) {}
    try {
        document.frm.life_partner_birthday1.value = parseStr.aMemberSecret.life_partner_birthday1;
    } catch(e) {}
    try {
        document.frm.life_partner_birthday2.value = parseStr.aMemberSecret.life_partner_birthday2;
    } catch(e) {}
    try {
        document.frm.life_partner_birthday3.value = parseStr.aMemberSecret.life_partner_birthday3;
    } catch(e) {}
    try {
        document.frm.hint_answer.value = parseStr.aMemberSecret.hint_answer;
    } catch(e) {}
    FrontComm.unsetLoding();

}

function cancel_agree() {
    try {
        var str_param = '&mode=cancel_aggreement';

        //결과처리 function, 파라미터, method, 호출파일, true, true)
        sendRequest( send_user_agreement, str_param, 'POST', '/front/php/naver_checkout/nc_cancel_user_agree_ajax.php', true, true ) ;
        return;
    }catch(e) {
        document.location.href=res;
    }
}
function send_user_agreement(oj) {

    if (!oj) return;
    if (!oj.responseText) return;

    try{
        eval( 'var aResData =' + oj.responseText );
    }catch(e) {
        return;
    }

    if (!aResData) return;

    if (aResData.sRetCode == '0000') {
        //if (!aResData.aData) return;
        alert('회원 정보 제공 동의가 철회되었습니다.');
        document.location.href = '/front/php/c/member_regist_f.php';
    } else if (aResData.sRetCode == 'FAIL') {
        alert('회원 정보 제공 동의철회가 실패되었습니다.');
    } else if (aResData.sRetCode == 'INVALID_AGGREE_INFO') {
        alert('이미 회원 정보 제공 동의가 철회되었거나 철회할 내용이 존재하지 않습니다.');
    }

    return;
}

function isCheckUnser14(oj)
{

    if (oj.value.length == 6) {
        var ssn1 = oj.value;
        var sAge;
        var _tmpAge = ssn1.substring( 0, 2) ;
        var _tmpAge2 = ssn1.substring( 2, 6) ;

        if (ssn1.substring(0,1) == 0) {
            sAge = '20'+_tmpAge;
        } else {
            sAge = '19'+_tmpAge;
        }
        var isUnder14;
        var today = new Date();//Data객체 참조
        var year = today.getYear(); //년
        var month = today.getMonth()+1; //월
        var date = today.getDate(); //일
        var tmp_month = (today.getMonth()+1 < 10) ? '0' : '';
        var tmp_date = (today.getDate() < 10) ? '0' : '';
        var imonth =tmp_month + month;
        var idate =tmp_date + date;
        var iAge = parseInt(year) - parseInt(sAge) + parseInt(1);

        if (iAge < 14) {
            isUnder14 ='T'
        }else if (iAge == 14) {
            var checkBirth = imonth+idate;
            if (checkBirth < _tmpAge2) isUnder14 = 'T';
        }

        if (isUnder14 == 'T') {
            if (document.getElementById('under14_msg') != null)
            {
                document.getElementById('under14_msg').style.display='';
            }
        }else{
            if (document.getElementById('under14_msg') != null)
            {
            document.getElementById('under14_msg').style.display='none';
            }
        }
    }

}

//휴대폰 인증 팝업
function fnMauthPopup() {

    var f2 = document.frm2;
    var f3 = document.frmMauth;

    // 회원구분
    var member_type = getCheckedValue(f2.member_type);
    f3.param1.value=member_type;
    f3.target = "mobileAuthTargetFrame";
    f3.action = "https://i-pin.cafe24.com/namecheck/echosting/?action=auth";
    f3.submit();
}

