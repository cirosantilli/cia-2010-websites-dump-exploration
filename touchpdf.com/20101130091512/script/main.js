function popup(url){
	var popupWin = window.open("",'popup','toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=auto,resizable=no');
	popupWin.focus();
	popupWin.location=url;
}

function getIframeDocument(iframe){
	if(iframe.contentDocument) //Firefox,Opera
		return iframe.contentDocument;  
	else if(iframe.contentWindow)  // IE
		return iframe.contentWindow.document;
	else if(iframe.document) //others?
		return iframe.document;
	return null;
}

function getCursorPosition(e) {
    e = e || window.event;
    var cursor = {x:0, y:0};
    if (e.pageX || e.pageY) {
        cursor.x = e.pageX;
        cursor.y = e.pageY;
    }
    else {
        cursor.x = e.clientX +
            (document.documentElement.scrollLeft ||
            document.body.scrollLeft) -
            document.documentElement.clientLeft;
        cursor.y = e.clientY +
            (document.documentElement.scrollTop ||
            document.body.scrollTop) -
            document.documentElement.clientTop;
    }
    return cursor;
}

var $CE = function(tagName, attributes, styles){ //short for create element
      var el = document.createElement(tagName);
      if (attributes)
            $H(attributes).each(function(pair){
            	  var pvalue = pair.value.replace(/'/g,'\\\''); // escape single quote
                  eval("el." + pair.key + "='" + pvalue + "';");
            });
      if (styles)
            $H(styles).each(function(pair){
                  el.style[pair.key] = pair.value;
            });

      return $(el);
};


function waitUntilNavigation(){
	Dialog.info(" ",{className:"default",width:1, height:1, showProgress: false});
}


function singleMessage(forDomElement,messageDomId,message) {

	var parentDomElement = forDomElement.parentNode;

	var messageDomElement = document.createElement("div");
	messageDomElement.setAttribute("id",messageDomId);
	messageDomElement.setAttribute("messageType","errorMessage");
	messageDomElement.innerHTML="<font color=red><bold>"+message+"</bold></font>";

	parentDomElement.insertBefore(messageDomElement,forDomElement.nextSibling);
}

function afterMessage(forDomElement,message){
	var parentDomElement = forDomElement.parentNode;

	var messageDomElement = document.createElement("div");
	messageDomElement.setAttribute("messageType","errorMessage");
	messageDomElement.innerHTML="<font color=red><bold>"+message+"</bold></font>";

	parentDomElement.insertBefore(messageDomElement,forDomElement.nextSibling);
}

function beforeMessage(forDomElement,message){
	var parentDomElement = forDomElement.parentNode;

	var messageDomElement = document.createElement("div");
	messageDomElement.setAttribute("messageType","errorMessage");
	messageDomElement.innerHTML="<font color=red><bold>"+message+"</bold></font>";

	parentDomElement.insertBefore(messageDomElement,forDomElement);
}

/*  
* first parameter: title
* for the rest parameters: represent error message, each message occupies one row
*/
function globalMessage(){
	var errorTitle = arguments[0];
	var content = "";
	for (var i = 1, length = arguments.length; i < length; i++) {
		content = content + arguments[i]+"<p/>";
	}
	
	Dialog.info(content,
		{
			className:"alphacube",
			width:350,
			height:200,
			resizable: true,
			closable:true,
			title: errorTitle,
			showEffect:Effect.BlindDown,
			hideEffect: Effect.SwitchOff,
			draggable:true
		}
	);
}

function clearErrorMessage(){

 for(var i=0;i<document.forms.length;i++){
	var theForm = document.forms[i];
 	addOnSubmit(theForm,function(evt){
		var divs = document.getElementsByTagName("div");
		var removed = false;
		
		do{
			for(var i=0;i<divs.length;i++){
				var oneDiv = divs[i];
				if(oneDiv.getAttribute("messageType")=="errorMessage"){
					oneDiv.parentNode.removeChild(oneDiv);
					removed = true;
					break;
				}
			}	
			if(!removed) break;
			removed=false;
			divs = document.getElementsByTagName("div");
		} while(true);
			
		return true;
	});
 }

}



