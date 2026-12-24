


<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">





<html>

<head>

<title> Plastic World - Global Plastic B2B Portal | Plastic Marketplace| Plastic Industry Trade Portal </title>

<meta name="Keywords" content="plastic world, plastic b2b, plastic portal, plastic marketplace, plastic trade, India, Plastics, Used machines, Plastic goods, Packaging films, Second-hand machinery, jobs, placement, plastic news, plastic market report, plastic manufacturer, plastic exports, plastic business offers, plastic exhibition, plastic events, plastic companies, plastic, plast, plastic industry, global plastic  "/>

<meta name="Description" content=" Plastic-World.in A Leading Online B2B  Portal and Online Trade Marketplace of Global Plastic Industry  Find Latest Plastic Industry Manufacturer, Exporters, Importers, Trade Leads, Business Offers, News, Market Report, Trade Events and Plastic  Companies Directory.">



<Meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>

<meta name="revisit-after" content="7 Days"/>

<meta name="ROBOTS" content="all"/>







<link href="css/new_style_changed.css" rel="stylesheet" type="text/css" />

<link rel="stylesheet" type="text/css" href="css/jqueryslidemenu.css" />

<link rel="stylesheet" type="text/css" href="slider/css/screen.css" media="screen"/>

<link href="css/slider.css" rel="stylesheet" type="text/css" />

<script type="text/javascript" src="slider/js/jquery-1.3.2.min.js"></script>

<script type="text/javascript" src="js/js/jquery.galleryScroll.1.4.5.pack.js"></script>

<script language="javascript" type="text/javascript" src="js/js/tabcontent.js"></script>

<script type="text/javascript" src="slider/js/gallery-circle.js"></script>

<script type="text/javascript" src="js/jqueryslidemenu.js"></script>



<script type="text/javascript">



		var theInt = null;



		var $crosslink, $navthumb;



		var curclicked = 0;



		



		theInterval = function(cur){



			clearInterval(theInt);



			



			if( typeof cur != 'undefined' )



				curclicked = cur;



			



			$crosslink.removeClass("active-thumb");



			$navthumb.eq(curclicked).parent().addClass("active-thumb");



				$(".stripNav ul li a").eq(curclicked).trigger('click');



			



			theInt = setInterval(function(){



				$crosslink.removeClass("active-thumb");



				$navthumb.eq(curclicked).parent().addClass("active-thumb");



				$(".stripNav ul li a").eq(curclicked).trigger('click');



				curclicked++;



				/*if( 6 == curclicked )



					curclicked = 0;



		}, 3000);



		};*/



		



		$(function(){



			



			$("#main-photo-slider").codaSlider();



			



			$navthumb = $(".nav-thumb");



			$crosslink = $(".cross-link");



			



			$navthumb



			.click(function() {



				var $this = $(this);



				theInterval($this.parent().attr('href').slice(1) - 1);



				return false;



			});



			



			theInterval();



		});





	</script>



<!-- End: Tab Menu -->



<script type="text/JavaScript">



<!--



function MM_openBrWindow(theURL,winName,features) { //v2.0



  window.open(theURL,winName,features);



}



//-->



</script>
</script>
<script language="javascript">
function valid()
{
var iChars = "!@#$%^&*()+=-[]\\\';,./{}|\":<>?' '";
   if(document.form3.usern.value=='')
     {
	  alert('Please Enter UserName');
	  document.form3.usern.focus();
	  return false;
	 }
	for (var i = 0; i < document.form3.usern.value.length; i++) 
	{
  		if (iChars.indexOf(document.form3.usern.value.charAt(i)) != -1) 
		{
	  	alert ("Your username has special characters and space. \nThese are not allowed.\n Please remove them and try again.");
		document.getElementById('usern').focus();
	  	return false;
  		}
	  }
 
	 
	 
   if(document.form3.passw.value=='')
     {
	  alert('Please Enter password');
	  document.form3.passw.focus();
	  return false;
	 } 
	for (var i = 0; i < document.form3.passw.value.length; i++) 
	{
  		if (iChars.indexOf(document.form3.passw.value.charAt(i)) != -1) 
		{
	  	alert ("Your Password has special characters and space. \nThese are not allowed.\n Please remove them and try again.");
		document.getElementById('passw').focus();
	  	return false;
  		}
	  } 
	return true;
}
</script>



</head>



<body>



<html>
<head>
<link href="css/new_style_changed.css" type="text/css" rel="stylesheet"/>
<link href="css/jqueryslidemenu.css" type="text/css" rel="stylesheet"/>
<script type="text/javascript" src="js/jqueryslidemenu.js"></script>
<script type='text/javascript'>

function getInternetExplorerVersion()
{
  var rv = -1; // Return value assumes failure.
  if (navigator.appName == 'Microsoft Internet Explorer')
  {
    var ua = navigator.userAgent;
    var re  = new RegExp("MSIE ([0-9]{1,}[\.0-9]{0,})");
    if (re.exec(ua) != null)
      rv = parseFloat( RegExp.$1 );
  }
  return rv;
}
function checkVersion()
{
  var ver = getInternetExplorerVersion();

  if ( ver > -1 )
  {
    if ( ver <= 6.0 ) 
	{
	  alert("You are using Internet Explorer Version " + ver + "\nyou have to update your Browser\nor use Firefox and Google Chrome");
	  window.location.href="http://www.update.microsoft.com/microsoftupdate/v6/default.aspx?ieln=en-us";
	}
    else
	{
		return true;
	} 
  }
  alert( msg );
}

function goserach()

{
if (document.getElementById('country').value.length < 2)
{
	alert("Enter Minimum 2 Charaters");
	return false;
}



var word = document.getElementById('country').value;

var se = document.getElementById('searchBY').value;

var sword = "ext";


var cnt = 0;


if(document.getElementById('searchcountry').value != "")
{
cnt = document.getElementById('searchcountry').value;
}




/*
if(se == "biz")

{

	 window.location='biznsearch.php?kw=' + word; 

}

else

{
*/
 window.location="nsearch.php?kw=" + word + "&se=" + se  + "&word=" + sword + "&cnt=" + cnt
//window.parent.location="nsearch.php";

// window.open('nsearch.php?kw=' + word + '&se=' + se  + '&word=' + sword + '&cnt=' + cnt,'Search','')
/*

}

 
*/
}

</script>
<script type="text/javascript" src="js/ajax.js"></script>
<script type="text/javascript" src="js/ajax-dynamic-list.js"> </script>
</script>
<style type="text/css">
/* START CSS NEEDED ONLY IN DEMO */
	
	#mainContainer {
	width:660px;
	margin:0 auto;
	text-align:left;
	height:100%;
	background-color:#FFF;
	border-left:3px double #000;
	border-right:3px double #000;
}
#formContent {
	padding:5px;
}
/* END CSS ONLY NEEDED IN DEMO */
	
	
	/* Big box with list of options */
	#ajax_listOfOptions {
	position:absolute;	/* Never change this one */
	width:380px;	/* Width of box */
	height:150px;	/* Height of box */
	overflow:auto;	/* Scrolling features */
	border:1px solid #317082;	/* Dark green border */
	background-color:#EFEFEF;	/* White background color */
	text-align:left;
	font-size:0.9em;
	z-index:100;
}
#ajax_listOfOptions div {	/* General rule for both .optionDiv and .optionDivSelected */
	margin:1px;
	padding:1px;
	cursor:pointer;
	font-size:0.9em;
}
#ajax_listOfOptions .optionDiv {	/* Div for each item in list */
}
#ajax_listOfOptions .optionDivSelected { /* Selected item in the list */
	background-color:#CC3300;
	color:#FFF;
}
#ajax_listOfOptions_iframe {
	background-color:#F00;
	position:absolute;
	z-index:5;
}
form {
	display:inline;
}
</style>
<script type="text/javascript">

  var _gaq = _gaq || [];
  _gaq.push(['_setAccount', 'UA-16992527-1']);
  _gaq.push(['_trackPageview']);

  (function() {
    var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
    ga.src = ('https:' == document.location.protocol ? 'https://ssl' : 'http://www') + '.google-analytics.com/ga.js';
    var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
  })();

</script>
</head>
<body onLoad="checkVersion();">
<div class="wrapper">
<!-- START: Header -->
<div class="header_bg">
		<div class="lsize">
				<div id="top_link">
						<div class="fl">Welcome <b></b> to <a href="index.php">Plastic-World</a></div>
                        <div class="fr icon_link"><a href="joinnow.php">Sign Up</a> | <a href="signin.php?val=1">Log In</a>| <a href="innermaster.php?page=summary">My World</a> | <a href="features_list.php">Services</a> | <a href="advertise_with_us.php">Advertise</a></div>
				  <div class="clear"></div>
				</div>
				<div id="logo">
						<h1><a href="index.php">plastic world</a></h1>
												<div class="fr"><a href="http://www.plast-world.com/features_list.php" target="_blank" ><img src="uploadedimages/banner/701527.gif" alt="Be The Foundation of www.plast-world.com"  width="550" height="70" border="0"  title="Be The Foundation of www.plast-world.com"/></a></div>
						
						<div class="clear"></div>
						<!-- START: Main Menu -->
						<div id="main_menu">
			<div class="menu_left">
			<div class="menu_right">
			<div id="myslidemenu" class="jqueryslidemenu">
			<ul>
				<li><a href="index">Home</a></li>
				<li><a href="Plastic-All-Categories">Browse by Industry</a>
					<ul class="w230">
								<li><a href="Virgin-Plastic-Raw-Material">Virgin Plastic Raw Material</a></li>
								<li><a href="Plastic-Processing-Equipment">Plastic Processing Equipment</a></li>
								<li><a href="Finished-&-Semi-Finished-Products">Finished & Semi Finished Products</a></li>
								<li><a href="Plastic-Printing-Equipment">Plastic Printing Equipment</a></li>
								<li><a href="Chemicals-&-Additives-for-Plastics">Chemicals & Additives for Plastics</a></li>
								<li><a href="Moulds-and-Dies">Moulds and Dies</a></li>
								<li><a href="Auxiliary-Plastic-Equipment">Auxiliary Plastic Equipment</a></li>
								<li><a href="Spare-Parts-And-Components">Spare Parts And Components</a></li>
								<li><a href="Post-Production-Plastic-Machinery">Post Production Plastic Machinery</a></li>
								<li><a href="Testing-Equipment-Formulation-&-Institute">Testing Equipment Formulation & Institute</a></li>
								<li><a href="Recycle-Plastic-Material">Recycle Plastic Material</a></li>
								</ul>
				</li>
				<li><a href="Plastic-Business-Directory">Business Directory</a></li>
				<li><a href="Plastic-Company-Links">Company Links</a></li>
				<li><a href="Plastic-All-Offers">Trade Offers</a>
					<ul class="w100">
						<li><a href="Plastic-Sell-Offers">Sell Offer</a></li>
						<li><a href="Plastic-Buy-Offers">Buy Offer</a></li>
					</ul>
				</li>
				<li><a href="Plastic-Trade-Fair">Trade Fair</a></li>
				<li><a href="Plastic-Used-Machinery">Used Machinery</a></li>
				<li><a href="Plastic-News">News & Articles</a></li>
				<li><a href="Plastic-Marketwatch">Market Watch</a></li>
				<li><a href="Plastic-Association">Association</a></li>
			</ul>
			<div class="clear"></div>
			</div>
			</div>
			</div>
			</div>
						<!-- END: Main Menu -->
				</div>
		</div>
</div>
<!-- END: Header -->
<!-- START: Header Graphic -->
<div class="light_blue border_b01">
<div class="lsize">
<!-- START: Search Bar -->
<div id="searchbar">
		<form id="form1" name="form1" method="post" action="" >
				<img src="images/search_icon.gif" alt=" " class="marg_r01" width="30" height="26" align="top" />
				<!-- <input type="text" size="70" / style="border:none"  id="country" name="country" value="" onkeyup="ajax_showOptions(this,'getCountriesByLetters',event)"/> -->
				<input type="text" size="60" / style="border:1"  id="country" name="country" value="" />
				<input type="hidden" id="country_hidden" name="country_ID"/>
				&nbsp; 
				<select name="searchBY" id="searchBY" class="length_01">
						<option selected="selected" value="product">Product</option>
						<option value="buy">Buy Offers</option>
						<option value="sell">Sell Offers</option>
						<option value="profile">Company</option>
				</select>
				&nbsp;  
				<select name="searchcountry" id="searchcountry" >
						<option selected="selected" value="">- - Select Country - -</option>
												<option value="1">Afghanistan</option>
												<option value="2">Albania</option>
												<option value="3">Algeria</option>
												<option value="4">Andorra</option>
												<option value="5">Angola</option>
												<option value="6">Anguilla</option>
												<option value="7">Antigua & Barbuda</option>
												<option value="8">Argentina</option>
												<option value="9">Armenia</option>
												<option value="222">Australia</option>
												<option value="10">Austria</option>
												<option value="11">Azerbaijan</option>
												<option value="12">Bahamas</option>
												<option value="13">Bahrain</option>
												<option value="14">Bangladesh</option>
												<option value="15">Barbados</option>
												<option value="16">Belarus</option>
												<option value="17">Belgium</option>
												<option value="18">Belize</option>
												<option value="20">Bermuda</option>
												<option value="21">Bhutan</option>
												<option value="19">Bnin</option>
												<option value="22">Bolivia</option>
												<option value="23">Bosnia and Herzegovina</option>
												<option value="24">Botswana</option>
												<option value="25">Brazil</option>
												<option value="26">Brunei</option>
												<option value="27">Bulgaria</option>
												<option value="28">Burkina Faso</option>
												<option value="29">Burundi</option>
												<option value="30">Cambodia</option>
												<option value="31">Cameroon</option>
												<option value="32">Canada</option>
												<option value="33">Cape Verde</option>
												<option value="34">Cayman Islands</option>
												<option value="35">Central African Republic</option>
												<option value="36">Chad</option>
												<option value="37">Chile</option>
												<option value="38">China</option>
												<option value="39">Colombia</option>
												<option value="40">Comoros</option>
												<option value="41">Congo</option>
												<option value="42">Congo (DRC)</option>
												<option value="43">Cook Islands</option>
												<option value="44">Costa Rica</option>
												<option value="45">Cote d'Ivoire</option>
												<option value="46">Croatia (Hrvatska)</option>
												<option value="47">Cuba</option>
												<option value="48">Cyprus</option>
												<option value="49">Czech Republic</option>
												<option value="50">Denmark</option>
												<option value="51">Djibouti</option>
												<option value="52">Dominica</option>
												<option value="53">Dominican Republic</option>
												<option value="54">East Timor</option>
												<option value="55">Ecuador</option>
												<option value="56">Egypt</option>
												<option value="57">El Salvador</option>
												<option value="58">Equatorial Guinea</option>
												<option value="59">Eritrea</option>
												<option value="60">Estonia</option>
												<option value="61">Ethiopia</option>
												<option value="62">Falkland Islands</option>
												<option value="63">Faroe Islands</option>
												<option value="64">Fiji Islands</option>
												<option value="65">Finland</option>
												<option value="66">France</option>
												<option value="67">French Guiana</option>
												<option value="68">French Polynesia</option>
												<option value="69">Gabon</option>
												<option value="70">Gambia</option>
												<option value="71">Georgia</option>
												<option value="72">Germany</option>
												<option value="73">Ghana</option>
												<option value="74">Gibraltar</option>
												<option value="75">Greece</option>
												<option value="76">Greenland</option>
												<option value="77">Grenada</option>
												<option value="78">Guadeloupe</option>
												<option value="79">Guam</option>
												<option value="80">Guatemala</option>
												<option value="81">Guinea</option>
												<option value="82">Guinea-Bissau</option>
												<option value="83">Guyana</option>
												<option value="84">Haiti</option>
												<option value="85">Honduras</option>
												<option value="86">Hong Kong SAR</option>
												<option value="87">Hungary</option>
												<option value="88">Iceland</option>
												<option value="89">India</option>
												<option value="90">Indonesia</option>
												<option value="91">Iran</option>
												<option value="92">Iraq</option>
												<option value="93">Ireland</option>
												<option value="94">Israel</option>
												<option value="95">Italy</option>
												<option value="96">Jamaica</option>
												<option value="97">Japan</option>
												<option value="98">Jordan</option>
												<option value="99">Kazakhstan</option>
												<option value="100">Kenya</option>
												<option value="101">Kiribati</option>
												<option value="102">Korea</option>
												<option value="103">Kuwait</option>
												<option value="104">Kyrgyzstan</option>
												<option value="105">Laos</option>
												<option value="106">Latvia</option>
												<option value="107">Lebanon</option>
												<option value="108">Lesotho</option>
												<option value="109">Liberia</option>
												<option value="110">Libya</option>
												<option value="111">Liechtenstein</option>
												<option value="112">Lithuania</option>
												<option value="113">Luxembourg</option>
												<option value="114">Macao SAR</option>
												<option value="115">Macedonia</option>
												<option value="116">Madagascar</option>
												<option value="117">Malawi</option>
												<option value="118">Malaysia</option>
												<option value="119">Maldives</option>
												<option value="120">Mali</option>
												<option value="121">Malta</option>
												<option value="122">Martinique</option>
												<option value="123">Mauritania</option>
												<option value="124">Mauritius</option>
												<option value="125">Mayotte</option>
												<option value="126">Mexico</option>
												<option value="127">Micronesia</option>
												<option value="128">Moldova</option>
												<option value="129">Monaco</option>
												<option value="130">Mongolia</option>
												<option value="131">Montserrat</option>
												<option value="132">Morocco</option>
												<option value="133">Mozambique</option>
												<option value="134">Myanmar</option>
												<option value="135">Namibia</option>
												<option value="136">Nauru</option>
												<option value="137">Nepal</option>
												<option value="138">Netherlands</option>
												<option value="139">Netherlands Antilles</option>
												<option value="140">New Caledonia</option>
												<option value="141">New Zealand</option>
												<option value="142">Nicaragua</option>
												<option value="143">Niger</option>
												<option value="144">Nigeria</option>
												<option value="145">Niue</option>
												<option value="146">Norfolk Island</option>
												<option value="147">North Korea</option>
												<option value="148">Norway</option>
												<option value="149">Oman</option>
												<option value="150">Pakistan</option>
												<option value="151">Panama</option>
												<option value="152">Papua New Guinea</option>
												<option value="153">Paraguay</option>
												<option value="154">Peru</option>
												<option value="155">Philippines</option>
												<option value="156">Pitcairn Islands</option>
												<option value="157">Poland</option>
												<option value="158">Portugal</option>
												<option value="159">Puerto Rico</option>
												<option value="160">Qatar</option>
												<option value="161">Reunion</option>
												<option value="162">Romania</option>
												<option value="163">Russia</option>
												<option value="164">Rwanda</option>
												<option value="165">Samoa</option>
												<option value="166">San Marino</option>
												<option value="167">Sao Tome and Principe</option>
												<option value="168">Saudi Arabia</option>
												<option value="169">Senegal</option>
												<option value="170">Serbia and Montenegro</option>
												<option value="171">Seychelles</option>
												<option value="172">Sierra Leone</option>
												<option value="173">Singapore</option>
												<option value="174">Slovakia</option>
												<option value="175">Slovenia</option>
												<option value="176">Solomon Islands</option>
												<option value="177">Somalia</option>
												<option value="178">South Africa</option>
												<option value="179">Spain</option>
												<option value="180">Sri Lanka</option>
												<option value="181">St. Helena</option>
												<option value="182">St. Kitts and Nevis</option>
												<option value="183">St. Lucia</option>
												<option value="184">St. Pierre and Miquelon</option>
												<option value="185">St. Vincent & Grenadines</option>
												<option value="186">Sudan</option>
												<option value="187">Suriname</option>
												<option value="188">Swaziland</option>
												<option value="189">Sweden</option>
												<option value="190">Switzerland</option>
												<option value="191">Syria</option>
												<option value="192">Taiwan</option>
												<option value="193">Tajikistan</option>
												<option value="194">Tanzania</option>
												<option value="195">Thailand</option>
												<option value="196">Togo</option>
												<option value="197">Tokelau</option>
												<option value="198">Tonga</option>
												<option value="199">Trinidad and Tobago</option>
												<option value="200">Tunisia</option>
												<option value="201">Turkey</option>
												<option value="202">Turkmenistan</option>
												<option value="203">Turks and Caicos Islands</option>
												<option value="204">Tuvalu</option>
												<option value="205">Uganda</option>
												<option value="206">Ukraine</option>
												<option value="207">United Arab Emirates</option>
												<option value="208">United Kingdom</option>
												<option value="209">Uruguay</option>
												<option value="210">USA</option>
												<option value="211">Uzbekistan</option>
												<option value="212">Vanuatu</option>
												<option value="213">Venezuela</option>
												<option value="214">Vietnam</option>
												<option value="215">Virgin Islands</option>
												<option value="216">Virgin Islands (British)</option>
												<option value="217">Wallis and Futuna</option>
												<option value="218">Yemen</option>
												<option value="219">Yugoslavia</option>
												<option value="220">Zambia</option>
												<option value="221">Zimbabwe</option>
										</select>
				&nbsp;  
				<input name="Submit" type="button" class="search_btn" onClick="return goserach()"/>
				 &nbsp;&nbsp;<a href="#"> Advance Search</a><br />

		</form>
</div>
</body>
</html>



<!-- END: Search Bar -->



<!-- START: Breadcrumb -->







<div class="breadcrumb">



		<ul>



				<li><a href="index">Home</a></li>



		</ul>



</div>



<!-- END: Breadcrumb -->



<div style="height:250px">



<div style="width:600px; height:250px; margin-left:9px; float:left; padding-top:12px">



	  <div class="module-box">



				<!-- logo -->



		<!-- print logo-->







		<!--main block-->



		<span class="module-t">&nbsp;</span>



			  <div class="module-holder">



			    <div class="module">



                  <div class="banner">



                    <div class="gallery-box" id="carusel">



                      <div class="controlbar">



                        <div class="middle"><a href="#" class="prev">prev</a>



                            <div id="slide-num"></div>



                          <a href="#" class="next">next</a></div>



                      </div>



                      <div class="gallery-wrapper ">

                
                <div class="gallery">

                  <ul>

                    
                    <li>

                      <div class="index-gh"><a href="http://www.bpimasterbatches.com" target="_parent"><img src="slider/images/1.png" border="0" alt="" /></a></div>

                    </li>

                    
                    <li>

                      <div class="index-gh"><a href="http://www.rajoo.com" target=""><img src="slider/images/2.png" border="0" alt="" /></a></div>

                    </li>

                    
                    <li>

                      <div class="index-gh"><a href="http://www.plast-world.com/contact_us.php" target="_blank"><img src="slider/images/6471519.jpg" border="0" alt="Visit Us at Mumbai PLASTIVISION 2011, INDIA" /></a></div>

                    </li>

                    
                    <li>

                      <div class="index-gh"><a href="http://www.plastic-world.in/features_list.php" target=""><img src="slider/images/04.gif" border="0" alt="" /></a></div>

                    </li>

                    
                    <li>

                      <div class="index-gh"><a href="http://www.plast-world.com/features_list_sponcer.php" target="_blank"><img src="slider/images/2979014.jpg" border="0" alt="Sponsor & Co- Sponsor Packages of Plastic World" /></a></div>

                    </li>

                    
                    <li>

                      <div class="index-gh"><a href="" target=""><img src="slider/images/6.png" border="0" alt="" /></a></div>

                    </li>

                    
                  </ul>

                </div>

              </div>



                    </div>



                  </div>



		        </div>



		      <div class="news-bar">



					<h2>Latest Alerts</h2>



					<div class="news-line">



						<div>



							<ul>



							<li><b>INDIA&acute;S Most Exclusive Plastic B2B Portal</b></li>



							<li><b>Register Your Company to Get More Clients</b></li>



							<li><b>More Clients means More Business</b></li>



							<li><b>Get Power of "Three P" : Plastic - Portal  Profit</b></li>



							<li><b>Grab The Best Opportunities NOW.</b></li>



							<li><b>Your Competitor Has Started, WHAT ABOUT YOU??</b></li>



							



							</ul>



						</div>



					</div>



				</div>



	    </div>



    </div>



</div>







          <div class="padd_02 fl">



			<!-- START: Buying Leads -->



						<div id="login_box">



				<h1>Login / Register</h1>



				<div class="white_box">  



                <form name="form3" method="post" action="homelogin.php">



				    <table width="100%" border="0" cellspacing="0" cellpadding="5">



                      <tr>



                        <td><b>User Name</b></td>



                        <td><input type="text" name="usern" class="length_01" /></td>



                      </tr>



                      <tr>



                        <td><b>Password</b></td>



                        <td><input type="password" name="passw" class="length_01" />



                            <input type="submit" name="Submit3" value="Submit" onclick="return valid()"/></td>



                      </tr>



                    </table>



				  <div class="gray_bg_01 padd_01">



					  <div class="fl more_link_03"><a href="#" onclick="MM_openBrWindow('forgot_password.php','forgotpassword','location=yes,status=yes,resizable=yes,width=370,height=300')">Forgot Password?</a></div>



					  <div class="fr more_link_03"><a href="joinnow.php"><b>New User Register Now</b></a></div>



					  <div class="clear"></div>



				  </div>



				  </form>



				<div class="fl"><a href="innermaster.php?page=pboff"><img src="images/post_buying_banner_02.gif" alt="" width="167" height="60" border="0" align="left" /></a></div>



				<div class="fr"><a href="innermaster.php?page=sboff"><img src="images/post_selling_banner_02.gif" alt="" width="167" height="60" border="0" /></a></div>



				<div class="clear"></div>



			  </div>



			</div>

			

			
			<!-- END: Buying Leads -->



		  </div>



          



			<div class="clear"></div>



				</div>		



</div>



</div>







<!-- END: Header Graphic -->







<!-- START: Content Part -->



<div class="lsize">



		<div id="content_part">



				<!-- START: Hot Deals -->



				<div class="col_01">



						<div class="box_05">



								<div class="fl padd_03">



										<h3>Browse by</h3>



								</div>



								<div class="fr">



										<div id="pettabs" class="indentmenu">



												<ul>



														<li class="tab_menu_btn"><a href="#" rel="dog1" class="selected"><b>Category</b></a></li>



														<li class="tab_menu_btn"><a href="#" rel="dog2"><b>Company</b></a></li>



														<li class="tab_menu_btn"><a href="#" rel="dog3"><b>Product</b></a></li>



												</ul>



												<div class="clear"></div>



										</div>



								</div>



								<div class="clear"></div>



								<!-- START: Category Content -->



								<div class="box_02">



										<!-- START: Category Tab -->



										<div id="dog1" class="tabcontent">



												<ul class="list_02">



														


														<li>



																<div class="col_50p fl"><b><a href="Virgin-Plastic-Raw-Material">Virgin Plastic Raw Material..</a></b><br />



																		


																		<a href="Virgin-Plastic-Raw-Material-Acetal">



																		Acetal..


																		</a><br />



																		


																		<a href="Virgin-Plastic-Raw-Material-Acrylic-PMMA">



																		Acrylic (PMMA)..


																		</a><br />



																		


																		<a href="Virgin-Plastic-Raw-Material-Allyl">



																		Allyl..


																		</a><br />



																		


																</div>



																


																<div class="col_50p fr"><b><a href="Plastic-Processing-Equipment">



																		Plastic Processing Equipment..


																		</a></b><br />



																		


																		<a href="Plastic-Processing-Equipment-Blow-Moulding-Machinery">



																		Blow Moulding Machinery..


																		</a><br />



																		


																		<a href="Plastic-Processing-Equipment-Calendering-Machinery">



																		Calendering Machinery..


																		</a><br />



																		


																		<a href="Plastic-Processing-Equipment-Casting-Machine">



																		Casting Machine..


																		</a><br />



																		


																</div>



																<div class="clear"></div>



														</li>



														


														<li>



																<div class="col_50p fl"><b><a href="Finished-&-Semi-Finished-Products">Finished & Semi Finished Produ..</a></b><br />



																		


																		<a href="Finished-&-Semi-Finished-Products-Aerospace-Industry-Parts">



																		Aerospace Industry Parts..


																		</a><br />



																		


																		<a href="Finished-&-Semi-Finished-Products-Agricultural-and-Horticultural-Products">



																		Agricultural and Horticultural..


																		</a><br />



																		


																		<a href="Finished-&-Semi-Finished-Products-Automotive-Parts---Plastic">



																		Automotive Parts - Plastic..


																		</a><br />



																		


																</div>



																


																<div class="col_50p fr"><b><a href="Plastic-Printing-Equipment">



																		Plastic Printing Equipment..


																		</a></b><br />



																		


																		<a href="Plastic-Printing-Equipment-3D-Transfer-Printing">



																		3D Transfer Printing..


																		</a><br />



																		


																		<a href="Plastic-Printing-Equipment-Central-Impression-CI-Flexographic-Printing-Press">



																		Central Impression CI Flexogra..


																		</a><br />



																		


																		<a href="Plastic-Printing-Equipment-Cubic-Printing-Machine">



																		Cubic Printing Machine ..


																		</a><br />



																		


																</div>



																<div class="clear"></div>



														</li>



														


														<li>



																<div class="col_50p fl"><b><a href="Chemicals-&-Additives-for-Plastics">Chemicals & Additives for Plas..</a></b><br />



																		


																		<a href="Chemicals-&-Additives-for-Plastics-Purging-Compound">



																		Purging Compound..


																		</a><br />



																		


																		<a href="Chemicals-&-Additives-for-Plastics-Property-Modifier-Masterbatch-and-Additives">



																		Property Modifier Masterbatch ..


																		</a><br />



																		


																		<a href="Chemicals-&-Additives-for-Plastics-Processing-Aids">



																		Processing Aids..


																		</a><br />



																		


																</div>



																


																<div class="col_50p fr"><b><a href="Moulds-and-Dies">



																		Moulds and Dies..


																		</a></b><br />



																		


																		<a href="Moulds-and-Dies-Blow-Moulding-Dies">



																		Blow Moulding Dies..


																		</a><br />



																		


																		<a href="Moulds-and-Dies-Casting-Dies">



																		Casting Dies..


																		</a><br />



																		


																		<a href="Moulds-and-Dies-Compression-Moulding-Dies">



																		Compression Moulding Dies..


																		</a><br />



																		


																</div>



																<div class="clear"></div>



														</li>



														


														<li>



																<div class="col_50p fl"><b><a href="Auxiliary-Plastic-Equipment">Auxiliary Plastic Equipment..</a></b><br />



																		


																		<a href="Auxiliary-Plastic-Equipment-Cutter-and-Socketing-Machine">



																		Cutter and Socketing Machine..


																		</a><br />



																		


																		<a href="Auxiliary-Plastic-Equipment-Agglomerator">



																		Agglomerator..


																		</a><br />



																		


																		<a href="Auxiliary-Plastic-Equipment-Blenders">



																		Blenders..


																		</a><br />



																		


																</div>



																


																<div class="col_50p fr"><b><a href="Spare-Parts-And-Components">



																		Spare Parts And Components..


																		</a></b><br />



																		


																		<a href="Spare-Parts-And-Components-Air-Expansion-Shaft">



																		Air Expansion Shaft..


																		</a><br />



																		


																		<a href="Spare-Parts-And-Components-Barrel-Blowers">



																		Barrel Blowers..


																		</a><br />



																		


																		<a href="Spare-Parts-And-Components-Barrels">



																		Barrels..


																		</a><br />



																		


																</div>



																<div class="clear"></div>



														</li>



														


														<li class="more_link"><a href="allcategories">View More Categories</a></li>



												</ul>



										</div>



										<!-- END: Category Tab -->



										<!-- START: Company Tab -->



										<div id="dog2" class="tabcontent" align="center">



												<div class="col_33p fl">



														


														<ul class="list_09">



																


		<li style="height:98px;vertical-align:top;">

        

        <a href="company/KraKer Group-4798"><img src="uploadedimages/companyfair/1134115.jpg" alt=" " width="105" height="75" border="2" /><br /><b>KraKer Group</b><br /></a>

        

        </li>



																


		<li style="height:98px;vertical-align:top;">

        

        <a href="company/agrmech international-4797"><img src="uploadedimages/companyfair/blank.gif" alt=" " width="105" height="75" border="2" />  <br /><b>agrmech interna</b><br /></a>

        

        </li>



																


		<li style="height:98px;vertical-align:top;">

        

        <a href="company/Dugar Polymers Limited-4796"><img src="uploadedimages/companyfair/6582324.gif" alt=" " width="105" height="75" border="2" /><br /><b>Dugar Polymers </b><br /></a>

        

        </li>



																


														</ul>



												</div>



												<div class="col_33p fl">



														<ul class="list_09">



																


			<li style="height:98px;vertical-align:top;">



																



			<a href="company/Engineering Solutions and Services-4795"><img src="uploadedimages/companyfair/4126279.png" alt=" " width="105" height="75" border="2" /><br /><b>Engineering Sol</b><br /></a>

            

            

            

            </li>



																


			<li style="height:98px;vertical-align:top;">



																



			<a href="company/SHRAMSHRI INSTRUMENTS PVT LTD-4792"><img src="uploadedimages/companyfair/blank.gif" alt=" " width="105" height="75" border="2" />  <br /><b>SHRAMSHRI INSTR</b><br /></a>

            

            

            

            </li>



																


			<li style="height:98px;vertical-align:top;">



																



			<a href="company/Aarti Plastic Industries-4791"><img src="uploadedimages/companyfair/blank.gif" alt=" " width="105" height="75" border="2" />  <br /><b>Aarti Plastic I</b><br /></a>

            

            

            

            </li>



																


														</ul>



												</div>



												<div class="col_33p fl">



														<ul class="list_09">



																			

			
			
			

<li style="height:98px;vertical-align:top;"><a href="company/Nisan Plast-4790"><img src="uploadedimages/companyfair/blank.gif" alt=" " width="105" height="75" border="2" />  <br />

			


																		<b>Nisan Plast</b><br />



																		</a></li>



																			

			
			
			

<li style="height:98px;vertical-align:top;"><a href="company/Sonali Polymers Private Limited-4789"><img src="uploadedimages/companyfair/blank.gif" alt=" " width="105" height="75" border="2" />  <br />

			


																		<b>Sonali Polymers</b><br />



																		</a></li>



																			

			
			
			

<li style="height:98px;vertical-align:top;"><a href="company/Alkon Plastics-4681"><img src="uploadedimages/companyfair/blank.gif" alt=" " width="105" height="75" border="2" />  <br />

			


																		<b>Alkon Plastics</b><br />



																		</a></li>



																


														</ul>



												</div>



												<div class="clear"></div>



												<div class="padd_03 more_link"><a href="view_all.php?view=company">View More Company</a></div>



										</div>



										<!-- END: Company Tab -->



										<!-- START: Products Tab -->



										<div id="dog3" class="tabcontent" align="center">



												<div class="col_33p fl">



														<ul class="list_09">



																
<li style="height:98px;vertical-align:top;"><a href = "company/Ningbo Hystan Plastic Machinery Manufacture Co.-4480-products-Injection Moulding Machine-15521"><img src="uploadedimages/products/6509689.jpg" alt=" " width="75" height="75" border="1" /><br />

																		<b>Injection Moulding M</b><br />



																		</a></li>



																
<li style="height:98px;vertical-align:top;"><a href = "company/ZYtime International Limited-4464-products-Plastic Lounge Chair-15501"><img src="uploadedimages/products/4280802.jpg" alt=" " width="75" height="75" border="1" /><br />

																		<b>Plastic Lounge Chair</b><br />



																		</a></li>



																
<li style="height:98px;vertical-align:top;"><a href = "company/ROYAL EXIM-4443-products-HDPE ROPE-15466"><img src="uploadedimages/products/8506447.jpg" alt=" " width="75" height="75" border="1" /><br />

																		<b>HDPE ROPE</b><br />



																		</a></li>



																


														</ul>



												</div>



												<div class="col_33p fl">



														<ul class="list_09">



																
<li style="height:98px;vertical-align:top;"><a href = "company/Labh Group of Companies-4437-products-Semi Automatic Packing Machines-15455"><img src="uploadedimages/products/4562517.jpg" alt=" " width="75" height="75" border="1" /><br />


																		<b>Semi Automatic Packi</b><br />



																		</a></li>



																
<li style="height:98px;vertical-align:top;"><a href = "company/Labh Group of Companies-4437-products-Bottle Filling, Capping, Labeling Machine-15454"><img src="uploadedimages/products/54460.jpg" alt=" " width="75" height="75" border="1" /><br />


																		<b>Bottle Filling, Capp</b><br />



																		</a></li>



																
<li style="height:98px;vertical-align:top;"><a href = "company/Labh Group of Companies-4437-products-Horizontal Form Fill Machine-15453"><img src="uploadedimages/products/2404647.jpg" alt=" " width="75" height="75" border="1" /><br />


																		<b>Horizontal Form Fill</b><br />



																		</a></li>



																


														</ul>



												</div>



												<div class="col_33p fl">



														<ul class="list_09">



																
            
<li style="height:98px;vertical-align:top;"><a href = "company/Labh Group of Companies-4437-products-Vertical Form Fill Machine-15452"><img src="uploadedimages/products/6476831.jpg" alt=" " width="75" height="75" border="1" /><br />

																		<b>Vertical Form Fill M</b><br />



																		</a></li>



																
            
<li style="height:98px;vertical-align:top;"><a href = "company/Dharam Engineering Works-4411-products-LDPE Film Machine-15403"><img src="uploadedimages/products/9552995.jpg" alt=" " width="75" height="75" border="1" /><br />

																		<b>LDPE Film Machine</b><br />



																		</a></li>



																
            
<li style="height:98px;vertical-align:top;"><a href = "company/Dharam Engineering Works-4411-products-HDPE Pipe Machine-15402"><img src="uploadedimages/products/907279.jpg" alt=" " width="75" height="75" border="1" /><br />

																		<b>HDPE Pipe Machine</b><br />



																		</a></li>



																


														</ul>



												</div>



												<div class="clear"></div>



												<div class="padd_03 more_link"><a href="view_all.php?view=product">View More Product</a></div>



										</div>



										<!-- END: Products Tab -->



										<script type="text/javascript">



		var mypets=new ddtabcontent("pettabs")



		mypets.setpersist(true)



		mypets.setselectedClassTarget("link")



		mypets.init(2000)



		</script>



										<div class="clear"></div>



								</div>



								<!-- End: Category Content -->



						</div>



				</div>



				<!-- END: Hot Deals -->



				<div class="col_03">



						<!-- START: Buying Offers -->



						<div class="box_05">



								<div class="fl padd_03">



										<h3>Latest</h3>



								</div>



								<div class="fr">



										<div id="latest_offer" class="indentmenu">



												<ul>



														<li class="tab_menu_btn"><a href="#" rel="offer1"><b>Buy Offer</b></a></li>



														<li class="tab_menu_btn"><a href="#" rel="offer2" class="selected"><b>Sell Offer</b></a></li>



												</ul>



												<div class="clear"></div>



										</div>



								</div>



								<div class="clear"></div>



								<!-- START: Category Content -->



								<div class="box_02">



										<!-- START: Category Tab -->



										<div id="offer1" class="tabcontent">



												<ul class="list_03">



														


														<li><a href = "company/Yangzhou Macstar Machinery I/E Co., Ltd. -617-Buyoffer-V-type plastic bag-1781"><img src="images/Flags/china.gif" alt="" class="marg_r01" width="16" height="14" border="0"/>



																V-type plastic bag


																</a></li>



														


														<li class="odd_bg"><a href = "company/HK Printing Inc.-614-Buyoffer-Purchasing Agent india plastic bags-1779"><img src="images/Flags/usa_flag.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Purchasing Agent india plastic..


																</a></li>



														


														<li><a href = "company/international est for supplies-611-Buyoffer-PLASTIC BAGS-1778"><img src="images/Flags/jordan.gif" alt="" class="marg_r01" width="16" height="14" border="0"/>



																PLASTIC BAGS


																</a></li>



														


														<li class="odd_bg"><a href = "company/Samudera Indah Medical Supplies -381-Buyoffer-Laboratory Equipments-1775"><img src="images/Flags/malaysia.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Laboratory Equipments


																</a></li>



														


														<li><a href = "company/Samudera Indah Medical Supplies -381-Buyoffer-Laboratory Equipments Wanted-1774"><img src="images/Flags/malaysia.gif" alt="" class="marg_r01" width="16" height="14" border="0"/>



																Laboratory Equipments Wanted


																</a></li>



														


														<li class="odd_bg"><a href = "company/Bombal Plastic-380-Buyoffer-Injection Moulding Machine-1773"><img src="images/Flags/pakistan.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Injection Moulding Machine


																</a></li>



														


														<li><a href = "company/Maniar Injectoplast Pvt. Ltd.,-379-Buyoffer-Used Injection Moulding Machines-1772"><img src="images/Flags/india.gif" alt="" class="marg_r01" width="16" height="14" border="0"/>



																Used Injection Moulding Machines


																</a></li>



														


														<li class="odd_bg"><a href = "company/Mechatronic Machinery&Tools( India)-378-Buyoffer-Used Plastic Injection Moulding Machine-1771"><img src="images/Flags/india.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Used Plastic Injection Moulding..


																</a></li>



														


														<li><a href = "company/Akhlaq trading corporation-377-Buyoffer-Used Injection Molding Machines, Used Moulds Of Plastic Goods And Recycle Plastic Materials-1770"><img src="images/Flags/pakistan.gif" alt="" class="marg_r01" width="16" height="14" border="0"/>



																Used Injection Molding Machines,..


																</a></li>



														


														<li class="odd_bg"><a href = "company/Chevon International (S) Pte Ltd-375-Buyoffer-Plastic Plate extrusion machine-1768"><img src="images/Flags/singapore.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Plastic Plate extrusion machine


																</a></li>



														


														<li><a href = "company/Paramount Vinyl Products Corporation-373-Buyoffer-Extrusion Machine-1766"><img src="images/Flags/philippines.gif" alt="" class="marg_r01" width="16" height="14" border="0"/>



																Extrusion Machine


																</a></li>



														


														<li class="more_link"><a href="view_all.php?view=buy">View All Buy Offers</a></li>



												</ul>



										</div>



										<!-- END: Category Tab -->



										<!-- START: Company Tab -->



										<div id="offer2" class="tabcontent">



												<ul class="list_03">



														


														<li><a href = "company/Ningbo Hystan Plastic Machinery Manufacture Co.-4480-Selloffer-Injection Moulding Machine-13821"><img src="images/Flags/china.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Injection Moulding Machine


																</a></li>



														


														<li class="odd_bg"><a href = "company/ZYtime International Limited-4464-Selloffer-Plastic Lounge Chair-13801"><img src="images/Flags/china.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Plastic Lounge Chair


																</a></li>



														


														<li><a href = "company/ROYAL EXIM-4443-Selloffer-HDPE ROPE-13765"><img src="images/Flags/india.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																HDPE ROPE


																</a></li>



														


														<li class="odd_bg"><a href = "company/Labh Group of Companies-4437-Selloffer-Semi Automatic Packing Machines-13754"><img src="images/Flags/india.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Semi Automatic Packing Machines


																</a></li>



														


														<li><a href = "company/Labh Group of Companies-4437-Selloffer-Bottle Filling, Capping, Labeling Machine-13753"><img src="images/Flags/india.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Bottle Filling, Capping,..


																</a></li>



														


														<li class="odd_bg"><a href = "company/Labh Group of Companies-4437-Selloffer-Horizontal Form Fill Machine-13752"><img src="images/Flags/india.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Horizontal Form Fill Machine


																</a></li>



														


														<li><a href = "company/Labh Group of Companies-4437-Selloffer-Vertical Form Fill Machine-13751"><img src="images/Flags/india.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Vertical Form Fill Machine


																</a></li>



														


														<li class="odd_bg"><a href = "company/Dharam Engineering Works-4411-Selloffer-LDPE Film Machine-13703"><img src="images/Flags/india.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																LDPE Film Machine


																</a></li>



														


														<li><a href = "company/Dharam Engineering Works-4411-Selloffer-HDPE Pipe Machine-13702"><img src="images/Flags/india.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																HDPE Pipe Machine


																</a></li>



														


														<li class="odd_bg"><a href = "company/Dharam Engineering Works-4411-Selloffer-Mixture Machine-13701"><img src="images/Flags/india.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Mixture Machine


																</a></li>



														


														<li><a href = "company/Dharam Engineering Works-4411-Selloffer-Agglomerator-13700"><img src="images/Flags/india.gif" alt="" width="16" height="14" border="0" class="marg_r01" />



																Agglomerator


																</a></li>



														


														<li class="more_link"><a href="view_all.php?view=sell">View All Sell Offers</a></li>



												</ul>



										</div>



										<!-- END: Company Tab -->



										<script type="text/javascript">



		var mypets=new ddtabcontent("latest_offer")



		mypets.setpersist(true)



		mypets.setselectedClassTarget("link")



		mypets.init(2000)



		</script>



										<div class="clear"></div>



								</div>



								<!-- End: Category Content -->



						</div>



						<!-- END: Buying Offers -->



				</div>



				<!-- START: Hot Deals -->



				<div class="col_08">



						<div class="box_05">



								<h1><a href="#">Hot Deals</a></h1>



																<div class="box_02">



				






										<ul class="list_09">



												<li><img src="uploadedimages/products/6509689.jpg" alt="" width="100" height="100" border="0" /><br />														<div style="text-align:center;overflow:hidden;width:100px;"><a href="company/product_subpage.php?id=4480&pid=15521">Injection Moulding Machine</a></div></li>



												






										<ul class="list_09">



												<li><img src="uploadedimages/products/4280802.jpg" alt="" width="100" height="100" border="0" /><br />														<div style="text-align:center;overflow:hidden;width:100px;"><a href="company/product_subpage.php?id=4464&pid=15501">Plastic Lounge Chair</a></div></li>



												


										</ul>



										<div class="more_link padd_03"><a href="hot_deals.php">View More Deals</a></div>



								</div>



						</div>



				</div>



				<!-- END: Hot Deals -->



				<div class="clear"></div>



				<!-- START: SQUARE ADV -->



				<div>



				<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Untitled Document</title>
<link rel="stylesheet" href="css/new_style_changed.css" />
</head>

<body>
<div>
				
<div class="col_041">
           <a href="http://www.plast-world.com/joinnow.php" target="_blank"><img src="uploadedimages/banner/1908629.jpg" alt="Register your Company for Free" width="227" height="160" border="0" title="Register your Company for Free"  /></a>

		   

</div>

<div class="col_041">
           <a href=" http://www.plast-world.com/joinnow.php" target="_blank"><img src="uploadedimages/banner/169141.jpg" alt="Register Your Company for Absolutely Free" width="227" height="160" border="0" title="Register Your Company for Absolutely Free"  /></a>

		   

</div>

<div class="col_041">
           <a href="http://plast-world.com/contact_us.php" target="_blank"><img src="uploadedimages/banner/475726.gif" alt="B2B Classified Vol -2 :: Distribution in Arab Plast & Plastivision 2011" width="472" height="160" border="0" title="B2B Classified Vol -2 :: Distribution in Arab Plast & Plastivision 2011"  /></a>

		   

</div>
</div>
</body>
</html>



				</div>



				<div class="clear"></div>



				<!-- END: SQUARE ADV -->



				<!-- START: Manufacturar | Exporters | Other -->



				<div class="col_01">



						<div class="box_05">



								<div class="fr">



										<div id="company_listby" class="indentmenu">



												<ul>



														<li class="tab_menu_btn"><a href="#" rel="manufacturar" class="selected"><b>Exporters</b></a></li>



														<li class="tab_menu_btn"><a href="#" rel="exporters"><b>Importer</b></a></li>



														<li class="tab_menu_btn"><a href="#" rel="other"><b>Others</b></a></li>



												</ul>



												<div class="clear"></div>



										</div>



								</div>



								<div class="clear"></div>



								<div class="box_02">



										<!-- START: Exporters Tab -->



										<div id="manufacturar" class="tabcontent">



												<ul class="list_03">



														


														<li><a href="company/Shanghai LangLe Manufacturing Machinery Co.,Ltd -4486">



																


																<img src="images/Flags/china.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>Shanghai LangLe Manufacturing Machinery Co.,Ltd </b></a><br /><span style="margin-left:29px;">Our company is a main manufacturer of vertical type plastic ..</span></li>



														


														<li class="odd_bg"><a href="company/Ningbo Haiming Plastics Machinery Co., Ltd.-4487">



																


																<img src="images/Flags/china.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Ningbo Haiming Plastics Machinery Co., Ltd.


																</b> </a><br /><span style="padding-left:29px;">Ningbo Haiming Plastic Machinery Co., Ltd. is one of the lea..</span></li>



														


														<li><a href="company/Zhejiang ZIQIANG Machinery Co., LTD.-4488">



																


																<img src="images/Flags/china.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>Zhejiang ZIQIANG Machinery Co., LTD.</b></a><br /><span style="margin-left:29px;">Established in 1989, Zhejiang East Zhouqiang Plastic & Mould..</span></li>



														


														<li class="odd_bg"><a href="company/Ningbo Haiyong Mingda Plastics Machinery Co., Ltd.-4490">



																


																<img src="images/Flags/china.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Ningbo Haiyong Mingda Plastics Machinery Co., Ltd.


																</b> </a><br /><span style="padding-left:29px;">Ningbo Haiyong Mingda Plastics Machinery Co., Ltd. mainly sp..</span></li>



														


														<li><a href="company/Hangzhou Tayu Machinery Co., Ltd.-4491">



																


																<img src="images/Flags/china.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>Hangzhou Tayu Machinery Co., Ltd.</b></a><br /><span style="margin-left:29px;">TAYU Machinery Co.,Ltd is one of the most professional verti..</span></li>



														


														<li class="odd_bg"><a href="company/ROYAL EXIM-4443">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																ROYAL EXIM


																</b> </a><br /><span style="padding-left:29px;">Royal Exim A sense of ethical business conduct has been the ..</span></li>



														


														<li><a href="company/FEROTECH-4063">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>FEROTECH</b></a><br /><span style="margin-left:29px;">We are pleased to introduce ourselves that we are one of the..</span></li>



														


														<li class="odd_bg"><a href="company/Flockwell Corporation-4019">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Flockwell Corporation


																</b> </a><br /><span style="padding-left:29px;">We, Flockwell Corporation, are a renowned manufacturer and s..</span></li>



														


														<li class="more_link"><a href="view_all.php?view=company&viewwhat=manufacturer">View all Exporters</a></li>



												</ul>



										</div>



										<!-- End: Exporters Tab -->



										<!-- START: Importer Tab -->



										<div id="exporters" class="tabcontent">



												<ul class="list_03">



														


														<li><a href="company/Packmach Systems-3557">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>Packmach Systems</b></a><br /><span style="padding-left:29px;"> We provide customized packaging machinery for distinct packa..</span></li>



														


														<li class="odd_bg"><a href="company/Arem Insulation Technologies-3507">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Arem Insulation Technologies
																</b></a><br /> <span style="padding-left:29px;">We would like to introduce ourselves as leading importers an..</span></li>



														


														<li><a href="company/Bhanwarlal Jhanwar & Sons-3365">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>Bhanwarlal Jhanwar & Sons</b></a><br /><span style="padding-left:29px;"> Since 25 years of inception, Bhanwarlal Jhanwar & Sons is on..</span></li>



														


														<li class="odd_bg"><a href="company/Pawan Chemicals-3325">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Pawan Chemicals
																</b></a><br /> <span style="padding-left:29px;">Established in the year 1985, we, Pawan Chemicals, are one o..</span></li>



														


														<li><a href="company/Inferno Pactec India Private Limited-3339">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>Inferno Pactec India Private Limited</b></a><br /><span style="padding-left:29px;"> Established in the year 2009, Inferno Pactec India Private L..</span></li>



														


														<li class="odd_bg"><a href="company/Singhla And Company-3111">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Singhla And Company
																</b></a><br /> <span style="padding-left:29px;">Incepted in the year 2001, we Singhla And Co., are proud to ..</span></li>



														


														<li><a href="company/Futura Door Products Pvt. Ltd.-2885">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>Futura Door Products Pvt. Ltd.</b></a><br /><span style="padding-left:29px;"> Established in the year 2000, Futura Door Products Pvt.Ltd. ..</span></li>



														


														<li class="odd_bg"><a href="company/Anoopam India Private Limited-2610">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Anoopam India Private Limited
																</b></a><br /> <span style="padding-left:29px;">One of the leading importers and distributors of speciality ..</span></li>



														
														<li class="more_link"><a href="view_all.php?view=company&viewwhat=importer">View all Importers</a></li>

												</ul>



								  </div>



						    <!-- END: Importer Tab -->



										<!-- START: Other Tab -->



										<div id="other" class="tabcontent">



												<ul class="list_03">



														


														<li><a href="company/ROYAL EXIM-4443">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>ROYAL EXIM</b></a><br /> <span style="padding-left:29px;">Royal Exim A sense of ethical business conduct has been the ..</span></li>



														


														<li class="odd_bg"><a href="company/Flockwell Corporation-4019">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Flockwell Corporation


																</b></a> <br /><span style="padding-left:29px;">We, Flockwell Corporation, are a renowned manufacturer and s..</span></li>



														


														<li><a href="company/K K Chempro India Pvt Ltd-3988">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>K K Chempro India Pvt Ltd</b></a><br /> <span style="padding-left:29px;"> KK Chempro (India) Pvt. Ltd.[Formerly known as KK Chemical ..</span></li>



														


														<li class="odd_bg"><a href="company/Chirag Techn-3865">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Chirag Techn


																</b></a> <br /><span style="padding-left:29px;">We are the authorized distributors & stockiest of all kinds ..</span></li>



														


														<li><a href="company/Cheran Tarpaulins-3810">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>Cheran Tarpaulins</b></a><br /> <span style="padding-left:29px;">We, Cheran Tarpaulins, are one of the eminent distributors a..</span></li>



														


														<li class="odd_bg"><a href="company/Shree Ambika Pet-3758">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Shree Ambika Pet


																</b></a> <br /><span style="padding-left:29px;">Manufacturer and trader of Pet bottles, Pet Cosmetic bottles..</span></li>



														


														<li><a href="company/Vardhman Plastics-3732">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>Vardhman Plastics</b></a><br /> <span style="padding-left:29px;">Incepted in the year 1983, Vardhman Plastics has acquired wi..</span></li>



														


														<li class="odd_bg"><a href="company/Kadam Nurssery-3691">



																


																<img src="images/Flags/india.gif" alt="" class="marg_r01" border="0" width="16" height="14" />



																


																<b>



																Kadam Nurssery


																</b></a> <br /><span style="padding-left:29px;">Located in Pune, Maharashtra, Kadam Nurssery is a well known..</span></li>



														


														<li class="more_link"><a href="view_all.php?view=company&viewwhat=others">View all Other</a></li>



												</ul>



										</div>



										<!-- END: Other Tab -->



										<script type="text/javascript">



			var mypets=new ddtabcontent("company_listby")



			mypets.setpersist(true)



			mypets.setselectedClassTarget("link")



			mypets.init(2000)



			</script>



										<div class="clear"></div>



								</div>



						</div>



				</div>



				<!-- END: Manufacturar | Exporters | Other -->



				<!-- START: News -->



				<div class="col_04">



						<div class="box_05">



								<h1>News</h1>



								<div class="box_02">



										<ul class="list_02">

										
						<li><a href="news_detail.php?id=1568"><b class="font_blue">09-February-2011</b><br />



			    		<b>Tips and Techniques: How MedPlast Became a Multi-Shot Specialist</b> <p>It all started in his mother&rsquo;s one-car garage. Robert Piccoli, then a j...</a></li>

						

						

						

			
						<li><a href="news_detail.php?id=1567"><b class="font_blue">09-February-2011</b><br />



			    		<b>Europe to tighten rules on e-waste</b> <p>MEPs proposed new targets yesterday (February 3) for collecting, recycling an...</a></li>

						

						

						

			
						<li><a href="news_detail.php?id=1566"><b class="font_blue">09-February-2011</b><br />



			    		<b>Plastics firm Re Pet confident of meeting targets</b> <p>A NEWLY launched plastics manufacturer has secured &pound;1.2m of investment ...</a></li>

						

						

						

			


												



		</ul>



										<div class="more_link padd_03"><a href="news_list.php">More News</a></div>

								</div>



						</div>



				</div>



				<!-- END: News -->



				<!-- START: Membership Plans -->



				<div class="col_04">



						<div class="box_05">



								<h1>Membership Plans</h1>



								<div class="box_02">



										<table width="100%" border="0" cellspacing="0" cellpadding="4">



												<tr>



														<td align="center" class="border_b01"><a href="features_list_platinum.php"><img src="images/platinum_member_logo.gif" alt="" width="48" height="64" border="0" /></a></td>



														<td align="center" class="border_lb01"><a href="features_list_gold.php"><img src="images/golden_member_logo.gif" alt="" width="48" height="64" border="0" /></a></td>



												</tr>



												<tr>



														<td align="center"><a href="features_list_silver.php"><img src="images/silver_member_logo.gif" alt="" width="48" height="64" border="0" /></a></td>



														<td align="center" class="border_l01"><a href="trust_shield.php"><img src="images/trust_shield_logo.gif" alt="" width="50" height="64" border="0" /></a></td>



												</tr>



										</table>



										<div class="more_link padd_03"><a href="joinnow.php">Free Registration Click Here</a></div>



								</div>



						</div>



				</div>



				<!-- END: Membership Plans -->



				<!-- START: Premium Members -->



				<div class="col_04">



						<div class="box_05">



								<h1>Premium Members</h1>



								<div class="box_02">









		


										<ul class="list_05">



																




												<li class="arrow_01"><a href="sponsorscompany/index.php?pid=1911&id=1918" target="_blank">Rajoo Engineers Limited</a></li>



												




												<li class="arrow_01"><a href="cosponsorscompany/index.php?pid=1671&id=1678" target="_blank">Hiramrut Engergies Pvt. Ltd.</a></li>



												




												<li class="arrow_01"><a href="cosponsorscompany/index.php?pid=703&id=710" target="_blank">Deep Plast Industries </a></li>



												




												<li class="arrow_01"><a href="sponsorscompany/index.php?pid=701&id=708" target="_blank">Bhagyoday Plastic Industries</a></li>



												
												<!--<li class="link_01"><a href="#">List Premium Members here</a></li>-->

												

												



										</ul>



								</div>



						</div>



				</div>



				<!-- END: Premium Members -->



				<div class="clear"></div>



				<!-- START: HORIZANTAL ADV -->



				<div>



				<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Untitled Document</title>
</head>

<body>
<div>

<div class="col_041">


<a href="http://www.plast-world.com/tradeshow_form.php?val=1" target="_blank" ><img src="uploadedimages/banner/8266838.gif" title="Promote Your Trade Event & Get Maximum Global Exposure - Add Your Trade Show" alt="Promote Your Trade Event & Get Maximum Global Exposure - Add Your Trade Show" width="475" height="100" border="0"  /></a>


</div>


<div class="col_041">


<a href="http://plast-world.com/contact_us.php" target="_blank" ><img src="uploadedimages/banner/7055047.gif" title="Bangla Plast 2011" alt="Bangla Plast 2011" width="475" height="100" border="0"  /></a>


</div>

</div>
</body>
</html>
 



				</div>



				<div class="clear"></div>



				<!-- END: HORIZANTAL ADV -->



				<!-- START: Featured Companies -->



			<div class="col_01">



				<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Untitled Document</title>
</head>

<body>
<div class="box_05">
	<h1>Co-Sponsors</h1>
	<div class="box_02">
	<table width="100%" border="0" cellspacing="10" cellpadding="0">
		<tr>
			    <td>	      <a href="http://www.deepplast.com" target="_blank"><img src="uploadedimages/banner/4965783.gif" alt="Deep Masterbatches" width="136" height="93" title="Deep Masterbatches" /></a>         
		</td>
	  
	  
	  
	    <td>	      <a href="http://www.oceanextrusions.com/" target="_blank"><img src="uploadedimages/banner/2232776.jpg" alt="Ocean Extrusions : Beyond The Imagination" width="136" height="93" title="Ocean Extrusions : Beyond The Imagination" /></a>         
		</td>
	  
	  
	  
	    <td>	      <a href="http://www.sunray.co.in" target="_blank"><img src="uploadedimages/banner/6815195.gif" alt="SunRay - A Division of Solar Products" width="136" height="93" title="SunRay - A Division of Solar Products" /></a>         
		</td>
	  
	  
	  
					
		</tr>
		<tr>
					 <td>	      <a href="http://www.plast-world.com/features_list_co_sponsor.php" target="_blank"><img src="uploadedimages/banner/1973423.gif" alt="B2B Plastic Portal India" width="136" height="93"  title="B2B Plastic Portal India"/></a>         
		</td>
					
			 <td>	      <a href="http://www.plast-world.com/features_list_co_sponsor.php" target="_blank"><img src="uploadedimages/banner/9507024.gif" alt="plastic" width="136" height="93"  title="plastic"/></a>         
		</td>
					
			 <td>	      <a href="http://www.plast-world.com/features_list_co_sponsor.php" target="_blank"><img src="uploadedimages/banner/87463.gif" alt="Co-Sponsor Package - Plastic Portal India" width="136" height="93"  title="Co-Sponsor Package - Plastic Portal India"/></a>         
		</td>
					
		</tr>
		</table>
		</div>
			</div>
</body>
</html>
		



				</div>



				<!-- END: Featured Companies -->



				<!-- START: Featured Fairs -->



				<div class="col_01">



						<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Untitled Document</title></head>

<body>
<div class="box_05">
	<h1>Featured Fairs</h1>
		<div class="box_02">
			<ul class="list_01">
								<li><a href="trade_fair_detail.php?id=173"><img src="uploadedimages/tradefair/9617614.gif" alt="" width="70" height="42" border="0" align="left" class="marg_r01" /><strong>Indoplas</strong><br />
			 <b>Date :</b> 30-03-2011 To 02-04-2011<br />
						<b>Venue :</b> Jakarta International Expo, Indonesia</li></a>
    								<li><a href="trade_fair_detail.php?id=140"><img src="uploadedimages/tradefair/669489.gif" alt="" width="70" height="42" border="0" align="left" class="marg_r01" /><strong>Bangla Plast 2011</strong><br />
			 <b>Date :</b> 20-04-2011 To 24-04-2011<br />
						<b>Venue :</b> Bangabandhu International Conference Centre, Dhaka, Bangladesh</li></a>
    								<li><a href="trade_fair_detail.php?id=163"><img src="uploadedimages/tradefair/5043736.gif" alt="" width="70" height="42" border="0" align="left" class="marg_r01" /><strong>PU TECH 2011</strong><br />
			 <b>Date :</b> 08-03-2011 To 11-03-2011<br />
						<b>Venue :</b> India Expo Centre, Greater Noida, New Delhi, India</li></a>
    											</ul>
							</div>
						</div>
</body>
</html>



						



						



						<div class="clear"></div>



				</div>



				<!-- END: Featured Fairs -->



				<div class="clear"></div>



				<!-- Start: Sponsor -->



				<div>



				<div id="sponsor">
<h3>Sponsor</h3>
<div class="sponsor_bg">
	<table width="100%" border="0" cellspacing="0" cellpadding="0">
		
		<tr>
             
			  <!--  for first banner	-->	
		     
			 <td height="87" class="pipe padd_01">
			 		    
			 
			 	      <a href="http://www.bpimasterbatches.com" target="_blank"><img src="uploadedimages/banner/8832160.gif" alt="Bhagyoday Plastic Industries" title="Bhagyoday Plastic Industries" width="64" height="54" /></a>                       
					 
            
					  
             </td>
		      
			  <!--  end first banner	-->	
			 
			 <!-- for second banner	-->
			 
			 <td class="pipe padd_01">
			  
			 
			 	      <a href="http://www.rajoo.com" target="_blank"><img src="uploadedimages/banner/2927283.gif" alt="Rajoo Engineers Limited - A Global Player in Plastic Extrusion Machinery Manufacturing" width="109" height="51" title="Rajoo Engineers Limited - A Global Player in Plastic Extrusion Machinery Manufacturing" /></a>                       
					 			 
			  </td>
	           <!--  end second banner	-->	
			  
			 <!--  for third banner	-->	
			 <td class="pipe padd_01">
			 
			 
			 
			 	      <a href="http://www.plast-world.com/features_list_sponsor.php" target="_parent"><img src="uploadedimages/banner/952436.gif" alt="" width="73" height="16"  title=""/></a>                       
					 			 
			 </td>
			 <!--  end third banner	-->	
			 
			<!--  for forth banner	-->	 
	          <td class="pipe padd_01">
			 
			 
			 
			 	      <a href="http://www.plast-world.com/features_list_sponsor.php" target="_parent"><img src="uploadedimages/banner/993927.gif" alt="" width="73" height="16" title="" /></a>                       
					 			 
			 </td>
			 <!--  end forth banner	-->	
			 
			 <!--  for 5th banner	-->	
			  <td class="pipe padd_01">
			 
			 
			 
			 	      <a href="http://www.plast-world.com/features_list_sponsor.php" target="_parent"><img src="uploadedimages/banner/9153007.gif" alt="" width="73" height="16" title="" /></a>                       
					 			 
			 </td>
			 <!--  end 5th banner	-->	
			 
			 
			 <!--  for sixth banner	-->	
			  <td class="padd_01">
			 
			 
			 
			 	      <a href="http://www.plast-world.com/features_list_sponsor.php" target="_parent"><img src="uploadedimages/banner/8928541.gif" alt="" width="73" height="16" title="" /></a>                       
					 			 
			 </td>
			 <!--  end sixth banner	-->	
			 
			 
												
										</tr>
								</table>
						</div>
						<!-- End: Sponsor -->
						<div class="clear"></div>
				</div>




				</div>



		</div>



		<!-- END: Content Part -->



</div>







<!-- END: Lsize -->



<!-- Start: Footer -->



</div>




<script language="javascript" type="text/javascript">

function newsvalid()

{

var email=document.newsletters.mail;

	if((email.value.indexOf("@") == -1)||(email.value.indexOf(".") == -1))

	{	

		alert('Please Enter Valid Email ID');

		email.focus();

		return false;

	}

	else

	{

	return true;

	}

}

</script>

<link href="css/new_style_changed.css" rel="stylesheet" type="text/css" />







<br/>



<!-- Start: Footer -->



	<div id="footer">

		<div class="lsize">

		  <div class="fl">

  <div class="footer_link"><a href="../index.php">Home</a>|<a href="../about.php">About us</a>|<a href="../press_center.php">Press Center</a>|<a href="../apply_for_link.php">Link Exchange</a>|<a href="../advertise_with_us.php">Advertise with Us</a>|<a href="../knowledge_base.php">Knowledge Base</a>|<a href="../features_list.php">Business Solutions</a>|<a href="faq.php">FAQ&acute;s</a>|<a href="../contact_us.php">Contact Us</a></div>
<div style="width:550px; float:left; padding-top:25px">
  Copyright &copy; 2010. <a href="http://www.plastic-world.in">PLASTIC WORLD</a>. All rights reserved.</div>
  
  </div>

                       

			<div class="newslatter"><b>Sign up for Newsletters</b><br />

		    Email<br />

			<form id="newsletters" name="newsletters" method="post" action=""/>

			  <label>

			  <input type="text" name="mail" id="mail" class="length_03" />

			  </label>

			  <label>

			  <input type="submit" name="Submit2" value="Send" onclick="return newsvalid();" />

			  </label>

			</form>

			</div>

			<div class="clear"></div>

		</div>

	</div>

<!-- END: Footer -->

</div>








<!-- END: Footer -->







</body>



</html>

