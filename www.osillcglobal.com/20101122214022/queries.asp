<HTML>
<HEAD>
<TITLE>OSI Info-Solution (India) Pvt. Ltd.</TITLE>
<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=iso-8859-1">
<SCRIPT language=JavaScript>

function validate()
{
	

	if (isName())
	{

		document.forms[0].submit();
	}
	//return true;
}


// Name Validator
function check(tfname){

	ob=new Object();
	ob=tfname;
	var str = ob.value;

	for (var i = 0; i < str.length; i++)
	{
		var ch = str.substring(i, i + 1);

		if((ch=='"') || (ch=="'")) 
		{
			alert("Inverted Commas (single & double) not allowed.");
			ob.focus();
			ob.select();

			return false;
		}

		}


}
function isName()
{
	var fnam = document.forms[0].T1.value;
	
	if(fnam == "") 
	{
		alert("Please enter First Name.");
		document.forms[0].T1.focus();

		return false;
	}
	
	var lnam  = document.forms[0].T2.value;

	if(lnam == "")
	{
		alert("Please enter Last Name.");
		document.forms[0].T2.focus();

		return false;
	}
	
	var USE  = document.forms[0].T3.value;

	if(USE == "")
	{
		alert("Please enter Phone no.");
		document.forms[0].T3.focus();

		return false;
	}

var ADD1  = document.forms[0].S1.value;

	if(ADD1 == "")
	{
		alert("Please enter your Valuable Comments.");
		document.forms[0].S1.focus();

		return false;
	}
	
	
	
	return true;
}
	


// Alphabets function


</SCRIPT>

</HEAD>
<BODY BGCOLOR=#FFFFFF LEFTMARGIN=0 TOPMARGIN=0 BOTTOMMARGIN=0 RIGHTMARGIN=0 MARGINWIDTH=0 MARGINHEIGHT=0>
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse" bordercolor="#111111" width="100%" height="100%">
  <tr>
    <td width="33%" bgcolor="#8FA2A7" style="border-left-width: 1; border-right-style: solid; border-right-width: 1; border-top-width: 1; border-bottom-width: 1" bordercolor="#00508F">&nbsp;</td>
    <td width="33%" align="center" valign="top">
<!-- ImageReady Slices (index1.psd) -->
<TABLE WIDTH=778 BORDER=0 CELLPADDING=0 CELLSPACING=0 height="100%" style="border-collapse: collapse" bordercolor="#111111">
	<TR>
		<TD height="60">
			<IMG SRC="images/index_01.jpg" WIDTH=72 HEIGHT=60 ALT=""></TD>
		<TD height="60">
			<IMG SRC="images/index_02.jpg" WIDTH=316 HEIGHT=60 ALT=""></TD>
		<TD height="60">
			<IMG SRC="images/index_03.jpg" WIDTH=63 HEIGHT=60 ALT=""></TD>
		<TD height="60">
			<IMG SRC="images/index_04.jpg" WIDTH=193 HEIGHT=60 ALT=""></TD>
		<TD height="60">
			<map name="FPMap0">
            <area href="index.htm" shape="rect" coords="18, 29, 31, 47" alt="Home-Outsource Solutions International">
            <area href="about.htm" shape="rect" coords="55, 29, 73, 46" alt="About - Outsource Solutions International">
            <area href="contact.htm" shape="rect" coords="101, 29, 113, 47" alt="Contact - Outsource Solutions International">
            </map>
			<IMG SRC="images/index_05.jpg" WIDTH=134 HEIGHT=60 usemap="#FPMap0" border="0"></TD>
	</TR>
	<TR>
		<TD COLSPAN=5 height="19">
			<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse" bordercolor="#111111" width="778">
              <tr>
                <td bgcolor="#F4BD00" style="border-left-width: 1; border-right-style: solid; border-right-width: 1; border-top-width: 1; border-bottom-width: 1" bordercolor="#FFFFFF" width="647" height="19">
                &nbsp;
                <img border="0" src="images/top-bullet.jpg" width="11" height="11">
                <font face="Arial Narrow" size="2" color="#00508F">Case Studies&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                </font>
                <img border="0" src="images/top-bullet.jpg" width="11" height="11">
                <font face="Arial Narrow" size="2" color="#00508F">
                <a href="service.htm" style="text-decoration: none">
                <font color="#025CA2">Services</font></a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                </font>
                <img border="0" src="images/top-bullet.jpg" width="11" height="11">
                <font face="Arial Narrow" size="2" color="#00508F">
                <a href="approach.htm" style="text-decoration: none">
                <font color="#025CA2">Approach</font></a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                </font>
                <img border="0" src="images/top-bullet.jpg" width="11" height="11">
                <font face="Arial Narrow" size="2" color="#00508F">News&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                </font>
                <img border="0" src="images/top-bullet.jpg" width="11" height="11">
                <font face="Arial Narrow" size="2" color="#00508F">
                Infrastructure&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; </font>
                <img border="0" src="images/top-bullet.jpg" width="11" height="11">
                <font face="Arial Narrow" size="2" color="#00508F">
                <a href="queries.htm" style="text-decoration: none">
                <font color="#00508F">Queries</font></a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                </font>
                <img border="0" src="images/top-bullet.jpg" width="11" height="11">
                <font face="Arial Narrow" size="2" color="#00508F">Site Map</font></td>
                <td width="25" bgcolor="#6D6D6D" height="19">
                <p align="right">
                <img border="0" src="images/login-bullet.jpg" width="9" height="14"></td>
                <td width="105" bgcolor="#6D6D6D" height="19">
                <font face="Arial Narrow" size="2" color="#FFFFFF">Member Login</font></td>
              </tr>
            </table>
        </TD>
	</TR>
	<TR>
		<TD COLSPAN=5 height="100%" style="background-image: url('images/bg.jpg'); background-repeat: no-repeat; background-position: center" valign="top">
	

	<form action="queries_1.asp" method= "Post">
        <input type="hidden" name="login" value="True">	
&nbsp;<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse" bordercolor="#111111" width="100%" id="AutoNumber1">
  <tr>
    <td width="20%" rowspan="15">&nbsp;</td>
    <td width="16%">&nbsp;</td>
    <td width="44%">&nbsp;</td>
    <td width="20%" rowspan="15">&nbsp;</td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">Title</font></td>
    <td width="44%"><font size="1" face="Verdana"><b>
    <select size="1" name="D1" style="border-style: solid; border-width: 1; padding-left: 4; padding-right: 4; padding-top: 1; padding-bottom: 1; font-family:Arial; font-size:10pt; color:#6D6D6D" tabindex="1">
           <option selected value="Mr.">Mr.</option>
           <option value="Mrs.">Mrs.</option>
           <option value="Ms.">Ms.</option>
           </select></b></font></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">First Name*</font></td>
    <td width="44%"><font size="1" face="Verdana"><b>
    <input type="text" name="T1" size="23" tabindex="2" style="border-style: solid; border-width: 1; padding-left: 4; padding-right: 4; padding-top: 1; padding-bottom: 1; font-family:Arial; font-size:10pt; color:#6D6D6D" onBlur=check(document.forms[0].T1)></b></font></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">Last name*</font></td>
    <td width="44%"><font size="1" face="Verdana"><b>
    <input name="T2" size="23" tabindex="3" style="border-style: solid; border-width: 1; padding-left: 4; padding-right: 4; padding-top: 1; padding-bottom: 1; font-family:Arial; font-size:10pt; color:#6D6D6D" onBlur=check(document.forms[0].T2)></b></font></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">Phone*</font></td>
    <td width="44%"><font size="1" face="Verdana"><b>
    <input name="T3" size="23" tabindex="4" style="border-style: solid; border-width: 1; padding-left: 4; padding-right: 4; padding-top: 1; padding-bottom: 1; font-family:Arial; font-size:10pt; color:#6D6D6D" onBlur=check(document.forms[0].T3)></b></font></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">Fax</font></td>
    <td width="44%"><font size="1" face="Verdana"><b>
    <input name="T4" size="23" tabindex="5" style="border-style: solid; border-width: 1; padding-left: 4; padding-right: 4; padding-top: 1; padding-bottom: 1; font-family:Arial; font-size:10pt; color:#6D6D6D" onBlur=check(document.forms[0].T4)></b></font></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">Email</font></td>
    <td width="44%"><font size="1" face="Verdana"><b>
    <input name="T5" size="23" tabindex="6" style="border-style: solid; border-width: 1; padding-left: 4; padding-right: 4; padding-top: 1; padding-bottom: 1; font-family:Arial; font-size:10pt; color:#6D6D6D" onBlur=check(document.forms[0].T5)></b></font></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">Address</font></td>
    <td width="44%">
            <font size="1" face="Verdana"><b>
    <textarea rows="3" name="S2" cols="18" tabindex="7" onBlur=check(document.forms[0].S2) style="border-style: solid; border-width: 1; font-family:Arial; font-size:10pt; color:#6D6D6D"></textarea></b></font></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">City</font></td>
    <td width="44%">
            <font size="1" face="Verdana"><b>
    <input name="T8" size="23" tabindex="8" style="border-style: solid; border-width: 1; padding-left: 4; padding-right: 4; padding-top: 1; padding-bottom: 1; font-family:Arial; font-size:10pt; color:#6D6D6D" onBlur=check(document.forms[0].T8)></b></font></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">State</font></td>
    <td width="44%">
            <font size="1" face="Verdana"><b>
    <input name="T9" size="23" tabindex="8" style="border-style: solid; border-width: 1; padding-left: 4; padding-right: 4; padding-top: 1; padding-bottom: 1; font-family:Arial; font-size:10pt; color:#6D6D6D" onBlur=check(document.forms[0].T8)></b></font></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">Postal/Zip Code</font></td>
    <td width="44%">
            <font size="1" face="Verdana"><b>
    <input name="T10" size="23" tabindex="8" style="border-style: solid; border-width: 1; padding-left: 4; padding-right: 4; padding-top: 1; padding-bottom: 1; font-family:Arial; font-size:10pt; color:#6D6D6D" onBlur=check(document.forms[0].T8)></b></font></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">Country</font></td>
    <td width="44%"><FONT color=#000000>
    <SELECT class=10_normal id=country 
                  name=D2 tabindex="11" style="font-family: Arial; font-size: 10pt; color: #6D6D6D"> <OPTION 
                    value="UNITED STATES" selected>UNITED STATES</OPTION> 
                    value=CANADA>CANADA<OPTION value="UNITED KINGDOM">UNITED 
                    KINGDOM<OPTION value=AFGHANISTAN>AFGHANISTAN<OPTION 
                    value=ALBANIA>ALBANIA<OPTION value=ALGERIA>ALGERIA<OPTION 
                    value="AMERICAN SAMOA">AMERICAN SAMOA<OPTION 
                    value=ANDORRA>ANDORRA<OPTION value=ANGOLA>ANGOLA<OPTION 
                    value=ANGUILLA>ANGUILLA<OPTION 
                    value=ANTARCTICA>ANTARCTICA<OPTION 
                    value="ANTIGUA AND BARBUDA">ANTIGUA AND BARBUDA<OPTION 
                    value=ARGENTINA>ARGENTINA<OPTION 
                    value=ARMENIA>ARMENIA<OPTION value=ARUBA>ARUBA<OPTION 
                    value=AUSTRALIA>AUSTRALIA<OPTION 
                    value=AUSTRIA>AUSTRIA<OPTION 
                    value=AZERBAIJAN>AZERBAIJAN<OPTION 
                    value=BAHAMAS>BAHAMAS<OPTION value=BAHRAIN>BAHRAIN<OPTION 
                    value=BANGLADESH>BANGLADESH<OPTION 
                    value=BARBADOS>BARBADOS<OPTION value=BELARUS>BELARUS<OPTION 
                    value=BELGIUM>BELGIUM<OPTION value=BELIZE>BELIZE<OPTION 
                    value=BENIN>BENIN<OPTION value=BERMUDA>BERMUDA<OPTION 
                    value=BHUTAN>BHUTAN<OPTION value=BOLIVIA>BOLIVIA<OPTION 
                    value="BOSNIA AND HERZEGOWINA">BOSNIA AND HERZEGOWINA<OPTION 
                    value=BOTSWANA>BOTSWANA<OPTION value="BOUVET ISLAND">BOUVET 
                    ISLAND<OPTION value=BRAZIL>BRAZIL<OPTION 
                    value="BRITISH INDIAN OCEAN TERRITORY">BRITISH INDIAN OCEAN 
                    TERRITORY<OPTION value="BRUNEI DARUSSALAM">BRUNEI 
                    DARUSSALAM<OPTION value=BULGARIA>BULGARIA<OPTION 
                    value="BURKINA FASO">BURKINA FASO<OPTION 
                    value=BURUNDI>BURUNDI<OPTION value=CAMBODIA>CAMBODIA<OPTION 
                    value=CAMEROON>CAMEROON<OPTION value="CAPE VERDE">CAPE 
                    VERDE<OPTION value="CAYMAN ISLANDS">CAYMAN ISLANDS<OPTION 
                    value="CENTRAL AFRICAN REPUBLIC">CENTRAL AFRICAN 
                    REPUBLIC<OPTION value=CHAD>CHAD<OPTION 
                    value=CHILE>CHILE<OPTION value=CHINA>CHINA<OPTION 
                    value="CHRISTMAS ISLAND">CHRISTMAS ISLAND<OPTION 
                    value="COCOS (KEELING) ISLANDS">COCOS (KEELING) 
                    ISLANDS<OPTION value=COLOMBIA>COLOMBIA<OPTION 
                    value=COMOROS>COMOROS<OPTION value=CONGO>CONGO<OPTION 
                    value="COOK ISLANDS">COOK ISLANDS<OPTION 
                    value="COSTA RICA">COSTA RICA<OPTION 
                    value="COTE D'IVOIRE">COTE D'IVOIRE<OPTION 
                    value="CROATIA (local name: Hrvatska)">CROATIA (local name: 
                    Hrvatska)<OPTION value=CUBA>CUBA<OPTION 
                    value=CYPRUS>CYPRUS<OPTION value="CZECH REPUBLIC">CZECH 
                    REPUBLIC<OPTION value=DENMARK>DENMARK<OPTION 
                    value=DJIBOUTI>DJIBOUTI<OPTION 
                    value=DOMINICA>DOMINICA<OPTION 
                    value="DOMINICAN REPUBLIC">DOMINICAN REPUBLIC<OPTION 
                    value="EAST TIMOR">EAST TIMOR<OPTION 
                    value=ECUADOR>ECUADOR<OPTION value=EGYPT>EGYPT<OPTION 
                    value="EL SALVADOR">EL SALVADOR<OPTION 
                    value="EQUATORIAL GUINEA">EQUATORIAL GUINEA<OPTION 
                    value=ERITREA>ERITREA<OPTION value=ESTONIA>ESTONIA<OPTION 
                    value=ETHIOPIA>ETHIOPIA<OPTION 
                    value="FALKLAND ISLANDS (MALVINAS)">FALKLAND ISLANDS 
                    (MALVINAS)<OPTION value="FAROE ISLANDS">FAROE ISLANDS<OPTION 
                    value=FIJI>FIJI<OPTION value=FINLAND>FINLAND<OPTION 
                    value=FRANCE>FRANCE<OPTION 
                    value="FRANCE, METROPOLITAN">FRANCE, METROPOLITAN<OPTION 
                    value="FRENCH GUIANA">FRENCH GUIANA<OPTION 
                    value="FRENCH POLYNESIA">FRENCH POLYNESIA<OPTION 
                    value="FRENCH SOUTHERN TERRITORIES">FRENCH SOUTHERN 
                    TERRITORIES<OPTION value=GABON>GABON<OPTION 
                    value=GAMBIA>GAMBIA<OPTION value=GEORGIA>GEORGIA<OPTION 
                    value=GERMANY>GERMANY<OPTION value=GHANA>GHANA<OPTION 
                    value=GIBRALTAR>GIBRALTAR<OPTION value=GREECE>GREECE<OPTION 
                    value=GREENLAND>GREENLAND<OPTION 
                    value=GRENADA>GRENADA<OPTION 
                    value=GUADELOUPE>GUADELOUPE<OPTION value=GUAM>GUAM<OPTION 
                    value=GUATEMALA>GUATEMALA<OPTION value=GUINEA>GUINEA<OPTION 
                    value=GUINEA-BISSAU>GUINEA-BISSAU<OPTION 
                    value=GUYANA>GUYANA<OPTION value=HAITI>HAITI<OPTION 
                    value="HEARD AND MC DONALD ISLANDS">HEARD AND MC DONALD 
                    ISLANDS<OPTION value="HOLY SEE (VATICAN CITY STATE)">HOLY 
                    SEE (VATICAN CITY STATE)<OPTION 
                    value=HONDURAS>HONDURAS<OPTION value="HONG KONG">HONG 
                    KONG<OPTION value=HUNGARY>HUNGARY<OPTION 
                    value=ICELAND>ICELAND<OPTION value=INDIA>INDIA<OPTION 
                    value=INDONESIA>INDONESIA<OPTION 
                    value="IRAN (ISLAMIC REPUBLIC OF)">IRAN (ISLAMIC REPUBLIC 
                    OF)<OPTION value=IRAQ>IRAQ<OPTION 
                    value=IRELAND>IRELAND<OPTION value=ISRAEL>ISRAEL<OPTION 
                    value=ITALY>ITALY<OPTION value=JAMAICA>JAMAICA<OPTION 
                    value=JAPAN>JAPAN<OPTION value=JORDAN>JORDAN<OPTION 
                    value=KAZAKHSTAN>KAZAKHSTAN<OPTION value=KENYA>KENYA<OPTION 
                    value=KIRIBATI>KIRIBATI<OPTION 
                    value="KOREA, DEMOCRATIC PEOPLE'S REPUBLIC OF">KOREA, 
                    DEMOCRATIC PEOPLE'S REPUBLIC OF<OPTION 
                    value="KOREA, REPUBLIC OF">KOREA, REPUBLIC OF<OPTION 
                    value=KUWAIT>KUWAIT<OPTION 
                    value=KYRGYZSTAN>KYRGYZSTAN<OPTION 
                    value="LAO PEOPLE'S DEMOCRATIC REPUBLIC">LAO PEOPLE'S 
                    DEMOCRATIC REPUBLIC<OPTION value=LATVIA>LATVIA<OPTION 
                    value=LEBANON>LEBANON<OPTION value=LESOTHO>LESOTHO<OPTION 
                    value=LIBERIA>LIBERIA<OPTION 
                    value="LIBYAN ARAB JAMAHIRIYA">LIBYAN ARAB JAMAHIRIYA<OPTION 
                    value=LIECHTENSTEIN>LIECHTENSTEIN<OPTION 
                    value=LITHUANIA>LITHUANIA<OPTION 
                    value=LUXEMBOURG>LUXEMBOURG<OPTION value=MACAU>MACAU<OPTION 
                    value=MADAGASCAR>MADAGASCAR<OPTION 
                    value=MALAWI>MALAWI<OPTION value=MALAYSIA>MALAYSIA<OPTION 
                    value=MALDIVES>MALDIVES<OPTION value=MALI>MALI<OPTION 
                    value=MALTA>MALTA<OPTION value="MARSHALL ISLANDS">MARSHALL 
                    ISLANDS<OPTION value=MARTINIQUE>MARTINIQUE<OPTION 
                    value=MAURITANIA>MAURITANIA<OPTION 
                    value=MAURITIUS>MAURITIUS<OPTION 
                    value=MAYOTTE>MAYOTTE<OPTION value=MEXICO>MEXICO<OPTION 
                    value="MICRONESIA, FEDERATED STATES OF">MICRONESIA, 
                    FEDERATED STATES OF<OPTION 
                    value="MOLDOVA, REPUBLIC OF">MOLDOVA, REPUBLIC OF<OPTION 
                    value=MONACO>MONACO<OPTION value=MONGOLIA>MONGOLIA<OPTION 
                    value=MONTSERRAT>MONTSERRAT<OPTION 
                    value=MOROCCO>MOROCCO<OPTION 
                    value=MOZAMBIQUE>MOZAMBIQUE<OPTION 
                    value="MYANMAR (Burma)">MYANMAR (Burma)<OPTION 
                    value=NAMIBIA>NAMIBIA<OPTION value=NAURU>NAURU<OPTION 
                    value=NEPAL>NEPAL<OPTION 
                    value=NETHERLANDS>NETHERLANDS<OPTION 
                    value="NETHERLANDS ANTILLES">NETHERLANDS ANTILLES<OPTION 
                    value="NEW CALEDONIA">NEW CALEDONIA<OPTION 
                    value="NEW ZEALAND">NEW ZEALAND<OPTION 
                    value=NICARAGUA>NICARAGUA<OPTION value=NIGER>NIGER<OPTION 
                    value=NIGERIA>NIGERIA<OPTION value=NIUE>NIUE<OPTION 
                    value="NORFOLK ISLAND">NORFOLK ISLAND<OPTION 
                    value="NORTHERN MARIANA ISLANDS">NORTHERN MARIANA 
                    ISLANDS<OPTION value=NORWAY>NORWAY<OPTION 
                    value=OMAN>OMAN<OPTION value=PAKISTAN>PAKISTAN<OPTION 
                    value=PALAU>PALAU<OPTION value=PANAMA>PANAMA<OPTION 
                    value="PAPUA NEW GUINEA">PAPUA NEW GUINEA<OPTION 
                    value=PARAGUAY>PARAGUAY<OPTION value=PERU>PERU<OPTION 
                    value=PHILIPPINES>PHILIPPINES<OPTION 
                    value=PITCAIRN>PITCAIRN<OPTION value=POLAND>POLAND<OPTION 
                    value=PORTUGAL>PORTUGAL<OPTION value="PUERTO RICO">PUERTO 
                    RICO<OPTION value=QATAR>QATAR<OPTION 
                    value=REUNION>REUNION<OPTION value=ROMANIA>ROMANIA<OPTION 
                    value="RUSSIAN FEDERATION">RUSSIAN FEDERATION<OPTION 
                    value=RWANDA>RWANDA<OPTION 
                    value="SAINT KITTS AND NEVIS">SAINT KITTS AND NEVIS<OPTION 
                    value="SAINT LUCIA">SAINT LUCIA<OPTION 
                    value="SAINT VINCENT AND THE GRENADINES">SAINT VINCENT AND 
                    THE GRENADINES<OPTION value=SAMOA>SAMOA<OPTION 
                    value="SAN MARINO">SAN MARINO<OPTION 
                    value="SAO TOME AND PRINCIPE">SAO TOME AND PRINCIPE<OPTION 
                    value="SAUDI ARABIA">SAUDI ARABIA<OPTION 
                    value=SENEGAL>SENEGAL<OPTION 
                    value=SEYCHELLES>SEYCHELLES<OPTION 
                    value="SIERRA LEONE">SIERRA LEONE<OPTION 
                    value=SINGAPORE>SINGAPORE<OPTION 
                    value="SLOVAKIA (Slovak Republic)">SLOVAKIA (Slovak 
                    Republic)<OPTION value=SLOVENIA>SLOVENIA<OPTION 
                    value="SOLOMON ISLANDS">SOLOMON ISLANDS<OPTION 
                    value=SOMALIA>SOMALIA<OPTION value="SOUTH AFRICA">SOUTH 
                    AFRICA<OPTION value=SPAIN>SPAIN<OPTION value="SRI LANKA">SRI 
                    LANKA<OPTION value="ST. HELENA">ST. HELENA<OPTION 
                    value="ST. PIERRE AND MIQUELON">ST. PIERRE AND 
                    MIQUELON<OPTION value=SUDAN>SUDAN<OPTION 
                    value=SURINAME>SURINAME<OPTION 
                    value="SVALBARD AND JAN MAYEN ISLANDS">SVALBARD AND JAN 
                    MAYEN ISLANDS<OPTION value=SWAZILAND>SWAZILAND<OPTION 
                    value=SWEDEN>SWEDEN<OPTION 
                    value=SWITZERLAND>SWITZERLAND<OPTION 
                    value="SYRIAN ARAB REPUBLIC">SYRIAN ARAB REPUBLIC<OPTION 
                    value="TAIWAN, PROVINCE OF CHINA">TAIWAN, PROVINCE OF 
                    CHINA<OPTION value=TAJIKISTAN>TAJIKISTAN<OPTION 
                    value="TANZANIA, UNITED REPUBLIC OF">TANZANIA, UNITED 
                    REPUBLIC OF<OPTION value=THAILAND>THAILAND<OPTION 
                    value=TOGO>TOGO<OPTION value=TOKELAU>TOKELAU<OPTION 
                    value=TONGA>TONGA<OPTION 
                    value="TRINIDAD AND TOBAGO">TRINIDAD AND TOBAGO<OPTION 
                    value=TUNISIA>TUNISIA<OPTION value=TURKEY>TURKEY<OPTION 
                    value=TURKMENISTAN>TURKMENISTAN<OPTION 
                    value="TURKS AND CAICOS ISLANDS">TURKS AND CAICOS 
                    ISLANDS<OPTION value=TUVALU>TUVALU<OPTION 
                    value=UGANDA>UGANDA<OPTION value=UKRAINE>UKRAINE<OPTION 
                    value="UNITED ARAB EMIRATES">UNITED ARAB EMIRATES<OPTION 
                    value=URUGUAY>URUGUAY<OPTION 
                    value=UZBEKISTAN>UZBEKISTAN<OPTION 
                    value=VANUATU>VANUATU<OPTION 
                    value=VENEZUELA>VENEZUELA<OPTION value="VIET NAM">VIET 
                    NAM<OPTION value="VIRGIN ISLANDS (BRITISH)">VIRGIN ISLANDS 
                    (BRITISH)<OPTION value="VIRGIN ISLANDS (U.S.)">VIRGIN 
                    ISLANDS (U.S.)<OPTION 
                    value="WALLIS AND FUTUNA ISLANDS">WALLIS AND FUTUNA 
                    ISLANDS<OPTION value="WESTERN SAHARA">WESTERN SAHARA<OPTION 
                    value=YEMEN>YEMEN<OPTION value=YUGOSLAVIA>YUGOSLAVIA<OPTION 
                    value=ZAMBIA>ZAMBIA<OPTION 
                  value=ZIMBABWE>ZIMBABWE</OPTION></SELECT></FONT></td>
  </tr>
  <tr>
    <td width="16%"><font face="Arial" size="2" color="#6D6D6D">Enquiry*</font></td>
    <td width="44%"><font size="1" face="Verdana"><b>
    <textarea rows="4" name="S1" cols="51" tabindex="13" onBlur=check(document.forms[0].S1) style="border-style: solid; border-width: 1; font-family:Arial; font-size:10pt; color:#6D6D6D"></textarea></b></font></td>
  </tr>
  <tr>
    <td width="16%">&nbsp;</td>
    <td width="44%">&nbsp;</td>
  </tr>
  <tr>
    <td width="60%" colspan="2">
            <font size="1" face="Verdana"><b>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <input type="BUTTON" value="  Submit  " name="B1" tabindex="14" onclick=validate() style="font-family: Arial; font-size: 10pt" ><input type="reset" value="  Reset  " name="B2" tabindex="15" style="font-family: Arial; font-size: 10pt"></b></font></td>
  </tr>
</table>
        </TD>
	</TR>
	<TR>
		<TD COLSPAN=5 height="100%" style="background-repeat: no-repeat; background-position:  center 50%; " valign="top" bgcolor="#025CA2">
			


			<table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse" bordercolor="#111111" width="100%">
              <tr>
                <td width="100%" bgcolor="#F4BD00" align="center">
                <font face="Arial" size="1" color="#00508F">
                <a style="text-decoration: none" href="index.htm">
                <font color="#025CA2">Home</font></a></font><font face="Arial" size="1" color="#025CA2">&nbsp;&nbsp;</font><font face="Arial" size="1" color="#00508F"> |&nbsp;&nbsp;
                <a style="text-decoration: none" href="about.htm">
                <font color="#025CA2">About Us&nbsp;</font></a>&nbsp; |&nbsp;&nbsp; Case Studies&nbsp;&nbsp; |&nbsp;&nbsp;
                <a style="text-decoration: none" href="approach.htm">
                <font color="#025CA2">Approach</font></a>&nbsp; |&nbsp;&nbsp;
                <a style="text-decoration: none" href="service.htm">
                <font color="#025CA2">Services</font></a>&nbsp;&nbsp; |&nbsp;&nbsp; 
                News&nbsp;&nbsp; |&nbsp;&nbsp; Virtual Tour&nbsp;&nbsp; |&nbsp;&nbsp; 
                Infrastructure&nbsp;&nbsp; |&nbsp;&nbsp; 
                <a href="queries.htm" style="text-decoration: none">
                <font color="#00508F">Queries&nbsp;</font></a>&nbsp; |&nbsp;&nbsp;
                <a style="text-decoration: none" href="contact.htm">
                <font color="#025CA2">Contact Us</font></a>&nbsp;&nbsp; |&nbsp;&nbsp; Site Map</font></td>
              </tr>
              <tr>
                <td width="100%" bgcolor="#04467A">
                <p align="center"><font face="Arial" size="1" color="#FFFFFF">
                Copyright 2005. OSI Info-Solutions (India) Private Limited</font></td>
              </tr>
            </table>
        </TD>
	</TR>
</TABLE>
<!-- End ImageReady Slices -->
    </td>
    <td width="34%" bgcolor="#8FA2A7" style="border-left-style: solid; border-left-width: 1; border-right-width: 1; border-top-width: 1; border-bottom-width: 1" bordercolor="#00508F">&nbsp;</td>
  </tr>
</table>
</BODY>
</HTML>