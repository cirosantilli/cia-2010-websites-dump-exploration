//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
///// THIS JAVASCRIPT IS CODED BY C3TV PROGRAM TEAM.
///// 2004.07.07
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//********************************************************** 사용법 ******************************************************************
//	<SCRIPT LANGUAGE="javascript" SRC="./inc/c3tv.js"></SCRIPT>
//	var frm = document.writeForm;
//	// 이름 제한
//				if(!Check_Name(frm.name))
//				{
//					return false;
//				}
//************************************************************************************************************************************

	// 빈공간,스페이스바 입력 제한 (이름,아이디,패스워드)
	function Check_Blank(frm_obj,msg)
	{
		if (frm_obj.value == false)
		{
			alert(msg + " 입력하세요.");
			frm_obj.focus();
			return false;
		}
		else
		{
			return true;
		}
	}

	// 글자수 제한이 있는 빈공간,스페이스바 입력 제한 (이름,아이디,패스워드)
	function Check_Blank_Number(frm_obj,msg,number)
	{

		if ((frm_obj.value == false) || (frm_obj.value.length < number))
		{
			alert(msg + " " + number + "자 이상 입력하세요.");
			frm_obj.focus();
			return false;
		}
		else
		{
			return true;
		}
	}

	// 영문과 숫자만 사용가능  (아이디,패스워드)
	function Check_engChar_Num(frm_obj,msg)
	{
		var alpha = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-';
		var numeric = '1234567890';

		var nonkorean = alpha+numeric;

		var i ;
		for ( i=0; i < frm_obj.value.length; i++ )
		{
			if( nonkorean.indexOf(frm_obj.value.substring(i,i+1)) < 0)
			{
				break ;
			}
		}

		if ( i != frm_obj.value.length )
		{
			alert(msg + " 영문과 숫자만 가능합니다.");
			frm_obj.focus();
			return false ;
		}
		else{
			return true ;
		}

		return true;
	}

	// 첫글자는 영문만 사용 (아이디)
	function Check_first_engChar(frm_obj)
	{
		var id_name = frm_obj.value;

		if(!((id_name.charAt(0) >= 'A' && id_name.charAt(0) <= 'Z') || (id_name.charAt(0) >= 'a' && id_name.charAt(0) <= 'z')))
		{
			alert("아이디의 첫글자는 영문만 사용할 수 있습니다.");
			frm_obj.focus();
			return false;
		}
		else
		{
			return true;
		}
	}

	// 숫자 체크 (전화번호,우편번호에 사용)
	function Check_Num(frm_obj,msg)
	{
		if(isNaN(frm_obj.value))
		{
			alert(msg + " 숫자만 가능합니다.");
			frm_obj.focus();
			return false;
		}
		else
		{
			return true;
		}
	}

	// 숫자체크 (가격에 사용)
	function Check_price(frm_obj,msg)
	{
		var numeric = '1234567890';

		var i ;
		for ( i=0; i < frm_obj.value.length; i++ )
		{
			if( numeric.indexOf(frm_obj.value.substring(i,i+1)) < 0)  // indexof는 해당문자열의 위치값 리턴
			{
				break ;
			}
		} // for

		if ( i != frm_obj.value.length )
		{
			alert(msg + " 숫자를 입력하세요.");
			frm_obj.focus();
			return false ;
		}
		else
		{
			return true ;    // 정상적으로 입력되었음
		}

		return false;
	}

	// 길이보기 (가격)
	function Check_length(frm_obj,msg)
	{
		if (frm_obj.value.length == 0)
		{
			alert(msg + " 입력하세요.");
			frm_obj.focus();
			return false ;
		}
		else
		{
			return true;
		}
		return false;
	}

	// 가격에 콤마넣기
	function commaNum(num)
	{
		if (num < 0)
		{
			num *= -1;
			var minus = true
		}
    else
    {
    	var minus = false
		}

    var dotPos = (num+"").split(".")
    var dotU = dotPos[0]
    var dotD = dotPos[1]
    var commaFlag = dotU.length%3

    if(commaFlag)
    {
    	var out = dotU.substring(0, commaFlag)
      if (dotU.length > 3) out += ","
    }
    else var out = ""

    for (var i=commaFlag; i < dotU.length; i+=3)
    {
    	out += dotU.substring(i, i+3)
      if( i < dotU.length-3) out += ","
    }

    if(minus) out = "-" + out
    if(dotD) return out + "." + dotD
    else return out
	}

	// 특수문자 체크   (이름,기타문자 체크시 사용)
	function Check_nonChar(frm_obj,msg)
	{
		var nonchar1 = '~`!@#$%^&*()-_=+\|<>?[],./;:"';
		var nonchar2 = '\\"';
		var numeric = '1234567890';

		var nonkorean = nonchar1+nonchar2+numeric;

		var i ;
		for ( i=0; i < frm_obj.value.length; i++ )
		{
			if( nonkorean.indexOf(frm_obj.value.substring(i,i+1)) > 0)  // indexof는 해당문자열의 위치값 리턴
			{
				break ;
			}
		} // for

		if ( i != frm_obj.value.length )
		{
			alert(msg + " 특수문자나 숫자는 입력할 수 없습니다.");
			frm_obj.focus();
			return false ;   // 특수문자가 있음
		}
		else
		{
			return true ;    // 정상적으로 입력되었음
		}

		return false;
	}

	// 특수문자 체크 (쌍따옴표 사용못함)
	function Check_nonSpecial_Double_Char(frm_obj,msg)
	{
		var nonchar = '\\"';
		var nonkorean = nonchar

		var i ;
		for ( i=0; i < frm_obj.value.length; i++ )
		{
			if( nonkorean.indexOf(frm_obj.value.substring(i,i+1)) > 0)  // indexof는 해당문자열의 위치값 리턴
			{
				break ;
			}
		} // for

		if ( i != frm_obj.value.length )
		{
			alert(msg + " 쌍따옴표는 입력할 수 없습니다.");
			frm_obj.focus();
			return false ;   // 특수문자가 있음
		}
		else
		{
			return true ;    // 정상적으로 입력되었음
		}

		return false;
	}

	// select box체크에 사용
	function Check_Select(frm_obj,msg)
	{
		if (frm_obj.value == false)
		{
			alert(msg + " 선택하세요.");
			frm_obj.focus();
			return false;
		}
		else
		{
			return true;
		}
	}

//-------------------------------------------- 자바스크립에서 실제사용할 함수 -----------------------------------------------
	// 아이디 체크
	function Check_ID(frm_obj)
	{
		if (!Check_Blank_Number(frm_obj,"아이디를",4))
		{
			return false;
		}
		if (!Check_engChar_Num(frm_obj,"아이디는"))
		{
			return false;
		}
		return true;
	}

	// 비밀번호 체크
	function Check_Passwd(frm_obj)
	{
		if (!Check_Blank_Number(frm_obj,"비밀번호는",4))
		{
			return false;
		}
		if (!Check_engChar_Num(frm_obj,"비밀번호는"))
		{
			return false;
		}
		return true;
	}

	// 이름 체크
	function Check_Name(frm_obj)
	{
		if (!Check_Blank_Number(frm_obj,"이름을",2))
		{
			return false;
		}
		if (!Check_nonChar(frm_obj,"이름에는"))
		{
			return false;
		}
		return true;
	}

  // 이메일 체크
	function Check_Email(frm_obj)
	{
		var email = frm_obj.value;
		var email_1 = "";
		var email_2 = "";
		var check_point = 0;

		if(!Check_Blank(frm_obj,"이메일을"))
		{
			return false;
		}

		if (email.indexOf("@") < 0 ) {
			alert("이메일에 @ 가 빠져있습니다.");
			frm_obj.focus();
			return false;
		}
		if (email.indexOf(".") < 0 ) {
			alert("이메일에 . 가 빠져있습니다.");
			frm_obj.focus();
			return false;
		}

		if (email.indexOf("|") >= 0 ) {
			alert("이메일에 | 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email.indexOf(">") >= 0 ) {
			alert("이메일에 > 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email.indexOf("<") >= 0 ) {
			alert("이메일에 < 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email.indexOf(" ") >= 0 ) {
			alert("이메일에 스페이스는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}

	  for (var j = 0 ; j < email.length; j++)
	  {
	  	if ( email.substring(j, j + 1) != "@"  && check_point == 0 )
	  	{
				email_1 = email_1 + email.substring(j, j + 1)
	    }
	    else if ( email.substring(j, j + 1) == "@" )
	    {
				check_point = check_point + 1;
	    }
	    else
	    {
	    	email_2 = email_2 + email.substring(j, j + 1);
	    }
	  } // for

		if (email_1.length < 3 )
		{
			alert("이메일에 @ 앞자리는 3자리이상 입력하셔야합니다.");
			frm_obj.focus();
			return false;
		}
		if (email_2.length < 2 )
		{
			alert("이메일에 @ 뒷자리는 2자리이상 입력하셔야합니다.");
			frm_obj.focus();
			return false;
		}

		if (check_point > 1 )
		{
			alert("이메일에 @ 는 1번이상 들어갈수 없습니다.");
			frm_obj.focus();
			return false;
		}

		if (email_2.indexOf("(") >= 0 )
		{
			alert("이메일에 ( 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf("(") >= 0 )
		{
			alert("이메일에 ( 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf(")") >= 0 )
		{
			alert("이메일에 ) 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf(",") >= 0 )
		{
			alert("이메일에 , 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf(";") >= 0 )
		{
			alert("이메일에 ; 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf(":") >= 0 )
		{
			alert("이메일에 : 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf("/") >= 0 )
		{
			alert("이메일에 / 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf("[") >= 0 )
		{
			alert("이메일에 [ 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf("]") >= 0 )
		{
			alert("이메일에 ] 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf("{") >= 0 )
		{
			alert("이메일에 { 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf("}") >= 0 )
		{
			alert("이메일에 } 는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		if (email_2.indexOf(" ") >= 0 )
		{
			alert("이메일에 스페이스는 포함할수 없습니다..");
			frm_obj.focus();
			return false;
		}
		return true;
	}

	// 주민번호 유효성 체크
	function JuminCheck(frm_obj1,frm_obj2)
	{
		var jumin_number = frm_obj1.value + frm_obj2.value;

		// 스페이스바 체크
		if (!Check_Blank(frm_obj1,"앞자리 주민등록번호를"))
		{
			return false;
		}
		if (!Check_Blank(frm_obj2,"뒷자리 주민등록번호를"))
		{
			return false;
		}

  	// 유효성 체크
    if(jumin_number.charAt(12) == (( 11 - ((jumin_number.charAt(0)*2+jumin_number.charAt(1)*3+jumin_number.charAt(2)*4+jumin_number.charAt(3)*5+jumin_number.charAt(4)*6+jumin_number.charAt(5)*7+jumin_number.charAt(6)*8+jumin_number.charAt(7)*9+jumin_number.charAt(8)*2+jumin_number.charAt(9)*3+jumin_number.charAt(10)*4+jumin_number.charAt(11)*5)% 11)))%10)
    {
      return true;
    }
    else
    {
    	alert("올바른 주민등록번호가 아닙니다.");
    	frm_obj1.focus();
      return false;
    }
  }

  // 일반 전화번호 체크
  function Check_Phone(frm_obj1,frm_obj2,frm_obj3)
  {
  	if (!Check_Blank(frm_obj1,"지역번호를"))
  	{
  		return false;
  	}
  	if (!Check_Num(frm_obj1,"지역번호는"))
  	{
  		return false;
  	}

  	if (!Check_Blank(frm_obj2,"국번을"))
  	{
  		return false;
  	}
  	if (!Check_Num(frm_obj2,"국번은"))
  	{
  		return false;
  	}

  	if (!Check_Blank(frm_obj3,"전화번호를"))
  	{
  		return false;
  	}
  	if (!Check_Num(frm_obj3,"전화번호는"))
  	{
  		return false;
  	}
  	return true;
  }

  // 휴대전화번호 체크
  function Check_Cellphone(frm_obj1,frm_obj2,frm_obj3)
  {
  	if (!Check_Blank(frm_obj1,"휴대전화번호를"))
  	{
  		return false;
  	}
  	if (!Check_Num(frm_obj1,"휴대전화번호는"))
  	{
  		return false;
  	}
  	if (frm_obj1.value != "010" && frm_obj1.value != "011" && frm_obj1.value != "016" && frm_obj1.value != "017" && frm_obj1.value != "018" && frm_obj1.value != "019")
  	{
  		alert("휴대전화번호를 정확히 입력하세요.");
  		frm_obj1.focus();
  		return false;
  	}

  	if (!Check_Blank(frm_obj2,"휴대전화번호를"))
  	{
  		return false;
  	}
  	if (!Check_Num(frm_obj2,"휴대전화번호는"))
  	{
  		return false;
  	}

  	if (!Check_Blank(frm_obj3,"휴대전화번호를"))
  	{
  		return false;
  	}
  	if (!Check_Num(frm_obj3,"휴대전화번호는"))
  	{
  		return false;
  	}
  	return true;
  }

  // 우편번호 체크
  function Check_Zipcode(frm_obj)
  {
  	if (!Check_Blank(frm_obj,"우편번호를"))
  	{
  		return false;
  	}
  	if (!Check_Num(frm_obj,"우편번호는"))
  	{
  		return false;
  	}
  	return true;
  }

  // 주소 체크
  function Check_Main_Juso(frm_obj)
  {
  	if (!Check_Blank(frm_obj,"주소를"))
  	{
  		return false;
  	}
  	return true;
  }

  function Check_Rest_Juso(frm_obj)
  {
  	if (!Check_Blank(frm_obj,"나머지 주소를"))
  	{
  		return false;
  	}
  	return true;
  }

  // 생일 체크
  function Check_Birthday(frm_obj1,frm_obj2,frm_obj3)
  {
  	// 년도 체크
  	if (!Check_Blank(frm_obj1,"생일 년도 4자리를 숫자로"))
  	{
  		return false;
  	}
  	if (!Check_Num(frm_obj1,"생일 년도는 4자리"))
  	{
  		return false;
  	}
  	if (frm_obj1.value.length != 4)
  	{
  		alert("생일 년도는 4자리숫자만 가능합니다.");
  		frm_obj1.focus();
  		return false;
  	}

  	// 월 체크
  	if (!Check_Blank(frm_obj2,"생일 월을 숫자로"))
  	{
  		return false;
  	}
  	if (!Check_Num(frm_obj2,"생일 월은"))
  	{
  		return false;
  	}
  	if (frm_obj2.value < 1 || frm_obj2.value > 12)
  	{
  		alert("생일 월은 1~12월 사이에서 입력하세요.");
  		frm_obj2.focus();
  		return false;
  	}

  	// 일 체크
  	var day_limit = 0;

  	if (frm_obj2.value == 1 || frm_obj2.value == 3 || frm_obj2.value == 5 || frm_obj2.value == 7 || frm_obj2.value == 8 || frm_obj2.value == 10 || frm_obj2.value == 12)
  	{
  		day_limit = 31;
  	}
  	else if (frm_obj2.value == 4 || frm_obj2.value == 6 || frm_obj2.value == 9 || frm_obj2.value == 11)
  	{
  		day_limit = 30;
  	}
  	else
  	{
  		if (((frm_obj1.value % 4 == 0) && (frm_obj1.value % 100 != 0)) || (frm_obj1.value % 400 == 0)) // 윤달 체크
  		{
  			day_limit = 29;
  		}
  		else
  		{
  			day_limit = 28;
  		}
  	}
  	if (!Check_Blank(frm_obj3,"생일 일자를 숫자로"))
  	{
  		return false;
  	}
  	if (!Check_Num(frm_obj3,"생일 일자는"))
  	{
  		return false;
  	}
  	if (frm_obj3.value > day_limit)
  	{
  		alert("생일 일자가 " + day_limit + " 보다 큽니다. \r\n 다시 입력해 주세요.");
  		frm_obj3.focus();
  		return false;
  	}
  	return true;
  }

	// 교회명 체크
	function Check_CH_Name(frm_obj)
	{
		if (!Check_Blank_Number(frm_obj,"교회명을",2))
		{
			return false;
		}
		if (!Check_nonhanChar(frm_obj,"교회명에"))
		{
			return false;
		}
		return true;
	}

	//---------------------------------------- 게시판 및 자료실 글등록,답변,수정,삭제시 사용 ----------------------------------


/*
*	입력된 문자열 길이 검사
*/
function contentsLength(frm, lenStr)
{
	var length = calculateMsgLength(document.getElementById(frm).value);
	document.getElementById("NOW_LENGTH").innerHTML = length;
	if (length > lenStr) {
		//alert("최대 "+lenStr+" 바이트까지 남기실 수 있습니다.\r\n초과된 " + (length - lenStr) + "바이트는 자동으로 삭제됩니다.");
		alert("최대글자수를 초과하였습니다.");
		document.getElementById(frm).value = assertMsgLength(document.getElementById(frm).value, lenStr);
	}
}
		

/*
*	문자열 길이 반환
*/
function calculateMsgLength(message)
{
	var nbytes = 0;
	
	for (i=0; i<message.length; i++) {
		var ch = message.charAt(i);
		
		if (escape(ch).length > 4) {
			nbytes += 2;
		} else if (ch != "\r") {
			nbytes++;
		}
	}
			
	return nbytes;
}


/*
*	문자열 길이만큼 잘라 변환
*/			
function assertMsgLength(message, maximum)
{
	var inc = 0;
	var nbytes = 0; 
	var msg = "";
	var msglen = message.length;

	for (i=0; i<msglen; i++) {
		var ch = message.charAt(i);

		if (escape(ch).length > 4) {
			inc = 2;
		} else if (ch != "\r") {
			inc = 1;
		}

		if ((nbytes + inc) > maximum) {
			break;
		}

		nbytes += inc;
		msg += ch;
	}

	document.getElementById("NOW_LENGTH").innerHTML = nbytes;
	return msg;
}