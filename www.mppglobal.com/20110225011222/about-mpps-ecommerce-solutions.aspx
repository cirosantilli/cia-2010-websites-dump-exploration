

  <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
<head>
<meta http-equiv="X-UA-Compatible" content="IE=EmulateIE7" />
<title>Advanced eCommerce Software, Solutions and Development :: MPP Global</title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<meta name="Generator" content="MPP Global Solutions Ltd" />

<meta name="Keywords" content=" Advanced eCommerce Software, Advanced eCommerce Solutions, Advanced eCommerce Shop, Advanced eCommerce Development " /> 
<meta name="Description" content=" Advanced eCommerce Software, Solutions and Development from MPP Global " /> 



<!--CSS-->
<link href="/CSS/style.css" rel="stylesheet" type="text/css" />
<!--[if IE 6]>
    <link href="/CSS/ie6style.css" rel="stylesheet" type="text/css" />
	<script type="text/javascript" src="/JS/ie6pngfix.js"></script>
	<![endif]-->
<!--[if IE 7]>
    <link href="/CSS/ie7style.css" rel="stylesheet" type="text/css" />
	<![endif]-->
<!--[if IE 8]>
    <link href="/CSS/ie8style.css" rel="stylesheet" type="text/css" />
	<![endif]-->
<script src="/Jquery Script/jquery.js" type="text/javascript"></script>

<script type="text/javascript" src="http://w.sharethis.com/button/sharethis.js#publisher=159fcc2a-a3e2-4a45-a1cd-7ee921a7d37b&amp;type=website&amp;post_services=email%2Cfacebook%2Ctwitter%2Cgbuzz%2Cmyspace%2Cdigg%2Csms%2Cwindows_live%2Cdelicious%2Cstumbleupon%2Creddit%2Cgoogle_bmarks%2Clinkedin%2Cbebo%2Cybuzz%2Cblogger%2Cyahoo_bmarks%2Cmixx%2Ctechnorati%2Cfriendfeed%2Cpropeller%2Cwordpress%2Cnewsvine&amp;button=false"></script>
<style type="text/css">
body {font-family:helvetica,sans-serif;font-size:12px;}
a.stbar.chicklet img {border:0;height:16px;width:16px;margin-right:3px;vertical-align:middle;}
a.stbar.chicklet {height:16px;line-height:16px;}
</style>

<!-- Simple Control Gallery : Start-->
<script type="text/javascript" src="/Jquery Script/jquery-1.2.6.pack.js"></script>

<SCRIPT type="text/javascript">
var theImages = new Array()

//Random-loading images
theImages[0] = '/images/BannerImg.jpg' // replace with names of images
theImages[1] = '/images/BannerImg1.jpg' // replace with names of images
theImages[2] = '/images/BannerImg2.jpg' // replace with names of images
theImages[3] = '/images/BannerImg3.jpg' // replace with names of images

var j = 0
var p = theImages.length;
var preBuffer = new Array()

for (i = 0; i < p; i++){
preBuffer[i] = new Image()
preBuffer[i].src = theImages[i]
}
var whichImage = Math.round(Math.random()*(p-1));

function showImage(){
if(whichImage==0){
document.write('<img src="'+theImages[whichImage]+'">');
}
else if(whichImage==1){
document.write('<img src="'+theImages[whichImage]+'">');
}
else if(whichImage==2){
document.write('<img src="'+theImages[whichImage]+'" >');
}
else if(whichImage==3){
document.write('<img src="'+theImages[whichImage]+'" >');
}
else if(whichImage==4){
document.write('<img src="'+theImages[whichImage]+'" >');
}

}

</script>

<script type="text/javascript">

function validateEmail(elementValue){  
   var emailPattern = /^\w+((-\w+)|(\.\w+))*\@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z0-9]+$/;  
   return emailPattern.test(elementValue);
   }  
   function validateEmail2(elementValue){ 
   
    var emailPattern = /(^\d+$)|(^\d+\.\d+$)/;
   return emailPattern.test(elementValue);
   }  
function validate_form(thisform)
{
with (thisform)
  {
  if (first_name.value ==null ||first_name.value=="First Name" ||first_name.value =="")
  {
   alert ("The Contact Us form requires a valid First Name, Surname, Company and Email Address, please check and re-submit.");
   first_name.focus()
    return false;
  }
  if (last_name.value ==null ||last_name.value=="Surname" ||last_name.value =="")
  {
   alert ("The Contact Us form requires a valid First Name, Surname, Company and Email Address, please check and re-submit.");
   last_name.focus()
    return false;
  }
if (company.value ==null ||company.value=="Company" ||company.value =="")
  {
   alert ("The Contact Us form requires a valid First Name, Surname, Company and Email Address, please check and re-submit.");
   company.focus()
    return false;
  }
if (validateEmail(email.value) == true)
    {
    
    var where_is_a=email.value;
    var myValue =where_is_a.substring(0,where_is_a.indexOf('@'));
    //alert (myValue);
     if (myValue.length < 6)
     {
      if (validateEmail2(myValue) == true)
      {
       alert ("The email address you have entered is invalid, please check and re-submit.");
     email.focus();     
      return false;
      }
     }
   }     
   else
   {
   alert ("The email address you have entered is invalid, please check and re-submit.");
     email.focus();     
      return false;
   }
}
}
</script>
<meta name="google-site-verification" content="U6-380SgjNi8vpYzQkgGcC23gjlocWKGAhsC6mysFUw" />
</head>

<body>




<div id="Wrapper">
  <div id="Container">

    <!-- Container: Begin -->
    <div id="Header">
      <div id="Navigation">
        <div id="TopnavLeft"></div>
        <div id="TopnavCenter">
          <div id="Logo"><a href="/home.aspx"><img src="/images/MPP_logo.jpg" alt="eCommerce Solutions from MPP Global" /></a></div>
          <div id="MainNav">
          <ul><li><a class="Active" href="/about-mpps-ecommerce-solutions.aspx">About Us</a></li><li><a class="Normal" href="/ecommerce-software-products.aspx">Products</a></li><li><a class="Normal" href="/ecommerce-case-studies.aspx">Case Studies</a></li><li><a class="Normal" href="/ecommerce-payment-news.aspx">News</a></li><li><a class="Normal" href="/blog.aspx">Blog</a></li><li><a class="Normal" href="/contact-mpp.aspx">Contact Us</a></li><li><a class="Normal" href="/client-login.aspx">Client Login</a></li><li /><li /><li /><li /></ul>
         
          </div>
        </div>
        <div id="TopnavRight"></div>
      </div>
      <div class="clearIE6"></div>
      <div id="BreadCrumb"><a href="/home.aspx" class="BrdCrm"><img src="/images/HomeBrdcrum.jpg" alt="" /></a><a href="#" class="BrdCrm">
           About Us</a></div>


	<!-- Insert default "mainContent" markup here -->
    <div class="BanrWrap">
     <div class="BannerText" style="height: 150px;width:600px;">
       <h1><span>MPP</span> About Us</h1>&nbsp;
       
         <p>We're at the forefront of advanced eCommerce solutions. This is
how we do it.</p>
        
      </div>
     
      <div id="BannerImg" style="margin:-30px 0 0 -65px;width:318px;"><img src="/media/95857/iphonehome.gif" alt="Right Image" title="Right Image" width="               &#xA;                  386px           &#xA;           " height="               &#xA;                  216px&#xA;           " class="               &#xA;                  CasestudyRightImg&#xA;           " /></div>
      <div class="clear">&nbsp;</div>
      </div>
    </div>
    <div class="clearIE6"></div>
    <!-- Container: End -->
    <!-- Main Content: Begin -->
    

        <div id="Contntent"><div id="WhiteHeader"><div id="ColmnLt1"><span class="AboutHeading ">The world’s biggest TV, film, radio, ISP, telco, newspaper and publishing companies trust MPP to deliver their eCommerce solutions.</span>
<p>We're sector specialists and that means we provide you with an
even greater level of eCommerce expertise. Some of the biggest
global names in newspapers &amp; publishing, film &amp; TV and
music already trust our eCommerce software to maintain their
relationships and reputation with their customers.<br />
<br />
 Sky, News International, Sony and Universal Music all benefit from
our eCommerce expertise - whether it's eCommerce software,
eCommerce development or eCommerce payment systems. We build fast,
effective and fully integrated eCommerce payment systems for your
company regardless of whether you want to reach your customers on
the web, on the phone or via their TV.<br />
<br />
 To be fair, we should know what we're doing - we've been at it
since 2000. A decade on, we're proud to be the leading eCommerce
company at the cutting edge of delivering eCommerce solutions with
our family of products including iPay Developer, iShop Digital
&amp; Physical and iShop Mobile, which enable you to do business
around the world 24/7. This specific expertise in the development
of online stores allows customers to buy goods, subscriptions and
downloads in a format they want, when they want it.<br />
<br />
 Our payment platforms such as iPayment allow easy, fast and secure
online payments to be processed and for customers to order goods to
delivered to their homes, download music or buy games, from their
mobile, online or even via their TV remote.<br />
<br />
 The development of online pay-walls helps companies "lock-in" web
content and charge for access, subscriptions and downloads. This
industry is moving at a fast pace and our eCommerce solutions
reflect changes in customer trends, technology and financial
markets.<br />
<br />
 We are helping deliver products such as Sky Player and are helping
underpin a digital revolution in newspapers - our advanced
eCommerce products also help people buy, read and download
newspaper content.<br />
<br />
 It's no wonder the leading TV, film, radio, newspaper, ISP, telco,
music and publishing companies turn to us for our advanced online
and mobile eCommerce payment solutions.</p>
<div class="AImage"><img src="/media/2685/about-us-image-1.jpg" alt="Mobile Phone Marketing, Mobile SMS Marketing, Mobile Marketing Campaign, Mobile Marketing Agency" title="Online &amp; Mobile Services from MPP Global" /></div><h2>Mission</h2><div class="DottedLine"> </div>
<p>We are committed to establishing and developing an eCommerce
platform that is robust, flexible and open to maximise
opportunities for a broad base of consumer-facing organisations,
application and content providers&nbsp; in the TV, film, radio,
ISP, telco, newspaper, music and publishing industries.<br />
<br />
 Enabling a breadth of commerce services to establish a unique
identity and differentiate MPP customers in the marketplace to
unlock growth opportunities today and drive the evolution of next
generation of eCommerce solutions.</p>

<p>&nbsp;</p>
</div><div id="ColmnRt1"><div class="AImage"><img src="/media/2762/laptop mpp image.jpg" alt="eCommerce Software, eCommerce Solutions, eCommerce Shop, eCommerce Development" title="eCommerce Solutions from MPP Global" /></div><h2 style="margin-top:-50px">Vision</h2><div class="DottedLine"> </div>
<p>We specialise in developing and delivering advanced eCommerce
solutions for the TV, film, radio, ISP, telco, newspaper, music and
publishing worlds.<br />
<br />
 We know how these industries work and that the eCommerce
technologies they need don't stand still, but develop and grow in
the current economic climate.<br />
<br />
 Our experience, our understanding of your world and our leading
advanced eCommerce solutions continue to set us apart - and will
help set you apart from your competitors.<br />
<br />
 We make the web, SMS and mobile internet work for you. Whether you
are a consumer-facing organisation looking to increase revenue and
expand your customer base, or a business seeking new market
channels, we have the answer.<br />
<br />
 We enable organisations to generate revenue for its content and
products via the internet, connected-TV and mobile. We are working,
delivering and equally importantly, developing our eCommerce
solutions every day.</p>
<h2 style="margin-top:-60px">Investor Relations</h2><div class="DottedLine"> </div>
<p>MPP Global Solutions is currently privately funded by its
directors. Please contact <a
href="mailto:investors@mppglobal.com">investors@mppglobal.com</a>
for further information.</p>
</div><div class="clear"> </div></div></div>
	
        <div class="clear"></div>



    </div>
</div>
<!-- Footer: Begin -->
<div class="clear"></div>
<div id="Footer">
  <div id="FooterTxt">

    
	<h1>Get in touch with us</h1>


<p>Contact us today to learn more about how our Web, connected-TV,
Mobile Internet and SMS commerce solutions can work for you.</p>
    
    <div id="FooColmn1">
      <ul><li><a href="/home.aspx">
                          Home
                      </a></li><li><a class="Normal" href="/about-mpps-ecommerce-solutions.aspx">About Us</a></li><li><a class="Normal" href="/ecommerce-software-products.aspx">Products</a></li><li><a class="Normal" href="/ecommerce-case-studies.aspx">Case Studies</a></li><li><a class="Normal" href="/ecommerce-payment-news.aspx">News</a></li><li><a class="Normal" href="/blog.aspx">Blog</a></li><li><a class="Normal" href="/contact-mpp.aspx">Contact Us</a></li><li><a class="Normal" href="/ecommerce-sitemap.aspx">Sitemap</a></li><li /></ul>
    </div>   
    <div id="FooColmn2">

<p>T. +44 (0) 844 873 1418<br />
<br />
 F. +44 (0) 844 873 1419</p>

      <a href="http://maps.google.com/maps?f=q&source=embed&hl=en&geocode=&q=Thomson+House+Birchwood+Park+Warrington,+WA3+6GA+United+Kingdom&sll=37.0625,-95.677068&sspn=25.20756,79.013672&ie=UTF8&hq=Thomson+House&hnear=Thomson+House,+Faraday+St,+Birchwood+Park,+Birchwood,+Warrington,+WA3+6GA,+UK&ll=53.425184,-2.523111&spn=0.006295,0.006295" target="_blank">View Google Map</a></div>
   
<!-- contact us form starts-->

<form action="https://www.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8" method="POST" onSubmit = " return validate_form(this)" name="contact" id="contact">
<input type=hidden name="oid" value="00D200000000KO9">
<input type=hidden name="retURL" value="http://www.mppglobal.com/success.aspx">
<input type=hidden name="lead_source" value="Inbound Web">
<div id="FooColmn3">
      <div class="newusercontainer">
        <div class="nutxt newleft">
          <input id="first_name" name="first_name" type="text" class="Input" onfocus="removeTextFName()" value="First Name" />
        </div>
      </div>
      <div class="newusercontainer">
        <div class="nutxt newleft">
          <input id="last_name" name="last_name" type="text" class="Input" onfocus="removeTextSName()" value="Surname" />
        </div>

      </div>
      <div class="newusercontainer">
        <div class="nutxt newleft">
          <input id="company" name="company" type="text" class="Input" onfocus="removeTextCompany()" value="Company" />
        </div>
      </div>
      <div class="newusercontainer">

        <div class="nutxt newleft">
          <input id="URL" name="URL" type="text" class="Input" onfocus="removeTextMppWebsite()" value="Website"  />
        </div>
      </div>
      <div class="newusercontainer">
        <div class="nutxt newleft">
          <input id="email" name="email" type="text" class="Input" onfocus="removeTextMppEmail()" value="Email" />
        </div>
      </div>
      <div class="newusercontainer">
        <div class="nutxt newleft">
          <input id="phone" name="phone" type="text" class="Input" onfocus="removeTextPhone()" value="Phone" />

        </div>
      </div>
      <div class="newusercontainer" style="background-color:#1b1b1b;">
        <div class="nutxt newleft" style="background-color:#1b1b1b;">
          <select id="industry" name="industry" class="Select"><option value="">-None-</option><option value="Adult">Adult</option>
<option value="Advertising">Advertising</option>
<option value="Art">Art</option>
<option value="Charity">Charity</option>
<option value="Drugs & Healthcare">Drugs & Healthcare</option>
<option value="Education">Education</option>
<option value="Estate Agents">Estate Agents</option>
<option value="Finance">Finance</option>
<option value="Games">Games</option>
<option value="Government">Government</option>
<option value="Health">Health</option>
<option value="Insurance">Insurance</option>
<option value="Legal">Legal</option>
<option value="Leisure">Leisure</option>
<option value="Local Government">Local Government</option>
<option value="Manufacturing">Manufacturing</option>
<option value="Manufacturing Consumer Products">Manufacturing Consumer Products</option>
<option value="Manufacturing Food">Manufacturing Food</option>
<option value="Medical/Pharmaceuticals">Medical/Pharmaceuticals</option>
<option value="Music">Music</option>
<option value="New Media">New Media</option>
<option value="Newspapers">Newspapers</option>
<option value="Pharmaceuticals">Pharmaceuticals</option>
<option value="Public Sector">Public Sector</option>
<option value="Publishers/Magazines">Publishers/Magazines</option>
<option value="Radio">Radio</option>
<option value="Recruitment">Recruitment</option>
<option value="Retail">Retail</option>
<option value="Society">Society</option>
<option value="Sport">Sport</option>
<option value="Telecommunications">Telecommunications</option>
<option value="Transport">Transport</option>
<option value="Travel">Travel</option>
<option value="TV (Broadcast) &amp; Film">TV (Broadcast) &amp; Film</option>
<option value="TV (Interactive)">TV (Interactive)</option>
<option value="TV (Operators)">TV (Operators)</option>
<option value="TV (Production)">TV (Production)</option>
<option value="TV (STB Manufacturers)">TV (STB Manufacturers)</option>
<option value="University">University</option>
<option value="Utilities">Utilities</option>
</select>
        </div>
      </div>
      <div class="newusercontainer1">
        <div class="nutxt newleft">
        
        <textarea id="00N20000000j6yF" name="00N20000000j6yF" type="text" wrap="soft" onfocus="removeTextDetail()" style="font-family:Arial, Helvetica, sans-serif; font-size:12px; overflow:hidden; font-style:normal;" TextMode="MultiLine"  Rows="20" Columns="4">Your Message Here</textarea>          

        </div> </div>
      <div class="newusercontainer1">
        <div class="nutxt newleft">
        <!-- <a href="javascript:document.contact.submit()"><img src="/images/SubmitBtn.png" border="0" class="SubmitBtn" style="background:none;"></a> -->
                  <input type="submit" value="" class="SubmitBtn" style="background :url('/images/SubmitBtn.png')no-repeat; width:71px; height:25px; border:none !important;" /> 
        </div>
      </div>
      </div>
      </form>
<script language="javascript" type="text/javascript">
   function removeTextFName() {
      
       document.getElementById('first_name').value = "";

   }

   function removeTextSName() {

       document.getElementById('last_name').value = "";

   }

   function removeTextCompany() {

       document.getElementById('company').value = "";

   }

   function removeTextMppWebsite() {

       document.getElementById('URL').value = "";

   }

   function removeTextMppEmail() {

       document.getElementById('email').value = "";

   }

   function removeTextPhone() {

       document.getElementById('phone').value = "";

   }

   function removeTextDetail() {

       document.getElementById('00N20000000j6yF').value = "";

   }

   
   
</script>

<!-- contact us form ends-->
          
    <div class="BotLine">&nbsp;</div>
    <p>&copy;2011 MPP Global Solutions. All rights reserved.</p>
  </div>
<div class="clear"></div>
</div>
<!-- Footer: End -->

<!-- Google analytics code -->
<script type="text/javascript">

  var _gaq = _gaq || [];
  _gaq.push(['_setAccount', 'UA-549407-1']);
  _gaq.push(['_trackPageview']);

  (function() {
    var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
    ga.src = ('https:' == document.location.protocol ? 'https://ssl' : 'http://www') + '.google-analytics.com/ga.js';
    var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
  })();

</script>
<!-- Google analytics code ends -->





</body>

</html>


