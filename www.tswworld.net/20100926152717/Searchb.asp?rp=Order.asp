
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<META NAME="DESCRIPTION" CONTENT="">
<META NAME="KEYWORDS" CONTENT="">
<title>The System Within</title>
<link href="/_css/tsw.css" rel="stylesheet" type="text/css">

		<LINK rel="stylesheet" type="text/css" href="/_idstcStylesheets/Idstc_styles.css">


</head>
<body leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">

<table width="1201" height="900" border="0" align="center" cellpadding="0" cellspacing="0" id="Table_01">
	<tr>
		<td colspan="10" background="/images/TSW_World_01.jpg" width="1200" height="127" alt="">
				<div class="logo">
			<a href="/index.asp"><img src="/images/TSW_logo.jpg" border="0" /></a>		</div>
					<div class="welcomemessage">
				
			<div class="uppernav"><a href="order.asp"><img src="../images/icon_cart.jpg" alt="" width="16" height="16" border="0" /> Shop</a> | <a href="distlogin.asp"><img src="../images/icon_login.jpg" alt="" width="16" height="16" border="0" /> Login</a> | <a href="refer_a_friend.asp"><img src="../images/icon_taf.jpg" alt="" width="16" height="16" border="0" /> Tell A Friend </a> | <a href="index.asp"><img src="../images/icon_home.jpg" alt="" width="16" height="16" border="0" /> Home</a> </div>		</td>
		<td>
			<img src="images/spacer.gif" width="1" height="127" alt=""></td>
	</tr>
	<tr>
		<td>
			<img src="/images/TSW_World_02.jpg" width="200" height="51" alt=""></td>
		<td>
			<a href="content.asp?content=company.html" onClick="return clickreturnvalue()" onMouseOver="company.src='images/TSW_World_over_03.jpg';" onMouseOut="company.src='images/TSW_World_03.jpg';"><img src="/images/TSW_World_03.jpg" alt="" width="100" height="51" border="0" name="company"></a></td>
		<td>
			<a href="content.asp?content=opportunity.html" onClick="return clickreturnvalue()" onMouseOver="opp.src='images/TSW_World_over_04.jpg';" onMouseOut="opp.src='images/TSW_World_04.jpg';"><img src="/images/TSW_World_04.jpg" alt="" width="100" height="51" border="0" name="opp"></a></td>
		<td><a href="content.asp?content=ben_member_benefits.html" onclick="return clickreturnvalue()" onmouseover="ben.src='images/TSW_World_over_05.jpg';" onmouseout="ben.src='images/TSW_World_05.jpg';"><img src="/images/TSW_World_05.jpg" alt="" width="100" height="51" border="0" name="ben" /></a></td>
		<td>
			<a href="content.asp?content=facts.html" onClick="return clickreturnvalue()" onMouseOver="facts.src='images/TSW_World_over_06.jpg';" onMouseOut="facts.src='images/TSW_World_06.jpg';"><img src="/images/TSW_World_06.jpg" alt="" width="100" height="51" border="0" name="facts"></a></td>
		<td>
			<a href="join.asp" onClick="return clickreturnvalue()" onMouseOver="join.src='images/TSW_World_over_07.jpg';" onMouseOut="join.src='images/TSW_World_07.jpg';"><img src="/images/TSW_World_07.jpg" alt="" width="100" height="51" border="0" name="join"></a></td>
		<td>
			<a href="content.asp?content=testimonials.html" onClick="return clickreturnvalue()" onMouseOver="test.src='images/TSW_World_over_08.jpg';" onMouseOut="test.src='images/TSW_World_08.jpg';"><img src="/images/TSW_World_08.jpg" alt="" width="100" height="51" border="0" name="test"></a></td>
		<td>
			<a href="content.asp?content=presentations.html" onClick="return clickreturnvalue()" onMouseOver="pres.src='images/TSW_World_over_09.jpg';" onMouseOut="pres.src='images/TSW_World_09.jpg';"><img src="/images/TSW_World_09.jpg" alt="" width="100" height="51" border="0" name="pres"></a></td>
		<td>
			<a href="contactus.asp" onClick="return clickreturnvalue()" onMouseOver="contact.src='images/TSW_World_over_10.jpg';" onMouseOut="contact.src='images/TSW_World_10.jpg';"><img src="/images/TSW_World_10.jpg" alt="" width="100" height="51" border="0" name="contact"></a></td>
		<td>
			<img src="/images/TSW_World_11.jpg" width="200" height="51" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="1" height="51" alt=""></td>
	</tr>
	<tr valign="top">
		<td rowspan="3" valign="top"><img src="/images/TSW_World_12.gif" width="200" height="427" alt=""></td>
		<td width="800" colspan="8" rowspan="5" bgcolor="#FFFFFF" alt="" valign="top">
		 <div class="content"><div class="innercontent">

<div  style="padding-left:30px;">
<script language=javascript>

/*
This function writes the specified element and its child elements to a new window
to model a "printer friendly" version without the headers, footers or nav in the way.
*/
function PrinterFriendlyPage(container)
  { 
 
	var generator=window.open('','PrinterFriendly');
	generator.document.write('<html><head><title>Printer Friendly</title>');
	generator.document.write('</head><body>');
	generator.document.write(document.getElementById(container).innerHTML);
	generator.document.write('</body></html>');
	generator.document.close();
 
}


function OpenAnchorWindow(e) {
	//DetailWindow = x.getAttribute("DetailPage");
	DetailWindow = e.getAttribute("href");
	window.open(DetailWindow,'WinName2','scrollbars=yes,toolsbar=no,width=760,height=700');
	return false;
}



function valPOBox(street1,fieldname) {
	
	return(true);
	
}

function isDate(dateStr,field) {
    var datePat = /^(\d{1,2})(\/|-)(\d{1,2})(\/|-)(\d{4})$/;
    var matchArray = dateStr.match(datePat); // is the format ok?

    if (matchArray == null) {
		alert(field + " is not in a valid date format.\n\nPlease enter " + field + " as mm/dd/yyyy.");
        return false;
    }

    month = matchArray[1]; // parse date into variables
    day = matchArray[3];
    year = matchArray[5];

    if (month < 1 || month > 12) { // check month range
        alert("The " + field + " is not a valid date.\n\nPlease enter a valid date.");
        return false;
    }

    if (day < 1 || day > 31) {
        alert("The " + field + " is not a valid date.\n\nPlease enter a valid date.");
        return false;
    }

    if ((month==4 || month==6 || month==9 || month==11) && day==31) {
        alert("The " + field + " is not a valid date.\n\nPlease enter a valid date.");
        return false;
    }

    if (month == 2) { // check for february 29th
        var isleap = (year % 4 == 0 && (year % 100 != 0 || year % 400 == 0));
        if (day > 29 || (day==29 && !isleap)) {
            alert("The " + field + " is not a valid date.\n\nPlease enter a valid date.");
            return false;
        }
    }
    return true; // date is valid
}

function valExistsCountry(CountryCode,xvalue,field) 
{
	if (CountryCode != "1")
	{
		return(true)
	}
	else
	{
		if (xvalue.length > 0) 
		{
			return(true);
		} 
		else
		{
			alert(field + " is a required field.\n\nPlease enter your " + field + ".");
			return(false);
		}
	}
}

function valExists(xvalue,field) {
  //Updated so user cannot just add 1 or more spaces to defeat 
  //required field validation:
  if (trimWhiteSpace(xvalue).length > 0) {
	return(true);
  } else {
	alert(field + " is a required field.\n\nPlease enter your " + field + ".");
	return(false);
  }
}

//For validation, does a whitespace check, makes sure someone hasn't entered a couple of 
//spaces to meet the required field client side validation:
function trimWhiteSpace(value) {
	
	return value.replace(/^\s\s*/, '').replace(/\s\s*$/, '');

}

function valExistsD(value) {
	if (value.length > 0) {
		return(true);
	} else {
		alert("All of the Payment Details are required.\n\nPlease enter all of your Payment Details.");
		return(false);
	}
}

function IsNumeric(sText) {
var ValidChars = "0123456789.";
var IsNumber=true;
var Char;
var i=0;
for (i = 0; i < sText.length && IsNumber == true; i++) 
{ 
	Char = sText.charAt(i); 
	if (ValidChars.indexOf(Char) == -1) 
	{
		IsNumber = false;
	}
}
return(IsNumber);
}

function IsNumericAdjust(sText) {
var ValidChars = "0123456789.-";
var IsNumber=true;
var Char;
var i=0;
for (i = 0; i < sText.length && IsNumber == true; i++) 
{ 
	Char = sText.charAt(i); 
	if (ValidChars.indexOf(Char) == -1) 
	{
		IsNumber = false;
	}
}
return(IsNumber);
}

function ContainsNumber(sText) {
var ValidChars = "0123456789";
var boolContainsNumber=false;
var Char;
var i=0;
for (i = 0; i < sText.length && boolContainsNumber == false; i++) 
{ 
	Char = sText.charAt(i); 
	if (ValidChars.indexOf(Char) != -1) 
	{
		boolContainsNumber = true;
	}
}
return(boolContainsNumber);
}

function valNumExists(value,field) {
if (IsNumeric(value) == true && value.length > 0) {
	return(true);
}
else {
	alert("The " + field + " is not a valid number.\n\nPlease enter a numeric number.");
	return(false);
}
}

function valNum(value,field) {
if (IsNumeric(value) == true) {
	return(true);
}
else {
	alert("The " + field + " is not a valid number.\n\nPlease enter a numeric number.");
	return(false);
}
}

function valNumAdjust(value,field) {
if (IsNumericAdjust(value) == true) {
	return(true);
}
else {
	alert("The " + field + " is not a valid number.\n\nPlease enter a numeric number.");
	return(false);
}
}

function valNumExistsP(value,field) {
if (IsNumeric(value) == true && value.length > 0) {
	if (value > 0) {
		return(true);
	} else {
		alert("Please enter a " + field + " greater than 0.");
		return(false);
	}
}
else {
	alert("The " + field + " is not a valid number.\n\nPlease enter a numeric number.");
	return(false);
}
}

function CKABA(ABA) {
   TOTAL = 0;
   E = 0;
   
   var CKS = new Array(8)
   var CKI = new Array(8)
   var CKSX = "37137137";
   var CKDI;
   var CKDO;
   var Y,Y1,CK;

   Y = ABA.toString();
   Y1 = Y.substr(0, 8);
   CK = Y.substr(8, 1);
   CKDI = CK;

   for (x = 0; x < 8; x++) {
     CKS[x] = CKSX.substr(x, 1);
     //alert("CKS=" + CKS[x]);
   }
 
   for (x = 0; x < 8; x++) {
     CKI[x] = Y1.substr(x, 1);
     //alert("CKI=" + CKI[x]);
   }
 
   for (x = 0; x < 8; x++) {
     TOTAL = TOTAL + CKI[x] * CKS[x];
     //alert("TOTAL=" + TOTAL);
   }
   
   TOTAL = TOTAL + 10;
   C = TOTAL % 10;
   CKDO = 10 - C;
   
   if (CKDO == 10) {
      CKDO = 0;
   }

   if (CKDI != CKDO) {
	return(false);
   } else {
	  return(true);
   }
}

function valABA_old(ABA) {

	if (ABA.length == 8) //Canadian 
		return(true);
		
	if (ABA.length > 0 && ABA.length < 9) {
		alert("The ABA must be 9 digits.\n\nPlease correct the ABA.");
		return(false);
	} else {
		if (ABA.length > 0) {
			if (CKABA(ABA) == true) {
				return(true);
			} else {
				alert("The ABA is invalid.\n\nPlease correct the ABA.");
				return(false);
			}
		} else {
			return(true);
		}
	}
}

function valABA(aba) {
  var valid = "0123456789";
  var len = aba.length;
  var bNum = true;
  var iABA = parseInt(aba);
  var sABA = aba.toString();
  var iTotal = 0;
  var bResult = false;
  var temp;

  //alert(aba);
  for (var j=0; j<len; j++) {
  temp = "" + sABA.substring(j, j+1);
  if (valid.indexOf(temp) == "-1") bNum = false;
  }
  if(!bNum){alert("Not a Number");}
  if(len !=0) {  // incase they omit the number entirely.
    if(len != 9) {
      alert("This is not a proper ABA length");
    } else {
      for (var i=0; i<len; i += 3) {
        iTotal += parseInt(sABA.charAt(i), 10) * 3
          +  parseInt(sABA.charAt(i + 1), 10) * 7
          +  parseInt(sABA.charAt(i + 2), 10);
        }
    if (iTotal != 0 && iTotal % 10 == 0){
      bResult = true;
      // used for AJAX posting of data
      // get(this.parentNode);
    } else {
      alert("This is NOT a valid ABA Routing Number!");
      bResult = false;
    }
  }
  } else {
    // zero length do nothing
    bResult = true;
  }
  //  reset the frame detail.
  if (!bResult) {
    // used for AJAX posting of data
    //document.getElementById('myspan').innerHTML = "";
  } else {
    //alert("This COULD BE a valid ABA Routing Number!");
  }
  // end of not shown in page version of code
  //alert(bResult);
  return bResult;
}


function valCustUserName(value,field) {
		if (value.length>0 && value.length< 6) {
			alert("The " + field + " must be at least 6 characters.\n\nPlease correct the " + field + ".");
			return(false);
		} else {
			return(true);
		}
}


function removeNonNum(value) {
	var i, newValue;
	//value = trim(value);
	newValue = "";
	for (i = 0; i < value.length; i++) {
		if (IsNumeric(value.substr(i,1)) == true) {
			newValue = newValue + value.substr(i,1);
		}
	}
	return(newValue);
}

function removeNum(value) {
	var i, newValue;
	//value = trim(value);
	newValue = "";
	for (i = 0; i < value.length; i++) {
		if (IsNumeric(value.substr(i,1)) == false) {
			newValue = newValue + value.substr(i,1);
		}
	}
	return(newValue);
}

function valCCExp(value,field) {
	value=removeNonNum(value);
	if (value.length > 0) {
		if ((value.substr(0,2)>0) && (value.substr(0,2)<13) && value.length==4) {
			return(true);
		} else {
			alert("The " + field + " is invalid.\n\nPlease enter a different " + field);
			return(false);
		}
	} else {
		alert("The " + field + " is invalid.\n\nPlease enter a different " + field);
		return(false);
	}
}

function valCCExpOpt(value,field) {
	if (value.length == 0) {
		return(true);
	}
	value=removeNonNum(value);
	if (value.length > 0) {
		if ((value.substr(0,2)>0) && (value.substr(0,2)<13) && value.length==4) {
			return(true);
		} else {
			alert("The " + field + " is invalid.\n\nPlease enter a different " + field);
			return(false);
		}
	} else {
		alert("The " + field + " is invalid.\n\nPlease enter a different " + field);
		return(false);
	}
}

function valCCNum(CCNum,CCType) {
		var FirstDigit;
		var credittype;
		//if (CCNum.length == 0) {
		//	return(true);
		//}
		if (IsNumeric(CCNum) != true) {
			if (CCNum.substr(0,11) == "xxxxxxxxxxx") {
				return(true);
			} else if (CCNum.substr(0,11) == "***********") {
				return(true);
			} else {
				alert("The Credit Card Number is invalid.\n\nPlease correct the Credit Card Number.");
				return(false);
			}
		}

		credittype = CCType;
		FirstDigit = CCNum.substr(0,1);

		if (credittype != 3 && CCNum.length != 16) {
			alert("The Credit Card Number must be 16 digits.\n\nPlease correct the Credit Card Number.");
			return(false);
		} else if (credittype == 3 && CCNum.length != 15) {
			alert("An AMEX Credit Card Number must be 15 digits.\n\nPlease correct the Credit Card Number.");
			return(false);
		} else if ((credittype==1 && FirstDigit != 4) || (credittype==2 && FirstDigit !=5) || (credittype==3 && FirstDigit != 3) || (credittype==4 && FirstDigit != 6)) {
			alert("The Credit Card Number does not correspond with the Credit Card Type.\n\nPlease correct either the Credit Card Number or Credit Card Type.");
			return(false);
		} else {
			if (CMOD10(CCNum) == true) {
				return(true);
			} else {
				alert("The Credit Card Number is invalid.\n\nPlease correct the Credit Card Number.");
				return(false);
			}
		}
}

function valCCNumOpt(CCNum,CCType) {
		var FirstDigit;
		var credittype;
		if (CCNum.length == 0) {
			return(true);
		}
		if (IsNumeric(CCNum) != true) {
			if (CCNum.substr(0,11) == "xxxxxxxxxxx") {
				return(true);
			} else if (CCNum.substr(0,11) == "***********") {
				return(true);
			} else {
				alert("The Credit Card Number is invalid.\n\nPlease correct the Credit Card Number.");
				return(false);
			}
		}

		credittype = CCType;
		FirstDigit = CCNum.substr(0,1);

		if (credittype != 3 && CCNum.length != 16) {
			alert("The Credit Card Number must be 16 digits.\n\nPlease correct the Credit Card Number.");
			return(false);
		} else if (credittype == 3 && CCNum.length != 15) {
			alert("An AMEX Credit Card Number must be 15 digits.\n\nPlease correct the Credit Card Number.");
			return(false);
		} else if ((credittype==1 && FirstDigit != 4) || (credittype==2 && FirstDigit !=5) || (credittype==3 && FirstDigit != 3) || (credittype==4 && FirstDigit != 6)) {
			alert("The Credit Card Number does not correspond with the Credit Card Type.\n\nPlease correct either the Credit Card Number or Credit Card Type.");
			return(false);
		} else {
			if (CMOD10(CCNum) == true) {
				return(true);
			} else {
				alert("The Credit Card Number is invalid.\n\nPlease correct the Credit Card Number.");
				return(false);
			}
		}
}

function CMOD10(CARD) {
 var temp = CARD.toString();
 L = temp.length;
 LC = L - 1;
 ACCT = temp.substr(0,LC); 
 ICD = temp.substr(LC,1); 
 Y = LC-1;
 W = 2;
 ACCUM = 0;

 for (X = 0; X < LC; X++) {
    D = ACCT.substr(Y, 1);
    P = D * W;

    DIGIT = P.toString();
    D1 = DIGIT.substr(0, 1);

    if (DIGIT.length == 2) {
       D2 = DIGIT.substr(1, 1);
    } else {
       D2 = 0;
    }

    ACCUM = (ACCUM*1 + D1*1 + D2*1);

    if (W == 2) {
       W = 1;
    } else {
       W = 2;
    }

    Y = Y - 1;
 }

    DIGIT = ACCUM.toString();
    L = DIGIT.length;
    LDIGIT = DIGIT.substr(L-1, 1);
    LD = LDIGIT;


    if (LD == 0) {
      LD = 10;
    }

    OCD = (10 - LD*1);
    if (ICD == OCD) {
      //valid
      return(true);
    } else {
      //not valid
      return(false);
    }
}

function valPassword(pvalue,field) {
	if (pvalue.length > 3) {
		return(true);
	} else {
		alert("The " + field + " must be 4 characters or more.\n\nPlease enter the correct number of characters.");
		return(false);
	}
}

function valEmail(value) {
	if (value.length >0) {
		if (value.lastIndexOf("@") != -1) {
			if (value.lastIndexOf(".") != -1) {
				return(true);
			} else {
				alert("Your Email is invalid.\n\nPlease enter a valid Email address.");
				return(false);
			}
		} else {
			alert("Your Email is invalid.\n\nPlease enter a valid Email address.");
			return(false);
		}
	} else {
		return(true);
	}
}

</script>

<br />
<!-- Begin Distributor Search Number -->
<form name=distidform action="Searchb.asp?rp=Order.asp&PriceID=" method=post>
<INPUT type="hidden" name="FormName" value="DistIDForm">
<input type="hidden" name="process" value="1">

If you are working with an Member, Please enter the Member's number below to go to the personalized site: 

<table width="400" border="0" cellspacing="0" cellpadding="0" xclass="distnumbersearch">
  <tr>
    <td>
	<input name="RepID" type="text" value="" size="10">
						<input type="image"  src="images/btn_continue.gif" onClick="validateDistIDForm();return false" id=btnSearchRepID name=btnSearchRepID class="idstcImageButton" align="absmiddle">

</td>
  </tr>
</table>


</form>
<!-- End Distributor Search Number -->

<br />
<!-- Begin Distributor Search Name, Company, State -->
<form name=NameSearchForm id=NameSearchForm method=post action="Searchb.asp?Process=1&rp=Order.asp&PriceID=">
<INPUT type="hidden" name="FormName" value="NameSearchForm">
If you don't know your Member's number or personalized site, enter the last name or company name and the state here to find it:
<br />
<div>
<label>First Name:</label>
<input type=text name=firstname value="">
<br />
<label>Last Name:</label>
<input type=text name=lastname value="">
<br />
<label>Location:</label>
<select name="state" class="idstcDropDown" style="margin-top:3px">
						<option value="" >SELECT A LOCATION</option>
											<option value="" ></option>
											<option value="" >UNITED STATES</option>
											<option value="" >-----------------</option>
										<!-- <option value="'AE','APO AE'"> -- Apo Ae</option>--><option    value="AE">APO AE</option><!-- <option value="'AK','ALASKA'"> -- Alaska</option>--><option    value="AK">ALASKA</option><!-- <option value="'AL','ALABAMA'"> -- Alabama</option>--><option    value="AL">ALABAMA</option><!-- <option value="'AP','APO AP'"> -- Apo Ap</option>--><option    value="AP">APO AP</option><!-- <option value="'AR','ARKANSAS'"> -- Arkansas</option>--><option    value="AR">ARKANSAS</option><!-- <option value="'AZ','ARIZONA'"> -- Arizona</option>--><option    value="AZ">ARIZONA</option><!-- <option value="'CA','CALIFORNIA'"> -- California</option>--><option    value="CA">CALIFORNIA</option><!-- <option value="'CO','COLORADO'"> -- Colorado</option>--><option    value="CO">COLORADO</option><!-- <option value="'CT','CONNECTICUT'"> -- Connecticut</option>--><option    value="CT">CONNECTICUT</option><!-- <option value="'DC','DC'"> -- Dc</option>--><option    value="DC">DC</option><!-- <option value="'DE','DELAWARE'"> -- Delaware</option>--><option    value="DE">DELAWARE</option><!-- <option value="'FL','FLORIDA'"> -- Florida</option>--><option    value="FL">FLORIDA</option><!-- <option value="'GA','GEORGIA'"> -- Georgia</option>--><option    value="GA">GEORGIA</option><!-- <option value="'GU','GUAM'"> -- Guam</option>--><option    value="GU">GUAM</option><!-- <option value="'HI','HAWAII'"> -- Hawaii</option>--><option    value="HI">HAWAII</option><!-- <option value="'IA','IOWA'"> -- Iowa</option>--><option    value="IA">IOWA</option><!-- <option value="'ID','IDAHO'"> -- Idaho</option>--><option    value="ID">IDAHO</option><!-- <option value="'IL','ILLINOIS'"> -- Illinois</option>--><option    value="IL">ILLINOIS</option><!-- <option value="'IN','INDIANA'"> -- Indiana</option>--><option    value="IN">INDIANA</option><!-- <option value="'KS','KANSAS'"> -- Kansas</option>--><option    value="KS">KANSAS</option><!-- <option value="'KY','KENTUCKY'"> -- Kentucky</option>--><option    value="KY">KENTUCKY</option><!-- <option value="'LA','LOUISIANA'"> -- Louisiana</option>--><option    value="LA">LOUISIANA</option><!-- <option value="'MA','MASSACHUSETTS'"> -- Massachusetts</option>--><option    value="MA">MASSACHUSETTS</option><!-- <option value="'MD','MARYLAND'"> -- Maryland</option>--><option    value="MD">MARYLAND</option><!-- <option value="'ME','MAINE'"> -- Maine</option>--><option    value="ME">MAINE</option><!-- <option value="'MI','MICHIGAN'"> -- Michigan</option>--><option    value="MI">MICHIGAN</option><!-- <option value="'MN','MINNESOTA'"> -- Minnesota</option>--><option    value="MN">MINNESOTA</option><!-- <option value="'MO','MISSOURI'"> -- Missouri</option>--><option    value="MO">MISSOURI</option><!-- <option value="'MS','MISSISSIPPI'"> -- Mississippi</option>--><option    value="MS">MISSISSIPPI</option><!-- <option value="'MT','MONTANA'"> -- Montana</option>--><option    value="MT">MONTANA</option><!-- <option value="'NC','NORTH CAROLINA'"> -- North Carolina</option>--><option    value="NC">NORTH CAROLINA</option><!-- <option value="'ND','NORTH DAKOTA'"> -- North Dakota</option>--><option    value="ND">NORTH DAKOTA</option><!-- <option value="'NE','NEBRASKA'"> -- Nebraska</option>--><option    value="NE">NEBRASKA</option><!-- <option value="'NH','NEW HAMPSHIRE'"> -- New Hampshire</option>--><option    value="NH">NEW HAMPSHIRE</option><!-- <option value="'NJ','NEW JERSEY'"> -- New Jersey</option>--><option    value="NJ">NEW JERSEY</option><!-- <option value="'NM','NEW MEXICO'"> -- New Mexico</option>--><option    value="NM">NEW MEXICO</option><!-- <option value="'NV','NEVADA'"> -- Nevada</option>--><option    value="NV">NEVADA</option><!-- <option value="'NY','NEW YORK'"> -- New York</option>--><option    value="NY">NEW YORK</option><!-- <option value="'OH','OHIO'"> -- Ohio</option>--><option    value="OH">OHIO</option><!-- <option value="'OK','OKLAHOMA'"> -- Oklahoma</option>--><option    value="OK">OKLAHOMA</option><!-- <option value="'OR','OREGON'"> -- Oregon</option>--><option    value="OR">OREGON</option><!-- <option value="'PA','PENNSYLVANIA'"> -- Pennsylvania</option>--><option    value="PA">PENNSYLVANIA</option><!-- <option value="'PR','PUERTO RICO'"> -- Puerto Rico</option>--><option    value="PR">PUERTO RICO</option><!-- <option value="'RI','RHODE ISLAND'"> -- Rhode Island</option>--><option    value="RI">RHODE ISLAND</option><!-- <option value="'SC','SOUTH CAROLINA'"> -- South Carolina</option>--><option    value="SC">SOUTH CAROLINA</option><!-- <option value="'SD','SOUTH DAKOTA'"> -- South Dakota</option>--><option    value="SD">SOUTH DAKOTA</option><!-- <option value="'TN','TENNESSEE'"> -- Tennessee</option>--><option    value="TN">TENNESSEE</option><!-- <option value="'TX','TEXAS'"> -- Texas</option>--><option    value="TX">TEXAS</option><!-- <option value="'UT','UTAH'"> -- Utah</option>--><option    value="UT">UTAH</option><!-- <option value="'VA','VIRGINIA'"> -- Virginia</option>--><option    value="VA">VIRGINIA</option><!-- <option value="'VT','VERMONT'"> -- Vermont</option>--><option    value="VT">VERMONT</option><!-- <option value="'WA','WASHINGTON'"> -- Washington</option>--><option    value="WA">WASHINGTON</option><!-- <option value="'WI','WISCONSIN'"> -- Wisconsin</option>--><option    value="WI">WISCONSIN</option><!-- <option value="'WV','WEST VIRGINIA'"> -- West Virginia</option>--><option    value="WV">WEST VIRGINIA</option><!-- <option value="'WY','WYOMING'"> -- Wyoming</option>--><option    value="WY">WYOMING</option>
</select>
</div>

<br />

			<input type="image"  src="images/btn_lookup.gif" onClick="validateNameSearchForm();return false" id=btnSearch name=btnSearch class="idstcImageButton">


</form>
<!-- End Distributor Search Name, Company, State -->

<script language=javascript>

function validateDistIDForm() {
		if (IsNumeric(document.distidform.RepID.value) == false || document.distidform.RepID.value.length == 0 ) {
			alert("Rep# contains invalid(non-numeric) characters.");
			return(false);
		}
		document.distidform.submit();
}

	function validateNameSearchForm() {


		if ((document.NameSearchForm.state.value).length = 0) {
			alert("State is a required field.");
			return(false);
		}

		if ((document.NameSearchForm.lastname.value).length = 0) {
			alert("Last Name is a required field.");
			return(false);
		}


		document.NameSearchForm.submit();
	}
</script>


 
<br />
<!-- Begin Continue Button -->
<form name=nodistform action="Searchb.asp?Process=1&rp=Order.asp&PriceID=" method=post>
<INPUT type="hidden" name="FormName" value="NoDistForm">
<input type="hidden" name="RepID" value="1">

If you are currently not working with a Member, click here to continue.			<input type="image"  src="images/btn_continue.gif" id=submit2 name=submit2 class="idstcImageButton">

	
</form>

<!-- End Continue Button -->


</div>
</div></div>
</td>
		<td rowspan="3" valign="top">
			<img src="/images/TSW_World_14.gif" width="200" height="427" alt=""></td>
		<td height="171">
			<img src="images/spacer.gif" width="1" height="171" alt=""></td>
	</tr>
	<tr>
		<td>
			<img src="images/spacer.gif" width="1" height="19" alt=""></td>
	</tr>
	<tr>
		<td height="344">
			<img src="images/spacer.gif" width="1" height="237" alt=""></td>
	</tr>
	<tr>
		<td>
			<img src="/images/TSW_World_17.jpg" width="200" height="6" alt=""></td>
		<td>
			<img src="/images/TSW_World_18.jpg" width="200" height="6" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="1" height="6" alt=""></td>
	</tr>
	<tr>
		<td>
			<img src="/images/TSW_World_19.jpg" width="200" height="101" alt=""></td>
		<td>
			<img src="/images/TSW_World_20.jpg" width="200" height="101" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="1" height="101" alt=""></td>
	</tr>
	<tr>
		<td width="1200" height="188" colspan="10" valign="top" alt="" style="padding-top:40px;" class="footer">
			<div class="footer" align="center">
			  <p><a href="content.asp?content=company.html">Company</a> | <a href="content.asp?content=opportunity.html">Opportunity</a> | <a href="content.asp?content=ben_member_benefits.html">Benefits</a> | <a href="content.asp?content=facts.html">Facts</a> | <a href="content.asp?content=testimonials.html">Testimonials</a> | <a href="join.asp">Join</a> | <a href="content.asp?content=presentations.html">Presentations</a> | <a href="order.asp">Shop</a> | <a href="distlogin.asp">Login</a> | <a href="contactus.asp">Contact</a> | <a href="index.asp">Home</a> <br>
	          <a href="content.asp?content=privacy.html">Privacy Policy</a> | <a href="content.asp?content=terms.html">Terms &amp; Conditions</a> | TSWworld.net &copy; All Rights Reserved. </p>
		    </div>		</td>
		<td>
			<img src="images/spacer.gif" width="1" height="188" alt=""></td>
	</tr>
</table>
<!-- End ImageReady Slices -->
</body>
</html>