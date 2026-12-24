
/***********************************************************
     
     ܣͨJAVASCRIPT
     ߣ    lijian
     дڣ2005-7-12
     ޸ߣ  С
     ޸ڣ

***********************************************************/

/* ֵǷΪ */
function checkNull(name,message)
{
	if(name.value.trim() == "")//ȥַߵĿո[޸:С]
	{
		window.alert(message + "is null! \n\n  Please try in !");		
		name.focus();
		return false; 
	}
	return true;
}

/* ֵǷΪ */
function checkChinese(name,message)
{
	var ch=name.value;
	if(ch.match(/[\u4E00-\u9FA5]/g)!=null)
	{
		window.alert(message + "вк!");
		name.focus();
		return false; 
	}
	return true;
}

/* Ƿѡ */
function checkSelectNull(name,message)
{
	if(name[0].selected==true)
	{
		window.alert(message + "Ϊ!");
		name.focus();
		return false; 
	}
	return true;
}

/* ֵǷ񳬹ָ */
function checkMax(name,leng,message)
{
	if(name.value != "")
	{
		if(StrLenthByByte(name.value)> leng)//ַֽ[޸:С]
		{
			window.alert(message +  "Max Size:" + leng + " !");
			name.focus();
			return false; 
		}
	}
	return true;
}
/* ֵǷΪ */
function checkNum(name,message)
{
	if(name.value != "")
	{
		if(isNaN(name.value))
		{
			window.alert(message +  "  is not Number !");
			name.focus();
			return false; 
		}
	}
	return true;
}

/* ֵǷΪ */
function checkDate(name,message)
{
	if(name.value != "")
	{
		if(!isDate(name.value))
		{
			window.alert( message+"ʽ,ȷĸʽΪYYYY-MM-DD!");
			name.focus();
			return false; 
		}
	}
	return true;
}

/* ֵǷΪϷEmail */
function checkMail(name,message)
{
	if(!isMail(name.value))
	{
		window.alert("Please try in right E-mail  address!");
		name.focus();
		return false; 
	}
	return true;
}

/* Ƿͬ */
function checkPassword(name1,name2)
{
	if(name1.value!=name2.value)
	{
		window.alert("\"New Password\" and \"Re-type password\"  Dissimilarity!"); 
		name1.focus();
		return false; 
	}
	return true;
}
function checkEmailRe(Email1,Email2)
{
	if(Email1.value!=Email2.value)
	{
		window.alert("\"E-mail\" and \"Re-enter Email \"  Dissimilarity!"); 
		Email1.focus();
		return false; 
	}
	return true;
}

/* ǷΪһϷ */
function isDate(strDate)
{
	var pos,year,month,day;

	pos = strDate.indexOf("-");
	year = strDate.substring(0,pos);
	strDate = strDate.substring(pos + 1,strDate.length);
	pos=strDate.indexOf("-");
	month = strDate.substring(0,pos);
	strDate = strDate.substring(pos + 1,strDate.length);
	day = strDate.substring(0,pos);
	strDate = month + "-" + day + "-" + year;
	if (isNaN(Date.parse(strDate)))
	{
		return false;
	}
	return true;
}

/* ǷΪһϷEmail */
function isMail(ChkStr)
{
	var SubStr = "@.";
	
	if (ChkStr.length < 5)
		return false;
	isMailAddress = true;
	for (j = 0; j < SubStr.length; j++)
	{
  		ch = SubStr.charAt(j)
  		for(i = 1; i < ChkStr.length - 1; i++)
  		{
      			if( ch == ChkStr.charAt(i) )
          			break;
  		}
  		if (i == ChkStr.length - 1)
  		{
      			isMailAddress = false;
      				break;
  		}
	}
	return isMailAddress & (ChkStr.indexOf(SubStr) == -1);
	
}

/* 滻ַеĵšںšСں */
function StrReplace(str)
{
	var i;
	var newStr = "";
	
	str = new String(str);
	for (i = 0;i<=str.length-1;i++)
	{ 
		if(str.charAt(i)=="<")
		{
			newStr=newStr + "&lt;";
		}
		else if(str.charAt(i)==">")
		{
			newStr=newStr + "&gt;";
		}
		else if(str.charAt(i)=="'")
		{
			newStr=newStr + "''";
		}
		else
		{
			newStr=newStr + str.charAt(i);
		}	
	}
	return newStr;
}

/* ʽ */   
function OpenNewWin(URL,name){
   var newWin = window.open(URL,name,"toolbar=no,location=no,directories=no,scrollbars=yes,resizable=yes,status=yes,menubar=no,width=700,height=450,left=50,top=50");
   if (!newWin.opener) newWin.opener=self;
}



/*ǷΪ绰*/

function cPhone(phone) 
{ 
	var Letters = "0123456789()+-/"; 
	for (i=0; i< phone.value.length; i++){ 
		var CheckChar = phone.value.charAt(i); 
		if (Letters.indexOf(CheckChar) == -1){ 
			alert("Your Phone number is wrong,please check try in!"); 
			phone.focus();
			return false; 
		} 
		else {
			return true;
		}

	}
}

/*cardNO*/
function cCardNo(cardNo) 
{ 
	var Letters = "0123456789"; 
	for (i=0; i< cardNo.value.length; i++){ 
		var CheckChar = cardNo.value.charAt(i); 
		if (Letters.indexOf(CheckChar) == -1){ 
			alert("Your Card Number is wrong,please check try in!"); 
			cardNo.focus();
			return false; 
		} 
		else {
			return true;
		}

	}
}

/*IDǷֻ,ĸ,»*/
function check_PmId(str,message){
	var reg=/^[a-z|A-Z|0-9|_]*$/;
	var ch=str.value;
	if(ch.match(reg)==null)
	{
		window.alert(message+": may consist of a-z, 0-9, underscores");
		str.focus();
		return false; 
	}
	return true;
}

/*Ƿֻ,ĸ,»,,*/
function check_PmName(str){
	var reg=/^[a-z|A-Z|0-9|\u4E00-\u9FA5|_|-]*$/;
	var ch=str.value;
	if(ch.match(reg)==null)
	{
		window.alert("ֻܰ,ĸ,»,,!");
		str.focus();
		return false; 
	}
	return true;
}

/*ڵ*/
function checkInteger(str){
	var reg=/^[0-9]+$/;
	var ch=str.value;
	if(ch.match(reg)==null)
	{
		window.alert("Only Integer!");
		str.focus();
		return false; 
	}
	return true;
}


/*ַֽ*/
function StrLenthByByte(str)
{
	var len;
	var i;
	len = 0;
	for (i=0;i<str.length;i++)
	{
	if (str.charCodeAt(i)>255) len+=2; 
	else len++;
	}
	return len;
} 


/*ȥַߵĿո*/
String.prototype.trim =function()
{
	return this.replace(/(^\s*)|(\s*$)/g, "");
}

//ȷIPַ 1-232.0-255.0-255.0-255
function isIP(str){
	var ip = /^([1-9]|[1-9]\d|1\d{2}|2[0-1]\d|22[0-3])(\.(\d|[1-9]\d|1\d{2}|2[0-4]\d|25[0-5])){3}$/;
	return ip.test(str);
}

//ʱ
function checkZip(zip){
  var objv = zip.value;
  var pattern = /^[0-9]{6,6}$/;
  flag = pattern.test(objv);
  if(!flag) {
    alert("Your Zip (Postal) Code is wrong,please import right zip!");
    zip.focus();
    return false;
  }//if
  return true;
}

/*ʽ by lijian*/
/********************************************************************************************     
/^0(\.[\d]+)?/	//ڵС1С

/^0\.\d*[1-9]\d*$/	//С1С

/^[\+|-]{0,1}[0-9]*\.{0,1}[0-9]*$/	//֤

/^(([1-9]\d?(\.\d{1,2})?)|(0\.\d{1,2}))$/	//λ2λĲΪ0,λ2λСλ2λС

/^((1?\d?\d|(2([0-4]\d|5[0-5])))\.){3}(1?\d?\d|(2([0-4]\d|5[0-5])))$/	//ȷIPַ,"."ָ

(/^[\x00-\xff]*$/	//ַ

/^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/		//EMAILעϢ

"^\\d+$"//Ǹ + 0

"^[0-9]*[1-9][0-9]*$"//

"^((-\\d+)|(0+))$"// + 0

"^-[0-9]*[1-9][0-9]*$"//

"^-?\\d+$"//

"^\\d+(\\.\\d+)?$"//Ǹ + 0

"^(([0-9]+\\.[0-9]*[1-9][0-9]*)|([0-9]*[1-9][0-9]*\\.[0-9]+)|([0-9]*[1-9][0-9]*))$"//

"^((-\\d+(\\.\\d+)?)|(0+(\\.0+)?))$"// + 0

"^(-(([0-9]+\\.[0-9]*[1-9][0-9]*)|([0-9]*[1-9][0-9]*\\.[0-9]+)|([0-9]*[1-9][0-9]*)))$"//

"^(-?\\d+)(\\.\\d+)?$"//

"^[A-Za-z]+$"//26Ӣĸɵַ

"^[A-Z]+$"//26ӢĸĴдɵַ

"^[a-z]+$"//26ӢĸСдɵַ

"^[A-Za-z0-9]+$"//ֺ26Ӣĸɵַ

"^\\w+$"//֡26Ӣĸ»ɵַ

"^[a-zA-z]+://(\\w+(-\\w+)*)(\\.(\\w+(-\\w+)*))*(\\?\\S*)?$"//url 


*******************************************************************************************************/