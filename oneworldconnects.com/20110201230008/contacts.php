<!DOCTYPE HTML PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xml:lang="en"><head>


<html>
<head>
<title>One World Connect Ltd | Ensemble développons l'avenir</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<meta name="keywords" content="One World Connect, Douala, Cameroun, Information Technology, Help Desk" />
<meta name="description" content="One World Connect, Votre Partenaire Technolique Africain" />
 


<link href="css/default.css" rel="stylesheet" type="text/css" />
<meta name="verify-v1" content="lEKLHTm6gbEFNEd8Kb8vTRPVlhA4MwWb3KW9nhOAF+A=" />

<script type="text/javascript" src="highslide/highslide-with-gallery.js"></script>
<link rel="stylesheet" type="text/css" href="highslide/highslide.css" />
<style type="text/css">

.progress{
	width: 2px;
	height: 12px;
	color: black;
	font-size: 10px;
  overflow: hidden;
	background-color: white;
	padding-left: 5px;
}



</style>

<script type="text/javascript">
	hs.graphicsDir = 'highslide/graphics/';
	hs.align = 'center';
	hs.transitions = ['expand', 'crossfade'];
	hs.outlineType = 'rounded-white';
	hs.wrapperClassName = 'controls-in-heading';
	hs.fadeInOut = true;
	//hs.dimmingOpacity = 0.75;

	// Add the controlbar
	if (hs.addSlideshow) hs.addSlideshow({
		//slideshowGroup: 'group1',
		interval: 5000,
		repeat: false,
		useControls: true,
		fixedControls: false,
		overlayOptions: {
			opacity: 1,
			position: 'top right',
			hideOnMouseOut: false
		}
	});
</script>






<script type="text/JavaScript">



function textCounter(field,counter,maxlimit,linecounter) {
	// text width//
	var fieldWidth =  parseInt(field.offsetWidth);
	var charcnt = field.value.length;        

	// trim the extra text
	if (charcnt > maxlimit) { 
		field.value = field.value.substring(0, maxlimit);
	}

	else { 
	// progress bar percentage
	var percentage = parseInt(100 - (( maxlimit - charcnt) * 100)/maxlimit) ;
	document.getElementById(counter).style.width =  parseInt((fieldWidth*percentage)/100)+"px";
	document.getElementById(counter).innerHTML="<div class=style6> &nbsp;&nbsp;&nbsp;Limit: "+percentage+"%</div>"
	// color correction on style from CCFFF -> CC0000
	setcolor(document.getElementById(counter),percentage,"background-color");
	}
}

function setcolor(obj,percentage,prop){
	obj.style[prop] = "rgb(80%,"+(100-percentage)+"%,"+(100-percentage)+"%)";
}

</script>


</head>
<body bgcolor="#FFFFFF" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">
<div align="left">
  <!-- ImageReady Slices (template.psd) -->
<table id="Tabella_01" border="0" cellpadding="0" cellspacing="0">
	
	<tr>
		<td width="10%" background="images/template_0001.jpg">&nbsp;</td>
		<td colspan="4" background="images/template_11.jpg">


<object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=7,0,19,0" width="766" height="326">
          <param name="movie" value="head.swf">
		  <param NAME="wmode" VALUE="transparent">

          <param name="quality" value="high">
          <embed src="head.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash" width="766" height="326" wmode="transparent"></embed>
        </object>
	 


</td>
		<td background="images/template_11.jpg" width="200">;</td>
	    <td background="images/template_11.jpg" width="50%">&nbsp;</td>
	</tr>
	<tr>
		<td background="images/backleft1.jpg">&nbsp;</td>
		<td bgcolor="#F1F1F1">
			<img src="images/template_14.jpg" width="210" height="42" alt=""></td>
	  <td width="301" background="images/template_15.jpg">
	  <div align="center" class="style1">
	 NOS CONTACTS
</div>	   </td>
	  <td colspan="2" bgcolor="#F1F1F1">&nbsp;</td>
		<td background="images/template_16._17.jpg" bgcolor="#F1F1F1">&nbsp;</td>
		<td background="images/template_16._17.gif" bgcolor="#F1F1F1">&nbsp;</td>
	</tr>
	<tr>
		<td colspan="2" valign="top" bgcolor="#027498">
	    <table width="100%" border="0" cellspacing="2" cellpadding="2">
          <tr>
            <td valign="top">&nbsp;&nbsp;</td>
            <td valign="top">
		<br />
	    <p><div align="left" class="style3">

Support technique 
 </div>
	    <div align="justify">
<br />
<html>
<head>
 <script language="JavaScript" src="gen_validatorv2.js" type="text/javascript"></script>

</head>


<table width="200" border="0" cellspacing="0" cellpadding="0">
  <tr>
    <td>&nbsp;</td>
    <td>
	

<form method="post"  name="myform" action="http://localhost/owc/message.php">
 
<p><div class="style2">Entreprise</div>
<input size="24" id="login_email" name="company" value="" type="text"></p>

<p><div class="style2">Email</div>
<input size="24" id="login_email" name="email" value="" type="text"></p>

<p><div class="style2">Requête</div>

<textarea rows='7' cols='19' name="maxcharfield" id="maxcharfield" 
onKeyDown="textCounter(this,'progressbar1',100)" 
onKeyUp="textCounter(this,'progressbar1',100)" 
onFocus="textCounter(this,'progressbar1',100)" >



</textarea><br /></p>

<div id="progressbar1" class="progress"></div>
<script>textCounter(document.getElementById("maxcharfield"),"progressbar1",10)</script>
<br>


</p>


<input name="submit.x" value="Enregistrer" class="button primary" type="submit">

</form>

<script language="JavaScript" type="text/javascript">
//You should create the validator only after the definition of the HTML form
  var frmvalidator  = new Validator("myform");
  frmvalidator.addValidation("company","req","Votre Entreprise");
  frmvalidator.addValidation("company","maxlen=120",
	"Max length  is 120");
 
  
   frmvalidator.addValidation("email","maxlen=50");
  frmvalidator.addValidation("email","req","Saisie un adresse e-mail valide");
  frmvalidator.addValidation("email","email");
  
   
 frmvalidator.addValidation("maxcharfield","req","Saisie un message S.V.P");
  frmvalidator.addValidation("maxcharfield","maxlen=100",
	"Max length  is 100");


</script>

	</td>
    <td>&nbsp;</td>
  </tr>
</table>


</html>

 


</div></td>
           

          </tr>
        </table>
	    


	    </td>
		<td valign="top" bgcolor="#FFFFFF">
		  <div align="center">
			<br>
			
			<table width="100%" border="0" cellspacing="0" cellpadding="10">
  <tr>
    <td width="5%">&nbsp;</td>
    <td width="90%">
      
      <div align="left">
        <p class="style6"><strong>One World Connect Ltd</strong></p>
        <p class="style6">Situé à Akwa<br />
		au Boulevard de la Liberté <br />
Au 1er étage immeuble Drugstore <br />
B.P. 8758 Douala-Cameroun  </p>
        <p class="style6">S.A. au capital de 60 000 000 FCFA<br />
		 Cont.: M030500018577W<br />
		 RC : RC/Dla/2005/B/523<br>
          <br>    
          <br>
		  Bur: + 237 33 42 35 68  <br>
   Fax: + 237 33 42 36 04  <br>
<a class="mail" href="http://www.oneworldconnects.com">www.oneworldconnects.com</a> <br>
<a class="mail" href="mailto:info@oneworldconnects.com">info@oneworldconnects.com</a> </p>
        <p class="style6">&nbsp;</p>
        <p class="style6"><br>
          
          
          
          
        </p>
		
		
		
   
   
   
   
   
   
   
   
   <form  name="myform2" method="post" action="send_mail.php">

     <table border="0" cellspacing="0" cellpadding="0" class="style6">
       <tr>
         <td>Nom: </td>
         <td><input name="lname" style="background-color: #CCCCCC;"   type="text"  size="20" /><br /></td>
       </tr>
       <tr>
         <td>Prénom</td>
         <td><input name="fname" style="background-color: #CCCCCC;" type="text"  size="20" /><br /></td>
       </tr>
       <tr>
         <td>Adresse</td>
         <td><input name="address1" style="background-color: #CCCCCC;" type="text"  size="20" /><br /></td>
       </tr>
       <tr>
         <td>Ville</td>
         <td><input name="ville" style="background-color: #CCCCCC;" type="text"  size="20" /><br /></td>
       </tr>
       <tr>
         <td>Pays</td>
         <td><input name="country" style="background-color: #CCCCCC;" type="text"  size="20" /><br /></td>
       </tr>
       <tr>
         <td>Tel</td>
         <td><input name="tel" style="background-color: #CCCCCC;" type="text"  size="20" /><br /></td>
       </tr>
       <tr>
         <td>Email</td>
         <td><input name="email1" style="background-color: #CCCCCC;" type="text" size="20" /><br /></td>
       </tr>
       <tr>
         <td>Objet</td>
         <td><input name="title" style="background-color: #CCCCCC;" type="text"  size="20" /><br /></td>
       </tr>
       <tr>
         <td colspan="2"><br />
           Message<br /></td>
         </tr>
       <tr>
         <td colspan="2"><textarea name="message1" style="background-color: #CCCCCC;" cols="25" rows="5"></textarea></td>
         </tr>
       <tr>
         <td>&nbsp;</td>
         <td>&nbsp;</td>
       </tr>
       <tr>
         <td>&nbsp;</td>
         <td><input type="submit" name="Submit2" value="Envoyer" />
           &nbsp;
           <input type="reset" name="Submit3" value="Retablir" /></td>
       </tr>
     </table>
     <p><br />
          </p>
   </form>



<script language="JavaScript" type="text/javascript">




//You should create the validator only after the definition of the HTML form
  var frmvalidator  = new Validator("myform2");
  frmvalidator.addValidation("fname","req","Votre Prénom SVP");
  frmvalidator.addValidation("fname","maxlen=120","Max length  is 120");
  frmvalidator.addValidation("lname","req","Votre Nom SVP");
  frmvalidator.addValidation("lname","maxlen=120","Max length  is 120");
  frmvalidator.addValidation("address1","req","Votre adresse SVP");
  frmvalidator.addValidation("address1","maxlen=120", "Max length  is 120");
  frmvalidator.addValidation("email1","maxlen=50");
  frmvalidator.addValidation("email1","req","Type in a valid e-mail address");
  frmvalidator.addValidation("email1","email");
  frmvalidator.addValidation("tel","maxlen=50");
  frmvalidator.addValidation("tel","req","Saisie un No.tel S.V.P");
  frmvalidator.addValidation("message1","req","Saisie un message S.V.P");
  frmvalidator.addValidation("message1","maxlen=450","Max length  is 450");
</script>
		
      </div>
      
	  </td><td width="5%">&nbsp;</td>
  </tr>
</table>


					

		  </div>
			
			

	
	
			
	  </td>
		<td colspan="3" rowspan="4" bgcolor="#F1F1F1" valign="top"><div align="center">
		<br>
		
          <table width="100%" border="0" cellspacing="0" cellpadding="10">
            <tr>
              <td width="5%">&nbsp;</td>
              <td width="90%">

<div align="left" class="style3">

Actualité
 </div>


</td>
              <td width="5%">&nbsp;</td>
            </tr>
          </table>
		   
          <table width="100%" border="0" cellspacing="0" cellpadding="10">
            <tr>
              <td width="5%">&nbsp;</td>
              <td width="90%" bgcolor="#FFFFFF"><div align="justify">



 



</span></div></td>
              <td width="5%">&nbsp;</td>
            </tr>
          </table>
		  
		    
		     <br>
          <table width="100%" border="0" cellspacing="0" cellpadding="10">
            <tr>
              <td width="5%">&nbsp;</td>
              <td width="90%"bgcolor="#FFFFFF">
			    <div align="center">
				<a href="images/big/map.jpg" class="highslide" onclick="return hs.expand(this)">
				<img src="images/ltl/map.jpg" alt="" width="235" height="167" / border="0"></a>				</div></td>
              <td width="5%">&nbsp;</td>
            </tr>
          </table>
		  <br>
		      <br>
          <table width="100%" border="0" cellspacing="0" cellpadding="10">
            <tr>
              <td width="5%">&nbsp;</td>
              <td width="90%"bgcolor="#FFFFFF">
			    <div align="center">
				<a href="images/big/entrance.jpg" class="highslide" onclick="return hs.expand(this)">
				<img src="images/ltl/entrance.jpg" alt="" width="235" height="167" / border="0"></a>				</div></td>
              <td width="5%">&nbsp;</td>
            </tr>
          </table>
		  <br>
		
		  
		   
		  
		</div>
		     </td>
		<td rowspan="4" background="images/rss.jpg">&nbsp;</td>
	</tr>
	
	<tr>
		<td height="1" colspan="2" bgcolor="#FFFFFF"><img src="images/1pixel.jpg" width="1" height="1"></td>
	  <td rowspan="3">
		
			    <div align="center">
		  
<table width="100%" border="0" cellspacing="0" cellpadding="10">
  <tr>
    <td width="5%">&nbsp;</td>
    <td width="90%">
</div></td>
    <td width="5%">&nbsp;</td>
  </tr>
</table>

	

	    <div align="center"></td>
	</tr>
	<tr>
	  <td height="5" colspan="2" bgcolor="#6D6D6D" valign="top">
	  <table width="100%" border="0" cellspacing="2" cellpadding="2">
          <tr>
		       <td valign="top">&nbsp;&nbsp;</td>
            <td valign="top">
			
			<br />
<p><div align="left" class="style3"> Publicité  </div>
<br />
	    <div align="left">


		   <div align="left"><img src="images/3-12-08-moto-logo.jpg" width="150" height="36" border="0" /></div>
 

	<br />    


</td>
            <td>&nbsp;&nbsp;</td>
          </tr>
        </table>
	  </td>
    </tr>
	<tr height="1">
	  <td colspan="2" bgcolor="#FFFFFF"><img src="images/pixel.jpg" width="1" height="1"></td>
    </tr>
	<tr>
		<td bgcolor="#B1B1B1">
		</td>
		<td bgcolor="#FFFFFF">
			<img src="images/template_32.jpg" width="210" height="25" alt=""></td>
		<td>&nbsp;</td>
		<td colspan="3" bgcolor="#FFFFFF"><img src="images/template_32_colonna2.jpg" width="301" height="25"></td>
		<td>&nbsp;</td>
	</tr>
	<tr>
		<td bgcolor="#FFFFFF">&nbsp;</td>
		<td bgcolor="#FFFFFF">&nbsp;</td>
		<td width="301">
			<img src="images/template_39.jpg" width="301" height="17" alt="">			</td>
		<td background="images/template_41.jpg">&nbsp;</td>
		<td>
			<img src="images/template_41.jpg" width="121" height="17" alt=""></td>
		<td bgcolor="#FFFFFF">&nbsp;</td>
	    <td>&nbsp;</td>
	</tr>
	<tr>
		<td colspan="3" background="images/template_45.jpg">
<div align="center">
		<a class="navigator" href="index.php">Home</a>
		<span class="style5"> | </span>
		<a class="navigator" href="services.php">Services</a>
		<span class="style5"> | </span>
		<a class="navigator" href="vosbesoin.php">Vos Besoins</a>
		<span class="style5"> | </span>
		<a class="navigator" href="team.php">Team OWC</a>
		<span class="style5"> | </span>
		<a class="navigator" href="contacts.php">Contacts</a>
		<span class="style5"> | </span>
	    <a class="navigator" href="formations.php">Formations</a>
		<span class="style5"> | </span>
		<a class="navigator" href="projets.php">Projets</a>			
		<span class="style5"> | </span> 
		<a class="navigator" href="references.php">References</a>	
        <span class="style5"> | </span> 
		<a class="navigator" href="http://webmail.opentransfer.com/horde/imp/login.php?new_lang=fr_FR" target="_new">Mail Horde</a>	

	</div> 

		</td>
		<td background="images/template_47.jpg">
			<img src="images/template_46.jpg" width="132" height="89" alt=""></td>
		<td colspan="2" align="right" valign="middle" background="images/template_47.jpg">
		<br><br>
		<SPAN class="style2">meilleure vue   jusqu'&agrave;&nbsp; </SPAN></td>
		<td valign="middle" background="images/template_47.jpg">
		<br><br>
		<span class="style2"> 1024 x 768</span></td>
	</tr>
	<tr>
		<td colspan="6">
<span class="style6">&nbsp;One World Connect Ltd &reg; - www.oneworldconnects.com - info@oneworldconnects.com</span>
 
</td>
		<td>&nbsp;</td>
	</tr>
</table>
</div>
<!-- End ImageReady Slices -->
</body>
</html>







 









 