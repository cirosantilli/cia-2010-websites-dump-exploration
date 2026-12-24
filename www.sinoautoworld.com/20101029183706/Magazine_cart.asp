
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<meta content="" name="keywords" />
<meta content="" name="description" />
<title>Beijing J Walter Reading Culture &Media Co., Ltd</title>
<link href="css/style.css" rel="stylesheet" type="text/css" />
<link href="css/news.css" rel="stylesheet" type="text/css" />
<script language="javascript" src="js/newshots.js" type="text/javascript"></script>
<script language="javascript">
<!--//
function readCookie(name)
{
  var cookieValue = "";
  var search = name + "=";
  if(document.cookie.length > 0)
  { 
    offset = document.cookie.indexOf(search);
    if (offset != -1)
    { 
      offset += search.length;
      end = document.cookie.indexOf(";", offset);
      if (end == -1) end = document.cookie.length;
      cookieValue = document.cookie.substring(offset, end)
    }
  }
  return cookieValue;
}

function stringToInteger (inputString)
{
  return parseInt(inputString);
}

function isNotaNumber (inputString)
{
  return isNaN(inputString);
}

function UpdateCookie(name,Ids)
{
  var buy_num=document.getElementById(Ids);
  value=buy_num.value;
  s=value.split("#");
  value=escape(s[0])+"#"+escape(s[1])+"#"+escape(s[2])+"#"+escape(s[3])
  var vvv="";
  vvv=readCookie(name);
  vvv=vvv.replace(','+value,"");
  document.cookie = name + "=" + vvv;
}

function ModifyCookie(name, valuex, ID, pro, num, pri)
{
  var vvv="";
  vvv=readCookie(name);
  s=valuex.split("#");
  valuex=escape(s[0])+"#"+escape(s[1])+"#"+escape(s[2])+"#"+escape(s[3])
  vvv=vvv.replace(','+valuex,"");
  document.cookie = name + "=" + vvv + "," + escape(ID) + "#" + escape(pro) + "#" + escape(num) + "#" + escape(pri);
  //location.reload();
  location.href='?';
}

function clears()
{
	document.cookie="U20105"+"=";
	window.close();
}

function AllPrice(num)
{
	var All=document.getElementById("all");
	All.innerHTML=num;
}
function Payment()
{
	document.getElementById("Userinfo").style.display="block";
}
//-->
</script>
</head>
<body>  <form id="form1" name="form1" method="post" action="Magazine_cart_pay.asp">
<div class="cart">

         
  <h1>Location: Home &gt; Cart</h1>
<h3><table width="100%" cellspacing="0" cellpadding="0" border="1" align="center" bordercolordark="#FFFFFF" bordercolorlight="#000000">

  <tbody><tr>
    <td valign="middle" height="50" align="left">&nbsp;<span style="color: rgb(255, 0, 0);" id="all"></span>&nbsp;&nbsp;&nbsp;&nbsp;
      <button onclick="javascript:clears();"> Emputy cart </button>
      <table width="100%" cellspacing="0" cellpadding="0" border="0">
        <tbody><tr>
          <td height="25" width="4%" align="center">ID</td>
          <td width="44%" align="center">Name</td>
          <td width="12%" align="center">Count</td>
          <td width="15%" align="center">Price</td>
          <td width="9%" align="center">Operation</td>
        </tr>

		<script>AllPrice('');</script>
      </tbody></table>	  </td>
  </tr>
  
  <tr>
    <td height="25" align="center" style="display: block; vertical-align: middle;"><input type="button" onclick="javascript:Payment();" value="Payment">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<button onclick="javascript:window.close();">Cancel</button></td>
  </tr>
  <tr id="Userinfo">
    <td height="25" align="center" style="display: block; vertical-align: middle;"><table width="400" cellspacing="3" cellpadding="0" border="0">
     <tbody><tr>
        <td align="left" colspan="2"><strong>Shipping Address</strong></td>
        </tr> <tr>
        <td width="157" align="right">First name:          </td>
        <td width="234" align="left"><input type="text" id="uName" name="uName"></td>
      </tr>
      <tr>
        <td width="157" align="right">Last name</td>
        <td align="left"><input type="text" id="uName2" name="uName2"></td>
      </tr>
      <tr>
        <td width="157" align="right">Company name</td>
        <td align="left"><input type="text" id="uName3" name="uName3"></td>
      </tr>
      <tr>
        <td width="157" align="right">Address Line 1</td>
        <td align="left"><input type="text" id="uName4" name="uName4"></td>
      </tr>
      <tr>
        <td width="157" align="right">Address Line 2</td>
        <td align="left"><input type="text" id="uName5" name="uName5"></td>
      </tr>
      <tr>
        <td width="157" align="right">City</td>
        <td align="left"><input type="text" id="uName6" name="uName6"></td>
      </tr>
      <tr>
        <td width="157" align="right">State</td>
        <td align="left"><input type="text" id="uName7" name="uName7"></td>
      </tr>
      <tr>
        <td align="right">Zip Code:</td>
        <td align="left"><input type="text" id="Email" name="Email"></td>
      </tr>
      <tr>
        <td align="right">Country</td>
        <td align="left"><select name="city">
          <option selected="selected" value="China">China</option>
          <option value="Albania">Albania</option>
          <option value="Algeria">Algeria</option>
          <option value="Afghanistan">Afghanistan</option>
          <option value="Argentina">Argentina</option>
          <option value="United Arab Emirates">United Arab Emirates</option>
          <option value="Aruba">Aruba</option>
          <option value="Oman">Oman</option>
          <option value="Azerbaijan">Azerbaijan</option>
          <option value="Egypt">Egypt</option>
          <option value="Ethiopia">Ethiopia</option>
          <option value="Ireland">Ireland</option>
          <option value="Estonia">Estonia</option>
          <option value="Andorra">Andorra</option>
          <option value="Angola">Angola</option>
          <option value="Anguilla">Anguilla</option>
          <option value="Antigua and Barbuda">Antigua and Barbuda</option>
          <option value="Austria">Austria</option>
          <option value="Australia">Australia</option>
          <option value="Barbados">Barbados</option>
          <option value="Papua New Guinea">Papua New Guinea</option>
          <option value="Bahamas">Bahamas</option>
          <option value="Pakistan">Pakistan</option>
          <option value="Paraguay">Paraguay</option>
          <option value="Palestine">Palestine</option>
          <option value="Bahrain">Bahrain</option>
          <option value="Panama">Panama</option>
          <option value="Brazil">Brazil</option>
          <option value="Belarus">Belarus</option>
          <option value="Bermuda Islands">Bermuda Islands</option>
          <option value="Bulgaria">Bulgaria</option>
          <option value="Northern Marianas">Northern Marianas</option>
          <option value="Palau">Palau</option>
          <option value="Benin">Benin</option>
          <option value="belgium">belgium</option>
          <option value="Iceland">Iceland</option>
          <option value="uerto Rico">uerto Rico</option>
          <option value="Poland">Poland</option>
          <option value="Bolivia">Bolivia</option>
          <option value="Bosnia and Herzegovina">Bosnia and Herzegovina</option>
          <option value="Botswana">Botswana</option>
          <option value="Belize">Belize</option>
          <option value="Bhutan">Bhutan</option>
          <option value="Burkina Faso">Burkina Faso</option>
          <option value="Burundi">Burundi</option>
          <option value="Bouvet Island">Bouvet Island</option>
          <option value="Korea">Korea</option>
          <option value="Equatorial Guinea">Equatorial Guinea</option>
          <option value="Denmark">Denmark</option>
          <option value="Germany">Germany</option>
          <option value="East Timor">East Timor</option>
          <option value="Tago">Tago</option>
          <option value="Dominican Republic">Dominican Republic</option>
          <option value="Dominica">Dominica</option>
          <option value="Russian Federation">Russian Federation</option>
          <option value="Ecuador">Ecuador</option>
          <option value="Eritrea">Eritrea</option>
          <option value="France">France</option>
          <option value="Faroe Islands">Faroe Islands</option>
          <option value="French Polynesia">French Polynesia</option>
          <option value="French Guiana">French Guiana</option>
          <option value="French Southern Territories">French Southern Territories</option>
          <option value="Vatican">Vatican</option>
          <option value="Philippines">Philippines</option>
          <option value="Fiji">Fiji</option>
          <option value="Finland">Finland</option>
          <option value="Cape Verde">Cape Verde</option>
          <option value="Gambia">Gambia</option>
          <option value="Congo">Congo</option>
          <option value="Colombia">Colombia</option>
          <option value="Costa Rica">Costa Rica</option>
          <option value="Grenada">Grenada</option>
          <option value="Greenland">Greenland</option>
          <option value="Georgia">Georgia</option>
          <option value="Cuba">Cuba</option>
          <option value="Guadeloupe">Guadeloupe</option>
          <option value="Guam">Guam</option>
          <option value="Guyana">Guyana</option>
          <option value="Kazakhstan">Kazakhstan</option>
          <option value="Haiti">Haiti</option>
          <option value="South Korea">South Korea</option>
          <option value="Netherlands">Netherlands</option>
          <option value="Netherlands Antilles">Netherlands Antilles</option>
          <option value="Heard islands and Mc Donald Islands">Heard islands and Mc Donald Islands</option>
          <option value="Honduras">Honduras</option>
          <option value="Kiribati">Kiribati</option>
          <option value="Djibouti">Djibouti</option>
          <option value="Kyrgyzstan">Kyrgyzstan</option>
          <option value="Guinea">Guinea</option>
          <option value="Guine-bissau">Guine-bissau</option>
          <option value="Canada">Canada</option>
          <option value="Ghana">Ghana</option>
          <option value="Gabon">Gabon</option>
          <option value="Cambodia">Cambodia</option>
          <option value="Czech Republic">Czech Republic</option>
          <option value="Zimbabwe">Zimbabwe</option>
          <option value="Cameroon">Cameroon</option>
          <option value="Qatar">Qatar</option>
          <option value="Cayman Islands">Cayman Islands</option>
          <option value="Cocos(Keeling) Islands">Cocos(Keeling) Islands</option>
          <option value="Comoros">Comoros</option>
          <option value="Cote d'Ivoire">Cote d'Ivoire</option>
          <option value="Kuwait">Kuwait</option>
          <option value="Croatia">Croatia</option>
          <option value="Kenya">Kenya</option>
          <option value="Cook Islands">Cook Islands</option>
          <option value="Latvia">Latvia</option>
          <option value="Lesotho">Lesotho</option>
          <option value="Lao">Lao</option>
          <option value="Lebanon">Lebanon</option>
          <option value="Liberia">Liberia</option>
          <option value="Libya">Libya</option>
          <option value="Lithuania">Lithuania</option>
          <option value="Liechtenstein">Liechtenstein</option>
          <option value="Reunion">Reunion</option>
          <option value="Luxembourg">Luxembourg</option>
          <option value="Rwanda">Rwanda</option>
          <option value="Romania">Romania</option>
          <option value="Madagascar">Madagascar</option>
          <option value="Malta">Malta</option>
          <option value="Maldives">Maldives</option>
          <option value="Malvinas Islands (Falkland Islands)">Malvinas Islands (Falkland Islands)</option>
          <option value="Malawi">Malawi</option>
          <option value="Malaysia">Malaysia</option>
          <option value="Mali">Mali</option>
          <option value="Macedonia">Macedonia</option>
          <option value="Marshall Islands">Marshall Islands</option>
          <option value="Martinique">Martinique</option>
          <option value="Mayotte">Mayotte</option>
          <option value="Mauritius">Mauritius</option>
          <option value="United States">United States</option>
          <option value="American Samoa">American Samoa</option>
          <option value="United States miscella-neous Pac">United States miscella-neous Pac</option>
          <option value="United States Virgin Islands">United States Virgin Islands</option>
          <option value="Mongolia">Mongolia</option>
          <option value="Montserrat">Montserrat</option>
          <option value="Bangladesh">Bangladesh</option>
          <option value="Peru">Peru</option>
          <option value="Micronesia">Micronesia</option>
          <option value="Myanmar">Myanmar</option>
          <option value="Moldova">Moldova</option>
          <option value="Morocco">Morocco</option>
          <option value="Monaco">Monaco</option>
          <option value="Mozambique">Mozambique</option>
          <option value="Mexico">Mexico</option>
          <option value="Namibia">Namibia</option>
          <option value="South Africa">South Africa</option>
          <option value="Antarctica">Antarctica</option>
          <option value="South Georgia and South Sandwich Islands">South Georgia and South Sandwich Islands</option>
          <option value="Yugoslavia">Yugoslavia</option>
          <option value="Nauru">Nauru</option>
          <option value="Nepal">Nepal</option>
          <option value="Nicaragua">Nicaragua</option>
          <option value="Niger">Niger</option>
          <option value="Nigeria">Nigeria</option>
          <option value="Niue">Niue</option>
          <option value="Norway">Norway</option>
          <option value="Norfolk Island">Norfolk Island</option>
          <option value="Pitcairn Islands Group">Pitcairn Islands Group</option>
          <option value="Portugal">Portugal</option>
          <option value="Japan">Japan</option>
          <option value="Sweden">Sweden</option>
          <option value="Switzerland">Switzerland</option>
          <option value="El Salvador">El Salvador</option>
          <option value="Sierra leone">Sierra leone</option>
          <option value="Senegal">Senegal</option>
          <option value="Cyprus">Cyprus</option>
          <option value="Seychells">Seychells</option>
          <option value="Saudi Arabia">Saudi Arabia</option>
          <option value="Christmas Island">Christmas Island</option>
          <option value="Sao Tome and Principe">Sao Tome and Principe</option>
          <option value="Saint Helena">Saint Helena</option>
          <option value="Saint Kitts and nevis">Saint Kitts and nevis</option>
          <option value="Saint Lucia">Saint Lucia</option>
          <option value="San Marion">San Marion</option>
          <option value="Saint Pierre and Miquelon">Saint Pierre and Miquelon</option>
          <option value="Saint Vincent and the Grenadines">Saint Vincent and the Grenadines</option>
          <option value="Sri Lanka">Sri Lanka</option>
          <option value="Slovakia">Slovakia</option>
          <option value="Slovenia">Slovenia</option>
          <option value="Svalbard and jan Mayen Islands">Svalbard and jan Mayen Islands</option>
          <option value="Swaziland">Swaziland</option>
          <option value="Sudan">Sudan</option>
          <option value="Suriname">Suriname</option>
          <option value="Somalia">Somalia</option>
          <option value="Solomon">Solomon</option>
          <option value="Tajikistan">Tajikistan</option>
          <option value="Thailand">Thailand</option>
          <option value="Tanzania">Tanzania</option>
          <option value="Tonga">Tonga</option>
          <option value="Turks and Caicos Islands">Turks and Caicos Islands</option>
          <option value="Trinidad and Tobago">Trinidad and Tobago</option>
          <option value="Tunisia">Tunisia</option>
          <option value="Tuvalu">Tuvalu</option>
          <option value="Turkey">Turkey</option>
          <option value="Turkmenistan">Turkmenistan</option>
          <option value="Tokelau">Tokelau</option>
          <option value="Wallis and Futuna Islands">Wallis and Futuna Islands</option>
          <option value="Vanuatu">Vanuatu</option>
          <option value="Guatemala">Guatemala</option>
          <option value="Venezuela">Venezuela</option>
          <option value="Brunei Darussalam">Brunei Darussalam</option>
          <option value="Uganda">Uganda</option>
          <option value="Ukraine">Ukraine</option>
          <option value="Uruguay">Uruguay</option>
          <option value="Uzbekistan">Uzbekistan</option>
          <option value="Spain">Spain</option>
          <option value="Western Sahara">Western Sahara</option>
          <option value="Western Samoa">Western Samoa</option>
          <option value="Greece">Greece</option>
          <option value="Singapore">Singapore</option>
          <option value="New Caledonia">New Caledonia</option>
          <option value="New Zealand">New Zealand</option>
          <option value="Hungary">Hungary</option>
          <option value="Syria">Syria</option>
          <option value="Jamaica">Jamaica</option>
          <option value="Armenia">Armenia</option>
          <option value="Yemen">Yemen</option>
          <option value="Iraq">Iraq</option>
          <option value="Iran">Iran</option>
          <option value="Israel">Israel</option>
          <option value="Italy">Italy</option>
          <option value="India">India</option>
          <option value="Indonesia">Indonesia</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="British Virgin Islands">British Virgin Islands</option>
          <option value="British Indian Ocean Territory">British Indian Ocean Territory</option>
          <option value="Jordan">Jordan</option>
          <option value="Viet Nam">Viet Nam</option>
          <option value="Zambia">Zambia</option>
          <option value="Zaire">Zaire</option>
          <option value="Chad">Chad</option>
          <option value="Gibraltar">Gibraltar</option>
          <option value="Chile">Chile</option>
          <option value="Central Africa">Central Africa</option>
        </select></td>
      </tr>
      <tr>
        <td align="right">Phone:</td>
        <td align="left"><input type="text" id="Phone" name="Phone"></td>
      </tr>
      <tr>
        <td align="right">&nbsp;</td>
        <td align="left">&nbsp;</td>
      </tr>
      <tr>
        <td align="left" colspan="2"><strong>Email Address</strong></td>
        </tr>
      <tr>
        <td align="right">Email</td>
        <td align="left"><input type="text" id="email2" name="email2"></td>
      </tr>
      <tr>
        <td align="right">&nbsp;</td>
        <td align="left"><input type="submit" name="Submit" value="Checkout" /></td>
      </tr>
    </tbody></table></td>
  </tr>
  
</tbody></table>
</h3></div>

<div class="cart" style="display:none;"><h1>Location: Home &gt; Cart</h1>
<h3><table width="100%" cellspacing="0" cellpadding="0" border="1" align="center" bordercolordark="#FFFFFF" bordercolorlight="#000000">
  <tbody><tr>
    <td valign="middle" height="50" align="left">Total prices:$&nbsp;<span style="color: rgb(255, 0, 0);" id="all">16</span>&nbsp;&nbsp;&nbsp;&nbsp;
      <button onclick="javascript:clears();"> Emputy cart </button>
      <table width="100%" cellspacing="0" cellpadding="0" border="0">
        <tbody><tr>
          <td height="25" width="4%" align="center">ID</td>
          <td width="44%" align="center">Name</td>
          <td width="12%" align="center">Count</td>
          <td width="15%" align="center">Price</td>
          <td width="16%" align="center">Total prices</td>
          <td width="9%" align="center">Operation</td>
        </tr>
		
        <tr onmouseout="this.style.backgroundColor=''" onmouseover="this.style.backgroundColor='#999999'" style="">
          <td height="25" align="center" class="tb_b">1
          <input type="hidden" value="D38" id="ID_1" name="ID_1"></td>
          <td align="center" class="tb_bl"><a target="_blank" href="viewmag.asp?id=38"><img width="90" border="0" src="http://www.chinamotorworld.com/upfiles/magazine/20104161145096335.png"><br>
            10-4th</a>
          <input type="hidden" value="D38#10-4th#1#8" id="buy_1" name="buy_1"></td>
          <td align="center" class="tb_bl"><input type="text" maxlength="5" size="10" value="1" onchange="if(isNotaNumber(this.value)==true){alert('请输入整数数字');this.value=1;}else{this.value=stringToInteger(this.value);};ModifyCookie('','D38#10-4th#1#8','D38','10-4th',this.value,'8');" name="num_1"></td>
          <td align="center" class="tb_bl">$8
		  <input type="hidden" value="8" id="pri_1" name="pri_1"></td>
          <td align="center" class="tb_bl">$8</td>
          <td align="center" class="tb_bl"><a onclick="UpdateCookie('U20105','buy_1');location.href='?';" href="#">Delete</a></td>
        </tr>
		
        <tr onmouseout="this.style.backgroundColor=''" onmouseover="this.style.backgroundColor='#999999'" style="">
          <td height="25" align="center" class="tb_b">2
          <input type="hidden" value="D37" id="ID_2" name="ID_2"></td>
          <td align="center" class="tb_bl"><a target="_blank" href="viewmag.asp?id=37"><img width="90" border="0" src="http://www.chinamotorworld.com/upfiles/magazine/2010316938330321.png"><br>10-3th</a>
          <input type="hidden" value="D37#10-3th#1#8" id="buy_2" name="buy_2"></td>
          <td align="center" class="tb_bl"><input type="text" maxlength="5" size="10" value="1" onchange="if(isNotaNumber(this.value)==true){alert('请输入整数数字');this.value=1;}else{this.value=stringToInteger(this.value);};ModifyCookie('','D37#10-3th#1#8','D37','10-3th',this.value,'8');" name="num_2"></td>
          <td align="center" class="tb_bl">$8
		  <input type="hidden" value="8" id="pri_2" name="pri_2"></td>
          <td align="center" class="tb_bl">$8</td>
          <td align="center" class="tb_bl"><a onclick="UpdateCookie('U20105','buy_2');location.href='?';" href="#">Delete</a></td>
        </tr>
		<script>AllPrice('16');</script>
      </tbody></table>	  </td>
  </tr>
  
  <tr>
    <td height="25" align="center" style="display: block; vertical-align: middle;"><button onclick="javascript:Payment();">Payment</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<button onclick="javascript:window.close();">Cancel</button></td>
  </tr>
  <tr id="Userinfo">
    <td height="25" align="center" style="display: block; vertical-align: middle;"><table width="400" cellspacing="3" cellpadding="0" border="0">
     <tbody><tr>
        <td align="left" colspan="2"><strong>Shipping Address</strong></td>
        </tr> <tr>
        <td width="157" align="right">First name:          </td>
        <td width="234" align="left"><input type="text" id="uName" name="uName"></td>
      </tr>
      <tr>
        <td width="157" align="right">Last name</td>
        <td align="left"><input type="text" id="uName2" name="uName2"></td>
      </tr>
      <tr>
        <td width="157" align="right">Company name</td>
        <td align="left"><input type="text" id="uName3" name="uName3"></td>
      </tr>
      <tr>
        <td width="157" align="right">Address Line 1</td>
        <td align="left"><input type="text" id="uName4" name="uName4"></td>
      </tr>
      <tr>
        <td width="157" align="right">Address Line 2</td>
        <td align="left"><input type="text" id="uName5" name="uName5"></td>
      </tr>
      <tr>
        <td width="157" align="right">City</td>
        <td align="left"><input type="text" id="uName6" name="uName6"></td>
      </tr>
      <tr>
        <td width="157" align="right">State</td>
        <td align="left"><input type="text" id="uName7" name="uName7"></td>
      </tr>
      <tr>
        <td align="right">Zip Code:</td>
        <td align="left"><input type="text" id="Email" name="Email"></td>
      </tr>
      <tr>
        <td align="right">Country</td>
        <td align="left"><select name="city">
          <option selected="selected" value="China">China</option>
          <option value="Albania">Albania</option>
          <option value="Algeria">Algeria</option>
          <option value="Afghanistan">Afghanistan</option>
          <option value="Argentina">Argentina</option>
          <option value="United Arab Emirates">United Arab Emirates</option>
          <option value="Aruba">Aruba</option>
          <option value="Oman">Oman</option>
          <option value="Azerbaijan">Azerbaijan</option>
          <option value="Egypt">Egypt</option>
          <option value="Ethiopia">Ethiopia</option>
          <option value="Ireland">Ireland</option>
          <option value="Estonia">Estonia</option>
          <option value="Andorra">Andorra</option>
          <option value="Angola">Angola</option>
          <option value="Anguilla">Anguilla</option>
          <option value="Antigua and Barbuda">Antigua and Barbuda</option>
          <option value="Austria">Austria</option>
          <option value="Australia">Australia</option>
          <option value="Barbados">Barbados</option>
          <option value="Papua New Guinea">Papua New Guinea</option>
          <option value="Bahamas">Bahamas</option>
          <option value="Pakistan">Pakistan</option>
          <option value="Paraguay">Paraguay</option>
          <option value="Palestine">Palestine</option>
          <option value="Bahrain">Bahrain</option>
          <option value="Panama">Panama</option>
          <option value="Brazil">Brazil</option>
          <option value="Belarus">Belarus</option>
          <option value="Bermuda Islands">Bermuda Islands</option>
          <option value="Bulgaria">Bulgaria</option>
          <option value="Northern Marianas">Northern Marianas</option>
          <option value="Palau">Palau</option>
          <option value="Benin">Benin</option>
          <option value="belgium">belgium</option>
          <option value="Iceland">Iceland</option>
          <option value="uerto Rico">uerto Rico</option>
          <option value="Poland">Poland</option>
          <option value="Bolivia">Bolivia</option>
          <option value="Bosnia and Herzegovina">Bosnia and Herzegovina</option>
          <option value="Botswana">Botswana</option>
          <option value="Belize">Belize</option>
          <option value="Bhutan">Bhutan</option>
          <option value="Burkina Faso">Burkina Faso</option>
          <option value="Burundi">Burundi</option>
          <option value="Bouvet Island">Bouvet Island</option>
          <option value="Korea">Korea</option>
          <option value="Equatorial Guinea">Equatorial Guinea</option>
          <option value="Denmark">Denmark</option>
          <option value="Germany">Germany</option>
          <option value="East Timor">East Timor</option>
          <option value="Tago">Tago</option>
          <option value="Dominican Republic">Dominican Republic</option>
          <option value="Dominica">Dominica</option>
          <option value="Russian Federation">Russian Federation</option>
          <option value="Ecuador">Ecuador</option>
          <option value="Eritrea">Eritrea</option>
          <option value="France">France</option>
          <option value="Faroe Islands">Faroe Islands</option>
          <option value="French Polynesia">French Polynesia</option>
          <option value="French Guiana">French Guiana</option>
          <option value="French Southern Territories">French Southern Territories</option>
          <option value="Vatican">Vatican</option>
          <option value="Philippines">Philippines</option>
          <option value="Fiji">Fiji</option>
          <option value="Finland">Finland</option>
          <option value="Cape Verde">Cape Verde</option>
          <option value="Gambia">Gambia</option>
          <option value="Congo">Congo</option>
          <option value="Colombia">Colombia</option>
          <option value="Costa Rica">Costa Rica</option>
          <option value="Grenada">Grenada</option>
          <option value="Greenland">Greenland</option>
          <option value="Georgia">Georgia</option>
          <option value="Cuba">Cuba</option>
          <option value="Guadeloupe">Guadeloupe</option>
          <option value="Guam">Guam</option>
          <option value="Guyana">Guyana</option>
          <option value="Kazakhstan">Kazakhstan</option>
          <option value="Haiti">Haiti</option>
          <option value="South Korea">South Korea</option>
          <option value="Netherlands">Netherlands</option>
          <option value="Netherlands Antilles">Netherlands Antilles</option>
          <option value="Heard islands and Mc Donald Islands">Heard islands and Mc Donald Islands</option>
          <option value="Honduras">Honduras</option>
          <option value="Kiribati">Kiribati</option>
          <option value="Djibouti">Djibouti</option>
          <option value="Kyrgyzstan">Kyrgyzstan</option>
          <option value="Guinea">Guinea</option>
          <option value="Guine-bissau">Guine-bissau</option>
          <option value="Canada">Canada</option>
          <option value="Ghana">Ghana</option>
          <option value="Gabon">Gabon</option>
          <option value="Cambodia">Cambodia</option>
          <option value="Czech Republic">Czech Republic</option>
          <option value="Zimbabwe">Zimbabwe</option>
          <option value="Cameroon">Cameroon</option>
          <option value="Qatar">Qatar</option>
          <option value="Cayman Islands">Cayman Islands</option>
          <option value="Cocos(Keeling) Islands">Cocos(Keeling) Islands</option>
          <option value="Comoros">Comoros</option>
          <option value="Cote d'Ivoire">Cote d'Ivoire</option>
          <option value="Kuwait">Kuwait</option>
          <option value="Croatia">Croatia</option>
          <option value="Kenya">Kenya</option>
          <option value="Cook Islands">Cook Islands</option>
          <option value="Latvia">Latvia</option>
          <option value="Lesotho">Lesotho</option>
          <option value="Lao">Lao</option>
          <option value="Lebanon">Lebanon</option>
          <option value="Liberia">Liberia</option>
          <option value="Libya">Libya</option>
          <option value="Lithuania">Lithuania</option>
          <option value="Liechtenstein">Liechtenstein</option>
          <option value="Reunion">Reunion</option>
          <option value="Luxembourg">Luxembourg</option>
          <option value="Rwanda">Rwanda</option>
          <option value="Romania">Romania</option>
          <option value="Madagascar">Madagascar</option>
          <option value="Malta">Malta</option>
          <option value="Maldives">Maldives</option>
          <option value="Malvinas Islands (Falkland Islands)">Malvinas Islands (Falkland Islands)</option>
          <option value="Malawi">Malawi</option>
          <option value="Malaysia">Malaysia</option>
          <option value="Mali">Mali</option>
          <option value="Macedonia">Macedonia</option>
          <option value="Marshall Islands">Marshall Islands</option>
          <option value="Martinique">Martinique</option>
          <option value="Mayotte">Mayotte</option>
          <option value="Mauritius">Mauritius</option>
          <option value="United States">United States</option>
          <option value="American Samoa">American Samoa</option>
          <option value="United States miscella-neous Pac">United States miscella-neous Pac</option>
          <option value="United States Virgin Islands">United States Virgin Islands</option>
          <option value="Mongolia">Mongolia</option>
          <option value="Montserrat">Montserrat</option>
          <option value="Bangladesh">Bangladesh</option>
          <option value="Peru">Peru</option>
          <option value="Micronesia">Micronesia</option>
          <option value="Myanmar">Myanmar</option>
          <option value="Moldova">Moldova</option>
          <option value="Morocco">Morocco</option>
          <option value="Monaco">Monaco</option>
          <option value="Mozambique">Mozambique</option>
          <option value="Mexico">Mexico</option>
          <option value="Namibia">Namibia</option>
          <option value="South Africa">South Africa</option>
          <option value="Antarctica">Antarctica</option>
          <option value="South Georgia and South Sandwich Islands">South Georgia and South Sandwich Islands</option>
          <option value="Yugoslavia">Yugoslavia</option>
          <option value="Nauru">Nauru</option>
          <option value="Nepal">Nepal</option>
          <option value="Nicaragua">Nicaragua</option>
          <option value="Niger">Niger</option>
          <option value="Nigeria">Nigeria</option>
          <option value="Niue">Niue</option>
          <option value="Norway">Norway</option>
          <option value="Norfolk Island">Norfolk Island</option>
          <option value="Pitcairn Islands Group">Pitcairn Islands Group</option>
          <option value="Portugal">Portugal</option>
          <option value="Japan">Japan</option>
          <option value="Sweden">Sweden</option>
          <option value="Switzerland">Switzerland</option>
          <option value="El Salvador">El Salvador</option>
          <option value="Sierra leone">Sierra leone</option>
          <option value="Senegal">Senegal</option>
          <option value="Cyprus">Cyprus</option>
          <option value="Seychells">Seychells</option>
          <option value="Saudi Arabia">Saudi Arabia</option>
          <option value="Christmas Island">Christmas Island</option>
          <option value="Sao Tome and Principe">Sao Tome and Principe</option>
          <option value="Saint Helena">Saint Helena</option>
          <option value="Saint Kitts and nevis">Saint Kitts and nevis</option>
          <option value="Saint Lucia">Saint Lucia</option>
          <option value="San Marion">San Marion</option>
          <option value="Saint Pierre and Miquelon">Saint Pierre and Miquelon</option>
          <option value="Saint Vincent and the Grenadines">Saint Vincent and the Grenadines</option>
          <option value="Sri Lanka">Sri Lanka</option>
          <option value="Slovakia">Slovakia</option>
          <option value="Slovenia">Slovenia</option>
          <option value="Svalbard and jan Mayen Islands">Svalbard and jan Mayen Islands</option>
          <option value="Swaziland">Swaziland</option>
          <option value="Sudan">Sudan</option>
          <option value="Suriname">Suriname</option>
          <option value="Somalia">Somalia</option>
          <option value="Solomon">Solomon</option>
          <option value="Tajikistan">Tajikistan</option>
          <option value="Thailand">Thailand</option>
          <option value="Tanzania">Tanzania</option>
          <option value="Tonga">Tonga</option>
          <option value="Turks and Caicos Islands">Turks and Caicos Islands</option>
          <option value="Trinidad and Tobago">Trinidad and Tobago</option>
          <option value="Tunisia">Tunisia</option>
          <option value="Tuvalu">Tuvalu</option>
          <option value="Turkey">Turkey</option>
          <option value="Turkmenistan">Turkmenistan</option>
          <option value="Tokelau">Tokelau</option>
          <option value="Wallis and Futuna Islands">Wallis and Futuna Islands</option>
          <option value="Vanuatu">Vanuatu</option>
          <option value="Guatemala">Guatemala</option>
          <option value="Venezuela">Venezuela</option>
          <option value="Brunei Darussalam">Brunei Darussalam</option>
          <option value="Uganda">Uganda</option>
          <option value="Ukraine">Ukraine</option>
          <option value="Uruguay">Uruguay</option>
          <option value="Uzbekistan">Uzbekistan</option>
          <option value="Spain">Spain</option>
          <option value="Western Sahara">Western Sahara</option>
          <option value="Western Samoa">Western Samoa</option>
          <option value="Greece">Greece</option>
          <option value="Singapore">Singapore</option>
          <option value="New Caledonia">New Caledonia</option>
          <option value="New Zealand">New Zealand</option>
          <option value="Hungary">Hungary</option>
          <option value="Syria">Syria</option>
          <option value="Jamaica">Jamaica</option>
          <option value="Armenia">Armenia</option>
          <option value="Yemen">Yemen</option>
          <option value="Iraq">Iraq</option>
          <option value="Iran">Iran</option>
          <option value="Israel">Israel</option>
          <option value="Italy">Italy</option>
          <option value="India">India</option>
          <option value="Indonesia">Indonesia</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="British Virgin Islands">British Virgin Islands</option>
          <option value="British Indian Ocean Territory">British Indian Ocean Territory</option>
          <option value="Jordan">Jordan</option>
          <option value="Viet Nam">Viet Nam</option>
          <option value="Zambia">Zambia</option>
          <option value="Zaire">Zaire</option>
          <option value="Chad">Chad</option>
          <option value="Gibraltar">Gibraltar</option>
          <option value="Chile">Chile</option>
          <option value="Central Africa">Central Africa</option>
        </select></td>
      </tr>
      <tr>
        <td align="right">Phone:</td>
        <td align="left"><input type="text" id="Phone:" name="Phone:"></td>
      </tr>
      <tr>
        <td align="right">&nbsp;</td>
        <td align="left">&nbsp;</td>
      </tr>
      <tr>
        <td align="left" colspan="2"><strong>Email Address</strong></td>
        </tr>
      <tr>
        <td align="right">Email</td>
        <td align="left"><input type="text" id="Phone:2" name="Phone:2"></td>
      </tr>
      <tr>
        <td align="right">&nbsp;</td>
        <td align="left"><button onclick="javascript:Payment();">Checkout</button></td>
      </tr>
    </tbody></table></td>
  </tr>
  
</tbody></table>
</h3></div> </form>
</body>
</html>
