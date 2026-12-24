<!DOCTYPE HTML PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
<meta name="description" content="Online sign design software (web-based) that allows customers to create their own signs and banners and creates a print-ready PDF for the print shop."/>
<meta name="keywords" content="sign design, online design, banner design, online sign and banner, online sign design, online design software, online sign design software, banners online, signs online"/>
<link href="/images/colorlogo.ico" rel="shortcut icon"/>

<title>ColorsXpress presents iDesign Online, a web-based sign design software</title>
<link href="images/style.css" rel="stylesheet" type="text/css"/>
<style type="text/css">
<!--
.error_strings{ font-family:Verdana; font-size:10px; color:#660000;}
.style6 {color: #FF0000}
.style7 {color: #3300cc}
.style10 {color: #FF0000; font-weight: bold; }
-->
</style>
<script language="JavaScript" src="jsscript/gen_validatorv31.js" type="text/javascript"></script>
<script language="JavaScript" type="text/javascript">  
  function CreateProvince() {
	  var country = document.form1.country.value;
	  document.form1.countryIndex.value = document.form1.country.selectedIndex;
	  	  
	  if (country == "US") {
	  	document.getElementById("TrSelectProvState").style.display = "";
		document.getElementById("TrCityStateZip").style.display = "none";
		document.getElementById("state_pro").innerHTML = "*";
		document.getElementById("zip_code").innerHTML = "*";
		//frmvalidator.addValidation("state","req", "State/Province: Please enter your State/Province"); 		
		frmvalidator.addValidation("zip","req", "Zip Code: Please enter your Zip Code"); 
	  }
	  else {
	  	document.getElementById("TrSelectProvState").style.display = "none";
		document.getElementById("TrCityStateZip").style.display = "";
		document.getElementById("state_pro").innerHTML = "";
		document.getElementById("zip_code").innerHTML = "";
		clear_field_validations("form1", "zip");
		clear_field_validations("form1", "state");
	  }
  }
  function scrollToError(){
      document.form1.country.selectedIndex = document.form1.countryIndex.value;
      document.form1.stateSelect.selectedIndex = document.form1.stateIndex.value;
      document.form1.selectHear.selectedIndex = document.form1.hearIndex.value;
      
	  CreateProvince();
	  var codeSpan = document.getElementById("codeInvalid").textContent;
	  if (codeSpan != null && codeSpan != ""){		  
	  	window.location = '#code';
	  }
  }
  function onStateChange(){
	  document.form1.stateIndex.value = document.form1.stateSelect.selectedIndex;
  }	 
  function onHearChanged(){
	  document.form1.hearIndex.value = document.form1.selectHear.selectedIndex;	  
  } 
</script>
</head>
<body onload="scrollToError()">
<div id="pagesize">
<table border="0" align="center" cellpadding="0" cellspacing="0">
    <tr>
	<td>
		<div id="banner">		</div>	</td>
	</tr>
	<tr>
	  <td>
	  <div id="nav">
				  <ul>
								<li><a href="index.html" >HOME</a></li>
								<li><a href="pricing.html"  >PRICING</a></li>
								<li><a href="contact.jsp" class="selected">CONTACT</a></li>
								<li><a href="help.html">HELP</a></li>
								<li><a href="support.html">SUPPORT</a></li>
		         		<li><a href="clients.html">CLIENTS</a></li>
				  </ul>
				 <div id="members-click"><a href="https://colorsxpress.com/Admin.html"> MEMBERS ONLY</a></div>
				</div>
		 </td>
	  </tr>
	<tr>
	  <td height="9" >	<div id="ban-color"></div></td>
	  </tr>
	<tr>
		<td>
	  
	<div  class="content">
		<div id="text3" style="width:100%; padding-left:15px; color:#FF0000"><span class="style7">iDesign Online</span> Information Request</div>
	</div>
	
 	<div  class="content">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" class="tablemain">
  <tr class="row1">
    <td class="col1_1">&nbsp;</td>
    <td class="col1_2"/>
	<td class="col1_3"/>
	<td class="col1_4"/>
	 
    <td class="col1_5">&nbsp;</td>
  </tr>
  <tr class="row2">
    <td class="col2_1">&nbsp;</td>
    <td valign="top" class="col2_2">
	  <form id="form1" name="form1" method="post" action="" onsubmit="onSubmitLocateError(event)">
		<table width="100%"  border="0" cellpadding="0" cellspacing="0" class="tableform" >
          <tr>
            <td><table width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#FFFFFF" class="tableblock" >
                <tr>
                  <td width="13" valign="bottom"><img src="images/block_title_col1.jpg" width="13" /></td>
                  <td class="bgunderbartitle" ><table width="auto" border="0" cellpadding="0" cellspacing="0"  >
                      <tr>
                       
                        <td class="title_block" style="padding:10px;" >Contact Information </td>
                       
                      </tr>
                  </table></td>
                  <td style="background:url(images/block_title_col2.jpg) repeat-x"></td>
                  <td width="13" valign="bottom"><img src="images/block_title_col3.jpg" width="13" /></td>
                </tr>
                <tr>
                  <td width="13" background="images/block_center_col1.jpg"></td>
                  <td style="background: #FFFFFF"><table width="100%" border="0" cellpadding="0" cellspacing="0" class="formlineheight"  style="padding-top:20px;">
                      <tr>
                        <td width="32%" valign="top"><div style="text-align:right; padding-right:10px">Name<span class="style6">*</span>:</div></td>
                        <td width="68%" valign="top"><div style="text-align:left">
                            <input name="name" type="text" class="filedstyle2" value=""/>
                        </div></td>
                      </tr>
                      <tr>
                        <td valign="top"><div style="text-align:right; padding-right:10px">Company Name<span class="style6">*</span>:</div></td>
                        <td valign="top"><div style="text-align:left">
                            <input name="company" type="text" class="filedstyle2" value=""/>
                        </div></td>
                      </tr>
                      <tr>
                        <td valign="top"><div style="text-align:right; padding-right:10px" >Phone Number<span class="style6">*</span>:</div></td>
                        <td valign="top"><div style="text-align:left">
                            <input name="phone" type="text" class="filedstyle1" value=""/>
                        </div></td>
                      </tr>
                      <tr>
                        <td valign="top"><div style="text-align:right; padding-right:10px" >Email Address<span class="style6">*</span>:</div></td>
                        <td valign="top"><div style="text-align:left">
                            <input name="email" type="text" class="filedstyle2" value=""/>
                        </div></td>
                      </tr>
                      <tr>
                        <td valign="top"><div style="text-align:right; padding-right:10px" >Address<span class="style6">*</span>:</div></td>
                        <td valign="top"><div style="text-align:left">
                            <input name="address" type="text" class="filedstyle2" value=""/>
                        </div></td>
                      </tr>
                      <tr>
                        <td valign="top"><div style="text-align:right; padding-right:10px" >Country<span class="style6">*</span>:</div></td>
                        <td valign="top"><div style="text-align:left">
                        	<input type="hidden" name="countryIndex" id="countryIndex" value=""/>
                            <select name="country" onchange="CreateProvince()" class="filedstyle2">
  <option value="US" selected="selected" >United States</option> 
  <option value="AF" >Afghanistan</option> 
  <option value="AX" >Aland Islands</option> 
  <option value="AL" >Albania</option> 
  <option value="DZ" >Algeria</option> 
  <option value="AS" >American Samoa</option> 
  <option value="AD" >Andorra</option> 
  <option value="AO" >Angola</option> 
  <option value="AI" >Anguilla</option> 
  <option value="AQ" >Antarctica</option> 
  <option value="AG" >Antigua and Barbuda</option> 
  <option value="AR" >Argentina</option> 
  <option value="AM" >Armenia</option> 
  <option value="AW" >Aruba</option> 
  <option value="AU" >Australia</option> 
  <option value="AT" >Austria</option> 
  <option value="AZ" >Azerbaijan</option> 
  <option value="BS" >Bahamas</option> 
  <option value="BH" >Bahrain</option> 
  <option value="BD" >Bangladesh</option> 
  <option value="BB" >Barbados</option> 
  <option value="BY" >Belarus</option> 
  <option value="BE" >Belgium</option> 
  <option value="BZ" >Belize</option> 
  <option value="BJ" >Benin</option> 
  <option value="BM" >Bermuda</option> 
  <option value="BT" >Bhutan</option> 
  <option value="BO" >Bolivia</option> 
  <option value="BA" >Bosnia and Herzegovina</option> 
  <option value="BW" >Botswana</option> 
  <option value="BV" >Bouvet Island</option> 
  <option value="BR" >Brazil</option> 
  <option value="IO" >British Indian Ocean Territory</option> 
  <option value="BN" >Brunei Darussalam</option> 
  <option value="BG" >Bulgaria</option> 
  <option value="BF" >Burkina Faso</option> 
  <option value="BI" >Burundi</option> 
  <option value="KH" >Cambodia</option> 
  <option value="CM" >Cameroon</option> 
  <option value="CA" >Canada</option> 
  <option value="CV" >Cape Verde</option> 
  <option value="KY" >Cayman Islands</option> 
  <option value="CF" >Central African Republic</option> 
  <option value="TD" >Chad</option> 
  <option value="CL" >Chile</option> 
  <option value="CN" >China</option> 
  <option value="CX" >Christmas Island</option> 
  <option value="CC" >Cocos (Keeling) Islands</option> 
  <option value="CO" >Colombia</option> 
  <option value="KM" >Comoros</option> 
  <option value="CG" >Congo</option> 
  <option value="CD" >Congo, The Democratic Republic of Congo</option> 
  <option value="CK" >Cook Islands</option> 
  <option value="CR" >Costa Rica</option> 
  <option value="CI" >Côte D'ivoire</option> 
  <option value="HR" >Croatia</option> 
  <option value="CU" >Cuba</option> 
  <option value="CY" >Cyprus</option> 
  <option value="CZ" >Czech Republic</option> 
  <option value="DK" >Denmark</option> 
  <option value="DJ" >Djibouti</option> 
  <option value="DM" >Dominica</option> 
  <option value="DO" >Dominican Republic</option> 
  <option value="EC" >Ecuador</option> 
  <option value="EG" >Egypt</option> 
  <option value="SV" >El Salvador</option> 
  <option value="GQ" >Equatorial Guinea</option> 
  <option value="ER" >Eritrea</option> 
  <option value="EE" >Estonia</option> 
  <option value="ET" >Ethiopia</option> 
  <option value="FK" >Falkland Islands (Malvinas)</option> 
  <option value="FO" >Faroe Islands</option> 
  <option value="FJ" >Fiji</option> 
  <option value="FI" >Finland</option> 
  <option value="FR" >France</option> 
  <option value="GF" >French Guiana</option> 
  <option value="PF" >French Polynesia</option> 
  <option value="TF" >French Southern Territories</option> 
  <option value="GA" >Gabon</option> 
  <option value="GM" >Gambia</option> 
  <option value="GE" >Georgia</option> 
  <option value="DE" >Germany</option> 
  <option value="GH" >Ghana</option> 
  <option value="GI" >Gibraltar</option> 
  <option value="GR" >Greece</option> 
  <option value="GL" >Greenland</option> 
  <option value="GD" >Grenada</option> 
  <option value="GP" >Guadeloupe</option> 
  <option value="GU" >Guam</option> 
  <option value="GT" >Guatemala</option> 
  <option value="GG" >Guernsey</option> 
  <option value="GN" >Guinea</option> 
  <option value="GW" >Guinea-Bissau</option> 
  <option value="GY" >Guyana</option> 
  <option value="HT" Haiti></option> 
  <option value="HM" >Heard Island and Mcdonald Islands</option> 
  <option value="VA" >Holy See (Vatican City State)</option> 
  <option value="HN" >Honduras</option> 
  <option value="HK" >Hong Kong</option> 
  <option value="HU" >Hungary</option> 
  <option value="IS" >Iceland</option> 
  <option value="IN" >India</option> 
  <option value="ID" >Indonesia</option> 
  <option value="IR" >Iran, Islamic Republic of</option> 
  <option value="IQ" >Iraq</option> 
  <option value="IE" >Ireland</option> 
  <option value="IM" >Isle of Man</option> 
  <option value="IL" >Israel</option> 
  <option value="IT" >Italy</option> 
  <option value="JM" >Jamaica</option> 
  <option value="JP" >Japan</option> 
  <option value="JE" >Jersey</option> 
  <option value="JO" >Jordan</option> 
  <option value="KZ" >Kazakhstan</option> 
  <option value="KE" >Kenya</option> 
  <option value="KI" >Kiribati</option> 
  <option value="KP" >Korea, Democratic People's Republic of</option> 
  <option value="KR" >Korea, Republic of</option> 
  <option value="KW" >Kuwait</option> 
  <option value="KG" >Kyrgyzstan</option> 
  <option value="LA" >Lao People's Democratic Republic</option> 
  <option value="LV" >Latvia</option> 
  <option value="LB" >Lebanon</option> 
  <option value="LS" >Lesotho</option> 
  <option value="LR" >Liberia</option> 
  <option value="LY" >Libyan Arab Jamahiriya</option> 
  <option value="LI" >Liechtenstein</option> 
  <option value="LT" >Lithuania</option> 
  <option value="LU" >Luxembourg</option> 
  <option value="MO" >Macao</option> 
  <option value="MK" >Macedonia, The Former Yugoslav Republic of</option> 
  <option value="MG" >Madagascar</option> 
  <option value="MW" >Malawi</option> 
  <option value="MY" >Malaysia</option> 
  <option value="MV" >Maldives</option> 
  <option value="ML" >Mali</option> 
  <option value="MT" >Malta</option> 
  <option value="MH" >Marshall Islands</option> 
  <option value="MQ" >Martinique</option> 
  <option value="MR" >Mauritania</option> 
  <option value="MU" >Mauritius</option> 
  <option value="YT" >Mayotte</option> 
  <option value="MX" >Mexico</option> 
  <option value="FM" >Micronesia, Federated States of</option> 
  <option value="MD" >Moldova, Republic of</option> 
  <option value="MC" >Monaco</option> 
  <option value="MN" >Mongolia</option> 
  <option value="ME" >Montenegro</option> 
  <option value="MS" >Montserrat</option> 
  <option value="MA" >Morocco</option> 
  <option value="MZ" >Mozambique</option> 
  <option value="MM" >Myanmar</option> 
  <option value="NA" >Namibia</option> 
  <option value="NR" >Nauru</option> 
  <option value="NP" >Nepal</option> 
  <option value="NL" >Netherlands</option> 
  <option value="AN" >Netherlands Antilles</option> 
  <option value="NC" >New Caledonia</option> 
  <option value="NZ" >New Zealand</option> 
  <option value="NI" >Nicaragua</option> 
  <option value="NE" >Niger</option> 
  <option value="NG" >Nigeria</option> 
  <option value="NU" >Niue</option> 
  <option value="NF" >Norfolk Island</option> 
  <option value="MP" >Northern Mariana Islands</option> 
  <option value="NO" >Norway</option> 
  <option value="OM" >Oman</option> 
  <option value="PK" >Pakistan</option> 
  <option value="PW" >Palau</option> 
  <option value="PS" >Palestinian Territory, Occupied</option> 
  <option value="PA" >Panama</option> 
  <option value="PG" >Papua New Guinea</option> 
  <option value="PY" >Paraguay</option> 
  <option value="PE" >Peru</option> 
  <option value="PH" >Philippines</option> 
  <option value="PN" >Pitcairn</option>
  <option value="PL" >Poland</option> 
  <option value="PT" >Portugal</option> 
  <option value="PR" >Puerto Rico</option> 
  <option value="QA" >Qatar</option> 
  <option value="RE" >Réunion</option> 
  <option value="RO" >Romania</option> 
  <option value="RU" >Russian Federation</option> 
  <option value="RW" >Rwanda</option> 
  <option value="SH" >Saint Helena</option> 
  <option value="KN" >Saint Kitts and Nevis</option> 
  <option value="LC" >Saint Lucia</option> 
  <option value="PM" >Saint Pierre and Miquelon</option> 
  <option value="VC" >Saint Vincent and The Grenadines</option> 
  <option value="WS" >Samoa</option> 
  <option value="SM" >San Marino</option> 
  <option value="ST" >Sao Tome and Principe</option> 
  <option value="SA" >Saudi Arabia</option> 
  <option value="SN" >Senegal</option> 
  <option value="RS" >Serbia</option> 
  <option value="SC" >Seychelles</option> 
  <option value="SL" >Sierra Leone</option> 
  <option value="SG" >Singapore</option> 
  <option value="SK" >Slovakia</option> 
  <option value="SI" >Slovenia</option> 
  <option value="SB" >Solomon Islands</option> 
  <option value="SO" >Somalia</option> 
  <option value="ZA" >South Africa</option> 
  <option value="GS" >South Georgia and The South Sandwich Islands</option> 
  <option value="ES" >Spain</option> 
  <option value="LK" >Sri Lanka</option> 
  <option value="SD" >Sudan</option> 
  <option value="SR" >Suriname</option> 
  <option value="SJ" >Svalbard and Jan Mayen</option> 
  <option value="SZ" >Swaziland</option> 
  <option value="SE" >Sweden</option> 
  <option value="CH" >Switzerland</option> 
  <option value="SY" >Syrian Arab Republic</option> 
  <option value="TW" >Taiwan, Province of China</option> 
  <option value="TJ" >Tajikistan</option> 
  <option value="TZ" >Tanzania, United Republic of</option> 
  <option value="TH" >Thailand</option> 
  <option value="TL" >Timor-Leste</option> 
  <option value="TG" >Togo</option> 
  <option value="TK" >Tokelau</option> 
  <option value="TO" >Tonga</option> 
  <option value="TT" >Trinidad and Tobago</option> 
  <option value="TN" >Tunisia</option> 
  <option value="TR" >Turkey</option> 
  <option value="TM" >Turkmenistan</option> 
  <option value="TC" >Turks and Caicos Islands</option> 
  <option value="TV" >Tuvalu</option> 
  <option value="UG" >Uganda</option> 
  <option value="UA" >Ukraine</option> 
  <option value="AE" >United Arab Emirates</option> 
  <option value="GB" >United Kingdom</option> 
  <option value="US" >United States</option> 
  <option value="UM" >United States Minor Outlying Islands</option> 
  <option value="UY" >Uruguay</option> 
  <option value="UZ" >Uzbekistan</option> 
  <option value="VU" >Vanuatu</option> 
  <option value="VE" >Venezuela</option> 
  <option value="VN" >Viet Nam</option> 
  <option value="VG" >Virgin Islands, British</option> 
  <option value="VI" >Virgin Islands, U.S.</option> 
  <option value="WF" >Wallis and Futuna</option> 
  <option value="EH" >Western Sahara</option> 
  <option value="YE" >Yemen</option> 
  <option value="ZM" >Zambia</option> 
  <option value="ZW" >Zimbabwe</option> 
  </select>
                        </div></td>
                      </tr>
                      <tr >
                        <td valign="top"><div style="text-align:right; padding-right:10px" >City<span class="style6">*</span>:</div></td>
                        <td valign="top"><div style="text-align:left">
                            <input name="city" type="text" class="filedstyle1"  value=""/>
                        </div></td>
                      </tr>
					  <tr id="TrSelectProvState">
                        <td valign="top"><div style="text-align:right; padding-right:10px" >State/Province<span class="style6">*</span>:</div></td>
                        <td valign="top"><div style="text-align:left">
                          <input type="hidden" name="stateIndex" id="stateIndex" value=""/>
                          <select name="stateSelect" class="filedstyle1" onchange="onStateChange()">
  <option value="CA">California</option> 
  <option value="AL">Alabama</option> 
  <option value="AK">Alaska</option> 
  <option value="AZ">Arizona</option> 
  <option value="AR">Arkansas</option> 
  <option value="CO">Colorado</option> 
  <option value="CT">Connecticut</option> 
  <option value="DE">Delaware</option> 
  <option value="DC">District Of Columbia</option> 
  <option value="FL">Florida</option> 
  <option value="GA">Georgia</option> 
  <option value="HI">Hawaii</option> 
  <option value="ID">Idaho</option> 
  <option value="IL">Illinois</option> 
  <option value="IN">Indiana</option> 
  <option value="IA">Iowa</option> 
  <option value="KS">Kansas</option> 
  <option value="KY">Kentucky</option> 
  <option value="LA">Louisiana</option> 
  <option value="ME">Maine</option> 
  <option value="MD">Maryland</option> 
  <option value="MA">Massachusetts</option> 
  <option value="MI">Michigan</option> 
  <option value="MN">Minnesota</option> 
  <option value="MS">Mississippi</option> 
  <option value="MO">Missouri</option> 
  <option value="MT">Montana</option> 
  <option value="NE">Nebraska</option> 
  <option value="NV">Nevada</option> 
  <option value="NH">New Hampshire</option> 
  <option value="NJ">New Jersey</option> 
  <option value="NM">New Mexico</option> 
  <option value="NY">New York</option> 
  <option value="NC">North Carolina</option> 
  <option value="ND">North Dakota</option> 
  <option value="OH">Ohio</option> 
  <option value="OK">Oklahoma</option> 
  <option value="OR">Oregon</option> 
  <option value="PA">Pennsylvania</option> 
  <option value="RI">Rhode Island</option> 
  <option value="SC">South Carolina</option> 
  <option value="SD">South Dakota</option> 
  <option value="TN">Tennessee</option> 
  <option value="TX">Texas</option> 
  <option value="UT">Utah</option> 
  <option value="VT">Vermont</option> 
  <option value="VA">Virginia</option> 
  <option value="WA">Washington</option> 
  <option value="WV">West Virginia</option> 
  <option value="WI">Wisconsin</option> 
  <option value="WY">Wyoming</option> 
  </select>
                        </div></td>
                      </tr>
					   <tr style="display:none" id="TrCityStateZip">
                        <td valign="top"><div style="text-align:right; padding-right:10px" >State/Province<span class="style6" id="state_pro">*</span>:</div></td>
                        <td valign="top"><div style="text-align:left">
                          <input name="stateText" type="text" class="filedstyle1"  value=""/>
                        </div></td>
                      </tr>
					  <tr >
                        <td valign="top"><div style="text-align:right; padding-right:10px" >Zip/Postal Code<span class="style6" id="zip_code">*</span>:</div></td>
                        <td valign="top"><div style="text-align:left">
                          <input name="zip" type="text" class="filedstyle1"  value=""/>
                        </div></td>
                      </tr>
					  <tr >
                        <td valign="top"><div style="text-align:right; padding-right:10px" ></div></td>
                        <td valign="top"><div style="text-align:left">
                          <span class="style6">*</span> <em>required information</em>
                        </div></td>
                      </tr>
					   <tr >
                        <td valign="top"><div style="text-align:right; padding-right:10px; line-height:normal" >How did you hear about
iDesign Online? </div></td>
                        <td valign="top" ><span style="text-align:left">
                          <input type="hidden" name="hearIndex" id="hearIndex" value=""/>                        
                          <select name="selectHear" onchange="onHearChanged()">
                            <option selected="selected">Google</option>
                            <option>Yahoo</option>
                            <option>Magazine Ad</option>
                            <option>Word-of-Mouth</option>
                            <option>Email Blast</option>
                          </select>
                        </span></td>
					   </tr>
                      <tr>
                        <td valign="top"><div style="text-align:right; padding-right:10px">Subject:</div></td>
                        <td valign="top"><div style="text-align:left">
                            <input name="subject" type="text" class="filedstyle2" value=""/>
                        </div></td>
                      </tr>                       
					  <tr >
                        <td valign="top"><div style="text-align:right; padding-right:10px" >Message:</div></td>
                        <td valign="top"><div style="text-align:left">
                             <textarea name="textMessage" rows="5" class="filedstyle2"></textarea>
                          </div></td>
                      </tr>
					  <tr>
                        <td valign="bottom">
                        </td>
                        <td valign="top">
                        	<div style="text-align:left; padding-top:10px" ><img src="imgCode/captcha.jpg"/></div>
						</td>                        	
                      </tr>                      
					  <tr>
                        <td valign="middle">
                        	<div style="text-align:right; padding-right:10px"><a name="code">Enter the character above</a></div></td>
                        <td valign="middle">
                          <div style="text-align:left; padding-top:5px">
                          <input name="kaptchafield" type="text" class="filedstyle1" style="text-align: center"/>
                          <span class="style10" id="codeInvalid"></span></div></td>
                      </tr>                                            
						<tr >
                        <td valign="top"><div style="text-align:right; padding-right:10px" ></div></td>
                        <td valign="top">
						<div style="text-align:left; padding-top:20px;">
                             <input name="" type="image" src="images/btn_contact.jpg"/>
                          </div></td>
                      </tr>
					  <tr>
					  <td colspan="2">
					  <a name="forme"/>                      
					  <div style="line-height:normal" id='form1_errorloc' class='error_strings'></div>
					  </td>
					  </tr>
                  </table></td>
                  <td style="background:url(images/block_title_col2.jpg) repeat-x"></td>
                  <td width="13" background="images/block_center_col3.jpg"></td>
                </tr>
                <tr >
                  <td width="13" style="background:url(images/block_bottom_col1.jpg) bottom left no-repeat"></td>
                  <td style="background:url(images/block_bottom_col2.jpg) bottom repeat-x">&nbsp;</td>
                  <td style="background:url(images/block_title_col2.jpg) repeat-x"></td>
                  <td width="13" style="background:url(images/block_bottom_col3.jpg) bottom left no-repeat"></td>
                </tr>
            </table></td>
          </tr>
          <tr>
            <td>&nbsp;</td>
          </tr>
        </table>	
	  </form>	
		</td>
	<td class="col2_3"/>
	<td valign="top" class="col2_4">
	  <table width="100%" border="0" cellspacing="0" cellpadding="0">
      <tr>
        <td><img src="images/pic1_contact.jpg" alt="Idesign Online" width="221" /></td>
      </tr>
      <tr>
        <td>&nbsp;</td>
      </tr>
      <tr>
        <td><p>Call toll free (U.S. &amp; Canada)<br />
          1-877-668-7446</p>
          <p>International &amp; local calls<br />
            +1-626-961-7688
            <br />
            <br />
          </p></td>
      </tr>
      
		</table>
	</td>
    <td class="col2_5">&nbsp;</td>
  </tr>
</table>

  
  </div>
	  	
		
	  </td>
	</tr>
	<tr>
		<td>
			<table border="0" cellpadding="0" cellspacing="0" class="table_bottom">
	  <tr>
		<td width="46%">
			<div style="float:left; padding-left:15px;">
				<img src="images/img_14.jpg" height="53"/>
			</div>
		</td>
		<td width="54%" style="padding-right:10px">
			<div id="nav-small">
			  <ul>
				<li><a href="index.html">Home</a></li>
				<li><a href="pricing.html">Pricing</a></li>
				<li><a href="contact.jsp">Contact</a></li>
				<li><a href="help.html">Help</a></li>
				<li class="lass"><a href="support.html">Support</a></li>
			  </ul>
			</div>
		</td>
	  </tr>
  </table>
		</td>
	</tr>
	<tr>
	
			<td class="copyright">
			    Copyright  2009 Colorsxpress.com. All rights reserved.
			</td>
	</tr>
	<tr>
			<td class="line_bottom">
				
			</td>
		</tr>
</table>
</div>
<script language="javascript" type="text/javascript">
var frmvalidator  = new Validator("form1");
frmvalidator.EnableOnPageErrorDisplaySingleBox();
frmvalidator.EnableMsgsTogether();

frmvalidator.addValidation("email","maxlen=50", "Email: Your email is too long");
frmvalidator.addValidation("email","req", "Email: Please enter your email.");
frmvalidator.addValidation("email","email", "Email: Please enter a valid email address");
frmvalidator.addValidation("company","req", "Company Name: Please enter your Company name");

frmvalidator.addValidation("name","maxlen=50");
frmvalidator.addValidation("name","req", "Name: Please enter your name");

frmvalidator.addValidation("phone","maxlen=50", "Phone Number: too long");
frmvalidator.addValidation("phone","req", "Phone Number: Please enter your phone number");
frmvalidator.addValidation("phone","alphanumeric_space", "Phone Number: Must be numeric digit or space");

frmvalidator.addValidation("address","req", "Address: Please enter your contact address");
frmvalidator.addValidation("city","req", "City: Please enter your City");
//frmvalidator.addValidation("state","req", "State/Province: Please enter your State/Province"); 
frmvalidator.addValidation("zip","req", "Zip Code: Please enter your Zip Code"); 
</script>
<script language="javascript" type="text/javascript">
function onSubmitLocateError(isValid){
	if (!isValid){
		document.location = "#forme";
	}
}
</script>
</body>
</html>