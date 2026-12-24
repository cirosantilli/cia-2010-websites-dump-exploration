/**
 * ?? ????? ??? ??? ????.
 */
function Add_Comma( obj )
{
 var tmp = Reverse(obj.value);

    var Acc = "";

    if (tmp.indexOf(",") > -1) {
        return;
    }

    for(var i = 0; i < tmp.length; i = i + 3) {

     Acc += tmp.substr(i, 3);
     if (i + 3 < obj.value.length)
      Acc += ",";
    }

    obj.value = Reverse(Acc);
 return;
}

/**
 * ??? ???.
 */
function Del_Comma( obj )
{
 var tmp = obj.value;
 while (tmp.indexOf(",") > -1)
     tmp = tmp.replace(",", "");
    obj.value = tmp;
    return;
}

function Reverse( Str )
{
 var ret = "";

 for (var i = 0; i < Str.length; i++)
  ret = Str.substr(i, 1) + ret;

 return ret;
}

/**
 * byte ´ÜÀ§·Î ±ÛÀÚ¼ö Á¦ÇÑ
 * ari_max : ÇÑ±ÛÀ» ±âÁØÀ¸·Î ÇÑ Á¦ÇÑ ±ÛÀÚ ¼ö
 * ¿µ¹®Àº ÀÚµ¿À¸·Î ari_max * 2°¡ µÊ
 * ¿¹ : <textarea name="memo" id="memo" onChange="fc_chk_byte(this, 1000);" onKeyUp="fc_chk_byte(this, 1000);">
 */
function fc_chk_byte(aro_name,ari_max) {
   var ls_str     = aro_name.value;
   var li_str_len = ls_str.length;
   //var li_max      = ari_max * 2;
   var li_max      = ari_max;
   var i           = 0;
   var li_byte     = 0;
   var li_len      = 0;
   var ls_one_char = "";
   var ls_str2     = "";

  for(i=0; i< li_str_len; i++) {
	  ls_one_char = ls_str.charAt(i);
	  if (escape(ls_one_char).length > 4) li_byte += 2;
	  else li_byte++;
	  if (li_byte <= li_max) li_len = i + 1;
  }

  if(li_byte > li_max) {
		alert("ÇÑ±Û " +  ari_max + " ±ÛÀÚ, ¿µ¹® "+ari_max*2+" ±ÛÀÚ¸¦ ÃÊ°ú ÀÔ·ÂÇÒ¼ö ¾ø½À´Ï´Ù.\n\nÃÊ°úµÈ ³»¿ëÀº ÀÚµ¿À¸·Î »èÁ¦ µË´Ï´Ù.");
	  ls_str2 = ls_str.substr(0, li_len);
	  aro_name.value = ls_str2;
   }
   aro_name.focus();   
}

/**
 * ¹®ÀÚ¿­¿¡¼­ Æ¯Á¤ ºÎºÐÀ» »èÁ¦
 * @param   psSocialNo  Ã¼Å©ÇÒ ÁÖ¹Îµî·Ï ¹øÈ£
 * @param   psDelString »èÁ¦ÇÒ ¹®ÀÚ¿­
 * @return  boolean   ÁÖ¹Îµî·Ï¹øÈ£ÀÎÁö ¿©ºÎ
 *
 */
function deleteString(psString, psDelString)
{
	if (psString == null || psString == "")
		return "";

	var tnIdx = psString.indexOf(psDelString);

	if (tnIdx == -1) return psString;

	var tsPrev = "";
	while(psString.indexOf(psDelString) != -1)
	{
		tsPrev = tsPrev + psString.substring(0,psString.indexOf(psDelString));
		psString = psString.substring(psString.indexOf(psDelString) + 1);
	}

	return tsPrev + psString;
}

//ÀÌ¸ÞÀÏÃ¼Å©
function checkEmailAddr(psUrl) {
	var taEmailData = psUrl.split("@");

	if(taEmailData.length != 2 || taEmailData[0].length < 1 || taEmailData[1].length < 1 ) {
		return false;
	}
	if( !checkEmailString(taEmailData[0], 'Y') ) return false;

	var taDomainData = taEmailData[1].split(".");
	var tbRetVal = false;

	if(taDomainData.length == 2) {
		if(taDomainData[1] == 'com' || taDomainData[1] == 'net' || taDomainData[1] == 'org' ||
			 taDomainData[1] == 'name' || taDomainData[1] == 'biz' || taDomainData[1] == 'info' ||
			 taDomainData[1] == 'tv'  || taDomainData[1] == 'cc' || taDomainData[1] == 'dj' ||
			 taDomainData[1] == 'to' || taDomainData[1] == 'cn' || taDomainData[1] == 'jp') {
			if( !checkEmailString(taDomainData[0], 'Y') ) tbRetVal = false;
			else tbRetVal = true;
		}
	} else if(taDomainData.length == 3) {
		if(taDomainData[2] == 'com' || taDomainData[2] == 'net' || taDomainData[2] == 'org' ||
			 taDomainData[2] == 'co' || taDomainData[2] == 'ne' || taDomainData[2] == 'or' ||
			 taDomainData[2] == 'pe' || taDomainData[2] == 'kr')
			if( !checkEmailString(taDomainData[0], 'Y') ) tbRetVal = false;
			else if( !checkEmailString(taDomainData[2], 'N') ) tbRetVal = false;
			else tbRetVal = true;
	}

	return tbRetVal;
}

function checkEmailString(psString, psType) {
	var tsChkString = '0123456789abcdefghijklmnopqrstuvwxyz';
	var tsChkString2 = '0123456789abcdefghijklmnopqrstuvwxyz-_';

	if(psString == null || psString == '') return false;
	psString = psString.toLowerCase();

	for(var i=0; i<psString.length; i++) {
		if( psType == 'Y') {
			if( i == 0 || i == psString.length-1 ) {
		    if(tsChkString.indexOf(psString.charAt(i)) == -1) {
		    	return false;
		    }
		  } else {
		    if(tsChkString2.indexOf(psString.charAt(i)) == -1) {
		    	return false;
		    }
		  }
		} else {
	    if(tsChkString.indexOf(psString.charAt(i)) == -1) {
	    	return false;
	    }
		}
	}

	return true;
}

function isValidEmailAddr(emailStr)
{
    var matchArray = emailStr.match(/^(.+)@(.+)\.(.+)$/)
    if (matchArray == null)
	{
      alert("ÀüÀÚ¿ìÆíÁÖ¼Ò¸¦ È®ÀÎÇØÁÖ¼¼¿ä: " + emailStr);
	  form1.wbdeml.focus();
      return false;
    }
    return true;
}

/**
 *¹®Àå¿¡¼­ ´Ü¾î Ä¡È¯ÇÏ±â
 *
 * @param s : Ä¡È¯ÇÒ ´ë»ó
 * @param t : target ¹®ÀÚ¿­
 * @param u : º¯°æµÇ´Â ¹®ÀÚ¿­
 * @return
 */
function js_replace(s, t, u) {
  i = s.indexOf(t);
  r = "";
  if (i == -1)
    return s;
  r += s.substring(0,i) + u;
  if ( i + t.length < s.length)
    r += js_replace(s.substring(i + t.length, s.length), t, u);
  return r;
}

/**
 * µÎ ½Ã°£ÀÌ ¸îÀÏ Â÷ÀÌÀÎÁö ±¸ÇÑ´Ù.
 *
 * @param time1
 * @param time2
 * @return
 */
function getDayInterval(time1, time2)
{
  var date1 = toTimeObject(time1);
  var date2 = toTimeObject(time2);
  var day   = 1000 * 3600 * 24;

  return parseInt((date2 - date1) / day, 10);
}

/**
 * Time ½ºÆ®¸µÀ» ÀÚ¹Ù½ºÅ©¸³Æ® Date °´Ã¼·Î º¯È¯ÇÑ´Ù.
 *
 * @param time	Time ¹®ÀÚ¿­
 * @return
 */
function toTimeObject(time)
{
  var year  = time.substr(0,4);
  var month = time.substr(4,2) - 1; // 1¿ù=0, 12¿ù=11
  var day   = time.substr(6,2);
  var hour  = time.substr(8,2);
  var min   = time.substr(10,2);

  return new Date(year,month,day,hour,min);
}

/**
 * ÇöÀç Ò´À» YYYYÇü½ÄÀ¸·Î ¸®ÅÏ
 *
 * @return
 */
function getYear()
{
  return getCurrentTime().substr(0,4);
}

/**
 * ÇöÀç êÅÀ» MMÇü½ÄÀ¸·Î ¸®ÅÏ
 *
 * @return
 */
function getMonth()
{
  return getCurrentTime().substr(4,2);
}

/**
 * ÇöÀç ìíÀ» DDÇü½ÄÀ¸·Î ¸®ÅÏ
 *
 * @return
 */
function getDay()
{
  return getCurrentTime().substr(6, 2);
}

function getHours()
{
  return getCurrentTime().substr(8,2);
}

/**
 * ÇöÀç ½Ã°¢À» Time Çü½ÄÀ¸·Î ¸®ÅÏÇÑ´Ù.
 *
 * @return
 */
function getCurrentTime()
{
  return toTimeString(new Date());
}

/**
 * ÀÚ¹Ù½ºÅ©¸³Æ® Date °´Ã¼¸¦ Time ¹®ÀÚ¿­·Î º¯È¯ÇÑ´Ù.
 *
 * @param date	Date °´Ã¼
 * @return
 */
function toTimeString(date)
{
  var year  = date.getFullYear();
  var month = date.getMonth() + 1; // 1¿ù=0, 12¿ù=11
  var day   = date.getDate();
  var hour  = date.getHours();
  var min   = date.getMinutes();
  var sec   = date.getSeconds();

  if(("" + month).length == 1) {month = "0" + month;}
  if(("" + day).length == 1) {day = "0" + day;}
  if(("" + hour).length == 1) {hour = "0" + hour;}
  if(("" + min).length == 1) {min = "0" + min;}
  if(("" + sec).length == 1) {sec = "0" + sec;}

  return("" + year + month + day + hour + min + sec)
}

/**
 * ³¯Â¥ÀÇ À¯È¿¼º Ã¼Å©
 * - ÀÔ·ÂÇü½Ä isValidDate('yyyyMMdd');
 */
function isValidDate(s) { 
  //var pt = /^\d{4}-\d{2}-\d{2}$/; 
  //if (!pt.test(s)) return false;
  if(s.length < 8) return false;
  var y = parseInt(s.substr(0,4), 10); 
  var m = parseInt(s.substr(4,2), 10) - 1; // 1¿ù=0, 12¿ù=11
  var d = parseInt(s.substr(6,2), 10); 
  var dt = new Date(y, m, d); 
  if (dt.getYear() == y && dt.getMonth() == m && dt.getDate() == d) { 
      return true; 
  } else {
      return false; 
  }
}


/**
 * ÀÚ¹Ù½ºÅ©¸³Æ® ÇöÀç FieldÀÇ °ªÀÌ ¼ýÀÚÀÎÁö Ã¼Å©
 *
 * @param date	Date °´Ã¼
 * @return
 */
function isDigit()
{
	if((event.keyCode<48) || (event.keyCode>57))
	{
		alert('¼ýÀÚ¸¸ ÀÔ·ÂÇÏ¼¼¿ä');
		window.event.srcElement.focus();
		event.returnValue=false;
	}
}


/**
 * V-10. °´Ã¼ÀÇ °ªÀÌ ÁÖ¹Î¹øÈ£¿¡ ÀûÇÕÇÑÁö °Ë»çÇÑ´Ù.
 *
 * @param obj1	°´Ã¼1 ID
 * @param obj2	°´Ã¼2 ID
 * @return
 */
 function isJumin(obj1, obj2)
{
	if(isNull(obj1.value)) {
	    obj1.focus();
		return false;
	}

	if(isNull(obj2.value)) {
	    obj2.focus();
		return false;
	}

	var str1 = obj1.value;
	var str2 = obj2.value;

	if(!isValidSize(obj1, 6, 6))
	{
		obj1.focus();
		return false;
	}

	if(!isValidSize(obj2, 7, 7))
	{
		obj2.focus();
		return false;
	}

	var hap = 0;
	for(var i = 0; i < 6; i++)
	{
		var temp = str1.charAt(i) *(i+2);
		hap += temp;
	}

	var n1 = str2.charAt(0);
	var n2 = str2.charAt(1);
	var n3 = str2.charAt(2);
	var n4 = str2.charAt(3);
	var n5 = str2.charAt(4);
	var n6 = str2.charAt(5);
	var n7 = str2.charAt(6);

	hap += n1*8+n2*9+n3*2+n4*3+n5*4+n6*5;
	hap %= 11;
	hap = 11 - hap;
	hap %= 10;

	if(hap != n7)
	{
        obj1.focus();
		return false;
	}

	return true;
}


function isNull(obj, msg) {
  if(obj.value == "") {
    if(msg) {
      alert(msg);
    }
    obj.focus();
    return true;
  }
  return false;
}


/**
 * V-2. ÀÔ·Â°ªÀÇ Å©±â¸¦ °Ë»çÇÑ´Ù.
 *
 * @param obj	°´Ã¼ ID
 * @param min	ÃÖ¼Ò ÀÚ¸®¼ö
 * @param max	ÃÖ´ë ÀÚ¸®¼ö
 * @return
 */
function isValidSize(obj, min, max)
{

	if(isNull(obj.value)) {
	     obj.focus();
		return false;
	}

	var str = js_AllTrim(obj.value);

	if(!(str.length >= min && str.length <= max))
	{
        obj.focus();
		return false;
	}

	return true;
}

/**
 * ¹®ÀÚ¿­ ¾Õ,µÚÀÇ °ø¹éÀ» »èÁ¦ÇÑ´Ù.
 */
function js_AllTrim(src) {
  len = src.length;
  for(i = 0;i < len; i++) {
    if (src.charAt() != " ")
      break;
  }
  if (i >= len)
    return "";

  for (j = len - 1; j >= i; j--) {
    if (src.charAt(j) != " ")
      break;
  }
  return src.substring(i, j + 1);
}

/**
 * °´Ã¼ÀÇ °ªÀÌ ÀüÈ­¹øÈ£¿¡ ÀûÇÕÇÑÁö °Ë»çÇÑ´Ù.
 *
 * @param obj1	°´Ã¼1 ID
 * @param obj2	°´Ã¼2 ID
 * @param obj3	°´Ã¼3 ID
 * @return
 */
function isPhone(obj1, obj2, obj3)
{
	if(obj1&&obj2&&obj3){
		if(isNull(obj1.value)) {
			obj1.focus();
			return false;
		}


		if(isNull(obj2.value)) {
			obj2.focus();
			return false;
		}


		if(isNull(obj3.value)) {
			obj3.focus();
			return false;
		}

		var str1 = js_AllTrim(obj1.value);
		var str2 = js_AllTrim(obj2.value);
		var str3 = js_AllTrim(obj3.value);

		if(!isNumber(obj1) || !isValidSize(obj1, 2, 3))
		{
			return false;
		}

		var ddd = ["02", "051", "053", "032", "062", "042", "052", "031", "033", "041", "043", "054", "055", "061", "063", "064"];

		var flag = false;
		for(var i=0;i<ddd.length;i++)
		{
			if(ddd[i] == str1)
			{
				flag = true;
			}

		}

		if(!flag)
		{
			obj1.focus();
			return false;
		}

		if(!isNumber(obj2) || !isValidSize(obj2, 3, 4))
		{
			obj2.focus();
			return false;
		}

		if(!isNumber(obj3) || !isValidSize(obj3, 4, 4))
		{
			obj3.focus();
			return false;
		}

		return true;
	}else{
		var tmp = js_replace(js_AllTrim(obj1),"-","");
		if(tmp.length <9){
			return false;
		}
		
		var phone1 = "";
		var phone2 = "";
		var phone3 = "";
		
		if(tmp.substring(0,2) == "02"){
			phone1 = tmp.substring(0, 2);
			phone2 = tmp.substring(2, (tmp.length - 4));
			phone3 = tmp.substring((tmp.length - 4));
		} else{
			phone1 = tmp.substring(0, 3);
			phone2 = tmp.substring(3, (tmp.length - 4));
			phone3 = tmp.substring((tmp.length - 4));	
		}
		
		if(isNull(phone1) || isNull(phone2) || isNull(phone3)) {
			return false;
		}
		if(isNaN(phone1) || phone1.length <2 ){
			return false;
		}
		var ddd = ["02", "051", "053", "032", "062", "042", "052", "031", "033", "041", "043", "054", "055", "061", "063", "064"];

		var flag = false;
		for(var i=0;i<ddd.length;i++){
			if(ddd[i] == phone1){
				flag = true;
			}
		}
		if(!flag){
			return false;
		}
		if(isNaN(phone2) || phone2.length <3 ){
			return false;
		}
		if(isNaN(phone3) || phone3.length < 4){
			return false;
		}
		
		if(obj1 != (phone1+"-"+phone2+"-"+phone3)){
			return false;
		}
		return true;
	}

}

/**
 * °´Ã¼ÀÇ °ªÀÌ ÈÞ´ëÀüÈ­¹øÈ£¿¡ ÀûÇÕÇÑÁö °Ë»çÇÑ´Ù.
 *
 * @param obj1	°´Ã¼1 ID
 * @param obj2	°´Ã¼2 ID
 * @param obj3	°´Ã¼3 ID
 * @return
 */
function isCellular(obj1, obj2, obj3)
{
	if(obj1&&obj2&&obj3){
		if(isNull(obj1.value)) {
			obj1.focus();
			return false;
		}


		if(isNull(obj2.value)) {
			obj2.focus();
			return false;
		}

		if(isNull(obj3.value)) {
			obj3.focus();
			return false;
		}

		var str1 = js_AllTrim(obj1.value)
		var str2 = js_AllTrim(obj2.value)
		var str3 = js_AllTrim(obj3.value)

		if(!isNumber(obj1) || !isValidSize(obj1, 3, 4))
		{
			obj1.focus();
			return false;
		}

		var ddd =["010","011","016","017","018","019","0505"];

		var flag = false;
		for(var i = 0; i < ddd.length;i++) {
			if(ddd[i] == str1)
			{
				flag = true;
			}
		}

		if(!flag)
		{
			obj1.focus();
			return false;
		}

		if(!isNumber(obj2) || !isValidSize(obj2, 3, 4))
		{
			obj2.focus();
			return false;
		}

		if(!isNumber(obj3) || !isValidSize(obj3, 4, 4))
		{
			obj2.focus();
			return false;
		}

		return true;
	}else{
		var tmp = js_replace(js_AllTrim(obj1),"-","");
		if(tmp.length <10){
			return false;
		}

		var phone1 = "";
		var phone2 = "";
		var phone3 = "";
		
		if(tmp.substring(0,4) == "0505"){
			phone1 = tmp.substring(0, 4);
			phone2 = tmp.substring(4, (tmp.length - 4));
			phone3 = tmp.substring((tmp.length - 4));
		} else{
			phone1 = tmp.substring(0, 3);
			phone2 = tmp.substring(3, (tmp.length - 4));
			phone3 = tmp.substring((tmp.length - 4));
		}
		
		if(isNull(phone1) || isNull(phone2) || isNull(phone3)) {
			return false;
		}
		if(isNaN(phone1) || phone1.length <2 ){
			return false;
		}
		
		var ddd =["010","011","016","017","018","019","0505"];

		var flag = false;
		for(var i=0;i<ddd.length;i++){
			if(ddd[i] == phone1){
				flag = true;
			}
		}
		
		if(!flag){
			return false;
		}
		
		if(isNaN(phone2) || phone2.length <3 ){
			return false;
		}
		
		if(isNaN(phone3) || phone3.length < 4){
			return false;
		}
		
		if(obj1 != (phone1+"-"+phone2+"-"+phone3)){
			return false;
		}
		
		return true;
	}

}

//obj¿¡ ÀÔ·ÂµÈ °ªÀÌ ¼ýÀÚÀÎÁö °Ë»çÇÑ´Ù.
function isNumber(obj) {
  var str = obj.value; 
  if(str.length == 0) 
    return false; 

  for(var i=0; i < str.length; i++) { 
    if(!('0' <= str.charAt(i) && str.charAt(i) <= '9'))
      return false;
  }
  return true;
}
/**
 * ¼ýÀÚÀÎÁö À¯È¿¼º °Ë»ç¸¦ ÇÑ´Ù.
 **/
function fncOnlyNum(obj){
	if(!isNumber(obj)){
//		alert("¼ýÀÚ¸¸ ÀÔ·ÂÇÏ¼¼¿ä");
		obj.value ="";
		obj.focus();
	}
}

/**
 * »ç¾÷ÀÚ¹øÈ£ À¯È¿¼º Ã¼Å©
 * fncTabOrder(obj1.name, obj2.name, length);
 **/
function  fnnChkBizNo(sNumb) {
	if (sNumb.length != 10) return false ;
	 
	sumMod =  0; 
	sumMod +=  parseInt(sNumb.substring(0,1)); 
	sumMod +=  parseInt(sNumb.substring(1,2)) * 3 % 10; 
	sumMod +=  parseInt(sNumb.substring(2,3)) * 7 % 10; 
	sumMod +=  parseInt(sNumb.substring(3,4)) * 1 % 10; 
	sumMod +=  parseInt(sNumb.substring(4,5)) * 3 % 10; 
	sumMod +=  parseInt(sNumb.substring(5,6)) * 7 % 10; 
	sumMod +=  parseInt(sNumb.substring(6,7)) * 1 % 10; 
	sumMod +=  parseInt(sNumb.substring(7,8)) * 3 % 10; 
	sumMod +=  Math.floor(parseInt(sNumb.substring(8,9)) * 5 / 10); 
	sumMod +=  parseInt(sNumb.substring(8,9)) * 5 % 10; 
	sumMod +=  parseInt(sNumb.substring(9,10)); 
	 
	if (sumMod % 10 != 0) return false ;
	return true; 
}

/*******************************************************************************
   1. F U N C T I O N ¸í : js_FromToYyyyMmCheck
   2. FUNCTION  ±â´É¼³¸í : FromDate°¡ ToDateº¸´Ù Å©¸é °æ°í¸Þ½ÃÁö¸¦ º¸³¿
   3.             ÀÛ¼ºÀÚ : ±èµ¿ÁÖ
   4.
   5.              event : <input  ... onblur = "js_FromToYyyyMmCheck(this)">
*******************************************************************************/
function js_FromToYyyyMmCheck(obj)
{
  if (js_MonthCheck1(obj)) {
    var mForm =  document.forms[0];
    var iElements=mForm.elements.length;
    if (obj.value.length >=1) {
      for(i=0; i<iElements; i++) {
        if (mForm.elements[i].name == obj.name)
          break;
      }

      var from= mForm.elements[i-3].value+mForm.elements[i-2].value;
      var to  = mForm.elements[i-1].value+mForm.elements[i].value;

      //alert(from +"\n"+ to + "\n"+mForm.elements[i].name);
      if (from > to)
        alert("½ÃÀÛ³¯Â¥°¡ Àß¸øµÇ¾ú½À´Ï´Ù.");
    }
  }
}

/*******************************************************************************
 1. F U N C T I O N ¸í : fncTabOrder
 2. FUNCTION  ±â´É¼³¸í : ÀÔ·ÂÇÊµå¿¡ ÀÔ·ÂÀÌ ³¡³ª¸é ÀÚµ¿À¸·Î focus ÀÌµ¿(onkeyup ÀÌº¥Æ®¿¡ »ç¿ë)
 3.             ÀÛ¼ºÀÚ : ±èµ¿ÁÖ
 4.
 5.              event : fncTabOrder(1, 2, 3)
                         1 - input box object
                         2 - focus¸¦ ÀÌµ¿½ÃÅ³ object name
                         3 - focus ÀÌµ¿À» ÇÏ±âÀü¿¡ ÀÔ·ÂÀÚ¸®¼ö
                         ex) <input ... onkeyup = "fncTabOrder(year, date, 4)">
*******************************************************************************/
function fncTabOrder(obj1, obj2, len)
{
  //var mForm =  document.forms[0];
  //var iElements=mForm.elements.length;
  /*for(i=0; i<iElements; i++) {
    if (mForm.elements[i].name == obj.name)
      break;
  }*/
  //var obj2 = mForm.elements[i+1];
  if (obj1.value.length == len) {
    //alert(obj2.type);
    //if (obj2.type!=null && obj2.type!="" )
    if (obj2.type=="hidden") {
      mForm.elements[i+2].focus();
    } else {
      obj2.focus();
      if (obj2.type=="text")
        obj2.select();
    }
  }
  return;
}

function js_StandardTabOrder(arg,nextname,len)
{
  if (arg.value.length == len)
    nextname.focus() ;
  return;
}

/**
 * Â÷·®¹øÈ£ Ã¼Å©
 */
function invalidateCarNo(carNo)
{
	var carTemp = new Array();
	var bNum = false;
	var nStart = -1;
	var nCount = 0;
try{
	carNo = js_replace(carNo,' ','');

	if(carNo.length == 0) {
		carTemp[0] = "";
		return carTemp;
	}
	
	for(i=0;i<carNo.length;i++)
	{
		ch = carNo.charAt(i);

		if(i==0) 
		{
			bNum = isDigit(ch);
			nStart = i;
		}
		else if(bNum != isDigit(ch))
		{

			carTemp[nCount] = carNo.substr(nStart,i-nStart);
			nStart = i;
			bNum = isDigit(ch);
			nCount++;
		}
	}

	carTemp[nCount] = carNo.substr(nStart,i-nStart);
	nCount++;
	
	//ÀÏ¹Ý: Ã³À½ºÎºÐÀÌ Áö¿ª¹®ÀÚ
	if(!isDigit(carTemp[0])) {
		carTemp[0] = getCarLocalCode(carTemp[0]);

		if(carTemp[0] == "99" || carTemp[0] == "00") {
			carTemp[0] = "";
			return carTemp;
		}
		
		if( carTemp[1] == "" || !isDigit(carTemp[1]) || carTemp[1].length > 2) {
			carTemp[0] = "";
			return carTemp;
		}
		else if(carTemp[1].length == 1)
			carTemp[1] = "0" + carTemp[1];
	
		carTemp[2] = getCarFlagCode(carTemp[2]);
//¹ö(17),¼­(30),¾î(31),Àú(32),º¸(91),¼Ò(92),¿À(93),Á¶(94),ºÎ(61),¼ö(62),¿ì(63),ÁÖ(64)
/*
		if(carTemp[2]=="00" || carTemp[2]=="17"||
			(carTemp[2]>="30" && carTemp[2]<="32") ||
			(carTemp[2]>="91" && carTemp[2]<="94") ||
			(carTemp[2]>="61" && carTemp[2]<="64")) {
			carTemp[0] = "";
			return carTemp;
		}
*/		
		if(carTemp[3].length != 4) {
			carTemp[0] = "";
			return carTemp;
		}
	}
	else if(nCount == 3) { //Àü±¹¹øÈ£
		if( carTemp[0] == "" || !isDigit(carTemp[0]) || carTemp[0].length > 2) {
			carTemp[0] = "";
			return carTemp;
		}
		else if(carTemp[0].length == 1)
			carTemp[1] = "0" + carTemp[1];
			
		carTemp[1] = getCarFlagCode(carTemp[1]);
		if(carTemp[1]=="00") {
			carTemp[0] = "";
			return carTemp;
		}
		
		if(carTemp[2].length != 4) {
			carTemp[0] = "";
			return carTemp;
		}
	}
}catch (e)
{
	carTemp[0]="";
	return carTemp;
}	
	return carTemp;
}


//Â÷·®¹øÈ£ Áß Ã¹¹øÂ° "Áö¿ª¸í" ÄÚµå º¯È¯ÇÏ±â(16)
function getCarLocalCode(carLocal)
{
	if (carLocal == "¼­¿ï") {
		return "01";
	} else if(carLocal == "ºÎ»ê") {
		return "02";
	} else if(carLocal == "´ë±¸") {
		return "03";
	} else if(carLocal == "ÀÎÃµ") {
		return "04";
	} else if(carLocal == "±¤ÁÖ") {
		return "05";
	} else if(carLocal == "´ëÀü") {
		return "06";
	} else if(carLocal == "¿ï»ê") {
		return "07";
	} else if(carLocal == "°æ±â") {
		return "11";
	} else if(carLocal == "°­¿ø") {
		return "12";
	} else if(carLocal == "ÃæºÏ") {
		return "13";
	} else if(carLocal == "Ãæ³²") {
		return "14";
	} else if(carLocal == "ÀüºÏ") {
		return "15";
	} else if(carLocal == "Àü³²") {
		return "16";
	} else if(carLocal == "°æºÏ") {
		return "17";
	} else if(carLocal == "°æ³²") {
		return "18";
	} else if(carLocal == "Á¦ÁÖ") {
		return "19";
	} else if(carLocal == "Àü±¹") {
		return "99";
	} else {
		return "00";	
	}
}
	
	//º¸¿©ÁÖ±â À§ÇÑ Â÷·®¹øÈ£
	//Â÷·®¹øÈ£ Áß Ã¹¹øÂ° "Áö¿ª¸í"À» ÄÚµå·Î º¯È¯ÇÏ±â
function getCarLocalName(carLocal)
{
	if (carLocal == "01") {
		return "¼­¿ï";
	} else if(carLocal == "02") {
		return "ºÎ»ê";
	} else if(carLocal == "03") {
		return "´ë±¸";
	} else if(carLocal == "04") {
		return "ÀÎÃµ";
	} else if(carLocal == "05") {
		return "±¤ÁÖ";
	} else if(carLocal == "06") {
		return "´ëÀü";
	} else if(carLocal == "07") {
		return "¿ï»ê";
	} else if(carLocal == "11") {
		return "°æ±â";
	} else if(carLocal == "12") {
		return "°­¿ø";
	} else if(carLocal == "13") {
		return "ÃæºÏ";
	} else if(carLocal == "14") {
		return "Ãæ³²";
	} else if(carLocal == "15") {
		return "ÀüºÏ";
	} else if(carLocal == "16") {
		return "Àü³²";
	} else if(carLocal == "17") {
		return "°æºÏ";
	} else if(carLocal == "18") {
		return "°æ³²";
	} else if(carLocal == "19") {
		return "Á¦ÁÖ";
	} else if(carLocal == "99") {
		return "";
	} else {
		return "00";	
	}			
}
	
	// Â÷·®¹øÈ£ Áß ¼¼¹øÂ° "ÇÃ·¡±×"
	// ¹®ÀÚ->ÄÚµå º¯È¯ÇÏ±â(75)
	//
	//Àü±¹¹øÈ£¿¡¸¸ Çã¿ëµÇ´Â ±âÈ£
	//¹ö(17),¼­(30),¾î(31),Àú(32),º¸(91),¼Ò(92),¿À(93),Á¶(94),ºÎ(61),¼ö(62),¿ì(64),ÁÖ(64)
	//¿Ü±³(40),¿µ»ç(41),ÁØ¿Ü(42),±¹±â(±¹°¡)(43),ÇùÁ¤(´ëÇ¥)(44),ÁØ¿µ(45)
function getCarFlagCode(carFlag)
{
	if (carFlag == "°Å") {
		return "01";
	} else if(carFlag == "³Ê") {
		return "02";
	} else if(carFlag == "´õ") {
		return "03";
	} else if(carFlag == "·¯") {
		return "04";
	} else if(carFlag == "¸Ó") {
		return "05";
	} else if(carFlag == "°í") {
		return "06";
	} else if(carFlag == "³ë") {
		return "07";
	} else if(carFlag == "µµ") {
		return "08";
	} else if(carFlag == "·Î") {
		return "09";
	} else if(carFlag == "¸ð") {
		return "10";
	} else if(carFlag == "°¡") {
		return "11";
	} else if(carFlag == "³ª") {
		return "12";
	} else if(carFlag == "´Ù") {
		return "13";

	} else if(carFlag == "¶ó") {
		return "14";
	} else if(carFlag == "¸¶") {
		return "15";
	} else if(carFlag == "Çã") {
		return "16";
	} else if(carFlag == "¹ö") {
		return "17";
	} else if(carFlag == "¹Ù") {
		return "21";
	} else if(carFlag == "»ç") {
		return "22";
	} else if(carFlag == "¾Æ") {
		return "23";
	} else if(carFlag == "ÀÚ") {
		return "24";
	} else if(carFlag == "Â÷") {
		return "25";
	} else if(carFlag == "Ä«") {
		return "26";
	} else if(carFlag == "Å¸") {
		return "27";
	} else if(carFlag == "ÆÄ") {
		return "28";
	} else if(carFlag == "ÇÏ") {
		return "29";
	} else if(carFlag == "¼­") {
		return "30";
	} else if(carFlag == "¾î") {
		return "31";
	} else if(carFlag == "Àú") {
		return "32";
	} else if(carFlag == "Ã³") {
		return "33";
	} else if(carFlag == "Ä¿") {
		return "34";
	} else if(carFlag == "ÅÍ") {
		return "35";
	} else if(carFlag == "ÆÛ") {
		return "36";
	} else if(carFlag == "¿Ü±³") {
		return "40";
	} else if(carFlag == "¿µ»ç") {
		return "41";
	} else if(carFlag == "ÁØ¿Ü") {
		return "42";
	} else if(carFlag == "±¹Á¦") {
		return "43";
	} else if(carFlag == "ÇùÁ¤") {
		return "44";
	} else if(carFlag == "ÁØ¿µ") {
		return "45";
	} else if(carFlag == "±¸") {
		return "51";
	} else if(carFlag == "´©") {
		return "52";
	} else if(carFlag == "µÎ") {
		return "53";
	} else if(carFlag == "·ç") {
		return "54";
	} else if(carFlag == "¹«") {
		return "55";
	} else if(carFlag == "ºÎ") {
		return "61";
	} else if(carFlag == "¼ö") {
		return "62";
	} else if(carFlag == "¿ì") {
		return "63";
	} else if(carFlag == "ÁÖ") {
		return "64";
	} else if(carFlag == "Ãß") {
		return "65";
	} else if(carFlag == "Äí") {
		return "66";
	} else if(carFlag == "Åõ") {
		return "67";
	} else if(carFlag == "Çª") {
		return "68";
	} else if(carFlag == "ÈÄ") {
		return "69";
	} else if(carFlag == "±×") {
		return "71";
	} else if(carFlag == "´À") {
		return "72";
	} else if(carFlag == "µå") {
		return "73";
	} else if(carFlag == "¸£") {
		return "74";
	} else if(carFlag == "¹Ç") {
		return "75";
	} else if(carFlag == "ºê") {
		return "81";
	} else if(carFlag == "½º") {
		return "82";
	} else if(carFlag == "À¸") {
		return "83";
	} else if(carFlag == "Áî") {
		return "84";
	} else if(carFlag == "Ã÷") {
		return "85";
	} else if(carFlag == "Å©") {
		return "86";
	} else if(carFlag == "Æ®") {
		return "87";
	} else if(carFlag == "ÇÁ") {
		return "88";
	} else if(carFlag == "Èå") {
		return "89";
	} else if(carFlag == "º¸") {
		return "91";
	} else if(carFlag == "¼Ò") {
		return "92";
	} else if(carFlag == "¿À") {
		return "93";
	} else if(carFlag == "Á¶") {
		return "94";
	} else if(carFlag == "ÃÊ") {
		return "95";
	} else if(carFlag == "ÄÚ") {
		return "96";
	} else if(carFlag == "Åä") {
		return "97";
	} else if(carFlag == "Æ÷") {
		return "98";
	} else if(carFlag == "È£") {
		return "99";
	} else {
		return "00";	
	}			
}
	
	// Â÷·®¹øÈ£ Áß ¼¼¹øÂ° "ÇÃ·¡±×"
	// ÄÚµå->¹®ÀÚ º¯È¯ÇÏ±â

function getCarFlagName(carFlag)
{
	if (carFlag == "01") {
		return "°Å";
	} else if(carFlag == "02") {
		return "³Ê";
	} else if(carFlag == "03") {
		return "´õ";
	} else if(carFlag == "04") {
		return "·¯";
	} else if(carFlag == "05") {
		return "¸Ó";
	} else if(carFlag == "06") {
		return "°í";
	} else if(carFlag == "07") {
		return "³ë";
	} else if(carFlag == "08") {
		return "µµ";
	} else if(carFlag == "09") {
		return "·Î";
	} else if(carFlag == "10") {
		return "¸ð";
	} else if(carFlag == "11") {
		return "°¡";
	} else if(carFlag == "12") {
		return "³ª";
	} else if(carFlag == "13") {
		return "´Ù";
	} else if(carFlag == "14") {
		return "¶ó";
	} else if(carFlag == "15") {
		return "¸¶";
	} else if(carFlag == "16") {
		return "Çã";
	} else if(carFlag == "17") {
		return "¹ö";
	} else if(carFlag == "21") {
		return "¹Ù";
	} else if(carFlag == "22") {
		return "»ç";
	} else if(carFlag == "23") {
		return "¾Æ";
	} else if(carFlag == "24") {
		return "ÀÚ";
	} else if(carFlag == "25") {
		return "Â÷";
	} else if(carFlag == "26") {
		return "Ä«";
	} else if(carFlag == "27") {
		return "Å¸";
	} else if(carFlag == "28") {
		return "ÆÄ";
	} else if(carFlag == "29") {
		return "ÇÏ";
	} else if(carFlag == "30") {
		return "¼­";
	} else if(carFlag == "31") {
		return "¾î";
	} else if(carFlag == "32") {
		return "Àú";
	} else if(carFlag == "33") {
		return "Ã³";
	} else if(carFlag == "34") {
		return "Ä¿";
	} else if(carFlag == "35") {
		return "ÅÍ";
	} else if(carFlag == "36") {
		return "ÆÛ";
	} else if(carFlag == "40") {
		return "¿Ü±³";
	} else if(carFlag == "41") {
		return "¿µ»ç";
	} else if(carFlag == "42") {
		return "ÁØ¿Ü";
	} else if(carFlag == "43") {
		return "±¹Á¦¿¬ÇÕ";
	} else if(carFlag == "44") {
		return "ÇùÁ¤¿ë";
	} else if(carFlag == "45") {
		return "ÁØ¿µ";
	} else if(carFlag == "51") {
		return "±¸";
	} else if(carFlag == "52") {
		return "´©";
	} else if(carFlag == "53") {
		return "µÎ";
	} else if(carFlag == "54") {
		return "·ç";
	} else if(carFlag == "55") {
		return "¹«";
	} else if(carFlag == "61") {
		return "ºÎ";
	} else if(carFlag == "62") {
		return "¼ö";
	} else if(carFlag == "63") {
		return "¿ì";
	} else if(carFlag == "64") {
		return "ÁÖ";
	} else if(carFlag == "65") {
		return "Ãß";
	} else if(carFlag == "66") {
		return "Äí";
	} else if(carFlag == "67") {
		return "Åõ";
	} else if(carFlag == "68") {
		return "Çª";
	} else if(carFlag == "69") {
		return "ÈÄ";
	} else if(carFlag == "71") {
		return "±×";
	} else if(carFlag == "72") {
		return "´À";
	} else if(carFlag == "73") {
		return "µå";
	} else if(carFlag == "74") {
		return "¸£";
	} else if(carFlag == "75") {
		return "¹Ç";
	} else if(carFlag == "81") {
		return "ºê";
	} else if(carFlag == "82") {
		return "½º";
	} else if(carFlag == "83") {
		return "À¸";
	} else if(carFlag == "84") {
		return "Áî";
	} else if(carFlag == "85") {
		return "Ã÷";
	} else if(carFlag == "86") {
		return "Å©";
	} else if(carFlag == "87") {
		return "Æ®";
	} else if(carFlag == "88") {
		return "ÇÁ";
	} else if(carFlag == "89") {
		return "Èå";
	} else if(carFlag == "91") {
		return "º¸";
	} else if(carFlag == "92") {
		return "¼Ò";
	} else if(carFlag == "93") {
		return "¿À";
	} else if(carFlag == "94") {
		return "Á¶";
	} else if(carFlag == "95") {
		return "ÃÊ";
	} else if(carFlag == "96") {
		return "ÄÚ";
	} else if(carFlag == "97") {
		return "Åä";
	} else if(carFlag == "98") {
		return "Æ÷";
	} else if(carFlag == "99") {
		return "È£";
	} else {
		return "00";	
	}			
}

/**
* ÆË¾÷ ¶ç¿î´Ù.
*/
function fncWindowOpen(sUrl,sWin,sOption)
{
	window.open(sUrl,sWin,sOption);
}

//·Î±×ÀÎ ÇÔ¼ö
function funcGoLogin(loginUrl,returnUrl){
	loginUrl = loginUrl || location.href.substring(0,location.href.indexOf("/",7))+"/promy/servlet/html?pgm_id=PROMY000035";
	returnUrl = returnUrl || location.href;
	
	if(returnUrl){
		returnUrl = encodeURIComponent(encodeURIComponent(returnUrl));
		//returnUrl = encodeURI(returnUrl);
	}
	
	location.href=loginUrl + "&returnUrl=" + returnUrl;
}

//·Î±×¾Æ¿ô ÇÔ¼ö
function funcGoLogout(loginUrl,returnUrl){
	loginUrl = loginUrl || location.href.substring(0,location.href.indexOf("/",7))+"/promy/servlet/login?cmd=LOGOUT";
	returnUrl = returnUrl || location.href;
	
	if(returnUrl){
		returnUrl = encodeURIComponent(encodeURIComponent(returnUrl));
	}
	
	location.href=loginUrl + "&returnUrl=" + returnUrl;
}

function onlyEng(obj) {
  var inText = obj.value;
  //var deny_pattern = /[^(°¡-ÆRa-zA-Z0-9)]/;
	var deny_pattern = /[^(a-zA-Z0-9)]/;
	
  if(deny_pattern.test(inText)){
    obj.value = "";
    obj.focus();
    //return false;
  }
  //return true;
}

/**
 * AJAX Connection
 */
function ajaxInit(){
	if(window.ActiveXObject){
		req = new ActiveXObject("Microsoft.XMLHTTP");
	}else if(window.XMLHttpRequest){
		req = new XMLHttpRequest();
	}
	return req;
}

/**
 * Send Request
 */
function startRequest(callback, url, method, queryString){
	var req = ajaxInit();
	try{
	req.onreadystatechange = function ()
	{
		if (req.readyState==4){
			if(req.status==200){
				callback(req);
			}
		}
	}
	if(method == "GET"){
		url +="?"+queryString+"&t="+(new Date()).getTime();
		req.open(method, url, true);
		req.send(null);
	}else if(method == "POST"){
		req.open(method, url, true);
		queryString +="&t="+(new Date()).getTime();
		req.setRequestHeader("Content-Type","application/x-www-form-urlencoded; charset=euc-kr");
		req.open(queryString);
	}
}catch(e){
		alert(e);
}
}