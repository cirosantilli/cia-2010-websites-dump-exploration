



<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html>
<head>
    <title>CREDIT APPLICATION FORM</title>
    <meta http-equiv="content-type" content="text/html; charset=UTF-8">
    <meta name="keywords" content="Master-Mind Technologies, ">
    <meta name="description" content="Master-Mind Technologies -">
    <meta name="generator" content="Master-Mind Technologies,  ">
<link rel='stylesheet' href='styles/styles.css' media='all'/>

<style type='text/css'>

body{
  
}
 

select, option{
    font-size:13px;
}

ol.phpfmg_form{
    list-style-type:none;
    padding:0px;
    margin:0px;
}

ol.phpfmg_form li{
    margin-bottom:5px;
    clear:both;
    display:block;
    overflow:hidden;
	width: 100%
}


.form_field, .form_required{
    font-weight : bold;
}

.form_required{
    color:red;
    margin-right:8px;
}

.field_block_over{
}

.form_submit_block{
    padding-top: 3px;
}

.text_box, .text_area, .text_select {
    width:300px;
}

.text_area{
    height:80px;
}

.form_error_title{
    font-weight: bold;
    color: red;
}

.form_error{
    background-color: #F4F6E5;
    border: 1px dashed #ff0000;
    padding: 10px;
    margin-bottom: 10px;
}

.form_error_highlight{
    background-color: #F4F6E5;
    border-bottom: 1px dashed #ff0000;
}

div.instruction_error{
    color: red;
    font-weight:bold;
}

hr.sectionbreak{
    height:1px;
    color: #ccc;
}

label

{

	font-family : Arial, Helvetica, sans-serif;

	font-size : 14px;

	margin-right:15px;



}

.err

{

	font-family : Verdana, Helvetica, sans-serif;

	font-size : 12px;

	color: red;

}

form{

background:none repeat scroll 0 0 #FFFFFF;

border-bottom-color:#6699CC;

border-top-color:#6699CC;

}

a:hover{

color: #FE9900;

}


</style>

</head>

<body>
<div id="maincontainer1">

  <div id="header">

    <ul>

<li>
      <a href="index.php">Home</a></li>
	
    <li>
      <a href="aboutus.php">Service Department</a></li>

	 <li>      <a href="Inventory.php">Inventory</a></li>
	 
	 <li class="currentpage">     <a href="form.php">Credit Application</a></li>
	
	
<!--	<li>
      <a href='search.php?'>Advanced Search</a></li>
	   
	   -->
	   <li>
      <a href="contactus.php">Contact Us</a></li>
</ul>

  </div>

  <div id="container">

  <div style=" margin-left: 230px;    margin-top: 18px; padding-bottom: 20px; width: 800px; text-indent: 5px;" class="infobar" >



	<a href="listings.php?" >Back to Inventory</a>

	

	<div class="right">

	</div>



</div>



<form name="frmFormMail" action='' method='post' enctype='multipart/form-data' onsubmit='return fmgHandler.onsubmit();'>
<input type='hidden' name='formmail_submit' value='Y'>
<div id='err_required' class="form_error" style='display:none;'>
    <label class='form_error_title'>Please check the required fields</label>
</div>


<ol class='phpfmg_form' >
<div class="infobar"  style=" margin-left: 230px;    margin-top: 18px; padding-bottom: 20px; width: 800px; text-indent: 5px;">
<table border="0" bordercolor="" width="80" bgcolor="">
<tr><td><li class='field_block' id='field_0_div'><div class='col_label'>
	<label class='form_field'>Name</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_0"  id="field_0" value="" class='text_box'>
	<div id='field_0_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_1_div'><div class='col_label'>
	<label class='form_field'>email</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_1"  id="field_1" value="" class='text_box'>
	<div id='field_1_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_2_div'><div class='col_label'>
	<label class='form_field'>Address</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<textarea name="field_2" id="field_2" rows=4 cols=25 class='text_area'></textarea>

	<div id='field_2_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_3_div'><div class='col_label'>
	<label class='form_field'>City</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_3"  id="field_3" value="" class='text_box'>
	<div id='field_3_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_4_div'><div class='col_label'>
	<label class='form_field'>State</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_4"  id="field_4" value="" class='text_box'>
	<div id='field_4_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_5_div'><div class='col_label'>
	<label class='form_field'>Zip Code</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_5"  id="field_5" value="" class='text_box'>
	<div id='field_5_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_6_div'><div class='col_label'>
	<label class='form_field'>Rent, Own, or Other</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type='radio' name='field_6' id='field_6_0'  value="Rent"  checked class='form_radio' ><label class='form_choice_text' for='field_6_0'>Rent</label><br>	
<input type='radio' name='field_6' id='field_6_1'  value="Own"   class='form_radio' ><label class='form_choice_text' for='field_6_1'>Own</label><br>	
<input type='radio' name='field_6' id='field_6_2'  value="Other"   class='form_radio' ><label class='form_choice_text' for='field_6_2'>Other</label><br>	<div id='field_6_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_7_div'><div class='col_label'>
	<label class='form_field'>Monthly Payment</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_7"  id="field_7" value="" class='text_box'>
	<div id='field_7_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_8_div'><div class='col_label'>
	<label class='form_field'>Time at Address years  </label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_8"  id="field_8" value="" class='text_box'>
	<div id='field_8_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_9_div'><div class='col_label'>
	<label class='form_field'>Time at Address months  </label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_9"  id="field_9" value="" class='text_box'>
	<div id='field_9_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_10_div'><div class='col_label'>
	<label class='form_field'>Home Phone</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_10"  id="field_10" value="" class='text_box'>
	<div id='field_10_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_11_div'><div class='col_label'>
	<label class='form_field'>Cell Phone</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_11"  id="field_11" value="" class='text_box'>
	<div id='field_11_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_12_div'><div class='col_label'>
	<label class='form_field'>Vehicle Make</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
		<select name="field_12_MM"  class='form_text' >
	<option value=''>MM</option>
	<option value="01"  >01</option>
	<option value="02"  >02</option>
	<option value="03"  >03</option>
	<option value="04"  >04</option>
	<option value="05"  >05</option>
	<option value="06"  >06</option>
	<option value="07"  >07</option>
	<option value="08"  >08</option>
	<option value="09"  >09</option>
	<option value="10"  >10</option>
	<option value="11"  >11</option>
	<option value="12"  >12</option>
</select>

<select name="field_12_YYYY"  class='form_text' >
	<option value=''>YYYY</option>
	<option value="1910"  >1910</option>
	<option value="1911"  >1911</option>
	<option value="1912"  >1912</option>
	<option value="1913"  >1913</option>
	<option value="1914"  >1914</option>
	<option value="1915"  >1915</option>
	<option value="1916"  >1916</option>
	<option value="1917"  >1917</option>
	<option value="1918"  >1918</option>
	<option value="1919"  >1919</option>
	<option value="1920"  >1920</option>
	<option value="1921"  >1921</option>
	<option value="1922"  >1922</option>
	<option value="1923"  >1923</option>
	<option value="1924"  >1924</option>
	<option value="1925"  >1925</option>
	<option value="1926"  >1926</option>
	<option value="1927"  >1927</option>
	<option value="1928"  >1928</option>
	<option value="1929"  >1929</option>
	<option value="1930"  >1930</option>
	<option value="1931"  >1931</option>
	<option value="1932"  >1932</option>
	<option value="1933"  >1933</option>
	<option value="1934"  >1934</option>
	<option value="1935"  >1935</option>
	<option value="1936"  >1936</option>
	<option value="1937"  >1937</option>
	<option value="1938"  >1938</option>
	<option value="1939"  >1939</option>
	<option value="1940"  >1940</option>
	<option value="1941"  >1941</option>
	<option value="1942"  >1942</option>
	<option value="1943"  >1943</option>
	<option value="1944"  >1944</option>
	<option value="1945"  >1945</option>
	<option value="1946"  >1946</option>
	<option value="1947"  >1947</option>
	<option value="1948"  >1948</option>
	<option value="1949"  >1949</option>
	<option value="1950"  >1950</option>
	<option value="1951"  >1951</option>
	<option value="1952"  >1952</option>
	<option value="1953"  >1953</option>
	<option value="1954"  >1954</option>
	<option value="1955"  >1955</option>
	<option value="1956"  >1956</option>
	<option value="1957"  >1957</option>
	<option value="1958"  >1958</option>
	<option value="1959"  >1959</option>
	<option value="1960"  >1960</option>
	<option value="1961"  >1961</option>
	<option value="1962"  >1962</option>
	<option value="1963"  >1963</option>
	<option value="1964"  >1964</option>
	<option value="1965"  >1965</option>
	<option value="1966"  >1966</option>
	<option value="1967"  >1967</option>
	<option value="1968"  >1968</option>
	<option value="1969"  >1969</option>
	<option value="1970"  >1970</option>
	<option value="1971"  >1971</option>
	<option value="1972"  >1972</option>
	<option value="1973"  >1973</option>
	<option value="1974"  >1974</option>
	<option value="1975"  >1975</option>
	<option value="1976"  >1976</option>
	<option value="1977"  >1977</option>
	<option value="1978"  >1978</option>
	<option value="1979"  >1979</option>
	<option value="1980"  >1980</option>
	<option value="1981"  >1981</option>
	<option value="1982"  >1982</option>
	<option value="1983"  >1983</option>
	<option value="1984"  >1984</option>
	<option value="1985"  >1985</option>
	<option value="1986"  >1986</option>
	<option value="1987"  >1987</option>
	<option value="1988"  >1988</option>
	<option value="1989"  >1989</option>
	<option value="1990"  >1990</option>
	<option value="1991"  >1991</option>
	<option value="1992"  >1992</option>
	<option value="1993"  >1993</option>
	<option value="1994"  >1994</option>
	<option value="1995"  >1995</option>
	<option value="1996"  >1996</option>
	<option value="1997"  >1997</option>
	<option value="1998"  >1998</option>
	<option value="1999"  >1999</option>
	<option value="2000"  >2000</option>
	<option value="2001"  >2001</option>
	<option value="2002"  >2002</option>
	<option value="2003"  >2003</option>
	<option value="2004"  >2004</option>
	<option value="2005"  >2005</option>
	<option value="2006"  >2006</option>
	<option value="2007"  >2007</option>
	<option value="2008"  >2008</option>
	<option value="2009"  >2009</option>
	<option value="2010"  >2010</option>
</select>


	<div id='field_12_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_13_div'><div class='col_label'>
	<label class='form_field'>Vehicle Model</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<select name='field_13' class='text_select'  >	
<option value="Acura" selected>Acura</option>	
<option value="Aston Martin" >Aston Martin</option>	
<option value="Audi" >Audi</option>	
<option value="Bentley" >Bentley</option>	
<option value="BMW" >BMW</option>	
<option value="Buick" >Buick</option>	
<option value="Cadillac Cadillac" >Cadillac Cadillac</option>	
<option value="Chevrolet" >Chevrolet</option>	
<option value="Chrysler" >Chrysler</option>	
<option value="Dodge" >Dodge</option>	
<option value="Ferrari" >Ferrari</option>	
<option value="Ford" >Ford</option>	
<option value="GMC" >GMC</option>	
<option value="Honda" >Honda</option>	
<option value="HUMMER" >HUMMER</option>	
<option value="Hyundai" >Hyundai</option>	
<option value="Infiniti" >Infiniti</option>	
<option value="Isuzu" >Isuzu</option>	
<option value="Jaguar" >Jaguar</option>	
<option value="Jeep" >Jeep</option>	
<option value="KiaKia" >KiaKia</option>	
<option value="Lamborghini" >Lamborghini</option>	
<option value="Land Rover" >Land Rover</option>	
<option value="Lexus" >Lexus</option>	
<option value="Lincoln" >Lincoln</option>	
<option value="Lotus" >Lotus</option>	
<option value="Maserati" >Maserati</option>	
<option value="Maybach" >Maybach</option>	
<option value="Mazda" >Mazda</option>	
<option value="Mercedes BenzMercedes Benz" >Mercedes BenzMercedes Benz</option>	
<option value="Mercury" >Mercury</option>	
<option value="MINI" >MINI</option>	
<option value="Mitsubishi" >Mitsubishi</option>	
<option value="Nissan" >Nissan</option>	
<option value="Pontiac" >Pontiac</option>	
<option value="Porsche" >Porsche</option>	
<option value="Rolls-Royce" >Rolls-Royce</option>	
<option value="Saab" >Saab</option>	
<option value="Saturn" >Saturn</option>	
<option value="Scion" >Scion</option>	
<option value="Smart" >Smart</option>	
<option value="Subaru" >Subaru</option>	
<option value="Suzuki" >Suzuki</option>	
<option value="Toyota" >Toyota</option>	
<option value="Volkswagen" >Volkswagen</option>	
<option value="Volvo" >Volvo</option>	
</select>
	<div id='field_13_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_14_div'><div class='col_label'>
	<label class='form_field'>Vehicle Mileage:(miles)</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_14"  id="field_14" value="" class='text_box'>
	<div id='field_14_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_25_div'><div class='col_label'>
	<label class='form_field'>Stock No:</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_25"  id="field_25" value="" class='text_box'>
	<div id='field_25_tip' class='instruction'></div>
	</div>
</li></tr></td>


<tr><td><li class='field_block' id='field_15_div'><div class='col_label'>
	<label class='form_field'>Social Security Number</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_15"  id="field_15" value="" class='text_box'>
	<div id='field_15_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_16_div'><div class='col_label'>
	<label class='form_field'>Date of Birth:</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<select name="field_16_MM"  class='form_text' >
	<option value=''>MM</option>
	<option value="01"  >01</option>
	<option value="02"  >02</option>
	<option value="03"  >03</option>
	<option value="04"  >04</option>
	<option value="05"  >05</option>
	<option value="06"  >06</option>
	<option value="07"  >07</option>
	<option value="08"  >08</option>
	<option value="09"  >09</option>
	<option value="10"  >10</option>
	<option value="11"  >11</option>
	<option value="12"  >12</option>
</select>

<select name="field_16_DD"  class='form_text' >
	<option value=''>DD</option>
	<option value="01"  >01</option>
	<option value="02"  >02</option>
	<option value="03"  >03</option>
	<option value="04"  >04</option>
	<option value="05"  >05</option>
	<option value="06"  >06</option>
	<option value="07"  >07</option>
	<option value="08"  >08</option>
	<option value="09"  >09</option>
	<option value="10"  >10</option>
	<option value="11"  >11</option>
	<option value="12"  >12</option>
	<option value="13"  >13</option>
	<option value="14"  >14</option>
	<option value="15"  >15</option>
	<option value="16"  >16</option>
	<option value="17"  >17</option>
	<option value="18"  >18</option>
	<option value="19"  >19</option>
	<option value="20"  >20</option>
	<option value="21"  >21</option>
	<option value="22"  >22</option>
	<option value="23"  >23</option>
	<option value="24"  >24</option>
	<option value="25"  >25</option>
	<option value="26"  >26</option>
	<option value="27"  >27</option>
	<option value="28"  >28</option>
	<option value="29"  >29</option>
	<option value="30"  >30</option>
	<option value="31"  >31</option>
</select>

<select name="field_16_YYYY"  class='form_text' >
	<option value=''>YYYY</option>
	<option value="1910"  >1910</option>
	<option value="1911"  >1911</option>
	<option value="1912"  >1912</option>
	<option value="1913"  >1913</option>
	<option value="1914"  >1914</option>
	<option value="1915"  >1915</option>
	<option value="1916"  >1916</option>
	<option value="1917"  >1917</option>
	<option value="1918"  >1918</option>
	<option value="1919"  >1919</option>
	<option value="1920"  >1920</option>
	<option value="1921"  >1921</option>
	<option value="1922"  >1922</option>
	<option value="1923"  >1923</option>
	<option value="1924"  >1924</option>
	<option value="1925"  >1925</option>
	<option value="1926"  >1926</option>
	<option value="1927"  >1927</option>
	<option value="1928"  >1928</option>
	<option value="1929"  >1929</option>
	<option value="1930"  >1930</option>
	<option value="1931"  >1931</option>
	<option value="1932"  >1932</option>
	<option value="1933"  >1933</option>
	<option value="1934"  >1934</option>
	<option value="1935"  >1935</option>
	<option value="1936"  >1936</option>
	<option value="1937"  >1937</option>
	<option value="1938"  >1938</option>
	<option value="1939"  >1939</option>
	<option value="1940"  >1940</option>
	<option value="1941"  >1941</option>
	<option value="1942"  >1942</option>
	<option value="1943"  >1943</option>
	<option value="1944"  >1944</option>
	<option value="1945"  >1945</option>
	<option value="1946"  >1946</option>
	<option value="1947"  >1947</option>
	<option value="1948"  >1948</option>
	<option value="1949"  >1949</option>
	<option value="1950"  >1950</option>
	<option value="1951"  >1951</option>
	<option value="1952"  >1952</option>
	<option value="1953"  >1953</option>
	<option value="1954"  >1954</option>
	<option value="1955"  >1955</option>
	<option value="1956"  >1956</option>
	<option value="1957"  >1957</option>
	<option value="1958"  >1958</option>
	<option value="1959"  >1959</option>
	<option value="1960"  >1960</option>
	<option value="1961"  >1961</option>
	<option value="1962"  >1962</option>
	<option value="1963"  >1963</option>
	<option value="1964"  >1964</option>
	<option value="1965"  >1965</option>
	<option value="1966"  >1966</option>
	<option value="1967"  >1967</option>
	<option value="1968"  >1968</option>
	<option value="1969"  >1969</option>
	<option value="1970"  >1970</option>
	<option value="1971"  >1971</option>
	<option value="1972"  >1972</option>
	<option value="1973"  >1973</option>
	<option value="1974"  >1974</option>
	<option value="1975"  >1975</option>
	<option value="1976"  >1976</option>
	<option value="1977"  >1977</option>
	<option value="1978"  >1978</option>
	<option value="1979"  >1979</option>
	<option value="1980"  >1980</option>
	<option value="1981"  >1981</option>
	<option value="1982"  >1982</option>
	<option value="1983"  >1983</option>
	<option value="1984"  >1984</option>
	<option value="1985"  >1985</option>
	<option value="1986"  >1986</option>
	<option value="1987"  >1987</option>
	<option value="1988"  >1988</option>
	<option value="1989"  >1989</option>
	<option value="1990"  >1990</option>
	<option value="1991"  >1991</option>
	<option value="1992"  >1992</option>
	<option value="1993"  >1993</option>
	<option value="1994"  >1994</option>
	<option value="1995"  >1995</option>
	<option value="1996"  >1996</option>
	<option value="1997"  >1997</option>
	<option value="1998"  >1998</option>
	<option value="1999"  >1999</option>
	<option value="2000"  >2000</option>
	<option value="2001"  >2001</option>
	<option value="2002"  >2002</option>
	<option value="2003"  >2003</option>
	<option value="2004"  >2004</option>
	<option value="2005"  >2005</option>
	<option value="2006"  >2006</option>
	<option value="2007"  >2007</option>
	<option value="2008"  >2008</option>
	<option value="2009"  >2009</option>
	<option value="2010"  >2010</option>
</select>


	<div id='field_16_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_17_div'><hr class='sectionbreak'>
INFO</li></tr></td>
<tr><td><li class='field_block' id='field_18_div'><div class='col_label'>
	<label class='form_field'>Employer Name:</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_18"  id="field_18" value="" class='text_box'>
	<div id='field_18_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_19_div'><div class='col_label'>
	<label class='form_field'>Job Title:</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_19"  id="field_19" value="" class='text_box'>
	<div id='field_19_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_20_div'><div class='col_label'>
	<label class='form_field'>Work Phone:</label> <label class='form_required' >&nbsp;</label> </div>
	<div class='col_field'>
	<input type="text" name="field_20"  id="field_20" value="" class='text_box'>
	<div id='field_20_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_21_div'><div class='col_label'>
	<label class='form_field'>Time Employed:Years</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_21"  id="field_21" value="" class='text_box'>
	<div id='field_21_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_22_div'><div class='col_label'>
	<label class='form_field'>Time Employed:Months</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_22"  id="field_22" value="" class='text_box'>
	<div id='field_22_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_23_div'><div class='col_label'>
	<label class='form_field'>Gross Monthly Income:<br />(Before Taxes)$   .00</label> <label class='form_required' >*</label> </div>
	<div class='col_field'>
	<input type="text" name="field_23"  id="field_23" value="" class='text_box'>
	<div id='field_23_tip' class='instruction'></div>
	</div>
</li></tr></td>

<tr><td><li class='field_block' id='field_24_div'><div class='col_label'>
	<label class='form_field'>Other Income:$   .00</label> <label class='form_required' >&nbsp;</label> </div>
	<div class='col_field'>
	<input type="text" name="field_24"  id="field_24" value="" class='text_box'>
	<div id='field_24_tip' class='instruction'></div>
	</div>
</li></tr></td>
            <tr><td><li>
            <div class='col_label'>&nbsp;</div>
            <div class='form_submit_block col_field'>

                <input type='submit' value='Submit' class='form_button'>
                <span id='phpfmg_processing' style='display:none;'>
                    <img id='phpfmg_processing_gif' src='admin.php?mod=image&amp;func=processing' border=0 alt='Processing...'> <label id='phpfmg_processing_dots'></label>
                </span>
            </div>
            </li></tr></td>
</table>
            </div>

</ol>




</form>




<script type="text/javascript">
 function dd_change( n, max, prefix ){
    if( n >= max-1 )
        return; // the last dropdown, no need to query
    
    //var prefix = 'dd_' ;
    // reset all other dropdown options
    var next = n+1; 
    for( var i = next; i < max; i ++ ){
        var dd = document.getElementById(prefix +'_' + i );
        if( dd && dd.length >= 1 ) dd.length = 1 ; // keep the first one '- select -'
    };


    // request drop down data from server
    var me = this;
    var http;
    if(navigator.appName == "Microsoft Internet Explorer"){
        me.http = new ActiveXObject("Microsoft.XMLHTTP");
    }else{
        me.http = new XMLHttpRequest();
    };
    
    
    // build query string
    var lookup = [];
    for( var i = 0; i < next; i ++ ){
        lookup.push( "lookup[" + i + "]=" + document.getElementById(prefix +'_' +  i ).value )
    };
    lookup = lookup.join('&');
    
    var url = 'admin.php?mod=dd&func=lookup&n='+next+ '&field_name=' + prefix + '&' + lookup;
    me.http.open('get', url);
    me.http.onreadystatechange = function(){
    
        if( me.http.readyState == 4 ){
            // rebuild the next dropdown options
            var eNext = document.getElementById(prefix +'_' + next );
            if( !eNext )
                return;
            
            var data = me.http.responseText;    
            var opts = String(data).split("\n");
            for( var j = 0, J = opts.length; j < J; j ++ ){
                eNext.options[ eNext.length ] = new Option( opts[j], opts[j], false, false );                
            }; // for
        }; //if
        
    }; 
    me.http.send(null);

 }
 
    
function PHPFMG( formID ){
    var frmID = formID;
    var exts = {
        'upload_control' : '',
        'harmful_exts'  : '.php, .html, .css, .js, .exe, .com, .bat, .vb, .vbs, scr, .inf, .reg, .lnk, .pif, .ade, .adp, .app, .bas, .chm, .cmd, .cpl, .crt, .csh, .fxp, .hlp, .hta, .ins, .isp, .jse, .ksh, .Lnk, .mda, .mdb, .mde, .mdt, .mdw, .mdz, .msc, .msi, .msp, .mst, .ops, .pcd, .prf, .prg, .pst, .scf, .scr, .sct, .shb, .shs, .url, .vbe, .wsc, .wsf, .wsh',
        'harmful_errmsg': "File is potential harmful. Upload is not allowed.",
        'allow_exts'  : '.jpg, .gif, .png, .bmp',
        'allow_errmsg': "Upload is not allowed. Please check your file type."
    };

    function $( id ){
        return document.getElementById(id);
    }

    function get_form( id ){
        var frm = 'object' == typeof($(id)) ? $(id) : eval( 'document.' + id ) ;
        return frm ? frm : document.forms[0];
    } 
    
    function file_ext( f ){
        var n = f.lastIndexOf(".");
        return -1 == n ? '' : f.substr( n ).toLowerCase();
    }
    
    function addLabelEvents(){
        var labels = document.body.getElementsByTagName('LABEL');
        for( var i = 0, N = labels.length; i < N; i ++ ){
            var e = labels[i];
            if( -1 != String(e.className).indexOf('form_choice_text') ){
                var oid = e.getAttribute('oid'); 
                if( !oid ) continue;

                e.onmouseout = function(){ this.className = 'form_choice_text'; };
                e.onmouseover = function(){ this.className = 'form_choice_text form_choice_over'; };
                e.onclick = function(){
                    try{
                        var oid = this.getAttribute('oid'); 
                        var O = document.getElementById(oid);
                        O.checked = !O.checked;
                    }
                    catch(E){};
                };
            }; // if
        }; // for
    } 


    function addFieldBlockEvents(){
        var divs = document.body.getElementsByTagName('DIV');
        for( var i = 0, N = divs.length; i < N; i ++ ){
            var e = divs[i];
            if( -1 != String(e.className).indexOf('field_block') ){
                e.onmouseout = function(){  if( String(this.className).indexOf('form_error_highlight') == -1 ) this.className = 'field_block'; };
                e.onmouseover = function(){ if( String(this.className).indexOf('form_error_highlight') == -1 ) this.className = 'field_block field_block_over'; };
            }; // if
        }; // for
    } 

    function removeHighliht(){
        var divs = document.body.getElementsByTagName('DIV');
        for( var i = 0, N = divs.length; i < N; i ++ ){
            var e = divs[i];
            var cn = String(e.className);
            if( -1 != cn.indexOf('form_error_highlight') ){
                e.className = cn.replace('form_error_highlight','');
            }; // if
        }; // for
    } 
    
    function showProcessing(){
        try{
            var E = $('phpfmg_processing');
            if( !E ) return ;
            if( -1 != navigator.userAgent.toLowerCase().indexOf('msie') ){
                E.style.backgroundColor='#2960AF';
                $('phpfmg_processing_gif').style.display = 'none';
                setInterval( 'fmgHandler.dots()', 380 );
            };
            E.style.display = '' ;
        }catch(e){};
        
    }
    
    
    this.highlight_fields = function( fields ){
        var A = fields.split(',');
        for( var i = 0, N = A.length; i < N; i ++ ){
            var E = $( A[i] + '_div' );
            if( E ){
                E.className += ' form_error_highlight'; 
            };
            var T = $( A[i] + '_tip' );
            if( T ){
                T.className += ' instruction_error'; 
            };
        };
        if( A.length > 0 ) $('err_required').style.display='';
    }
    
    this.choice_clicked = function( id ){
        $(id).checked = !$(id).checked ;
    }
    
    
    this.init = function(){
        //addLabelEvents();
        addFieldBlockEvents();
    }

    this.harmful = function(e){
        if( 'deny' != exts['upload_control'] ){
            return; 
        };
        
        var ext = file_ext(e.value);
        if( -1 != exts['harmful_exts'].toLowerCase().indexOf(ext) ){
            alert( exts['harmful_errmsg'] );
            e.value = '';
        };
    } 
        
    this.is_allow = function(e){
        if( 'allow' != exts['upload_control'] ){
            return; 
        };
        
        var ext = file_ext(e.value);
        if( -1 == exts['allow_exts'].toLowerCase().indexOf(ext) ){
            alert( exts['allow_errmsg'] );
            e.value = '';
        };
    } 

    this.check_upload = function(e){
        if( '' == exts['upload_control'] )
            return ;
        else
            return ( 'deny' == exts['upload_control'] ) 
                   ? this.harmful(e) 
                   : this.is_allow(e);
    }

    this.dots = function(){
        $('phpfmg_processing_dots').innerHTML += '.';
		if( $('phpfmg_processing_dots').innerHTML.length >= 38 ) {
			$('phpfmg_processing_dots').innerHTML = '.';
		};
    }
    
    this.onsubmit = function(){
        showProcessing();
        return true;
    }
    


    var Form = null;
    var err_fields=null;
}
var fmgHandler = new PHPFMG();
fmgHandler.init();


</script>

<div class='form_footer'>

</div>


	<br><br>
	


 </div> <!-- Container ENDS-->
</div> <!-- MainContainer1 ENDS-->
 </body>
</html>
