<html>
<head>
	<title>WaukeshaDarts.com</title>
	<link rel="stylesheet" type="text/css" href="/styles/TRStyle.css" />
	<script src="scripts/common.js" language="JavaScript" type="text/javascript"></script>
	<script language="javascript"><!--
		function remoteMenuLoad(){
			var remoteMenuLoad = "null";
			var sideMenuSel = "null";
			var bodyPage = "null";
			if(remoteMenuLoad != "" && remoteMenuLoad == "true"){
				showBodyPage(sideMenuSel,bodyPage);
			}
		}
	//--></script>
	<script><!--
	//handles side menu, top menu highlight, and body.  Assumes the top_menu.jsp
	//is located at /.  If this is NOT correct, you must make another function!

	function changeNavImage(){
		if (document.images){
			for(var i=0; i < changeNavImage.arguments.length; i+=2){
				document[changeNavImage.arguments[i]].src = navImgList[changeNavImage.arguments[i]].states[changeNavImage.arguments[i+1]].src;
			}
		}
	}
	function navImg(baseName){
		this.states = new Array();
		this.states["on"] = new Image(); this.states["on"].src = basePath + baseName + "_on.gif";
		this.states["off"] = new Image(); this.states["off"].src = basePath + baseName + ".gif";
		this.states["on_over"] = this.states["on"];
		this.states["off_over"] = this.states["on"];
	}
	function dbRecord(mother,selected,name,display){
		this.mother = mother				// mother id. 0=top level
		this.selected = selected					// is this item selected?
		this.name = name					// name of menu item
		this.display = display				// text to display
		return this
	}
	function menuReload(item,href,target){
		if(menuReload.arguments.length == 3){
			eval("top." + target + ".location.href=\"" + href + "\"");
		}else if(menuReload.arguments.length == 2){
			eval("top.body.location.href=\"" + href + "\"");
		}
		var itemLookup = "";
		var menuDrill = new Array();
		for(var i=1;i<db.length;i++){
			if(db[i].name == item){
				menuDrill[menuDrill.length] = i;
				itemLookup = db[i].mother;
				break;
			}
		}
		while(true){
			if(itemLookup != 0 && db[itemLookup].mother != 0){
				menuDrill[menuDrill.length] = itemLookup;
				itemLookup = db[itemLookup].mother;
			}else{
				if(itemLookup != 0){
					menuDrill[menuDrill.length] = itemLookup;
					break;

				}else{
					break;
				}
			}
		}
		switch(menuDrill.length){
			case 3:
				document.menuReload.first.value = menuDrill[2];
				document.menuReload.second.value = menuDrill[1];
				document.menuReload.third.value = menuDrill[0];
				document.menuReload.menuItem.value = db[menuDrill[2]].name;
				break;
			case 2:
				document.menuReload.first.value = menuDrill[1];
				document.menuReload.second.value = menuDrill[0];
				document.menuReload.menuItem.value = db[menuDrill[1]].name;
				break;
			case 1:
				document.menuReload.menuItem.value = db[menuDrill[0]].name;
				document.menuReload.first.value = menuDrill[0];
			break;
		}
		document.menuReload.submit();
	}
//--></script>
<script type="text/javascript"><!--
		var on = "";
		var navList =["sportiesTournamentSeries","otherTournaments"];
		var basePath = "images/left_nav/left_nav_";
		var navImgList = new Array();
		for (var i = 0;i < navList.length;	i++){
			navImgList[navList[i]] = new navImg(navList[i]);
		}
		var db = new Array()
		db[1] = new dbRecord(0,'no','sportiesTournamentSeries',"<a href=\"javascript:menuReload('sportiesTournamentSeries','tournaments/2010/sportiesTournamentSeries/index.jsp');\" onmouseover=\" window.status ='Waukesha 2009 Dart Tournament Series';changeNavImage('sportiesTournamentSeries', 'off_over');return true;\" onmouseout=\"changeNavImage('sportiesTournamentSeries','off');\"><img src=\"" + basePath + "sportiesTournamentSeries.gif\" name=\"sportiesTournamentSeries\" border=\"0\"></a>");
			db[2] = new dbRecord(1,'no','sportiesPoints',"<a href=\"javascript:showBodyPage('sportiesPoints','genPages/PDF/index.jsp?sectTitle=2010 Waukesha Dart Tournament Series at Sporties&pdfTitle=tournaments/2010/sportiesTournamentSeries/points.pdf');\" onmouseover=\"window.status='Waukesha 2010 Dart Tournament Series';return true;\">Points</a>");
		db[3] = new dbRecord(0,'no','otherTournaments',"<a href=\"javascript:menuReload('otherTournaments','/tournaments.do');\" onmouseover=\" window.status ='Other Tournaments';changeNavImage('otherTournaments', 'off_over');return true;\" onmouseout=\"changeNavImage('otherTournaments','off');\"><img src=\"" + basePath + "otherTournaments.gif\" name=\"otherTournaments\" border=\"0\"></a>");
	//--></script>
</head>
<body onload="top.parent.frames['crumbs'].location.href='crumbs.jsp?id=home';remoteMenuLoad();">
<table border="0" cellpadding="0" cellspacing="0" width="165">
	<tr>
		<td>&nbsp;&nbsp;&nbsp;&nbsp;</td>
		<td valign="top" align="left">
			<table border="0" cellpadding="0" cellspacing="0" width="140">
				<tr><td height="8"></td></tr>
				<tr><td class="borderColorOrange" width="163" height="1"></td><td class="borderColorOrange" rowspan="1000"><img src="/images/s.gif" width="1" height="1" alt="" border="0" /></td></tr>
				<tr><td valign="left" align="top">&nbsp;&nbsp;&nbsp;<b>Home</b></td></tr>
				<tr><td class="borderColorOrange" width="163" height="1"></td></tr>
				<script language="JavaScript" name="MENU"><!--
//do not edit this code!
	var newOutline = "";
	var first = "null";
	var second = "null";
	var third = "null";
	var count = 0;
	if(first == "null" || first == ""){
		for (var i = 1; i < db.length; i++) {
			if(db[i].mother == 0){
				newOutline += "<tr><td>" + db[i].display + "</td></tr>";
				newOutline += "<tr><td class=\"borderColorOrange\" width=\"163\" height=\"1\"></td></tr>";
			}
		}
		document.write(newOutline);
	}else{
		db[first].selected = 'yes';
		if(second != ""){
			db[second].selected = 'yes';
			count++;
		}
		if(third != ""){
			db[third].selected = 'yes';
			count++;
		}
		for (var i = 1; i < db.length; i++) {
			if(db[i].selected == "yes"){
				if(db[i].mother == 0){
					//1st level
					if(i != 1){
						newOutline += "<tr><td class=\"borderColorOrange\" width=\"163\" height=\"1\"></td></tr>";
					}
					newOutline += "<tr><td><b>" + db[i].display + "</b></td></tr>";
					if(db[i+1] != null && db[i+1].mother != 0){
						newOutline += "<tr><td class=\"borderColorOrange\" width=\"163\" height=\"1\"></td></tr>";
					}
					if(db[i+1] == null){
						newOutline += "<tr><td class=\"borderColorOrange\" width=\"163\" height=\"1\"></td></tr>";
					}
				}else if(db[i].mother == first){
					//2nd level
					if(third == ""){
						newOutline += "<tr><td class=\"ltNavSel\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\"><tr><td class=\"ltNavSel\" width=\"10\" valign=\"top\"><img src=\"/images/msc_leftnav_arrow.gif\"></td><td><b>" + db[i].display + "</b></td></tr></table></td></tr>";
					}else{
						newOutline += "<tr><td class=\"ltNavTertiary\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\"><tr><td class=\"ltNavSel\" width=\"10\"></td><td><B>" + db[i].display + "</b></td</tr></table></td></tr>";
					}
				}else if(db[i].mother == second){
					//3rd level
					newOutline += "<tr><td class=\"ltNavSel\"><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\"><tr><td class=\"ltNavSel\" width=\"18\" align=\"right\" valign=\"top\"><img src=\"/images/msc_leftnav_arrow.gif\"></td><td><b>" + db[i].display + "</b></td></tr></table></td></tr>";
				}
				if(i == (db.length-1) && (db[i].mother != 0)){
					newOutline += "<tr><td class=\"borderColorOrange\" width=\"163\" height=\"1\"></td></tr>";
				}
				if(i != (db.length-1) && db[i+1].mother == 0){
					newOutline += "<tr><td class=\"borderColorOrange\" width=\"163\" height=\"1\"></td></tr>";
				}
			}else{
				if(db[i].mother == 0){
					if(i != 1 && (db[i-1].selected != "yes")){
						newOutline += "<tr><td class=\"borderColorOrange\" width=\"163\" height=\"1\"></td></tr>";
					}
					newOutline += "<tr><td><B>" + db[i].display + "</B></td></tr>";
				}else if(db[i].mother == first){
					//2nd level
					newOutline += "<tr><td><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\"><tr><td class=\"ltNavSel\" width=\"10\"></td><td>" + db[i].display + "</td></tr></table></td></tr>";
				}else if(db[i].mother == second){
					//3rd level
					newOutline += "<tr><td><table border=\"0\" cellpadding=\"0\" cellspacing=\"0\"><tr><td class=\"ltNavSel\" width=\"18\" align=\"right\" valign=\"top\"><img src=\"/images/msc_bullet_blue.gif\"></td><td>" + db[i].display + "</td></tr></table></td></tr>";
				}
				if(i == (db.length-1)){
					newOutline += "<tr><td class=\"borderColorOrange\" width=\"163\" height=\"1\"></td></tr>";
				}
			}
		}
		document.write(newOutline);
	}
	//end of do not edit this code!
// --></script>
</table>
		</td>
	</tr>
</table>
<br><br><br>
<form name="menuReload" action="side_menu.jsp">
	<input type="hidden" name="menuItem">
	<input type="hidden" name="first">
	<input type="hidden" name="second">
	<input type="hidden" name="third">
</form>
</body>
</html>
