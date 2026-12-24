	var newWin;
	function remoteStartNewSite(pageToGoTo){
		var newWindow = window.open(pageToGoTo,"","width=760,height=500,toolbar=1,directories=0,menubar=1,status=0,location=1,resizable=1,scrollbars=1")
	}
	function loadPDF(menu,pdf){
		if(loadPDF.arguments.length == 1){
			//if only one argument is sent, it's the PDF but is called
			//menu.  The next line isn't necessary, but for clarification,
			//I put it in.
			var pdf = menu;
			newWin=window.open(pdf,"pdfWindow","location=yes,resizable=yes,toolbar=yes,scrollbars=yes,width=700,height=500");
			newWin.focus();
		}else if(loadPDF.arguments.length == 2){
			newWin=window.open(pdf,"pdfWindow","location=yes,resizable=yes,toolbar=yes,scrollbars=yes,width=700,height=500");
			newWin.focus();
			menuReload(menu);
		}
	}

	function showHotIssues(){
		var host = self.location.hostname;
		window.open('http://' + host + '/pub/BUC/hot_issues/HotIssues.html', 'notes', 'toolbars=0,scrollbars=1,resizable=1,width=600,height=400');
	}

	function loadWCM(menu,app_loc){
		eval("top.side_menu.location.href=\"/WorkingCommitteeMinutes/side_menu.jsp\"");
		var host = self.location.hostname;
		parent.body.location = app_loc;
	}
	function loadWebApp(menu,app_loc){
		var host = self.location.hostname;
		parent.body.location = app_loc;
		menuReload(menu);
	}

	function remotePageLoad(side_menu,sideMenuSel,bodyPage){
		document.remoteMenuLoad.action = side_menu;
		document.remoteMenuLoad.sideMenuSel.value = sideMenuSel;
		document.remoteMenuLoad.bodyPage.value = bodyPage;
		document.remoteMenuLoad.submit();
	}

	function showBodyPage(menu,page){
		if(page != ''){
			parent.body.location = page;
		}
		menuReload(menu);
	}

	function loadNewMenu(menu_loc,href,target){
		var mod_menu_loc = "";
		for(var i=0;i<menu_loc.length;i++){
			var ch = menu_loc.charAt(i);
			if((ch >= '0') && (ch <= '9')){
			}else{
				mod_menu_loc+=menu_loc.charAt(i);
			}
		}
		if(loadNewMenu.arguments.length == 3){
			eval("top." + target + ".location.href=\"" + href + "\"");
		}else if(loadNewMenu.arguments.length == 2){
			eval("top.body.location.href=\"" + href + "\"");
		}
		eval("top.side_menu.location.href=\"/BUC/" + mod_menu_loc + "/side_menu.jsp?menuID=" + menu_loc + "\"");
	}

	function remoteScrollCustom(pageToGoTo, width, height){
		var newWindow = window.open(pageToGoTo,"","width=" + width + ",height=" + height + ",toolbar=0,directories=0,menubar=0,status=0,location=0,resizable=1,scrollbars=1")
	}
