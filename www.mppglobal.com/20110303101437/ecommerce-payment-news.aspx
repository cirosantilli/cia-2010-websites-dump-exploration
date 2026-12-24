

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
          <ul><li><a class="Normal" href="/about-mpps-ecommerce-solutions.aspx">About Us</a></li><li><a class="Normal" href="/ecommerce-software-products.aspx">Products</a></li><li><a class="Normal" href="/ecommerce-case-studies.aspx">Case Studies</a></li><li><a class="Active" href="/ecommerce-payment-news.aspx">News</a></li><li><a class="Normal" href="/blog.aspx">Blog</a></li><li><a class="Normal" href="/contact-mpp.aspx">Contact Us</a></li><li><a class="Normal" href="/client-login.aspx">Client Login</a></li><li /><li /><li /><li /></ul>
         
          </div>
        </div>
        <div id="TopnavRight"></div>
      </div>
      <div class="clearIE6"></div>
      <div id="BreadCrumb"><a href="/home.aspx" class="BrdCrm"><img src="/images/HomeBrdcrum.jpg" alt="" /></a><a href="#" class="BrdCrm">
           News</a></div>


	<!-- Insert default "mainContent" markup here -->
    <div class="BanrWrap">
    <div class="BannerText" style="height: 150px;">    
    <h1 style="width:560px"><span>MPP</span> Latest News</h1>&nbsp;
     <p>MPP Capitalizes on eCommerce in London.&nbsp;<a
href="/news/mpp-capitalizes-on-ecommerce-in-london.aspx"
title="MPP Capitalizes on eCommerce in London">Read More</a>.</p>
    </div>
      </div>

      <div id="NewsBanner">      
      <div id="BannerImg" style="margin:-20px 0pt 0pt 75px;"><img src="/media/164508/news-mpp-logo(300x177).png" alt="MPP Opens New Office in London" title="MPP Opens New Office in London" width="               &#xA;                  300px           &#xA;           " height="               &#xA;                  177px&#xA;           " /></div>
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
           <h1 class="newsheading">News</h1>
          <a href="/rss-news.aspx"><img src="/images/Blog.jpg" alt="" /></a>
          <div class="BorderLine"></div>
          <div class="Blog"><h2><a href="/news/mpp-global-solutions-bolsters-its-ranks.aspx" style="color: black; text-decoration: none;"><strong>MPP Global Solutions Bolsters Its Ranks</strong></a></h2><h3>February 17, 2011</h3></div><div class="BorderLine"> </div><div class="Blog"><h2><a href="/news/mpp-capitalizes-on-ecommerce-in-london.aspx" style="color: black; text-decoration: none;"><strong>MPP Capitalizes on eCommerce in London</strong></a></h2><h3>January 24, 2011</h3></div><div class="BorderLine"> </div><div class="Blog"><h2><a href="/news/mpp-leads-the-way-in-monetising-digital-content-for-clients.aspx" style="color: black; text-decoration: none;"><strong>MPP Leads the Way in Monetising Digital Content for Clients</strong></a></h2><h3>January 18, 2011</h3></div><div class="BorderLine"> </div><div class="Blog"><h2><a href="/news/burden-of-pci-compliance-lifted-by-mpps-cloud-payment-systems.aspx" style="color: black; text-decoration: none;"><strong>Burden of PCI Compliance Lifted by MPPs Cloud Payment Systems</strong></a></h2><h3>January 12, 2011</h3></div><div class="BorderLine"> </div>
         <h1 class="NewsLetter">Newsletter</h1>
          <a href="" class="NewsLetter"><img src="/media/15307/newsletter_icon.jpg" /></a>
          <div class="BorderLine"></div>
<form name="aspnetForm" method="post" action="/ecommerce-payment-news.aspx" id="aspnetForm">
<div>
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="/wEPDwUENTM4MWQYAQUeX19Db250cm9sc1JlcXVpcmVQb3N0QmFja0tleV9fFgEFZWN0bDAwJGN0bDAwJGN0bDAwJGN0bDAwJENvbnRlbnRQbGFjZUhvbGRlckRlZmF1bHQkbWFpbkNvbnRlbnQkTmV3c0NvbnRlbnQkdU5ld3NMYXR0ZXJfNiRpbWdOZXdzbGV0dGVy2DdW4t9SO1EjCSYkzxaJrPWhttI=" />
</div>

          <p>Enter your email address to receive our newsletter:</p>
          <div id="ctl00_ctl00_ctl00_ctl00_ContentPlaceHolderDefault_mainContent_NewsContent_uNewsLatter_6_Panel1">
	


<input name="ctl00$ctl00$ctl00$ctl00$ContentPlaceHolderDefault$mainContent$NewsContent$uNewsLatter_6$txtNewsletter" type="text" value="Email address" id="ctl00_ctl00_ctl00_ctl00_ContentPlaceHolderDefault_mainContent_NewsContent_uNewsLatter_6_txtNewsletter" class="Inputbox" onfocus="removeTextNewsletter()" />

                  
<input type="image" name="ctl00$ctl00$ctl00$ctl00$ContentPlaceHolderDefault$mainContent$NewsContent$uNewsLatter_6$imgNewsletter" id="ctl00_ctl00_ctl00_ctl00_ContentPlaceHolderDefault_mainContent_NewsContent_uNewsLatter_6_imgNewsletter" class="GoBtn" src="/images/GoBtn.jpg" onclick="javascript:WebForm_DoPostBackWithOptions(new WebForm_PostBackOptions(&quot;ctl00$ctl00$ctl00$ctl00$ContentPlaceHolderDefault$mainContent$NewsContent$uNewsLatter_6$imgNewsletter&quot;, &quot;&quot;, true, &quot;V1&quot;, &quot;&quot;, false, false))" style="border-width:0px;" />
<br />
 
 

    

</div>

<script language="javascript" type="text/javascript">
    function removeTextNewsletter() {

        document.getElementById('ctl00_ctl00_ctl00_ctl00_ContentPlaceHolderDefault_mainContent_NewsContent_uNewsLatter_6_txtNewsletter').value = "";

    }

    function insertTextNewsletter() {

        document.getElementById('ctl00_ctl00_ctl00_ctl00_ContentPlaceHolderDefault_mainContent_NewsContent_uNewsLatter_6_txtNewsletter').value = "Email address";

    }
 </script>
 
</form>
          <!--<input type="text" value="Email address"  class="Inputbox"/>
          <input type="image" src="/images/GoBtn.jpg" class="GoBtn" />-->
        </div>
        <!-- Left Column: End -->
        <!-- Right Column: Begin -->
              <div id="ColmnRt4">
            <div class="sub_coloumn1"><div class="NewsImg"><a style="background:none repeat scroll 0 0 transparent;" href="/news/mpp-capitalizes-on-ecommerce-in-london.aspx"><img src="/media/164540/news-mpp-london-150x110.jpg" alt="Advanced eCommerce Software, Advanced eCommerce Solutions, Advanced eCommerce Shop, Advanced eCommerce Development" title="MPP Capitalizes on eCommerce in London" /></a></div><div class="Newstxt"><h2 style="padding:20px 0 0;"><a href="/news/mpp-capitalizes-on-ecommerce-in-london.aspx" class="newsHeadingText">MPP Capitalizes on eCommerce in London</a></h2><h3 style="padding:0 0 10px;">January 24, 2011</h3></div><div class="NewsImg"><a style="background:none repeat scroll 0 0 transparent;" href="/news/mpp-leads-the-way-in-monetising-digital-content-for-clients.aspx"><img src="/media/161889/news-dcm-logo-(150x110).jpg" alt="Advanced eCommerce Software, Advanced eCommerce Solutions, Advanced eCommerce Shop, Advanced eCommerce Development" title="MPP Leads the Way in Monetising Digital Content for Clients" /></a></div><div class="Newstxt"><h2 style="padding:20px 0 0;"><a href="/news/mpp-leads-the-way-in-monetising-digital-content-for-clients.aspx" class="newsHeadingText">MPP Leads the Way in Monetising Digital Content for Clients</a></h2><h3 style="padding:0 0 10px;">January 18, 2011</h3></div></div><div class="sub_coloumn2"><div class="NewsImg1"><a style="background:none repeat scroll 0 0 transparent;" href="/news/burden-of-pci-compliance-lifted-by-mpp’s-cloud-payment-systems.aspx"><img src="/media/159168/news-pci-credit-card-(95x70).jpg" alt="PCI compliance, payment card industry, eCommerce security, credit card processing, eCommerce compliance, PCI security, eCommerce solutions, " title="Burden of PCI Compliance Lifted by MPP’s Cloud Payment Systems" /></a></div><div class="Newstxt1"><h2 style="padding:20px 0 0;"><a href="/news/burden-of-pci-compliance-lifted-by-mpp’s-cloud-payment-systems.aspx" class="newsHeadingText">Burden of PCI Compliance Lifted by MPP’s Cloud Payment Systems</a></h2><h3 style="padding:0 0 10px;">January 12, 2011</h3></div><div class="NewsImg1"><a style="background:none repeat scroll 0 0 transparent;" href="/news/mpp-switched-on-to-connected-tv-explosion.aspx"><img src="/media/155414/news-connected-tv(95x70).jpg" alt="eCommerce Connected TV, TV Payment System, TV eCommerce, Connected TV, eCommerce Interactive TV," title="MPP Switched on to Connected-TV Explosion" /></a></div><div class="Newstxt1"><h2 style="padding:20px 0 0;"><a href="/news/mpp-switched-on-to-connected-tv-explosion.aspx" class="newsHeadingText">MPP Switched on to Connected-TV Explosion</a></h2><h3 style="padding:0 0 10px;">January 05, 2011</h3></div><div class="NewsImg1"><a style="background:none repeat scroll 0 0 transparent;" href="/news/the-effect-of-convergent-media-on-media-organisations.aspx"><img src="/media/151431/news-converged-media(95x70).jpg" alt="Advanced eCommerce Software, Advanced eCommerce Solutions, Advanced eCommerce Shop, Advanced eCommerce Development" title="The Effect of Convergent Media on Media Organisations" /></a></div><div class="Newstxt1"><h2 style="padding:20px 0 0;"><a href="/news/the-effect-of-convergent-media-on-media-organisations.aspx" class="newsHeadingText">The Effect of Convergent Media on Media Organisations</a></h2><h3 style="padding:0 0 10px;">December 01, 2010</h3></div></div>
         
          <div class="borderLine12"></div>
          <div id="ArticleIndex2">
           <a href="/news/mpp-global-solutions-bolsters-its-ranks.aspx" class="newsHeadingText" xmlns:vb="urn:the-xml-files:xslt-vb"><p><strong>MPP Global Solutions Bolsters Its Ranks</strong></p></a><p xmlns:vb="urn:the-xml-files:xslt-vb">
<p>MPP Global Solutions, the leading provider of advanced eCommerce
solutions, has demonstrated its intentions once again to remain at
the forefront of the eCommerce sector by adding valuable ...</p><p xmlns:vb="urn:the-xml-files:xslt-vb"><span>17.02.2011</span></p><p xmlns:vb="urn:the-xml-files:xslt-vb"><a href="/news/mpp-global-solutions-bolsters-its-ranks.aspx">
                         Read More
                     </a></p><a href="/news/mpp-capitalizes-on-ecommerce-in-london.aspx" class="newsHeadingText" xmlns:vb="urn:the-xml-files:xslt-vb"><p><strong>MPP Capitalizes on eCommerce in London</strong></p></a><p xmlns:vb="urn:the-xml-files:xslt-vb">
<p>MPP Global Solutions has expanded its eCommerce sales operations
with the launch of a new office in London.</p>

<p>The leading provider of advanced eCommerce solutions to the TV,
media, ...</p><p xmlns:vb="urn:the-xml-files:xslt-vb"><span>24.01.2011</span></p><p xmlns:vb="urn:the-xml-files:xslt-vb"><a href="/news/mpp-capitalizes-on-ecommerce-in-london.aspx">
                         Read More
                     </a></p><a href="/news/mpp-leads-the-way-in-monetising-digital-content-for-clients.aspx" class="newsHeadingText" xmlns:vb="urn:the-xml-files:xslt-vb"><p><strong>MPP Leads the Way in Monetising Digital Content for Clients</strong></p></a><p xmlns:vb="urn:the-xml-files:xslt-vb">
<p>MPP Global Solutions will be exhibiting at the Digital Content
Monetisation Conference on 24-26th January at the Millennium
Gloucester Hotel in London.</p>

<p>As the leading advanced eCommerce service provider ...</p><p xmlns:vb="urn:the-xml-files:xslt-vb"><span>18.01.2011</span></p><p xmlns:vb="urn:the-xml-files:xslt-vb"><a href="/news/mpp-leads-the-way-in-monetising-digital-content-for-clients.aspx">
                         Read More
                     </a></p><a href="/news/burden-of-pci-compliance-lifted-by-mpps-cloud-payment-systems.aspx" class="newsHeadingText" xmlns:vb="urn:the-xml-files:xslt-vb"><p><strong>Burden of PCI Compliance Lifted by MPP’s Cloud Payment Systems</strong></p></a><p xmlns:vb="urn:the-xml-files:xslt-vb">
<p
style="padding: 0px 12px 24px 0px; float: left; text-align: left; margin: 0px;">
MPP's&nbsp;blue chip clients inherit the highest level of
compulsory PCI compliance, after the company achieved the top ...</p><p xmlns:vb="urn:the-xml-files:xslt-vb"><span>12.01.2011</span></p><p xmlns:vb="urn:the-xml-files:xslt-vb"><a href="/news/burden-of-pci-compliance-lifted-by-mpps-cloud-payment-systems.aspx">
                         Read More
                     </a></p><a href="/news/mpp-switched-on-to-connected-tv-explosion.aspx" class="newsHeadingText" xmlns:vb="urn:the-xml-files:xslt-vb"><p><strong>MPP Switched on to Connected-TV Explosion</strong></p></a><p xmlns:vb="urn:the-xml-files:xslt-vb">
<p>MPP Global Solutions is predicting Connected-TV will dominate
the home entertainment industry in 2011 - opening up huge, new
opportunities to monetize digital content.</p>

<p>As the leading advanced eCommerce ...</p><p xmlns:vb="urn:the-xml-files:xslt-vb"><span>05.01.2011</span></p><p xmlns:vb="urn:the-xml-files:xslt-vb"><a href="/news/mpp-switched-on-to-connected-tv-explosion.aspx">
                         Read More
                     </a></p><div class="NewsBorder" xmlns:vb="urn:the-xml-files:xslt-vb"> </div><div class="NewsPaging" xmlns:vb="urn:the-xml-files:xslt-vb"><div style="float:left;"><a href="#" style="font-weight:normal;" class="Older_Posts">    Previous</a></div><h3 style="float:left;font-size:12px;color:#343434;margin:-12px 0 0 16px;font-weight:bold;">Page</h3><div class="PageTxt"><a href="#" style="font-weight:normal;color:#009ad6 !important;">1</a><a href="?page=2">2</a><a href="?page=3">3</a><a href="?page=4">4</a><a href="?page=5">5</a><a href="?page=6">6</a><a href="?page=7">7</a></div><div style="float:right;"><a href="?page=2" class="Newer_Posts">Next    </a></div></div>
          
          </div>
<div id="rssfeeddiv" style="padding-left:5px;width:100px; border: 0px solid red; float: left;"><a href="/rss-news.aspx" class="Rss_Feed" style="background-image:none;"><img src="/images/rss_icon1.png" style="vertical-align:middle;"> RSS Feed</a></div>
<div class="borderLine" style="width:238px; margin:10px 0 0 10px;"></div>
<div id="TwitterApi"> <a href="http://twitter.com/mppglobal" target="_blank"><img src="/images/TwitterIcon.jpg" alt="" /></a>
<h1 style="padding:0;" class="twiter"><img height="15" src="http://widgets.twimg.com/j/1/twitter_logo_s.png" alt=""></h1>
<br />
<br />
<br />



<!-- twitter code -->
<script src="http://widgets.twimg.com/j/2/widget.js"></script>
<style type="text/css">
.twtr-hd {
overflow:hidden;
padding:0px;
position:relative;
}
.twtr-hd h3 {
display: none;
}
</style>
<script>
new TWTR.Widget({
  version: 2,
  type: 'profile',
  rpp: 4,
  interval: 6000,
  width: 230,
  height: 300,
  theme: {
    shell: {
      background: '#F1F1F1',
      color: '#04A8CA'
    },
    tweets: {
      background: '#F1F1F1',
      color: '#000000',
      links: '#04A8CA'
    }
  },
  features: {
    scrollbar: false,
    loop: false,
    live: false,
    hashtags: false,
    timestamp: false,
    avatars: false,
    behavior: 'all'
  }
}).render().setUser('mppglobal').start();
</script>
<!-- twitter code ends -->



           
          </div>
        </div>
</div>
        <!-- Right Column: End -->
        <div class="clear"></div>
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


