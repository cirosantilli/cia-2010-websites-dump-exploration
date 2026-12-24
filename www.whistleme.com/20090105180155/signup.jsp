<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">

<HTML>
<HEAD>
<TITLE>whistleMe - music to your mobile!!!</TITLE>
<link rel="stylesheet" type="text/css" href="whistleme.net.css">
</HEAD>

<BODY>

<DIV id="front_page_header">
<IMG SRC="images/animated.logo.760.gif">
</DIV>

<DIV id="standard_page_content">
<H1>Register With WhistleMe</H1>
<P>Enter your band details below. You will need to provide the name of your
band and come up with a unique band ID to use with the whistleMe service.

</P>

<P>Be aware that the BandID will be the unique ID that people have to key in to
access your material over their mobile phone connection. For this reason it is encouraged to keep this short and less
than 10 characters.</P>
<P>You will also need to provide a valid email address for the registration process to
be completed.
<script type="text/javascript" language="JavaScript">
function noenter() 
{
  return !(window.event && window.event.keyCode == 13); 
}
</script>



<FORM id="bandRegistrationForm" name="bandRegistrationForm" method="POST" 
 action="http://www.whistleme.com/servlet/net.whistleme.SignupVerify1">
<TABLE>
<TR>
	<TD>Email Address</TD>
	<TD><INPUT TYPE="text" NAME="form_email" id="form_email" SIZE="40" onkeypress="return noenter()" value="" maxlength="40"></TD>
	<TD id="validate_email">&nbsp;</TD>
</TR>
<TR>
	<TD>Band Name</TD>
	<TD><INPUT TYPE="text" NAME="form_bandName" id="form_bandName" SIZE="40" onkeypress="return noenter()" value="" maxlength="40"></TD>
	<TD id="validate_bandName">&nbsp;</TD>
</TR>

<TR>
	<TD>Band ID</TD>
	<TD><INPUT TYPE="text" NAME="form_bandID" id="form_bandID" SIZE="30" onkeypress="return noenter()" value="" maxlength="10"></TD>
	<TD id="validate_bandID">UNIQUE id for your band. Letters and digits only.</TD>
</TR>
<TR>
<TD><B>Magic Word</B></TD>
<TD><input type="button" name="magic_word" id="magic_word" value="First, Click to generate the magic word." onClick="setCapWord()"></TD>
<TD></TD>
</TR>
<TR>
<TD><B>Magic 3 Letters</B></TD>
<TD colspan="2">Enter the last 3 letters of the magic word here: <INPUT TYPE="text" NAME="form_userCap" id="form_userCap" SIZE="5" onkeypress="return noenter()" value="" maxlength="5"></TD>
 <TD id="validate_captcha">&nbsp;</TD>
</TR>
<TR>
	<TD></TD>
	<TD><INPUT TYPE="checkbox" id="form_terms" NAME="form_terms" onkeypress="return noenter()">I have read the <A HREF="terms.html" target="_blank">Terms and Conditions</A></TD>
	<TD id="validateTerms">&nbsp;</TD>
</TR>
<TR>
	<TD></TD>
	<TD><input type="submit"><input type="reset"></TD>
	<TD><input type="hidden" id="form_capWord" name="form_capWord" value="unset"> 
	</TD>
</TR>
</TABLE>
</FORM>
<SCRIPT LANGUAGE="JavaScript">
<!--
// Use the following variable to specify 
// the number of random words
var NumberOfWords = 30 ;

var words = new BuildArray(NumberOfWords) ;

// Use the following variables to 
// define your random words:
words[1] =  "bowie"
words[2] =  "lopez"
words[3] =  "seasonal"
words[4] =  "gracefully"
words[5] =  "dodecahedron"
words[6] =  "lowlife"
words[7] =  "freedom"
words[8] =  "evolution"
words[9] =  "cupidity"
words[10] = "busker"
words[11] = "disconcert"
words[12] = "factotum"
words[13] = "mahmood"
words[14] = "coevel"
words[15] = "erudite"
words[16] = "riparian"
words[17] = "ostensiable"
words[18] = "cataract"
words[19] = "monomania"
words[20] = "stanch"
words[21] = "persuasion"
words[22] = "leaflet"
words[23] = "grange"
words[24] = "nintendo"
words[25] = "librarian"
words[26] = "wholesome"
words[27] = "folders"
words[28] = "nashville"
words[29] = "leicester"
words[30] = "russia"

function BuildArray(size)
{
    this.length = size ;
    for (var i = 1; i <= size; i++)
	{
        this[i] = null ; 
	}
    return this ;
}

var clicked = 0 ;

function setCapWord() 
{
    // Generate a random number between 1 and NumberOfWords
    var rnd = Math.ceil(Math.random() * NumberOfWords) ;
	if( clicked == 0 )
	{
	    // Display the word inside the text box
	    document.bandRegistrationForm.magic_word.value = words[rnd] ;
		document.bandRegistrationForm.form_capWord.value = words[rnd] ;
	}
	clicked = 1 ;
}
//-->
</SCRIPT>


</P>
<P>If you already have a whistleMe account please <A HREF="http://www.whistleme.com">login</A>.
</P>
</DIV>

<DIV id="bottom_banner">
<A HREF="privacy.html">Privacy Policy</A> - 
<A HREF="terms.html">Terms and Conditions</A> - 
<A HREF="contact.html">Contact Us</A> &copy; 2007 WhistleMe.net
</DIV>

</BODY>
</HTML>
