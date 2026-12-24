
function form2mailErrors() {
	
	bError=false;
	var searchString = document.location.search;
	searchString = searchString.substring(1);
	if(searchString!="") {
		
		var nvPairs = searchString.split("&");
		
		for (i = 0; i < nvPairs.length; i++) {
			var nvPair = nvPairs[i].split("=");
			if (nvPair[0]=="form2mailerror") {
				bError=true;
			 	var sFields = nvPair[1].split(",");
				for (j = 0; j < sFields.length; j++) {
					document.form2mail[sFields[j]].style.border="1px solid #CC0000";
				}
			} else if (document.form2mail[nvPair[0]]) {
				document.form2mail[nvPair[0]].value=nvPair[1].replace("%20", " ");
			}
		}
		if(bError) {alert("Sorry, there were problems with your submission. Please check the fields highlighted in Red.");}
	}
}

window.onload=form2mailErrors;
