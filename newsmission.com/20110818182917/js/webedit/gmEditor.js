var os;
var gmFrame = '';

// browser
os = (navigator.appName.charAt(0)=='M') ? '' : 1;
function Layerhide(name){	$(name).innerHTML = '';}


// modal
function createHTML(val,key){
	var width,height,filename;

	switch(key){
		case 1: width = 352; height = !os ? 530 : 487; filename = 'table.htm';		break;
		case 2: width = 304; height = !os ? 465 : 425; filename = 'characteristic.htm'; break;
		case 3: width = 232; height = !os ? 325 : 298; filename = 'emotions.htm';	break;
		case 4: width = 350; height = !os ? 385 : 352; filename = 'fontname.htm'; break;
		case 5: width = 260; height = !os ? 355 : 328; filename = 'color.htm';	break;
		case 6: width = 260; height = !os ? 355 : 328; filename = 'color.htm';  break;
		case 7: width = 350; height = !os ? 350 : 319; filename = 'fontsize.htm'; break;
		case 8: width = 360; height = !os ? 350 : 323; filename = 'hyperLink.htm'; break;
		case 9: width = 400; height = !os ? 510 : 484; filename = 'upfile.htm';		break;
		case 10: width = 400; height = !os ? 510 : 484; filename = 'media.htm';		break;
		case 11: width = 550; height = !os ? 570 : 525; filename = 'html_edit.htm';break;
		case 12: width = 640; height = 580; filename = 'preview.htm'; break;
	}

	if(!os){
		if((key == 5) || (key == 6)){
			val = (key == 6) ? 'backcolor' : 'forecolor';	}
		arguments.charsets = document.getElementById('editor_stom').value;
		arguments.arg = val;		
		if((key == 11) || (key == 12)) arguments.html = window.SubmitHTML();
		vrValue = window.showModalDialog('/ui/webedit/'+filename,arguments,"help=no;dialogWidth="+width+"px;dialogHeight:"+height+"px; center:yes; status:no; resizable:yes;");

		// return Value Key
		if(vrValue){
			if(vrValue.mode == 'makeTag'){
				var tmp_vrValue = vrValue.val;
				if(tmp_vrValue) window.HTMLPaste(tmp_vrValue);
			}
			else if(vrValue.mode == 'InsertData'){
				gmFrame.document.body.innerHTML = vrValue.html;
			}
			else{
				window.htmltrue(vrValue.mode,vrValue.val,false);
			}
		}
	}
	else{
		document.getElementById('editor_stom').value = document.getElementById('editor_stom').value + '#' + val;
		obj = window.open('/ui/webedit/'+filename,'_editor_tb','staus=no, width='+width+', height='+height+',scrollbars=no,toolbar=no,menubar=no');
	}
}


// Submit's
function SubmitHTML(){
	var tmp = !os ? gmFrame.document.body.innerHTML : gmFrame.document.documentElement.innerHTML;
	var tmp_content = '';
	tmp_content = tmp.replace(/<(\/?)p>/gi,"");
	tmp_content = tmp_content.replace(/<br>/gi,"");
	tmp_content = tmp_content.replace(/ /gi,"");
	tmp_content = tmp_content.replace(/&nbsp;/gi,"");
	tmp_content = tmp_content.replace(/<head>(.*?)<(\/?)head>/gi,"");
	tmp_content = tmp_content.replace(/<style>(.*?)<(\/?)style>/gi,"");
	tmp_content = tmp_content.replace(/<(\/?)body>/gi,"");

	return (tmp_content==0) ? '' : tmp;
}

// HTML
function HTMLPaste(key){
	gmFrame.focus();	
	if(!os){// IE
		past = gmFrame.document.selection.createRange();
		past.pasteHTML(key);
	}else{// Net
		gmFrame.document.execCommand("inserthtml",false,key);
	} // end if
}

function htmltrue(key,val,mode){
	gmFrame.focus();	
	gmFrame.document.execCommand(key,(mode ? mode : false),(val ? val : null));
	return false;
}

