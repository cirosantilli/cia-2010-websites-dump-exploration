$(function() {

	$("#homeInfo").show();
	$("#homeNav").css({"background-color":"#EEEEEE"});
	
	// Dynamic Information DIV height, based on the user's resolution
	var informationDIVOffset = 30;
	var windowHeight = $(window).height();
	var informationDIVPosition = $(".informationDIV").position();
	var footerDIVHeight = $(".footerDIV").height();
	var informationDIVHeight = windowHeight - informationDIVPosition.top - footerDIVHeight - informationDIVOffset;
	$(".informationDIV").height(informationDIVHeight);

	$("#startPlaying").click( function() {
	
		var submitForm = true;
		var alertMessage = "Please enter a value for:\n\n";
		
		if ( $('#obstacleAnimation').val() == "" ) {
			alertMessage = alertMessage + "Spacerocks Move?\n";
			submitForm = false;
		}
		if ( $('#targetAnimation').val() == "" ) {
			alertMessage = alertMessage + "D.I.V. Moves?\n";
			submitForm = false;
		}	
		if ( $('#totalObstacles').val() == "" ) {
			alertMessage = alertMessage + "# Spacerocks\n";
			submitForm = false;
		}
		if ( $('#obstacleSizeLimit').val() == "" ) {
			alertMessage = alertMessage + "Spacerock Size\n";
			submitForm = false;
		}
		if ( $('#gravityLimit').val() == "" ) {
			alertMessage = alertMessage + "Gravity\n";
			submitForm = false;
		}	
		if ( $('#solarWindLimit').val() == "" ) {
			alertMessage = alertMessage + "Solar Wind\n";
			submitForm = false;
		}	
		if ( $('#fuelTankSize').val() == "" ) {
			alertMessage = alertMessage + "Fueltank Size\n";
			submitForm = false;
		}													
		
		if ( submitForm ) {
			document.forms["mainForm"].submit();
		} else {
			alert(alertMessage);
		}
	});
	
	$(".moreNews").click( function() {
		$("#homeInfo").hide();
		$("#newsInfo").show();
		$(".navigationDIV").css({"background-color":"#FFFFFF"});
		$("#newsNav").css({"background-color":"#EEEEEE"});		
	});  
	
	$(".letsPlayShortcut").click( function() {
		$("#homeInfo").hide();
		$("#newsInfo").hide();
		$("#letsPlayInfo").show();
		$(".navigationDIV").css({"background-color":"#FFFFFF"});
		$("#letsPlayNav").css({"background-color":"#EEEEEE"});
		$("#startPlaying").animate({'top':"9em"}, 1500, "linear");		
	});  	
	
	$(".navigationDIV").click( function() {

		var currentID = $(this).attr("id");

		$("#homeInfo").hide();
		$("#newsInfo").hide();
		$("#aboutInfo").hide();
		$("#howToPlayInfo").hide();
		$("#contactInfo").hide();
		$("#letsPlayInfo").hide();
		
		$(".navigationDIV").css({"background-color":"#FFFFFF"});
		$(this).css({"background-color":"#EEEEEE"});

		if ( currentID == "homeNav" ) {
			$("#homeInfo").show();			
		} else if ( currentID == "newsNav" ) {
			$("#newsInfo").show();			
		} else if ( currentID == "aboutNav" ) {
			$("#aboutInfo").show();
		} else if ( currentID == "instructionsNav" ) {
			$("#howToPlayInfo").show();
		} else if ( currentID == "contactNav" ) {
			$("#contactInfo").show();
		} else if ( currentID == "letsPlayNav" ) {
			$("#letsPlayInfo").show();			
		}
		
		// Prevent multiple animations if the StartPlaying DIV is already lowered.
		var currentStartTopPosition = $("#startPlaying").position().top;

		if ( currentID == "letsPlayNav" && currentStartTopPosition < 0 ) {
			$("#startPlaying").animate({'top':"9em"}, 1500, "linear");
		} 
		if ( currentID != "letsPlayNav" && currentStartTopPosition > 0 ) {
			$("#startPlaying").animate({'top':"-9em"}, 1500);
		} 
	});	
		
	// Setup the setting controls, created in order of appearance						  
	createSettingControl(gravityJSON, "8", "#mainForm", "gravityLimit");
	createSettingControl(solarWindJSON, "8", "#mainForm", "solarWindLimit");
	createSettingControl(spacerocksMoveJSON, "8", "#mainForm", "obstacleAnimation");
	createSettingControl(divMovesJSON, "8", "#mainForm", "targetAnimation");
	createSettingControl(numberSpacerocksJSON, "3.2", "#mainForm", "totalObstacles");
	createSettingControl(spacerockSizeJSON, "8", "#mainForm", "obstacleSizeLimit");
	createSettingControl(fuelTankSizeJSON, "8", "#mainForm", "fuelTankSize");
		
});
