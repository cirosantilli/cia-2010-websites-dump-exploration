<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
   "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<title>GLOBAL VIEWS | contact us</title>

<script type="text/javascript" src="scripts/formval.js">
</script>




<script type="text/javascript">

// Only script specific to this form goes here.
// General-purpose routines are in a separate file.

function validateOnSubmit() {

    var elem;
    var errs=0;

    // execute all element validations in reverse order, so focus gets
    // set to the first one in error.
    if (!validatePresent(document.forms.contactform.name, 'inf_name')) errs += 1;
    if (!validatePresent(document.forms.contactform.company, 'inf_company')) errs += 1;
    if (!validatePresent(document.forms.contactform.phone, 'inf_phone')) errs += 1;
    if (!validatePresent(document.forms.contactform.email, 'inf_email')) errs += 1;
    if (!validatePresent(document.forms.contactform.question, 'inf_question')) errs += 1;

    if (errs != 0) alert('You have errors you must correct before submitting');

    return errs == 0;
}

</script>

<style>

img {
	border: none;
}

#search {
   float: right;
   margin-top: 1em;
   text-align: right;
}

</style>



<link href="css/gvstyle.css" rel="stylesheet" type="text/css" />
</head>

<body>






<script type="text/javascript">

function openAdmin(target) {
	var source = target.getAttribute("href");
	window.open(source, "adminwindow", 
			config="height=450,width=600,toolbar=no,menubar=no,resizable=no,scrollbars=yes,location=no,directories=no,status=no");

}

function validateSearchFormOnSubmit() {

    var elem;
    var errs=0;

    // execute all element validations in reverse order, so focus gets
    // set to the first one in error.
    if (!validatePresent(document.forms.searchform.productId, 'inf_productid')) errs += 1;

    if (errs != 0) alert('You have errors you must correct before submitting');

    return errs == 0;
}

function clearText(field) {
   field.value = "";
}

</script>


<div id="masthead">

<a href="index.php"><img src="images/logo.jpg" width="300" height="50" class="logo"/></a>



</div>

<div id="straplinewrapper">
<div class="strapline2">



<a href="myaccount.php">MY ACCOUNT</a>

</div>
</div>

<div id="navbar">

<a href="productsintro.php">PRODUCTS</a>

<a href="showrooms.php">SHOWROOMS</a>

<a href="stp.php">SALES TEAM PROFESSIONALS</a>

<a href="locate.php">LOCATE A RETAILER</a>

<a href="news.php">PR/NEWS</a>

<a href="hospitality.php">HOSPITALITY</a>

</div>

<div id="wrapper">


<div id="intro-main">

<table width="800" border="0" align="center" cellpadding="0" cellspacing="0">  <tr>    <td width="337"><img src="images/GV-sign.jpg" width="307" height="200" /></td>    <td width="463"><strong>Global Views</strong><br />7301 Ambassador Row &bull; Dallas, TX 75247<br />P 888.956.0030 &bull; F 214.956.0031<br />E <a href="mailto:customerservice@globalviews.com">customerservice@globalviews.com</a><br /><br />We will work hard to meet your expectations of service whether your company is a nationally known multi-chain, the finest of specialty stores, or an indvidually owned business. If you need help please contact our customer service department by filling out the form below, calling, or emailing. They will be happy to assist you Monday - Friday 8am-6pm (Central Time).</td>  </tr></table><br />  <br /><br /><form method="POST" action="contactus.php" id="contactform" onsubmit="return validateOnSubmit()">          <input type="hidden" name="command" value="processcontactus"/><table width="800" border="0" align="center" cellpadding="0" cellspacing="0">  <tr>    <td width="164" align="right">Name </td>    <td width="636"><label>      <input name="name" type="text" id="name" size="50" onchange="validatePresent(this, 'inf_name');"/>             <span id="inf_name" class="error,star">&nbsp;</span>    </label></td>  </tr>  <tr>    <td align="right">Company </td>    <td><label><input name="company" type="text" id="company" size="50" onchange="validatePresent(this, 'inf_company');" />            <span id="inf_company" class="error,star">&nbsp;</span>    </label></td>  </tr>  <tr>    <td align="right">Phone </td>    <td><label><input name="phone" type="text" id="phone" size="50" onchange="validatePresent(this, 'inf_phone');" />            <span id="inf_phone" class="error,star">&nbsp;</span>    </label></td>  </tr>  <tr>    <td align="right">Email </td>    <td><label><input name="email" type="text" id="email" size="50" onchange="validatePresent(this, 'inf_email');" />            <span id="inf_email" class="error,star">&nbsp;</span>    </label></td>  </tr>  <tr>    <td>&nbsp;</td>    <td>&nbsp;</td>  </tr>  <tr>    <td align="right">Question/Comments </td>    <td><label><textarea name="question" cols="50" rows="10" id="question" onchange="validatePresent(this, 'inf_question');"></textarea>            <span id="inf_question" class="error,star">&nbsp;</span>    </label></td>  </tr>  <tr>    <td>&nbsp;</td>    <td>&nbsp;</td>  </tr>  <tr>    <td>&nbsp;</td>    <td><label>      <input type="submit" name="button" id="button" value="Submit" />    </label></td>  </tr>  <tr>    <td>&nbsp;</td>    <td>&nbsp;</td>  </tr>  <tr>    <td>&nbsp;</td>    <td>&nbsp;</td>  </tr></table>
</div>

<div id="footer"><div id="footerlinks"><p><a href="contactus.php">contact us</a>| <a href="marketdates.php">market dates</a>| <a href="termsagreement.php">terms agreement</a>| <a href="EnvironmentalStatement.php">environmental statement</a>| <a href="images/GV-CREDITSHEET.pdf" target="_blank">credit application</a>| <a href="retailtips.php">recipes</a><p><strong><a href="http://www.facebook.com/globalviews" target="_blank">FACEBOOK</a></strong> <img src="images/icons/icon_facebook.gif" width="16" height="16" /> &nbsp;&nbsp;&nbsp;&nbsp;<strong><a href="http://twitter.com/GlobalViews" target="_blank">TWITTER</a></strong> <img src="images/icons/icon_twitter.gif" width="16" height="16" /></p><p><a href="https://www.secure-server.com/art/forms/join_form.html" target="_blank">ART - your industry resource -  join today</a>| <a href="http://www.williamsburgmarketplace.com/webapp/wcs/stores/servlet/HomeView?storeId=10001&catalogId=10602" target="_blank">williamsburg marketplace</a><br /><br /></p></div>&copy;2011 GLOBAL VIEWS. ALL RIGHTS RESERVED.</div>
</div>


</body>