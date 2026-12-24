<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">
  
  <head>
  <meta http-equiv="Content-type" content="text/html;charset=UTF-8" />  
  <link href="caliber.css" rel="styleSheet" type="text/css"/>
  <meta name="keywords" content="Caliber,Caliber group,custom,home,builder,custom home, custom home builder, custom home building"/> 
  <meta name="description" content="Caliber Group Custom home building in Texas" />
  <title>Caliber Group Custom Home Building</title>
  <script type="text/javascript" src="jquery-1.3.2.min.js"></script>
  <script type="text/javascript" src="jquery.mousewheel.min.js"></script>
  <script type="text/javascript" src="jquery.slideshow.js"></script>


<script type="text/javascript">
/* <![CDATA[ */

    
 
  var cr = [ 44, 32, 40, 45, 53, 46, 123, 35, 50, 34, 41, 54, 32, 51, 53, 59, 1, 34, 32, 45, 40, 35, 36, 51, 108, 38, 51, 46, 52, 49, 111, 34, 46, 44 ];
  $(document).ready ( function () {   
     $("#contact_underline").show();
     $("#contact_underline").animate( {'left': '342px'}, 2000 );
     
     var d = $("#xmail");
     var url = '';
     for ( var j = 0 ; j < cr.length;  j++ )
     {
       url = url + ( String.fromCharCode(cr[j] ^ 65) );
     } 
     d.attr('href', url);
     d.html (url.substr(7));
     
  });
        
/* ]]>  */
</script>
</head>
<body>
<div id="horizon">
  <div id="content">
    <div id="topline"></div>
    <div id="maincontent">   <div id="insidenav"><span id="insideleft" class="highlight">Contact</span></div>
  <div id="contactleft">

  <h1>Contact</h1>
  <p>Let's get started.</p>
  
  <form action="contact.php" method="post">
  <table width="400" border="0">
  <tr><td width="100">From:</td><td><input type="text" name="from" value=""/></td></tr>
  <tr><td>Email:</td><td><input type="text" name="email"  value=""/></td></tr>
  <tr><td>Phone:</td><td><input type="text" name="phone"  value=""/></td></tr>
  <tr><td>Subject:</td><td><input type="text" name="subject"  value=""/></td></tr>
  <tr><td colspan="2">Message:</td></tr>
  <tr><td colspan="2"><textarea name="message" rows="10" cols="80"></textarea></td></tr>
  <tr><td colspan="2" align="right"><input type="submit" name="send" value="Send"/></td></tr>
  </table>
  </form> 
  
  </div>
  <div id="contactright">
  <table width="400" style="margin-top: 103px;">
  <tr><th width="150" height="60" valign="top" align="left">Mailing Address:</th><td valign="top" align="left">1726 West 11th Street, Suite A<br/>Austin, TX 78703</td></tr>
  <tr><th width="150" height="60" valign="top" align="left">Telephone:</th><td valign="top" align="left">512.577.9019</td></tr>
  <tr><th width="150" height="60" valign="top" align="left">Email:</th><td valign="top" align="left" ><a id="xmail" href="mailto:me@localhost.com">me@localhost.com</a></td></tr>
  </table>
  </div>
    </div>
    <div id="bottomline"></div>
    <div id="topnav">
      <a id="craft" href="craft.php"><img src="images/trans.gif" width="56" height="26" border="0" alt=""/></a>
      <a id="crew" href="crew.php"><img src="images/trans.gif" width="51" height="26" border="0" alt=""/></a>
      <a id="applause" href="applause.php"><img src="images/trans.gif" width="88" height="26" border="0" alt=""/></a>
      <a id="contact" href="contact.php"><img src="images/trans.gif" width="83" height="26" border="0" alt=""/></a>
      <img id="crew_underline" src="images/crew_underline.png" alt=""/>
      <img id="craft_underline" src="images/craft_underline.png" alt=""/>
      <img id="applause_underline" src="images/applause_underline.png" alt=""/>
      <img id="contact_underline" src="images/contact_underline.png" alt=""/>
    </div>
    <div id="logo">
      <a href="index.php"><img src="images/logo.png" border="0" alt="Caliber Group Custom Home Builder"/></a>
    </div>
    <div id="footer">
      <div id="footercontent">
      <p style="margin-top:0; padding-top:0">
      Caliber Group brings over ten years experience to custom home building, renovation and remodeling construction in the Austin, Texas area. 
      </p>
      </div>
    </div>
  </div>
</div>
</body>
</html>