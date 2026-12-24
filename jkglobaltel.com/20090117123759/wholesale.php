<html>
<head>
<title>WholeSale</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<style type="text/css">
</style>
<style type="text/css">
</style>
<style type="text/css">
</style>

<script type="text/javascript">
<!--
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
//-->
</script>
<link href="stylesheet.css" rel="stylesheet" type="text/css" />
<script src="Scripts/AC_RunActiveContent.js" type="text/javascript"></script>
<script language="JavaScript" type="text/javascript">

function validate()
{
	var msg = '';
	var emailfilter=/^\w+[\+\.\w-]*@([\w-]+\.)*\w+[\w-]*\.([a-z]{2,4}|\d+)$/i;

	if(document.getElementById('name').value=='')
	{
		msg = "-Enter your name \n";
	}
	if(document.getElementById('company').value=='')
	{
		msg = msg+"-Enter your company name \n";
	}	
	if(document.getElementById('address').value=='')
	{
		msg = msg+"-Enter your address \n";
	}
	if(document.getElementById('city').value=='')
	{
		msg = msg+"-Enter your city \n";
	}
	if(document.getElementById('state').value=='')
	{
		msg = msg+"-Enter your state \n";
	}
	if(document.getElementById('zip').value=='')
	{
		msg = msg+"-Enter your zip code\n";
	}
	if(document.getElementById('phone').value=='')
	{
		msg = msg+"-Enter your phone \n";
	}
	if(!emailfilter.test(document.getElementById('email').value))
	{
		msg = msg+"-Enter valid email \n";
	}
	if(msg!='')
	{
		msg = "Enter following information \n"+msg;
		 alert(msg);
		 return false;
	}
	return true;
}

</script>
<style type="text/css">
<!--
.style2 {	color: #FF0000;
	font-weight: bold;
	font-family: "Times New Roman", Times, serif;
}
-->
</style>
</head>

<body class="bodybg" topmargin="0px" onLoad="MM_preloadImages('images/menu/nav1_09.png','images/menu/nav1_10.png','images/NEW/images/nav_04.png','images/NEW/images/nav_05.png','images/NEW/images/nav_06.png','images/NEW/images/nav_08.png','images/NEW/images/nav_07.png','images/NEW/images/nav_10.png')">
<table width="800"  border="0" align="center" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" class="maintablebdr">
  <tr>
  <td><meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<script language="JavaScript" type="text/JavaScript">
<!--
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
//-->
</script>


<table width="800" border="0" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF">
  <tr> 
    <td colspan="8"><img src="/images/NEW/images/img_01.png" width="800" height="123" border="0" usemap="#Map" /> 
      <map name="Map" id="Map">
        <area shape="rect" coords="4,28,147,148" href="index.php" alt="Home Page" />
        <area shape="rect" coords="180,7,642,19" href="index.html" />
        <area shape="rect" coords="189,43,639,106" href="showpages.php?id=7">
      </map> </td>
  </tr>
  <tr> 
    <td width="43">&nbsp;</td>
    <td width="76"><a href="http://jkglobaltel.com/index.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image17','','/images/NEW/images/nav_04.png',1)"><img src="/images/NEW/images/navi_04.png" name="Image17" width="76" height="33" border="0" id="Image17" /></a></td>
    <td width="111"><a href="https://www.jkglobaltel.com/signup.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image18','','/images/NEW/images/nav_05.png',1)"><img src="/images/NEW/images/navi_05.png" name="Image18" width="111" height="33" border="0" id="Image18" /></a></td>
    <td width="79"><a href="http://jkglobaltel.com/rates.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image19','','/images/NEW/images/nav_06.png',1)"><img src="/images/NEW/images/navi_06.png" name="Image19" width="79" height="33" border="0" id="Image19" /></a></td>
    <td width="136"><a href="http://jkglobaltel.com/accessnumbers.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image20','','/images/NEW/images/nav_08.png',1)"><img src="/images/NEW/images/navi_08.png" name="Image20" width="136" height="33" border="0" id="Image20" /></a></td>
    <td width="91"><a href="http://jkglobaltel.com/login.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image21','','/images/NEW/images/nav_09.png',0)"><img src="/images/NEW/images/navi_09.png" name="Image21" width="91" height="33" border="0" id="Image21" /></a></td>
    <td width="119"><a href="http://jkglobaltel.com/showpages.php?id=4" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image22','','/images/NEW/images/nav_07.png',1)"><img src="/images/NEW/images/navi_07.png" name="Image22" width="118" height="33" border="0" id="Image22" /></a><a href="#" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image7','','/images/menu/nav1_09.png',1)"></a></td>
    <td width="145"><a href="http://jkglobaltel.com/showpages.php?id=2" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image23','','/images/NEW/images/nav_10.png',1)"><img src="/images/NEW/images/navi_10.png" name="Image23" width="102" height="33" border="0" id="Image23" /></a><a href="#" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image8','','/images/menu/nav1_10.png',1)"></a></td>
  </tr>
</table>

  </td>
  </tr>
  <tr>
    <td width="800" valign="top">
      <table width="801" border="0" cellspacing="0" cellpadding="0">
        <!--DWLayoutTable-->
        <tr> 
          <td height="19" colspan="2"><blockquote>
            <p>&nbsp;</p>
          </blockquote></td>
        </tr>
        <tr> 
          <td width="15%"  height="145" align="center" > 
            <p>&nbsp;</p>
            <p>&nbsp;</p></td>
          <td width="70%" valign="top"> <form name="form1" action = "" method = "post">
              <table width="95%" border="0" align="center">
                <tr>
                  <td colspan="3"><span class="h2">Wholesale Program</span></td>
                </tr>
                <tr>
                  <td colspan="3">&nbsp;</td>
                </tr>
                <tr> 
                  <td colspan="3"><blockquote> 
                      <div class="Content"> 
                        <div align="justify"></div>
                      </div>
                    </blockquote></td>
                </tr>
                <tr> 
                  <td colspan="3">&nbsp;</td>
                </tr>
                <tr> 
                  <td class="h5" align="RIGHT" width="25%"><font color="#333333">Name</font>*</td>
                  <td colspan="2"><input name="name" type="text" id="name"></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><font color="#333333"><strong>Company Name</strong></font><strong><font color="#FF0000">*</font></strong></td>
                  <td colspan="2"><input name="company" type="text" id="company"></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><strong><font color="#333333">Street Address</font></strong><font color="#333333">&nbsp;</font><font color="#FF0000">*</font></td>
                  <td colspan="2"><input name="address" type="text" id="address"></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><font color="#333333"><strong>City<font color="#FF0000">*</font></strong></font></td>
                  <td colspan="2"><input name="city" type="text" id="city"></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><strong><font color="#333333">State<font color="#FF0000">*</font></font></strong></td>
                  <td colspan="2"><input name="state" type="text" id="state"></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><strong><font color="#333333">Zip<font color="#FF0000">*</font></font></strong></td>
                  <td colspan="2"><input name="zip" type="text" id="zip"></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><strong><font color="#333333">Country<font color="#FF0000">*</font></font></strong></td>
                  <td colspan="2"><select name="country" size="1">
                      <option value="Afghanistan">Afghanistan</option>
                      <option value="&Aring;land Islands">&Aring;land Islands</option>
                      <option value="Albania">Albania</option>
                      <option value="Algeria">Algeria</option>
                      <option value="American Samoa">American Samoa</option>
                      <option value="Andorra">Andorra</option>
                      <option value="Angola">Angola</option>
                      <option value="Anguilla">Anguilla</option>
                      <option value="Antarctica">Antarctica</option>
                      <option value="Antigua and Barbuda">Antigua and Barbuda</option>
                      <option value="Argentina">Argentina</option>
                      <option value="Armenia">Armenia</option>
                      <option value="Aruba">Aruba</option>
                      <option value="Australia">Australia</option>
                      <option value="Austria">Austria</option>
                      <option value="Azerbaijan">Azerbaijan</option>
                      <option value="Bahamas">Bahamas</option>
                      <option value="Bahrain">Bahrain</option>
                      <option value="Bangladesh">Bangladesh</option>
                      <option value="Barbados">Barbados</option>
                      <option value="Belarus">Belarus</option>
                      <option value="Belgium">Belgium</option>
                      <option value="Belize">Belize</option>
                      <option value="Benin">Benin</option>
                      <option value="Bermuda">Bermuda</option>
                      <option value="Bhutan">Bhutan</option>
                      <option value="Bolivia">Bolivia</option>
                      <option value="Bosnia and Herzegovina">Bosnia and Herzegovina</option>
                      <option value="Botswana">Botswana</option>
                      <option value="Bouvet Island">Bouvet Island</option>
                      <option value="Brazil">Brazil</option>
                      <option value="British Indian Ocean territory">British Indian 
                      Ocean territory</option>
                      <option value="Brunei Darussalam">Brunei Darussalam</option>
                      <option value="Bulgaria">Bulgaria</option>
                      <option value="Burkina Faso">Burkina Faso</option>
                      <option value="Burundi">Burundi</option>
                      <option value="Cambodia">Cambodia</option>
                      <option value="Cameroon">Cameroon</option>
                      <option value="Canada">Canada</option>
                      <option value="Cape Verde">Cape Verde</option>
                      <option value="Cayman Islands">Cayman Islands</option>
                      <option value="Central African Republic">Central African 
                      Republic</option>
                      <option value="Chad">Chad</option>
                      <option value="Chile">Chile</option>
                      <option value="China">China</option>
                      <option value="Christmas Island">Christmas Island</option>
                      <option value="Cocos (Keeling) Islands">Cocos (Keeling) 
                      Islands</option>
                      <option value="Colombia">Colombia</option>
                      <option value="Comoros">Comoros</option>
                      <option value="Congo">Congo</option>
                      <option value="Congo, Democratic Republic">Congo, Democratic 
                      Republic</option>
                      <option value="Cook Islands">Cook Islands</option>
                      <option value="Costa Rica">Costa Rica</option>
                      <option value="C&ocirc;te d'Ivoire (Ivory Coast)">C&ocirc;te 
                      d'Ivoire (Ivory Coast)</option>
                      <option value="Croatia (Hrvatska)">Croatia (Hrvatska)</option>
                      <option value="Cuba">Cuba</option>
                      <option value="Cyprus">Cyprus</option>
                      <option value="Czech Republic">Czech Republic</option>
                      <option value="Denmark">Denmark</option>
                      <option value="Djibouti">Djibouti</option>
                      <option value="Dominica">Dominica</option>
                      <option value="Dominican Republic">Dominican Republic</option>
                      <option value="East Timor">East Timor</option>
                      <option value="Ecuador">Ecuador</option>
                      <option value="Egypt">Egypt</option>
                      <option value="El Salvador">El Salvador</option>
                      <option value="Equatorial Guinea">Equatorial Guinea</option>
                      <option value="Eritrea">Eritrea</option>
                      <option value="Estonia">Estonia</option>
                      <option value="Ethiopia">Ethiopia</option>
                      <option value="Falkland Islands">Falkland Islands</option>
                      <option value="Faroe Islands">Faroe Islands</option>
                      <option value="Fiji">Fiji</option>
                      <option value="Finland">Finland</option>
                      <option value="France">France</option>
                      <option value="French Guiana">French Guiana</option>
                      <option value="French Polynesia">French Polynesia</option>
                      <option value="French Southern Territories">French Southern 
                      Territories</option>
                      <option value="Gabon">Gabon</option>
                      <option value="Gambia">Gambia</option>
                      <option value="Georgia">Georgia</option>
                      <option value="Germany">Germany</option>
                      <option value="Ghana">Ghana</option>
                      <option value="Gibraltar">Gibraltar</option>
                      <option value="Greece">Greece</option>
                      <option value="Greenland">Greenland</option>
                      <option value="Grenada">Grenada</option>
                      <option value="Guadeloupe">Guadeloupe</option>
                      <option value="Guam">Guam</option>
                      <option value="Guatemala">Guatemala</option>
                      <option value="Guinea">Guinea</option>
                      <option value="Guinea-Bissau">Guinea-Bissau</option>
                      <option value="Guyana">Guyana</option>
                      <option value="Haiti">Haiti</option>
                      <option value="Heard and McDonald Islands">Heard and McDonald 
                      Islands</option>
                      <option value="Honduras">Honduras</option>
                      <option value="Hong Kong">Hong Kong</option>
                      <option value="Hungary">Hungary</option>
                      <option value="Iceland">Iceland</option>
                      <option value="India">India</option>
                      <option value="Indonesia">Indonesia</option>
                      <option value="Iran">Iran</option>
                      <option value="Iraq">Iraq</option>
                      <option value="Ireland">Ireland</option>
                      <option value="Israel">Israel</option>
                      <option value="Italy">Italy</option>
                      <option value="Jamaica">Jamaica</option>
                      <option value="Japan">Japan</option>
                      <option value="Jordan">Jordan</option>
                      <option value="Kazakhstan">Kazakhstan</option>
                      <option value="Kenya">Kenya</option>
                      <option value="Kiribati">Kiribati</option>
                      <option value="Korea (north)">Korea (north)</option>
                      <option value="Korea (south)">Korea (south)</option>
                      <option value="Kuwait">Kuwait</option>
                      <option value="Kyrgyzstan">Kyrgyzstan</option>
                      <option value="Lao People's Democratic Republic">Lao People's 
                      Democratic Republic</option>
                      <option value="Latvia">Latvia</option>
                      <option value="Lebanon">Lebanon</option>
                      <option value="Lesotho">Lesotho</option>
                      <option value="Liberia">Liberia</option>
                      <option value="Libyan Arab Jamahiriya">Libyan Arab Jamahiriya</option>
                      <option value="Liechtenstein">Liechtenstein</option>
                      <option value="Lithuania">Lithuania</option>
                      <option value="Luxembourg">Luxembourg</option>
                      <option value="Macao">Macao</option>
                      <option value="Macedonia, Former Yugoslav Republic Of">Macedonia, 
                      Former Yugoslav Republic Of</option>
                      <option value="Madagascar">Madagascar</option>
                      <option value="Malawi">Malawi</option>
                      <option value="Malaysia">Malaysia</option>
                      <option value="Maldives">Maldives</option>
                      <option value="Mali">Mali</option>
                      <option value="Malta">Malta</option>
                      <option value="Marshall Islands">Marshall Islands</option>
                      <option value="Martinique">Martinique</option>
                      <option value="Mauritania">Mauritania</option>
                      <option value="Mauritius">Mauritius</option>
                      <option value="Mayotte">Mayotte</option>
                      <option value="Mexico">Mexico</option>
                      <option value="Micronesia">Micronesia</option>
                      <option value="Moldova">Moldova</option>
                      <option value="Monaco">Monaco</option>
                      <option value="Mongolia">Mongolia</option>
                      <option value="Montserrat">Montserrat</option>
                      <option value="Morocco">Morocco</option>
                      <option value="Mozambique">Mozambique</option>
                      <option value="Myanmar">Myanmar</option>
                      <option value="Namibia">Namibia</option>
                      <option value="Nauru">Nauru</option>
                      <option value="Nepal">Nepal</option>
                      <option value="Netherlands">Netherlands</option>
                      <option value="Netherlands Antilles">Netherlands Antilles</option>
                      <option value="New Caledonia">New Caledonia</option>
                      <option value="New Zealand">New Zealand</option>
                      <option value="Nicaragua">Nicaragua</option>
                      <option value="Niger">Niger</option>
                      <option value="Nigeria">Nigeria</option>
                      <option value="Niue">Niue</option>
                      <option value="Norfolk Island">Norfolk Island</option>
                      <option value="Northern Mariana Islands">Northern Mariana 
                      Islands</option>
                      <option value="Norway">Norway</option>
                      <option value="Oman">Oman</option>
                      <option value="Pakistan">Pakistan</option>
                      <option value="Palau">Palau</option>
                      <option value="Palestinian Territories">Palestinian Territories</option>
                      <option value="Panama">Panama</option>
                      <option value="Papua New Guinea">Papua New Guinea</option>
                      <option value="Paraguay">Paraguay</option>
                      <option value="Peru">Peru</option>
                      <option value="Philippines">Philippines</option>
                      <option value="Pitcairn">Pitcairn</option>
                      <option value="Poland">Poland</option>
                      <option value="Portugal">Portugal</option>
                      <option value="Puerto Rico">Puerto Rico</option>
                      <option value="Qatar">Qatar</option>
                      <option value="R&eacute;union">R&eacute;union</option>
                      <option value="Romania">Romania</option>
                      <option value="Russian Federation">Russian Federation</option>
                      <option value="Rwanda">Rwanda</option>
                      <option value="Saint Helena">Saint Helena</option>
                      <option value="Saint Kitts and Nevis">Saint Kitts and Nevis</option>
                      <option value="Saint Lucia">Saint Lucia</option>
                      <option value="Saint Pierre and Miquelon">Saint Pierre and 
                      Miquelon</option>
                      <option value="Saint Vincent and the Grenadines">Saint Vincent 
                      and the Grenadines</option>
                      <option value="Samoa">Samoa</option>
                      <option value="San Marino">San Marino</option>
                      <option value="Sao Tome and Principe">Sao Tome and Principe</option>
                      <option value="Saudi Arabia">Saudi Arabia</option>
                      <option value="Senegal">Senegal</option>
                      <option value="Serbia and Montenegro">Serbia and Montenegro</option>
                      <option value="Seychelles">Seychelles</option>
                      <option value="Sierra Leone">Sierra Leone</option>
                      <option value="Singapore">Singapore</option>
                      <option value="Slovakia">Slovakia</option>
                      <option value="Slovenia">Slovenia</option>
                      <option value="Solomon Islands">Solomon Islands</option>
                      <option value="Somalia">Somalia</option>
                      <option value="South Africa">South Africa</option>
                      <option value="South Georgia and the South Sandwich Islands">South 
                      Georgia and the South Sandwich Islands</option>
                      <option value="Spain">Spain</option>
                      <option value="Sri Lanka">Sri Lanka</option>
                      <option value="Sudan">Sudan</option>
                      <option value="Suriname">Suriname</option>
                      <option value="Svalbard and Jan Mayen Islands">Svalbard 
                      and Jan Mayen Islands</option>
                      <option value="Swaziland">Swaziland</option>
                      <option value="Sweden">Sweden</option>
                      <option value="Switzerland">Switzerland</option>
                      <option value="Syria">Syria</option>
                      <option value="Taiwan">Taiwan</option>
                      <option value="Tajikistan">Tajikistan</option>
                      <option value="Tanzania">Tanzania</option>
                      <option value="Thailand">Thailand</option>
                      <option value="Togo">Togo</option>
                      <option value="Tokelau">Tokelau</option>
                      <option value="Tonga">Tonga</option>
                      <option value="Trinidad and Tobago">Trinidad and Tobago</option>
                      <option value="Tunisia">Tunisia</option>
                      <option value="Turkey">Turkey</option>
                      <option value="Turkmenistan">Turkmenistan</option>
                      <option value="Turks and Caicos Islands">Turks and Caicos 
                      Islands</option>
                      <option value="Tuvalu">Tuvalu</option>
                      <option value="Uganda">Uganda</option>
                      <option value="Ukraine">Ukraine</option>
                      <option value="United Arab Emirates">United Arab Emirates</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States of America" selected>United 
                      States of America</option>
                      <option value="Uruguay">Uruguay</option>
                      <option value="Uzbekistan">Uzbekistan</option>
                      <option value="Vanuatu">Vanuatu</option>
                      <option value="Vatican City">Vatican City</option>
                      <option value="Venezuela">Venezuela</option>
                      <option value="Vietnam">Vietnam</option>
                      <option value="Virgin Islands (British)">Virgin Islands 
                      (British)</option>
                      <option value="Virgin Islands (US)">Virgin Islands (US)</option>
                      <option value="Wallis and Futuna Islands">Wallis and Futuna 
                      Islands</option>
                      <option value="Western Sahara">Western Sahara</option>
                      <option value="Yemen">Yemen</option>
                      <option value="Zaire">Zaire</option>
                      <option value="Zambia">Zambia</option>
                      <option value="Zimbabwe">Zimbabwe</option>
                    </select></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><strong><font color="#333333">Phone<font color="#FF0000">*</font></font></strong></td>
                  <td colspan="2"><input name="phone" type="text" id="phone"></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><strong><font color="#333333">Fax</font></strong></td>
                  <td colspan="2"><input name="fax" type="text" id="fax"></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><strong><font color="#333333">Email<font color="#FF0000">*</font></font></strong></td>
                  <td colspan="2"><input name="email" type="text" id="email"></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><strong><font color="#333333">Requirement</font></strong></td>
                  <td colspan="2"><textarea name="reqs" id="reqs"></textarea></td>
                </tr>
                <tr> 
                  <td align="RIGHT">&nbsp;</td>
                  <td width="14%"><input type="submit" name="Submit" value="Submit" onClick="javascript: return validate();"></td>
                  <td width="61%" class="colmncontent"><font color="#FF0000">All 
                    fields with * are mandatory</font></td>
                </tr>
                <tr> 
                  <td align="RIGHT"><strong></strong></td>
                  <td colspan="2">&nbsp;</td>
                </tr>
              </table>
            </form>
            
          <p align="justify" class="Content">&nbsp;</p>          </td>
        </tr>
        <tr>
          <td  height="28" colspan="2" align="center" valign="top" ><span class="Content">
            <link href="stylesheet.css" rel="stylesheet" type="text/css">
<style type="text/css">
<!--
.style1 {font-size: x-small}
-->
</style>
<table width="801" height="175" border="0" align="center" cellpadding="0" cellspacing="0" bgcolor="#ffffff">
  <tr>
    <td colspan="4" class="footerlinks" align="center" bgcolor="#FFFFFF" height="19" width="25%" bordercolorlight="#FFFFFF" bordercolordark="#FFFFFF">&nbsp;</td>
  </tr>
  <tr>
    <td colspan="4" class="footertd" align="center" bgcolor="#99ccff" height="32" valign="middle" width="25%"><table width="99%" border="0" align="center" cellpadding="0" cellspacing="0" bordercolor="#000000" class="footerlinks">
      <tr>
        <td><div align="center"><span class="style1"><a href="refer_friend_page.php" class="footerlinks"><font color="#000000"><strong>REFER-A-FRIEND</strong></font></a>
              | <a href="reseller.php" class="footerlinks"> <font color="#000000"><strong>RESELLER
              PROGRAM</strong></font></a> | <a href="showpages.php?id=5" class="footerlinks" target="_blank"><font color="#000000"><strong> 
              PRIVACY POLICY</strong></font> </a> | <a href="showpages.php?id=6" class="footerlinks" target="_blank"><font color="#000000"><strong> 
              TERMS &amp; CONDITIONS</strong></font></a> |&nbsp;<a href="showpages.php?id=1" class="footerlinks"><font color="#000000"> 
              <strong>ABOUT US</strong></font></a> | <a href="wholesale.php" class="footerlinks"><strong><font color="#000000">WHOLESALE</font></strong></a><font color="#000000"><strong></font></strong></font></span></div></td>
      </tr>
    </table></td>
  </tr>
  <tr>
    <td width="25%" height="91" align="center" valign="middle" class="footerlinks" style="border-style: solid; border-width: 1"><span class="footerlinks" style="border-style: none; border-width: 0"><font face="Times New Roman"><span id="Span3">
    <span><script id="siteSeal" type="text/javascript" src="//tracedseals.starfieldtech.com/siteseal/get?scriptId=siteSeal&amp;sealId=f817e1e1b49b97c252f6dadf71fd15d01c3dfe5353a7c76d4dc14d1830f5cdba"></script></span>
    </span></font></span></td>
    <td width="25%" height="91" align="center" valign="middle" class="footerlinks" style="border-style: solid; border-width: 1"><span class="footerlinks" style="border-style: solid; border-width: 1"><font face="Times New Roman"><span class="footerlinks" style="border-style: none; border-width: 0">
     <span id="siteseal">
<script type="text/javascript" src="https://seal.godaddy.com/getSeal?sealID=198698397307fc3adc012711adc2cb45b17db208685205718339166465"></script>
      <br/>
      <a href='https://www.godaddy.com/gdshop/ssl/ssl.asp' style="border-style: none; border-width: 0px">SSL Certificates</a></span>
    </span></font></span>
      </td>
    <td width="25%" height="91" align="center" valign="middle" class="footerlinks" style="border-style: solid; border-width: 1">	<!-- Begin Official PayPal Seal --><img src="https://www.paypal.com/en_US/i/icon/verification_seal.gif" border="0" alt="Official PayPal Seal"><!-- End Official PayPal Seal --></td>
    <td width="25%" height="91" align="center" valign="middle" class="footerlinks" style="border-style: solid; border-width: 1">

 <img alt="Credit Card Processing" title="Credit Card Processing" src="https://www.jkglobaltel.com/credit_card_logos_13.gif" width="175" height="35" border="0" />
 </td>
  </tr>
  <tr>
    <td colspan="4" align="center" valign="middle" class="footerlinks" style="border-style: solid; border-width: 1"><font face="Times New Roman" class="copyrights">&nbsp;<strong><font color="#666666">Copyright &copy; 2008 JK global 
    Communications Inc&trade;&nbsp; All Rights Reserved.</font></strong>&nbsp;&nbsp;&nbsp;</font> </td>
  </tr>
</table>

          </span></td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>