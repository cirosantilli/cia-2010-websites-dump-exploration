<html>
<head>
<title>normal</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<!-- ImageReady Preload Script (normal.psd) -->
<script type="text/javascript">
<!--

function newImage(arg) {
	if (document.images) {
		rslt = new Image();
		rslt.src = arg;
		return rslt;
	}
}

function changeImages() {
	if (document.images && (preloadFlag == true)) {
		for (var i=0; i<changeImages.arguments.length; i+=2) {
			document[changeImages.arguments[i]].src = changeImages.arguments[i+1];
		}
	}
}

var preloadFlag = false;
function preloadImages() {
	if (document.images) {
		normal_03_over = newImage("images/normal_03-over.gif");
		normal_05_over = newImage("images/normal_05-over.gif");
		normal_07_over = newImage("images/normal_07-over.gif");
		normal_09_over = newImage("images/normal_09-over.gif");
		normal_11_over = newImage("images/normal_11-over.gif");
		normal_19_over = newImage("images/normal_19-over.gif");
		normal_21_over = newImage("images/normal_21-over.gif");
		normal_23_over = newImage("images/normal_23-over.gif");
		normal_25_over = newImage("images/normal_25-over.gif");
		preloadFlag = true;
	}
}

// -->
</script>
<script language="JavaScript" type="text/JavaScript">
<!--
function MM_findObj(n, d) { //v4.01
  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}
  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
  for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document);
  if(!x && d.getElementById) x=d.getElementById(n); return x;
}

function dsp(loc){
   if(document.getElementById){
      var foc=loc.firstChild;
      foc=loc.firstChild.innerHTML?
         loc.firstChild:
         loc.firstChild.nextSibling;
      foc.innerHTML=foc.innerHTML=='+'?'-':'+';
      foc=loc.parentNode.nextSibling.style?
         loc.parentNode.nextSibling:
         loc.parentNode.nextSibling.nextSibling;
      foc.style.display=foc.style.display=='block'?'none':'block';}}

if(!document.getElementById)
   document.write('<style type="text/css"><!--\n'+
      '.dspcont{display:block;}\n'+
      '//--></style>');
//-->
</script>
<script language="javascript" type="text/javascript">
<!--
cities = new Array(
	new Array(
		new Array("MAY 2010",396),
	new Array("JUN 2010",397),
	new Array("JUL 2010",398),
	new Array("AUG 2010",399),
	new Array("SEP 2010",400)),
	new Array(
		new Array("APR 2010",369),
	new Array("MAY 2010",380),
	new Array("JUN 2010",381),
	new Array("JUL 2010",373),
	new Array("AUG 2010",374),
	new Array("SEP 2010",375),
	new Array("OCT 2010",376),
	new Array("NOV 2010",377),
	new Array("DEC 2010",378)),
	new Array(
		new Array("APR 2010",384),
	new Array("MAY 2010",385),
	new Array("AUG 2010",386),
	new Array("SEP 2010",387),
	new Array("OCT 2010",389),
	new Array("NOV 2010",390),
	new Array("JUL 2010",391)),
	new Array(
		new Array("APR 2010",392),
	new Array("MAY 2010",401),
	new Array("JUN 2010",405),
	new Array("JUL 2010",393),
	new Array("AUG 2010 ",419),
	new Array("SEP 2010",402),
	new Array("OCT 2010",410),
	new Array("NOV 2010",417)),
	new Array(
		new Array("APR 2010",416),
	new Array("MAR 2010",418)),
	new Array(
		new Array("MAY 2010",411),
	new Array("JUN 2010",412),
	new Array("JUL 2010",394),
	new Array("AUG 2010",413),
	new Array("SEP 2010",415)),
	null, 
	new Array(
		new Array("")
	)
);cruises = new Array(
	new Array(
		new Array("La Marguerite",177),
	new Array("ms  Amalegro ",73),
	new Array("ms Amacello",77),
	new Array("ms Amadante",172),
	new Array("ms Amalyra",176)),
	new Array(
		new Array("Azamara Journey",150)),
	new Array(
		new Array("Celebrity Equinox",159),
	new Array("Celebrity Solstice",134),
	new Array("Constellation",189)),
	new Array(
		new Array("Costa Classica",178),
	new Array("Costa Deliziosa",185),
	new Array("Costa Luminosa",171),
	new Array("Costa Pacifica",170)),
	new Array(
		new Array("Constellation",187)),
	new Array(
		new Array("Queen Mary 2",118)),
	new Array(
		new Array("ms Amsterdam",181)),
	new Array(
		new Array("MSC Fantasia",123),
	new Array("MSC Musica",104),
	new Array("MSC Splendida",146)),
	new Array(
		new Array("Norwegian Gem",180),
	new Array("Norwegian Jade",179),
	new Array("Norwegian Sun",184),
	new Array("Pride Of America",101)),
	new Array(
		new Array("Insignia",56),
	new Array("Nautica",57),
	new Array("Regatta",58)),
	new Array(
		new Array("Coral Princess",182),
	new Array("Crown/Ruby Princess",186),
	new Array("Diamond Princess",122),
	new Array("Emerald Princess",35),
	new Array("Island Princess",115),
	new Array("Ocean Princess",175),
	new Array("Pacific Princess",173),
	new Array("Ruby Princess",114),
	new Array("Sapphire Princess",31),
	new Array("Star Princess",124)),
	new Array(
		new Array("BrillianceOfTheSeas",157),
	new Array("IndependenceOfTheSea",155),
	new Array("Jewel Of The Seas",154),
	new Array("Legend Of The Seas",135),
	new Array("Liberty Of The Seas",44),
	new Array("Oasis of the Seas",183)),
	new Array(
		new Array("Silver Shadow",143),
	new Array("Silver Whisper",140),
	new Array("Silver Wind",142)),
	null, 
	new Array(
		new Array("")
	)
);   

	function fillSelectFromArray(selectCtrl, itemArray, goodPrompt, badPrompt, defaultItem) { 
		var i, j; 
		var prompt; 
		// empty existing items 
		for (i = selectCtrl.options.length; i >= 0; i--) { 
			selectCtrl.options[i] = null; 
		} 
		prompt = (itemArray != null) ? goodPrompt : badPrompt; 
		if (prompt == null) { 
			j = 0; 
		} 
		else { 
			selectCtrl.options[0] = new Option(prompt); 
			j = 1; 
		} 
		if (itemArray != null) { 
			// add new items 
			for (i = 0; i < itemArray.length; i++) { 
				selectCtrl.options[j] = new Option(itemArray[i][0]); 
				if (itemArray[i][1] != null) { 
					selectCtrl.options[j].value = itemArray[i][1]; 
				} 
				j++; 
			} 
			// select first item (prompt) for sub list 
			selectCtrl.options[0].selected = true; 
		} 
	} 

function checking(){
	if (document.main.City.value=="") {
		alert("Please select Destination and Sailing Date!");
	}
	else {
		main.submit();
	}
}

function checking2(){
	if (document.main.Cruise.value=="") {
		alert("Please select Cruise Line and Cruise!");
	}
	else {
		main.action="./scripts/new_dest_proc2.php"
		main.submit();
	}
}

function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}

function MM_swapImgRestore() { //v3.0
  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;
}

function MM_swapImage() { //v3.0
  var i,j=0,x,a=MM_swapImage.arguments; document.MM_sr=new Array; for(i=0;i<(a.length-2);i+=3)
   if ((x=MM_findObj(a[i]))!=null){document.MM_sr[j++]=x; if(!x.oSrc) x.oSrc=x.src; x.src=a[i+2];}
}
//-->
</script>
<!-- End Preload Script -->
<link href="style/uv.css" rel="stylesheet" type="text/css">
<style type="text/css">
<!--
.style1 {
	font-family: Arial, Helvetica, sans-serif;
	font-weight: bold;
	font-size: 11px;
}
.style5 {color: #FFFFFF; font-size: 12px; }
.style6 {font-size: 11px}
.style7 {font-size: 12px}
.style14 {font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #003399; }
.style16 {font-family: Arial, Helvetica, sans-serif; font-weight: bold; font-size: 11px; color: #0000FF; }
.style17 {color: #004990}
-->
</style>
</head>
<body bgcolor="#FFFFFF" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0" onLoad="preloadImages();MM_preloadImages('images/index_15-over.gif','images/index_18-over.gif','images/index_20-over.gif','images/index_23-over.gif','images/index_25-over.gif')">
<!-- ImageReady Slices (normal.psd) -->
<table id="Table_01" width="993" height="1184" border="0" cellpadding="0" cellspacing="0">
	<tr>
		<td height="122" colspan="13">
			<img src="images/normal_01.gif" width="992" height="122" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="1" height="122" alt=""></td>
	</tr>
	<tr>
		<td height="21" colspan="2">
			<img src="images/normal_02.gif" width="695" height="21" alt=""></td>
		<td>
			<a href="index.php"
				onmouseover="changeImages('normal_03', 'images/normal_03-over.gif'); return true;"
				onmouseout="changeImages('normal_03', 'images/normal_03.gif'); return true;"
				onmousedown="changeImages('normal_03', 'images/normal_03-over.gif'); return true;"
				onmouseup="changeImages('normal_03', 'images/normal_03-over.gif'); return true;">
				<img name="normal_03" src="images/normal_03.gif" width="32" height="21" border="0" alt=""></a></td>
		<td>
			<img src="images/normal_04.gif" width="15" height="21" alt=""></td>
		<td>
			<a href="#"
				onmouseover="changeImages('normal_05', 'images/normal_05-over.gif'); return true;"
				onmouseout="changeImages('normal_05', 'images/normal_05.gif'); return true;"
				onmousedown="changeImages('normal_05', 'images/normal_05-over.gif'); return true;"
				onmouseup="changeImages('normal_05', 'images/normal_05-over.gif'); return true;">
				<img name="normal_05" src="images/normal_05.gif" width="32" height="21" border="0" alt=""></a></td>
		<td>
			<img src="images/normal_06.gif" width="13" height="21" alt=""></td>
		<td colspan="3">
			<a href="aboutus.php"
				onmouseover="changeImages('normal_07', 'images/normal_07-over.gif'); return true;"
				onmouseout="changeImages('normal_07', 'images/normal_07.gif'); return true;"
				onmousedown="changeImages('normal_07', 'images/normal_07-over.gif'); return true;"
				onmouseup="changeImages('normal_07', 'images/normal_07-over.gif'); return true;">
				<img name="normal_07" src="images/normal_07.gif" width="55" height="21" border="0" alt=""></a></td>
		<td>
			<img src="images/normal_08.gif" width="13" height="21" alt=""></td>
		<td>
			<a href="#"
				onmouseover="changeImages('normal_09', 'images/normal_09-over.gif'); return true;"
				onmouseout="changeImages('normal_09', 'images/normal_09.gif'); return true;"
				onmousedown="changeImages('normal_09', 'images/normal_09-over.gif'); return true;"
				onmouseup="changeImages('normal_09', 'images/normal_09-over.gif'); return true;">
				<img name="normal_09" src="images/normal_09.gif" width="63" height="21" border="0" alt=""></a></td>
		<td>
			<img src="images/normal_10.gif" width="13" height="21" alt=""></td>
		<td>
			<a href="#"
				onmouseover="changeImages('normal_11', 'images/normal_11-over.gif'); return true;"
				onmouseout="changeImages('normal_11', 'images/normal_11.gif'); return true;"
				onmousedown="changeImages('normal_11', 'images/normal_11-over.gif'); return true;"
				onmouseup="changeImages('normal_11', 'images/normal_11-over.gif'); return true;">
				<img name="normal_11" src="images/normal_11.gif" width="61" height="21" border="0" alt=""></a></td>
		<td>
			<img src="images/spacer.gif" width="1" height="21" alt=""></td>
	</tr>
	<tr>
		<td rowspan="15" valign="top" bgcolor="#002951">
		<a href="#"
				onmouseover="changeImages('normal_18', 'images/normal_18-over.gif'); return true;"
				onmouseout="changeImages('normal_18', 'images/normal_18.gif'); return true;"
				onmousedown="changeImages('normal_18', 'images/normal_18-over.gif'); return true;"
				onmouseup="changeImages('normal_18', 'images/normal_18-over.gif'); return true;"></a>
		<a href="#"
				onmouseover="changeImages('normal_20', 'images/normal_20-over.gif'); return true;"
				onmouseout="changeImages('normal_20', 'images/normal_20.gif'); return true;"
				onmousedown="changeImages('normal_20', 'images/normal_20-over.gif'); return true;"
				onmouseup="changeImages('normal_20', 'images/normal_20-over.gif'); return true;"></a>
		<a href="#"
				onmouseover="changeImages('normal_24', 'images/normal_24-over.gif'); return true;"
				onmouseout="changeImages('normal_24', 'images/normal_24.gif'); return true;"
				onmousedown="changeImages('normal_24', 'images/normal_24-over.gif'); return true;"
				onmouseup="changeImages('normal_24', 'images/normal_24-over.gif'); return true;"></a>
		<a href="#"
				onmouseover="changeImages('normal_26', 'images/normal_26-over.gif'); return true;"
				onmouseout="changeImages('normal_26', 'images/normal_26.gif'); return true;"
				onmousedown="changeImages('normal_26', 'images/normal_26-over.gif'); return true;"
				onmouseup="changeImages('normal_26', 'images/normal_26-over.gif'); return true;"></a>
		<table width="176" border="0" align="center" cellpadding="0" cellspacing="0">
          <tr>
            <td width="177" valign="top"><img src="images/normal_12.gif" width="176" height="16"></td>
          </tr>
          <tr>
            <td valign="top"><a href="destinations.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image56','','images/index_15-over.gif',1)"><img src="images/index_15.gif" name="Image56" width="176" height="22" border="0"></a><a href="destinations.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image51','','images/index_15-over.gif',1)"></a></td>
          </tr>
          <tr>
            <td valign="top"><img src="images/normal_17.gif" width="176" height="16"></td>
          </tr>
          <tr>
            <td valign="top"><a href="special.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image52','','images/index_18-over.gif',1)"><img border="0" src="images/index_18-over.gif" width="176" height="22"></a></td>
          </tr>
          <tr>
            <td valign="top"><img src="images/normal_19.gif" width="176" height="16"></td>
          </tr>
          <tr>
            <td valign="top"><a href="theme.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image53','','images/index_20-over.gif',1)"><img src="images/index_20.gif" name="Image53" width="176" height="22" border="0"></a></td>
          </tr>
          <tr>
            <td valign="top"><img src="images/normal_21.gif" width="176" height="16"></td>
          </tr>
          <tr>
            <td valign="top"><a href="promotion.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image54','','images/index_23-over.gif',1)"><img src="images/index_23.gif" name="Image54" width="176" height="22" border="0"></a></td>
          </tr>
		  <td valign="top"><img src="images/normal_25.gif" width="176" height="16"></td>
          </tr>
		   <tr>
            <td height="20" valign="top"><a href="http://www.jetour-holiday.com/chi/cruise/cruise.php" target="_blank" onMouseOver="MM_swapImage('Image57','','images/CruisesTour2.gif',1)" onMouseOut="MM_swapImgRestore()"><img src="images/Cruises_Tour1.gif" name="Image57" width="176" height="22" border="0"></a><a href="contact.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image55','','images/index_25-over.gif',1)"></a></td>
          <tr>
            <td valign="top"><img src="images/normal_25.gif" width="176" height="16"></td>
          </tr>
		   <tr>
            <td height="20" valign="top"><a href="contact.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image55','','images/index_25-over.gif',1)"><img src="images/index_25.gif" name="Image55" width="176" height="22" border="0"></a></td>
          </tr>
		   <tr>
            <td height="20" valign="top"><a href="#" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image55','','images/index_25-over.gif',1)"><img border="0" src="images/normal_27.gif" width="176" height="435"></a></td>
          </tr>
        </table></td>
		<td colspan="7" rowspan="15" valign="top"><div align="center">
		  
		    <object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=7,0,19,0" width="625" height="125">
		      <param name="movie" value="swf/banner1.swf">
		      <param name="quality" value="high">
		      <embed src="swf/banner1.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash" width="625" height="125"></embed>
		    </object>
		    <table width="625" border="0" cellspacing="0" cellpadding="0">
              <tr>
                <td width="375" height="46" align="left" valign="middle" ><span class="style14"><strong>&nbsp;Early Bird Cruises</strong></span></td>
                <td width="10" height="46" align="left" valign="middle" ></td>
                <td height="46" align="left" valign="bottom" >&nbsp;</td>
              </tr>
            </table>
	        <table width="625"  border="1" cellspacing="0" cellpadding="0" style="border-collapse: collapse" bordercolor="#B9C6CE">
              <tr bgcolor="#002BAA" class="tableTitleSmallWhite" height="25">
                <th width="46" style="font-family:arial; font-size:14px;"><span class="style5 style6">Code</span></th>
                <th width="137" style="font-family:arial; font-size:14px;"><span class="style5 style6">Ship Name</span></th>
                <th width="74" style="font-family:arial; font-size:14px;"><span class="style5 style6">Cruise Line</span></th>
                <th width="253" style="font-family:arial; font-size:14px;"><span class="style5 style6">Package</span></th>
                <th width="103" style="font-family:arial; font-size:14px;"><span class="style5 style6">Booking</span></th>
              </tr>
              <!-- Begin Package iteration -->
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CC_AISA _0612_CLASSICA_CO                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Classica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Costa Logo 00.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CC_AISA _0612_CLASSICA_CO.pdf">
                  6晚_香港_下龍灣_峴港_三亞_香港超值海上假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=294" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book294','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book294"  border="0" id="book294"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10AM_N_EUR_0712_JOURNEY_CO                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Azamara Journey                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Azamara.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10AM_N_EUP_0712_JOURNEY_CO.pdf">
                  12晚_冰島及峽灣_ 海上假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=293" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book293','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book293"  border="0" id="book293"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CE_N_EUR_0703_CONST_CO                  </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Constellation                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Celebrity Cruises.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CE_N_EUP_0703_CONST_CO.pdf">
                  12 Night Scandinavia & Russia Cruise                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=292" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book292','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book292"  border="0" id="book292"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CECX_EUR_1005_EQUINOX_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Celebrity Equinox                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Celebrity Cruises.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CE_EUR_1005_EQUINOX_CO.pdf">
                  15日 歐洲及聖地之旅_郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=291" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book291','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book291"  border="0" id="book291"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRCX_KA_ASIA_0429_DIAMOND_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Diamond Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRCX_KA_ASIA_0429_DIAMOND_FP.pdf">
                  10晚_北京/天津_大連_青島_釜山_海參威_札幌郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=290" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book290','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book290"  border="0" id="book290"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCCX_KA_ASIA_0520_CLASSICA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Classica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Costa Logo 02.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCCX_KA_ASIA_0520_CLASSICA_FP.pdf">
                  7 晚_香港_上海_鹿兒島_沖繩_香港超值郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=289" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book289','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book289"  border="0" id="book289"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCCX_ASIA_0507_CLASSICA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Classica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Costa Logo 02.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCCX_ASIA_0507_CLASSICA_FP.pdf">
                  4 晚_香港_上海_福岡_濟州_上海_香港超值郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=288" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book288','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book288"  border="0" id="book288"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRMU_ALASKA_0626_COR_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Coral Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRMU_ALASKA_0626_COR_FP.pdf">
                  13天_阿拉斯加 野地風情之旅_郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=287" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book287','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book287"  border="0" id="book287"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAC_ALASKA_0808_0822_ISLAND_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Island Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAC_ALASKA_0808_0822_ISLAND_FP.pdf">
                  15天_阿拉斯加 野地風情之旅_郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=286" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book286','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book286"  border="0" id="book286"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10RCMU_ASIA_0718_LEGEND_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Legend Of The Seas                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/RCIL 07.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10RCMU_ASIA_0718_LEGEND_FP.pdf">
                  8日_中國_韓國_日本郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=285" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book285','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book285"  border="0" id="book285"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_KL_E_MED_MAY_SEP_RUBY_FP_V3                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_KL_E_MED_MAY_SEP_RUBY_FP_V3.pdf">
                  15天_地中海全覽                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=284" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book284','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book284"  border="0" id="book284"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_SCAN_JUN_AUG_STAR_FP_V4                 </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Star Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_SCAN_JUN_AUG_STAR_FP_V4.pdf">
                  13天_東北歐及俄羅斯_郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=283" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book283','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book283"  border="0" id="book283"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_KL_E_MED_MAY_SEP_RUBY_FP_v2                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_KL_E_MED_MAY_SEP_RUBY_FP_v2.pdf">
                  15天_地中海全覽 _郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=282" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book282','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book282"  border="0" id="book282"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10AMALH_R_DANUBE _AG_1023_1030_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  La Marguerite                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/AMA_Logo_shadow copy.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10AMALH_E_R_DANUBE _1023_1030_ Amadante_FP.pdf">
                  10天多瑙河_河船假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=281" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book281','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book281"  border="0" id="book281"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10AMALH_E_E.Rhine_1028_ Amalegro_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  ms  Amalegro                 </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/AMA_Logo_shadow copy.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10AMALH_E_E.Rhine_1028_ Amalegro_FP.pdf">
                  10天萊茵河_河船假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=280" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book280','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book280"  border="0" id="book280"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRCX_ASIA_0430_DIA_FP_V                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Diamond Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PR CX_ASIA_0430_DIA_FP_V3.pdf">
                  10天_中國、韓國、俄羅斯、日本_郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=279" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book279','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book279"  border="0" id="book279"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PR_Med_0514_0621_0808_Crwn_Rby_CO                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Crown/Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PR_E.Med_0514_0621_0808_Crown_Ruby_CO.pdf">
                  15天 -希臘小島及地中海  郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=278" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book278','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book278"  border="0" id="book278"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PR_AF_E_MED_0528_0901_RUBY_FP_V2                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PR_AF_E_MED_0528_0901_RUBY_FP_V2.pdf">
                  15天-地中海全覽  郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=277" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book277','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book277"  border="0" id="book277"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF/KL_E_MED_MAY_SEP_RUBY_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_KL_E_MED_MAY_SEP_RUBY_FP.pdf">
                  15天  - 地中海全覽 郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=276" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book276','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book276"  border="0" id="book276"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_KL_E_MED_MAY_SEP_RUBY_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_KL_E_MED_MAY_SEP_RUBY_FP.pdf">
                  15天_地中海全覽 郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=275" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book275','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book275"  border="0" id="book275"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_SCAN_0531_0819_STAR_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Star Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_SCAN_0531_0819_STAR_FP.pdf">
                  13天-東北歐及俄羅斯_郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=274" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book274','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book274"  border="0" id="book274"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_SCAN_0531_STAR_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Star Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/princess.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_SCAN_0531_STAR_FP.pdf">
                  13天  東北歐 及 俄羅斯  郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=273" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book273','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book273"  border="0" id="book273"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CECX_EUR_1018_EQUINOX_FP_V5                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Celebrity Equinox                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Celebrity.JPG" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CECX_EUR_1018_EQUINOX_FP_V4.pdf">
                  15日 歐洲 郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=272" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book272','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book272"  border="0" id="book272"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PR_E.Med_0514_0621_0808_Crown_Rub                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Crown/Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PR_E.Med_0514_0621_0808_Crown_Ruby_CO.pdf">
                  15天_希臘小島及地中海 _郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=271" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book271','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book271"  border="0" id="book271"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAC_ALASKA_0510_CORAL_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Coral Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAC_ALASKA_0510_CORAL_FP.pdf">
                  7天  - 阿拉斯加 迷你之選 郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=270" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book270','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book270"  border="0" id="book270"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCKACX_ASIA_0520_CLASSICA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Classica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Costa Logo 02.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCKACX_ASIA_0520_CLASSICA_FP.pdf">
                  7 晚–香港_上海_鹿兒島_沖繩_香港超值郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=266" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book266','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book266"  border="0" id="book266"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCCX_DXB_0404_DELIZ_FP_V2                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Deliziosa                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCCX_DXB_0404_DELIZ_FP.pdf">
                  7晚阿聯酋、阿曼、巴林群島復活節郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=265" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book265','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book265"  border="0" id="book265"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCCX_DXB_0327_0403_LUMIN_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Luminosa                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/Costa Logo 01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCCX_DXB_0403_LUMMIN_FP.pdf">
                  7晚–阿聯酋、阿曼、巴林群島復活節郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=264" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book264','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book264"  border="0" id="book264"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10MSKLM_EUROPE_0612_SPDIDA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  MSC Splendida                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/MSC 04.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10MSKLM_EUROPE_0612_SPDIDA_FP.pdf">
                  7晚意大利、法國、西班牙、突尼西亞、馬耳他郵輪假期(荷蘭航空之選)                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=263" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book263','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book263"  border="0" id="book263"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10MSKLM_E.MED_0411_0627_MUSICA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  MSC Musica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/MSC 04.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10MSKLM_E.MED_0411_0627_MUSICA_FP.pdf">
                  7晚_意大利、希臘、克羅地亞_郵輪假期(荷蘭航空之選)                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=257" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book257','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book257"  border="0" id="book257"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10MSCX_EUOPE_0404_0418_FANTAISA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  MSC Fantasia                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10MSCX_EUOPE_0404_0418_FANTAISA_FP.pdf">
                  7晚_意大利、突尼西亞、西班牙、法國郵輪假期(國泰航空之選)                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=255" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book255','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book255"  border="0" id="book255"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAC_ALASKA_MAY_SEP_DIA_COR_ISL_F                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Diamond Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/princess.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAC_ALASKA_MAY_SEP_DIA_COR_ISL_FP.pdf">
                  11天  冰川峽灣  遊輪套票                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=252" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book252','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book252"  border="0" id="book252"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10OC_MED_0710_NAU_CO_V2                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Nautica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img  src="packages/oc.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10OC_MED_0710_NAU_CO.pdf">
                  14晚 經典皇牌航程 (巴塞隆納 / 威尼斯) 郵輪之旅                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?spcID=246" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book246','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book246"  border="0" id="book246"></div></td>
              </tr>
                            <!-- End Package iteration -->
            </table>  
	        <p>&nbsp;</p>  
		  </div>
		  <p>&nbsp;</p>
	    <p>&nbsp;</p>
	    <p>&nbsp;</p>
	    </td>
		<td colspan="5" rowspan="15" valign="top" bgcolor="#88DEFF"><table width="60" border="0" align="center" cellpadding="0" cellspacing="0">
          <tr>
            <td width="49"><img src="images/index_14.gif" width="162" height="36" alt=""></td>
          </tr>
          <tr>
            <td height="135" valign="top">
			<FORM NAME="main" action="./scripts/new_dest_proc.php" method="POST">
		<table width="126" border="0" align="center" cellpadding="0" cellspacing="0">
          <tr>
            <td width="126" height="33"><span class="style1"><br/>
            Select By Destination </span></td>
          </tr>
          <tr>
            <td>
               <SELECT style="width:150px;font-size:11px" NAME="Make" class="tableTitle" onChange="fillSelectFromArray(this.form.City, ((this.selectedIndex == -1) ? null : cities[this.selectedIndex-1]));">
                 <option value="-1">Please Select</option>
                          <OPTION VALUE="43">Alaska</OPTION>
<OPTION VALUE="45">Asia</OPTION>
<OPTION VALUE="56">Eastern Europe (River Cruise)</OPTION>
<OPTION VALUE="34">Europe / Mediterranean</OPTION>
<OPTION VALUE="50">Middle East</OPTION>
<OPTION VALUE="54">Northern Europe (Baltic Sea)</OPTION>
                   </SELECT>            </td>
          </tr>
          <tr>
            <td><span class="style16"> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="style17">&nbsp;&nbsp;&nbsp;And</span></span></td>
          </tr>
          <tr>
            <td height="14"><span class="style1">            Select By Sailing Date</span></td>
          </tr>
          <tr>
            <td height="19"><SELECT style="width:150px;font-size:11px" NAME="City" class="tableTitle">
                          <OPTION> </OPTION>
                        </SELECT></td>
          </tr>
          <tr>
            <td height="33"><input name="findDestinations" type="button" class="tableBodyBlack" value=" Search " size="7" onClick="javascript:checking();" />            </td>
          </tr>
          <tr>
            <td height="12"><div align="center"><span class="style17">------------------------</span></div></td>
          </tr>
        </table>
		<table width="126" border="0" align="center" cellpadding="0" cellspacing="0">
          <tr>
            <td width="126" height="33"><span class="style1"><br/>
              Select By Cruise line </span></td>
          </tr>
          <tr>
            <td><SELECT style="width:150px;font-size:11px" NAME="make2" class="tableTitle" id="make2" onChange="fillSelectFromArray(this.form.Cruise, ((this.selectedIndex == -1) ? null : cruises[this.selectedIndex-1]));">
                <option value="-1">Please Select</option>
                <OPTION VALUE="28">Amadeus Waterways</OPTION>
<OPTION VALUE="31">Azamara Cruises</OPTION>
<OPTION VALUE="9">Celebrity Cruises</OPTION>
<OPTION VALUE="18">Costa Cruises</OPTION>
<OPTION VALUE="15">Crystal Cruises</OPTION>
<OPTION VALUE="24">Cunard</OPTION>
<OPTION VALUE="19">Holland America Line</OPTION>
<OPTION VALUE="11">MSC Cruises</OPTION>
<OPTION VALUE="13">Norwegian Cruise Line</OPTION>
<OPTION VALUE="21">Oceania Crusies</OPTION>
<OPTION VALUE="14">Princess Cruises</OPTION>
<OPTION VALUE="17">Royal Caribbean International</OPTION>
<OPTION VALUE="25">Silversea</OPTION>
                          </SELECT>
            </td>
          </tr>
          <tr>
            <td><span class="style16"> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="style17">And</span></span></td>
          </tr>
          <tr>
            <td height="14"><span class="style1"> Select By Cruise</span></td>
          </tr>
          <tr>
            <td height="30"><SELECT style="width:150px;font-size:11px" NAME="Cruise" class="tableTitle" id="Cruise">
                <OPTION> </OPTION>
            </SELECT></td>
          </tr>
          <tr>
            <td height="24"><input name="findDestinations2" type="button" class="tableBodyBlack" value=" Search " size="7" onClick="javascript:checking2();" />
            </td>
          </tr>
        </table>
			</FORM>		</td>
          </tr>
          
      </table></td>
		<td height="16">
			<img src="images/spacer.gif" width="1" height="16" alt=""></td>
	</tr>
	<tr>
		<td height="20">
			<img src="images/spacer.gif" width="1" height="20" alt=""></td>
	</tr>
	<tr>
		<td height="2">
			<img src="images/spacer.gif" width="1" height="2" alt=""></td>
	</tr>
	<tr>
		<td height="16">
			<img src="images/spacer.gif" width="1" height="16" alt=""></td>
	</tr>
	<tr>
		<td height="22">
			<img src="images/spacer.gif" width="1" height="22" alt=""></td>
	</tr>
	<tr>
		<td height="16">
			<img src="images/spacer.gif" width="1" height="16" alt=""></td>
	</tr>
	<tr>
		<td height="22">
			<img src="images/spacer.gif" width="1" height="22" alt=""></td>
	</tr>
	<tr>
		<td height="16">
			<img src="images/spacer.gif" width="1" height="16" alt=""></td>
	</tr>
	<tr>
		<td height="22">
			<img src="images/spacer.gif" width="1" height="22" alt=""></td>
	</tr>
	<tr>
		<td height="16">
			<img src="images/spacer.gif" width="1" height="16" alt=""></td>
	</tr>
	<tr>
		<td height="22">
			<img src="images/spacer.gif" width="1" height="22" alt=""></td>
	</tr>
	<tr>
		<td height="49">
			<img src="images/spacer.gif" width="1" height="49" alt=""></td>
	</tr>
	<tr>
		<td>
			<img src="images/spacer.gif" width="1" height="8" alt=""></td>
	</tr>
	<tr>
		<td>
			<img src="images/spacer.gif" width="1" height="308" alt=""></td>
	</tr>
	<tr>
		<td>
			<img src="images/spacer.gif" width="1" height="70" alt=""></td>
	</tr>
	<tr>
		<td height="2">
			<img src="images/spacer.gif" width="176" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="519" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="32" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="15" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="32" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="13" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="42" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="1" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="12" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="13" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="63" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="13" height="1" alt=""></td>
		<td>
			<img src="images/spacer.gif" width="61" height="1" alt=""></td>
		<td></td>
	</tr>
</table>
<!-- End ImageReady Slices -->
</body>
</html>