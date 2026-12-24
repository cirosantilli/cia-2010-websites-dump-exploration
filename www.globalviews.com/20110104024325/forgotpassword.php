<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"    "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"><html xmlns="http://www.w3.org/1999/xhtml"><head><meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" /><title>GLOBAL VIEWS | forgot password</title><style>#search {   float: right;   margin-top: 1em;   text-align: right;}li {	margin-top: 10px;	margin-bottom: 10px;	text-transform: upper;}</style><script type="text/javascript" src="scripts/formval.js"></script><link href="css/gvstyle.css" rel="stylesheet" type="text/css" /></head><body>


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

</div><script type="text/javascript">// Only script specific to this form goes here.// General-purpose routines are in a separate file.  function validateOnSubmit() {	var elem;    var errs=0;        // execute all element validations in reverse order, so focus gets    // set to the first one in error.    if (!validatePresent(document.forms.forgotpasswordform.email, 'inf_userid')) errs += 1;    if (errs != 0) alert('You have errors you must correct before submitting');    return errs == 0;}</script><div id="wrapper"><div id="sidebar"><div id="categories"><h1>MY ACCOUNT</h1><ul>   	<li class="categoryname"><a href="login.php">LOGIN</a></li>               <li class="categoryname"><a href="forgotpassword.php">FORGOT PASSWORD</a></li>                <li class="categoryname"><a href="createNewAccount.php">CREATE WEB ACCOUNT</a></li>    </ul></div></div><div id="main">	<img src="images/forgotpassword-intro.jpg" width="650"/>        <div id="search">        	   <form method="POST" action="forgotpassword.php" id="forgotpasswordform"  	         onsubmit="return validateOnSubmit()">           <p>           <span id="inf_userid" class="error">&nbsp;</span>                      Email            <input name="email" type="text" class="inputext" value="" size="20"                  onchange="validatePresent(this, 'inf_userid');"/>           </p>           <p>           <input type="submit" class="redbtn" value="SUBMIT"></p>           </p> 	    </form>     </div></div><div id="footer"><div id="footerlinks"><p><a href="contactus.php">contact us</a>| <a href="marketdates.php">market dates</a>| <a href="termsagreement.php">terms agreement</a>| <a href="EnvironmentalStatement.php">environmental statement</a>| <a href="images/GV-CREDITSHEET.pdf" target="_blank">credit application</a>| <a href="retailtips.php">recipes</a><p><strong><a href="http://www.facebook.com/globalviews" target="_blank">FACEBOOK</a></strong> <img src="images/icons/icon_facebook.gif" width="16" height="16" /> &nbsp;&nbsp;&nbsp;&nbsp;<strong><a href="http://twitter.com/GlobalViews" target="_blank">TWITTER</a></strong> <img src="images/icons/icon_twitter.gif" width="16" height="16" /></p><p><a href="https://www.secure-server.com/art/forms/join_form.html" target="_blank">ART - your industry resource -  join today</a>| <a href="http://www.williamsburgmarketplace.com/webapp/wcs/stores/servlet/HomeView?storeId=10001&catalogId=10602" target="_blank">williamsburg marketplace</a><br /><br /></p></div>&copy;2011 GLOBAL VIEWS. ALL RIGHTS RESERVED.</div></div></body>