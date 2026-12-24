forcertifymenu.init({
	mainmenuid: "forcertifymenu-ajax", 
	orientation: 'h', 
	classname: 'forcertifymenu',			
	contentsource: ["menucontainer", "jsp/menu/menu.jsp"]			    			
})


$(function(){
	// DialogYes NO		
	$('#confirmDialog').dialog({
		autoOpen: false,					
		modal: false,
		width: 500,
		buttons: { "Cancel": onFalse, "Ok": onTrue },
		open : function(){
		    $('.ui-dialog').find('.ui-dialog-buttonpane button:eq(0)').blur(); 				   
		}
	});
});

$(function(){
	$('#lightBoxDialog').dialog({
		autoOpen: false,					
		modal: false,
		width: 600,
		height: 500,
		buttons: { "Cancel": onLightBoxFalse, "Ok": onLightBoxTrue }
	});
});

function lightBoxDialog(loadFunction, dialogTitle, width, height, isModal, buttons){
	$("#lightBoxDialog").data("open.dialog", loadFunction);
	
	if(isModal != null){
		$("#lightBoxDialog").data("modal.dialog", isModal); 
	}
	if(buttons != null){
		$("#lightBoxDialog").data("buttons.dialog", buttons); 
	}
	if(width != null){
		$("#lightBoxDialog").data("width.dialog", width); 
	}
	if(height != null){
		$("#lightBoxDialog").data("height.dialog", height); 
	}
	if(dialogTitle != null){
		$("#lightBoxDialog").data("title.dialog", dialogTitle); 
	}
	$("#lightBoxDialog").dialog("open"); 

}

function onLightBoxTrue(){
	$('#lightBoxDialog').dialog('close');
}

function onLightBoxFalse(){
	$('#lightBoxDialog').dialog('close');
}

function onTrue(){
	$('#confirmDialog').dialog('close');
}

function onFalse(){
	$('#confirmDialog').dialog('close');
}

function confirmDialog(dialogTitle, message, isModal, width, height, buttons){
	
	if(isModal != null){
		$("#confirmDialog").data("modal.dialog", isModal); 
	}
	if(width != null){
		$("#confirmDialog").data("width.dialog", width); 
	}
	if(height != null){
		$("#confirmDialog").data("height.dialog", height); 
	}
	if(buttons != null){
		$("#confirmDialog").data("buttons.dialog", buttons); 
	}
	if(dialogTitle != null){
		$("#confirmDialog").data("title.dialog", dialogTitle); 
	}
	if(message != null){
		$("#confirmDialog").text(message).dialog("open"); 
	}else{
		$("#confirmDialog").dialog("open"); 
	}
	return; 
}

function confirmDialogYesNo(dialogTitle, message, isModal, width, height){
	$("#confirmDialog").data("buttons.dialog", {"No": onFalse, "Yes": onTrue}); 
	if(isModal != null){
		$("#confirmDialog").data("modal.dialog", isModal); 
	}
	if(width != null){
		$("#confirmDialog").data("width.dialog", width); 
	}
	if(height != null){
		$("#confirmDialog").data("height.dialog", height); 
	}
	if(dialogTitle != null){
		$("#confirmDialog").data("title.dialog", dialogTitle); 
	}
	if(message != null){
		$("#confirmDialog").text(message).dialog("open"); 
	}else{
		$("#confirmDialog").dialog("open"); 
	}
	return; 
} 
function validateEmail(email){
	return /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/.test(email);
}

function getClientHeght(){
	var height;
	if (/MSIE (\d+\.\d+);/.test(navigator.userAgent) ){
		height = document.documentElement.clientHeight - 187;
	}else{
		height = window.innerHeight - 180;
	}
	return height;
}