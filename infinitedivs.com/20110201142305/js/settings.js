
var gravityJSON = { containerID: "gravityEnv", prefix: "g", title: "Gravity", backgroundClass: "oddSetting",
					settingsData: [{"name":"Easy", "value":"1", "desc":"-1 to 1 g"}, 
								  {"name":"Sorta Hard", "value":"3", "desc":"-3 to 3 g"}, 
								  {"name":"Hard", "value":"5", "desc":"-5 to 5 g"}, 
								  {"name":"What?!", "value":"7", "desc":"-7 to 7 g"}]};
	
var solarWindJSON = { containerID: "solarWindEnv", prefix: "sw", title: "Solar Wind", backgroundClass: "evenSetting",
					  settingsData: [{"name":"Easy", "value":"1", "desc":"-1 to 1 jQ/s"}, 
								  {"name":"Sorta Hard", "value":"3", "desc":"-3 to 3 jQ/s"}, 
								  {"name":"Hard", "value":"5", "desc":"-5 to 5 jQ/s"}, 
								  {"name":"You Sure?", "value":"7", "desc":"-7 to 7 jQ/s"}]};									  
								  
var spacerocksMoveJSON = { containerID: "spacerocksMove", prefix: "sm", title: "Spacerocks<br/>Move?", backgroundClass: "oddSetting",
						   settingsData: [{"name":"Nope", "value":"0", "desc":""}, 
								  {"name":"Yep", "value":"1", "desc":""}]};									  
	
var divMovesJSON = { containerID: "divMoves", prefix: "dm", title: "D.I.V.<br/>Moves?", backgroundClass: "evenSetting",
					 settingsData: [{"name":"No Thanks", "value":"0", "desc":""}, 
								  {"name":"Yes Please", "value":"1", "desc":""}]};									  
				
var numberSpacerocksJSON = { containerID: "numberSpacerocks", prefix: "ns", title: "# Spacerocks", backgroundClass: "oddSetting",
							 settingsData: [{"name":"1", "value":"1", "desc":""}, 
										   {"name":"2", "value":"2", "desc":""}, 
										   {"name":"3", "value":"3", "desc":""},
										   {"name":"4", "value":"4", "desc":""}, 
										   {"name":"5", "value":"5", "desc":""}, 
										   {"name":"6", "value":"6", "desc":""}, 
										   {"name":"7", "value":"7", "desc":""}, 
										   {"name":"8", "value":"8", "desc":""}, 
										   {"name":"9", "value":"9", "desc":"If the gameplay is sluggish, you might need lower this."}, 											  											  											   
										   {"name":"10", "value":"10", "desc":"If the gameplay is sluggish, you might need lower this."}]};									  
					
var spacerockSizeJSON = { containerID: "spacerockSize", prefix: "ss", title: "Spacerock<br/>Size", backgroundClass: "evenSetting",
						  settingsData: [{"name":"Small", "value":"50", "desc":""}, 
									  {"name":"Medium", "value":"100", "desc":""}, 
									  {"name":"Large", "value":"150", "desc":""}, 
									  {"name":"Massive", "value":"200", "desc":""}]};
									  
var fuelTankSizeJSON = { containerID: "fuelTank", prefix: "ft", title: "Fueltank<br/>Size", backgroundClass: "oddSetting",
						 settingsData: [{"name":"Small", "value":"100", "desc":"100 moves per game"}, 
									  {"name":"Medium", "value":"200", "desc":"200 moves per game"}, 
									  {"name":"Large", "value":"300", "desc":"300 moves per game"}, 
									  {"name":"SUV-Size", "value":"400", "desc":"400 moves per game"}]};
									  
function createSettingControl(settingJSON, settingWidth, formID,  inputID) {

	var backgroundClass = settingJSON.backgroundClass;
	var settingArray    = settingJSON.settingsData;
	var containerID = settingJSON.containerID;
	var prefix      = settingJSON.prefix;
	var title       = settingJSON.title;

	var newGameSettingContainer = $("<div></div>")
									.addClass("gameSettingContainer " + backgroundClass)
									.attr("id", containerID);
									
	var newGameSettingTitle = $("<div>" + title + "</div>").addClass("gameTitle");
	var newGameSettingDesc = $("<div></div>").addClass("description");
	var newGameSettingSpacer = $("<div></div>").addClass("clearDIV");
	
	newGameSettingContainer.append(newGameSettingTitle);

	var numberSettings = settingArray.length;
	var currentSetting = 1;

	for(key in settingArray) {
	
		var borderClass = "";
		
		if ( currentSetting == 1 ) {
			borderClass = " settingBarLeft";
		} else if ( currentSetting == numberSettings ) {
			borderClass = " settingBarRight";
		}
	
		var newSetting = $("<div></div>")
						.attr("id", prefix + "_" + settingArray[key].value)
						.addClass("setting")
						.data("desc", settingArray[key].desc)
						.bind('click', function(event, ui) {
						
							var currentID = $(this).attr("id");
							var parentID = $(this).parent().attr("id");
							var currentValue = $("#" + currentID + " input").val();
							var currentDesc = $(this).data("desc");
					
							$("#" + parentID + " div.settingBar").css({"background-color":"#FFFFFF"});
							$("#" + currentID + "_Bar").css({"background-color":"#CCCCCC"});
							$("#" + inputID).val(currentValue);
							$("#" + parentID + " div.description").html(currentDesc);																				
						});
						
		var barMessageContainerDIV = $("<div></div>");		
		
		var barDIV = $("<div></div>")
					.attr("id", prefix + "_" + settingArray[key].value + "_Bar")
					.addClass("settingBar" + borderClass) 
					.css({"width": settingWidth+"em"});
		
		var messageDIV = $("<div>" + settingArray[key].name + "</div>")
						.attr("id", prefix + "_" + settingArray[key].value + "_Message")
						.addClass("settingMessage");
						
		var inputControl = $('<input type="hidden" id="' + prefix + '_' + settingArray[key].value + '_Value" value="' + settingArray[key].value + '"/>');
				
		barMessageContainerDIV.append(barDIV);
		barMessageContainerDIV.append(messageDIV);				
		newSetting.append(inputControl);
		newSetting.append(barMessageContainerDIV);		
		newGameSettingContainer.append(newSetting);			
			
		currentSetting++;
	}
	
	newGameSettingContainer.append(newGameSettingDesc);
	
	$(formID).append(newGameSettingContainer);
	$(formID).append(newGameSettingSpacer);
}

									  									  
