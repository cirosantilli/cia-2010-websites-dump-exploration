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
            <td valign="top"><a href="special.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image57','','images/index_18-over.gif',1)"><img src="images/index_18.gif" name="Image57" width="176" height="22" border="0"></a><a href="special.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image52','','images/index_18-over.gif',1)"></a></td>
          </tr>
          <tr>
            <td valign="top"><img src="images/normal_19.gif" width="176" height="16"></td>
          </tr>
          <tr>
            <td valign="top"><a href="theme.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image53','','images/index_20-over.gif',1)"><img border="0" src="images/index_20-over.gif" width="176" height="22"></a></td>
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
                <td height="46" align="left" valign="middle" ><span class="style14"><strong>&nbsp;Last Minute  Cruises</strong></span></td>
                <td height="46" align="left" valign="middle" ></td>
                <td height="46" align="left" valign="bottom" >&nbsp;</td>
              </tr>
            </table>
	        <table width="625"  border="1" cellspacing="0" cellpadding="0" style="border-collapse: collapse" bordercolor="#B9C6CE">
              <tr bgcolor="#002BAA" class="tableTitleSmallWhite" height="25">
                <th width="45" style="font-family:arial; font-size:14px;"><span class="style5 style6">Code</span></th>
                <th width="130" style="font-family:arial; font-size:14px;"><span class="style5 style6">Ship Name</span></th>
                <th width="78" style="font-family:arial; font-size:14px;"><span class="style5 style6">Cruise Line</span></th>
                <th width="258" style="font-family:arial; font-size:14px;"><span class="style5 style6">Package</span></th>
                <th width="102" style="font-family:arial; font-size:14px;"><span class="style5 style6">Booking</span></th>
              </tr>
              <!-- Begin Package iteration -->
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRCX_KA_ASIA_0429_DIAMOND_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Diamond Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRCX_KA_ASIA_0429_DIAMOND_FP.pdf">
                  10晚_北京/天津_大連_青島_釜山_海參威_札幌郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=176" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book176','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book176"  border="0" id="book176"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCCX_KA_ASIA_0520_CLASSICA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Classica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/Costa Logo 02.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCCX_KA_ASIA_0520_CLASSICA_FP.pdf">
                  7 晚_香港_上海_鹿兒島_沖繩_香港超值郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=175" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book175','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book175"  border="0" id="book175"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCCX_ASIA_0507_CLASSICA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Classica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/Costa Logo 02.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCCX_ASIA_0507_CLASSICA_FP.pdf">
                  4 晚_香港_上海_福岡_濟州_上海_香港超值郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=174" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book174','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book174"  border="0" id="book174"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_KL_E_MED_MAY_SEP_RUBY_FP_V3                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_KL_E_MED_MAY_SEP_RUBY_FP_V3.pdf">
                  15天_地中海全覽                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=173" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book173','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book173"  border="0" id="book173"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_SCAN_JUN_AUG_STAR_FP_V4                 </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Star Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_SCAN_JUN_AUG_STAR_FP_V4.pdf">
                  13天_東北歐及俄羅斯_郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=172" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book172','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book172"  border="0" id="book172"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_KL_E_MED_MAY_SEP_RUBY_FP_v2                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_KL_E_MED_MAY_SEP_RUBY_FP_v2.pdf">
                  15天_地中海全覽 _郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=171" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book171','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book171"  border="0" id="book171"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10AMALH_R_DANUBE _AG_1023_1030_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  La Marguerite                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/AMA_Logo_shadow copy.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10AMALH_E_R_DANUBE _1023_1030_ Amadante_FP.pdf">
                  10天多瑙河_河船假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=170" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book170','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book170"  border="0" id="book170"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10AMALH_E_E.Rhine_1028_ Amalegro_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  ms  Amalegro                 </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/AMA_Logo_shadow copy.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10AMALH_E_E.Rhine_1028_ Amalegro_FP.pdf">
                  10天萊茵河_河船假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=169" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book169','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book169"  border="0" id="book169"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRCX_ASIA_0430_DIA_FP_V                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Diamond Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PR CX_ASIA_0430_DIA_FP_V3.pdf">
                  10天_中國、韓國、俄羅斯、日本_郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=168" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book168','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book168"  border="0" id="book168"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PR_Med_0514_0621_0808_Crwn_Rby_CO                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Crown/Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PR_E.Med_0514_0621_0808_Crown_Ruby_CO.pdf">
                  15天 -希臘小島及地中海  郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=167" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book167','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book167"  border="0" id="book167"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PR_AF_E_MED_0528_0901_RUBY_FP_V2                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PR_AF_E_MED_0528_0901_RUBY_FP_V2.pdf">
                  15天-地中海全覽  郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=166" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book166','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book166"  border="0" id="book166"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF/KL_E_MED_MAY_SEP_RUBY_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_KL_E_MED_MAY_SEP_RUBY_FP.pdf">
                  15天  - 地中海全覽 郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=165" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book165','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book165"  border="0" id="book165"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_KL_E_MED_MAY_SEP_RUBY_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_KL_E_MED_MAY_SEP_RUBY_FP.pdf">
                  15天_地中海全覽 郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=164" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book164','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book164"  border="0" id="book164"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_SCAN_0531_0819_STAR_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Star Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/Princess Logo-Princess01.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_SCAN_0531_0819_STAR_FP.pdf">
                  13天-東北歐及俄羅斯_郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=163" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book163','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book163"  border="0" id="book163"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_SCAN_0531_STAR_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Star Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/princess.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_SCAN_0531_STAR_FP.pdf">
                  13天  東北歐 及 俄羅斯  郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=162" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book162','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book162"  border="0" id="book162"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CECX_EUR_1018_EQUINOX_FP_V5                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Celebrity Equinox                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/Celebrity.JPG" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CECX_EUR_1018_EQUINOX_FP_V4.pdf">
                  15日 歐洲 郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=161" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book161','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book161"  border="0" id="book161"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PR_E.Med_0514_0621_0808_Crown_Rub                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Crown/Ruby Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PR_E.Med_0514_0621_0808_Crown_Ruby_CO.pdf">
                  15天_希臘小島及地中海 _郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=160" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book160','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book160"  border="0" id="book160"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10PRAF_SCAN_MAY_AUG_STAR_FP_V3                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Star Princess                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10PRAF_SCAN_MAY_AUG_STAR_FP_V3.pdf">
                  13天  - 東北歐 及 俄羅斯   郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=159" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book159','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book159"  border="0" id="book159"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCCX_ASIA_0507_0515_CLASSICA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Classica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCCX_ASIA_0507_0515_CLASSICA_FP.pdf">
                  4 晚_香港_上海_福岡_濟州_上海_香港郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=157" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book157','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book157"  border="0" id="book157"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCCX_ASIA_0511_CLASSICA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Classica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCCX_ASIA_0511_CLASSICA_FP.pdf">
                  4晚_香港_上海_福岡_濟州_上海_香港郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=156" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book156','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book156"  border="0" id="book156"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCKACX_ASIA_0520_CLASSICA_FP                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Classica                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="packages/Costa Logo 02.jpg" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCKACX_ASIA_0520_CLASSICA_FP.pdf">
                  7 晚–香港_上海_鹿兒島_沖繩_香港超值郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=155" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book155','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book155"  border="0" id="book155"></div></td>
              </tr>
                            <tr>
                <td bgcolor="#CDDBF6"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  10CCCX_DXB_0404_DELIZ_FP_V2                </p></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;">
                  Costa Deliziosa                </p></td>
                <td bgcolor="#F3F6FF"><div align="center"><img src="" width="50"/></div></td>
                <td bgcolor="#F3F6FF"><p style="margin:0px 0px 0px 10px; font-family:arial; font-size:11px; color:#002BAA;"><a target="_blank" href="packages/10CCCX_DXB_0404_DELIZ_FP.pdf">
                  7晚阿聯酋、阿曼、巴林群島復活節郵輪假期                </a></p></td>
                <td bgcolor="#9999cc"><div align="center"><a target="_self" href="contact.php?thmID=154" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('book154','','images/nav_book_on.gif',1)"><img src="images/nav_book.gif" alt="Make a booking" name="book154"  border="0" id="book154"></div></td>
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
			</FORM>			</td>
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