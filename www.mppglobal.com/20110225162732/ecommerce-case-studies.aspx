

  <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
<head>
<meta http-equiv="X-UA-Compatible" content="IE=EmulateIE7" />
<title>eCommerce Solutions, Software and Development :: MPP Global</title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<meta name="Generator" content="MPP Global Solutions Ltd" />

<meta name="Keywords" content=" Advanced eCommerce Software, Advanced eCommerce Solutions, Advanced eCommerce Shop, Advanced eCommerce Development " /> 
<meta name="Description" content=" eCommerce Solutions, Software and Development from MPP Global " /> 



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
          <ul><li><a class="Normal" href="/about-mpps-ecommerce-solutions.aspx">About Us</a></li><li><a class="Normal" href="/ecommerce-software-products.aspx">Products</a></li><li><a class="Active" href="/ecommerce-case-studies.aspx">Case Studies</a></li><li><a class="Normal" href="/ecommerce-payment-news.aspx">News</a></li><li><a class="Normal" href="/blog.aspx">Blog</a></li><li><a class="Normal" href="/contact-mpp.aspx">Contact Us</a></li><li><a class="Normal" href="/client-login.aspx">Client Login</a></li><li /><li /><li /><li /></ul>
         
          </div>
        </div>
        <div id="TopnavRight"></div>
      </div>
      <div class="clearIE6"></div>
      <div id="BreadCrumb"><a href="/home.aspx" class="BrdCrm"><img src="/images/HomeBrdcrum.jpg" alt="" /></a><a href="#" class="BrdCrm">
           Case Studies</a></div>


	<!-- Insert default "mainContent" markup here -->
    <div class="BanrWrap">
     <div class="BannerText" style="height: 150px;width:600px;">
       <h1><span>MPP</span> Case Studies</h1>&nbsp;
       
         <p>We think our advanced eCommerce solutions are pretty good
actually. But just don't take our word for it.</p>
        
      </div>
     
      <div id="BannerImg" style="margin:-30px 0 0 -65px;width:318px;"><img src="/media/97607/laptophome2.gif" alt="Right Image" title="Right Image" width="               &#xA;                  386px           &#xA;           " height="               &#xA;                  216px&#xA;           " class="               &#xA;                  CasestudyRightImg&#xA;           " /></div>
      <div class="clear">&nbsp;</div>
      </div>
    </div>
    <div class="clearIE6"></div>
    <!-- Container: End -->
    <!-- Main Content: Begin -->
    

<!-- Main Content: Begin -->
    <div id="Contntent">

      <div id="WhiteHeader1">
 <div class="backgroundimage">
        <!-- Left Column: Begin -->
	<div class="leftgreyPro">&nbsp;</div>
        <div id="ColmnLt2">
          <ul><li><a class="Normal" href="/sky-mobile-ecommerce-case-study.aspx">BSkyB Sky Mobile</a></li><li><a class="Normal" href="/playjam-tv-ecommerce-case-study.aspx">eCommerce for Games</a></li><li><a class="Normal" href="/sky-player-ecommerce-case-study.aspx">BSkyB Sky Player</a></li><li><a class="Normal" href="/silva-screen-ecommerce-case-study.aspx">Silva Screen Records</a></li><li><a class="Normal" href="/miniweb-tv-ecommerce-case-study.aspx">Miniweb Interactive</a></li><li><a class="Normal" href="/brightcove-ecommerce-case-study.aspx">Brightcove Payment Module</a></li><li><a class="Normal" href="/sky-songs-ecommerce-case-study.aspx">BSkyB Sky Songs</a></li></ul>
          <h1>Newsletter</h1>
          <a href=""><img src="/media/15307/newsletter_icon.jpg" /></a>
          <div class="BorderLine"></div>
<form name="aspnetForm" method="post" action="/ecommerce-case-studies.aspx" id="aspnetForm">
<div>
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="/wEPDwUENTM4MWQYAQUeX19Db250cm9sc1JlcXVpcmVQb3N0QmFja0tleV9fFgEFamN0bDAwJGN0bDAwJGN0bDAwJGN0bDAwJGN0bDAwJENvbnRlbnRQbGFjZUhvbGRlckRlZmF1bHQkbWFpbkNvbnRlbnQkc3ViQ29udGVudCR1TmV3c0xhdHRlcl83JGltZ05ld3NsZXR0ZXKhWVYIkxLzhaKglg3x/qtcIW4xKA==" />
</div>

          <p>Enter your email address to receive our newsletter:</p>
           <div id="ctl00_ctl00_ctl00_ctl00_ctl00_ContentPlaceHolderDefault_mainContent_subContent_uNewsLatter_7_Panel1">
	


<input name="ctl00$ctl00$ctl00$ctl00$ctl00$ContentPlaceHolderDefault$mainContent$subContent$uNewsLatter_7$txtNewsletter" type="text" value="Email address" id="ctl00_ctl00_ctl00_ctl00_ctl00_ContentPlaceHolderDefault_mainContent_subContent_uNewsLatter_7_txtNewsletter" class="Inputbox" onfocus="removeTextNewsletter()" />

                  
<input type="image" name="ctl00$ctl00$ctl00$ctl00$ctl00$ContentPlaceHolderDefault$mainContent$subContent$uNewsLatter_7$imgNewsletter" id="ctl00_ctl00_ctl00_ctl00_ctl00_ContentPlaceHolderDefault_mainContent_subContent_uNewsLatter_7_imgNewsletter" class="GoBtn" src="/images/GoBtn.jpg" onclick="javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions(&quot;ctl00$ctl00$ctl00$ctl00$ctl00$ContentPlaceHolderDefault$mainContent$subContent$uNewsLatter_7$imgNewsletter&quot;, &quot;&quot;, true, &quot;V1&quot;, &quot;&quot;, false, false))" style="border-width:0px;" />
<br />
 
 

    

</div>

<script language="javascript" type="text/javascript">
    function removeTextNewsletter() {

        document.getElementById('ctl00_ctl00_ctl00_ctl00_ctl00_ContentPlaceHolderDefault_mainContent_subContent_uNewsLatter_7_txtNewsletter').value = "";

    }

    function insertTextNewsletter() {

        document.getElementById('ctl00_ctl00_ctl00_ctl00_ctl00_ContentPlaceHolderDefault_mainContent_subContent_uNewsLatter_7_txtNewsletter').value = "Email address";

    }
 </script>
 
</form>
                  </div>
          <!-- Left Column: End --> 
        
    <!-- Right Column: Begin -->
        <div id="ColmnRt4">
         <!-- <h1><span>i</span>Shop Professional
<img src="/media/14346/ishopp_icon.png" class="IshopP" /></h1>
          
          <div class="borderLine">&nbsp;</div>-->
           
<h2><strong>MPP meet Sky mobile eCommerce services
goal</strong></h2>
<div class="borderLine" xmlns:vb="urn:the-xml-files:xslt-vb"> </div><div style="float: left;" xmlns:vb="urn:the-xml-files:xslt-vb"><div class="casestudy">
<h5>Our mobile eCommerce services are in a different league...</h5>

<p>Satellite broadcasting giant Sky wanted to team up with a mobile
eCommerce software delivery company that could help it launch
iPhone and iPad mobile eCommerce services to power subscriptions to
live sports on Sky Mobile. The broadcaster found the perfect mobile
services match with MPP, as it was already using other MPP
eCommerce software in the wider group.</p>
 <p><a href="/case-studies/bskyb-sky-mobile.aspx">View More</a></p></div><div class="LogoImage"><img src="/media/77886/case-study-sky-sports-mobile-payment-systems.jpg" alt="mcommerce, mobile commerce, mpayments, mobile phone commerce, mobile phone payments, mobile phone shopping" title="Sky Mobile - Mobile eCommerce from MPP" /></div></div>
<h2><strong>PlayJam wins with MPP's eCommerce for
games</strong></h2>
<div class="borderLine" xmlns:vb="urn:the-xml-files:xslt-vb"> </div><div style="float: left;" xmlns:vb="urn:the-xml-files:xslt-vb"><div class="casestudy">
<h5>We're top scorers when it comes to eCommerce for gaming...</h5>

<p>Chances are if you've got kids (or just love playing interactive
TV games), you know about PlayJam, the world's leading interactive
TV games company. But what about the company that makes the
eCommerce for games magic happen? That's where MPP's eCommerce
software comes in!</p>
 <p><a href="/case-studies/ecommerce-for-games.aspx">View More</a></p></div><div class="LogoImage"><img src="/media/58009/case-study-playjam-ecommerce-for-games-resize.jpg" alt="Online Payment Systems, Online Payment Services, Online Payment Processing, Online Payment Company" title="PlayJam - eCommerce for Interactive Gaming through MPP" /></div></div>
<h2><strong>Sky find it pays to do more eCommerce with
MPP</strong></h2>
<div class="borderLine" xmlns:vb="urn:the-xml-files:xslt-vb"> </div><div style="float: left;" xmlns:vb="urn:the-xml-files:xslt-vb"><div class="casestudy">
<h5>Sky tunes into MPP's multi-faceted online payment
systems...</h5>

<p>When launching Sky Player, which enables Sky's Digital customers
to download and view selected Sky products on their computer, the
broadcaster required an online payment company to deliver online
payment systems which would allow people to subscribe easily and
facilitate fast online payment processing.</p>
 <p><a href="/case-studies/bskyb-sky-player.aspx">View More</a></p></div><div class="LogoImage"><img src="/media/57783/case-study-sky-player-online-payment-systems-resize.jpg" alt="Online Payment Systems, Online Payment Services, Online Payment Processing, Online Payment Company" title="Sky Player - Online Payment Systems from MPP" /></div></div>
<h2><strong>MPP Delivers the goods with eCommerce
Stores</strong></h2>
<div class="borderLine" xmlns:vb="urn:the-xml-files:xslt-vb"> </div><div style="float: left;" xmlns:vb="urn:the-xml-files:xslt-vb"><div class="casestudy">
<h5>Silva Screen on song thanks to MPP's record with eCommerce
solutions...</h5>

<p>Silva Screen Records was looking for a company with a track
record - not only in eCommerce solutions and development, but also
in the music and entertainment industry. The leading film and TV
music company wanted to do global business 24/7 with an eCommerce
software provider who understands how it and its customers like to
do business.</p>
 <p><a href="/case-studies/silva-screen-records.aspx">View More</a></p></div><div class="LogoImage"><img src="/media/57887/case-study-silva-screen-ecommerce-software-resize.jpg" alt="Music Download eCommerce, Video Download eCommerce, Online Pay-wall, Digital eCommerce Store" title="Music Download Shop for Silva Screen" /></div></div>
<h2><strong>Miniweb's reasons for choosing TV eCommerce experts
MPP</strong></h2>
<div class="borderLine" xmlns:vb="urn:the-xml-files:xslt-vb"> </div><div style="float: left;" xmlns:vb="urn:the-xml-files:xslt-vb"><div class="casestudy">
<h5>Switch onto our eCommerce Interactive TV solutions...</h5>

<p>Miniweb, the Interactive Service Provider that enables internet
input and targeted web-style advertising for TV, didn't need to
look any further than MPP, the eCommerce interactive TV specialist,
when it was looking for an integrated TV eCommerce and TV payment
system.</p>
 <p><a href="/case-studies/miniweb-interactive.aspx">View More</a></p></div><div class="LogoImage"><img src="/media/57849/case-study-miniweb-connected-tv-payments-resize.png" alt="Online Payment Systems, Online Payment Services, Online Payment Processing, Online Payment Company, Connected TV Payments, eCommerce for IPTV" title="Interactive Television Payments for Miniweb" /></div></div><div class="borderLine" xmlns:vb="urn:the-xml-files:xslt-vb"> </div><span class="txtmobile" style="font-weight:normal;" xmlns:vb="urn:the-xml-files:xslt-vb">    Previous</span><a href="?page=2" class="ipaydeveloper" xmlns:vb="urn:the-xml-files:xslt-vb">    Next</a>
           
          
         <!--<div class="borderLine"></div>
          <a href="/casestudies/txt2-mobile-marketing.aspx" class="txtmobile">&nbsp;&nbsp;&nbsp;&nbsp;txt Mobile Marketing</a> <a href="/casestudies/ipay-developer.aspx" class="ipaydeveloper">&nbsp;&nbsp;&nbsp;&nbsp;ipaydeveloper</a>--> </div>

        <!-- Right Column: End -->
    


       

</div>
<div class="clear">&nbsp;</div>
</div>
    </div>
    <!-- Main Content: End -->	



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


