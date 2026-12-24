function createRequestObject() {
    var ro="";
    var browser = navigator.appName;
    if(browser == "Microsoft Internet Explorer"){
        ro = new ActiveXObject("Microsoft.XMLHTTP");
    }else{
        ro = new XMLHttpRequest();
    }
    return ro;
}

var http = createRequestObject();
function loadContent(arrayIndex)
{
	//alert(arrayIndex);
	var sf='selectedFile['+arrayIndex+']';
	var tit='title['+arrayIndex+']';
	var title=document.getElementById(tit).value;
	document.getElementById('rightHeading1').innerHTML="&nbsp;"+title;
	document.getElementById('centerContent').innerHTML="Loading....";
	var folderName=document.getElementById('folder').value;
	var fileName=document.getElementById(sf).value;
	if(fileName=="")
	{
		//alert('Mailserver Not Activated');
		//document.getElementById('centerContent').innerHTML="Under Construction...";
//		popWindow('http://webmail.accessworldtalent.com','EmailServer');
		window.open("http://webmail.accessworldtalent.com");
	//	location.href=window.open('http://webmail.66.235.201.109');
	}
	else if(fileName=="apply_now")
	{
		popWindow('includes/models_Actors/apply_now1.php','ApplyNow');
	}
	else if(fileName=="manage_photos")
	{
		location.href="user_area.php?album=1";
	}
	else if(fileName=="manage_polaroids")
	{
		location.href="user_area.php?polaroids_album=1";
	}
	else
	{
	var openFile="includes/"+folderName+"/"+fileName+".php";
//	alert(openFile);
	http.open('get',openFile,true);
	http.onreadystatechange = handleResponse;
    http.send(null);
	}
}

function loadDefault(fileName,folderName,title)  
// For top menu ( Submit A Casting ) and for all default pages of top menu
{
	//alert("bharathi");
	var openFile="includes/"+folderName+"/"+fileName+".php";
	//alert(openFile);
	http.open('get',openFile,true);
	http.onreadystatechange = handleResponse;
    http.send(null);
	document.getElementById('rightHeading1').innerHTML="&nbsp;"+title;
}


function loadCompCard(fileName,folderName,title,cardId)   // For CompCard view
{
	var openFile="includes/"+folderName+"/"+fileName+".php?cardId="+cardId;
//	alert(openFile);
	http.open('get',openFile,true);
	http.onreadystatechange = handleResponseCompCard;
    http.send(null);
	document.getElementById('rightHeading1').innerHTML="&nbsp;"+title;	
}

function handleResponseCompCard() {
    if(http.readyState == 4){
        var response = http.responseText;
            document.getElementById("centerContent").innerHTML = response;
    }
}

function loadDefault_user(fileName,folderName,title,qstr)   // For user area center content areas
{
	if(qstr!=''){
	var openFile="includes/"+folderName+"/"+fileName+".php"+"?usermenu="+qstr;
	}
	else
	{var openFile="includes/"+folderName+"/"+fileName+".php";}
	alert(openFile);
	http.open('get',openFile,true);
	http.onreadystatechange = handleResponse;
    http.send(null);
	document.getElementById('rightHeading1').innerHTML="&nbsp;"+title;
}


function handleResponse() {
    if(http.readyState == 4){
        var response = http.responseText;
            document.getElementById("centerContent").innerHTML = response;
    }
}

function popWindow(url,winName)
{
	var newWindow;
	newWindow=window.open(url,winName,'height=800,width=790,left=200');
	if(window.focus)
	{
		newWindow.focus();
	}
}


function loadSub(subID,count)
{
//	alert(subID);
//	alert(count);
	if(subID<1 &&(count>1 && count<7))
	{
		var subName='subDiv['+subID+']';
		if(document.getElementById(subName).style.display=='none')
		{
			document.getElementById(subName).style.display='';
		}
		else
		{
			document.getElementById(subName).style.display='none';
		}
	}
	if((subID>=1 && subID<2) && (count>=7 && count<10))
	{
		var subName='subDiv['+subID+']';
		if(document.getElementById(subName).style.display=='none')
		{
			document.getElementById(subName).style.display='';
		}
		else
		{
			document.getElementById(subName).style.display='none';
		}
	}
	if((subID>=2 && subID<3) && (count>=10 && count<15))
	{
		var subName='subDiv['+subID+']';
		if(document.getElementById(subName).style.display=='none')
		{
			document.getElementById(subName).style.display='';
		}
		else
		{
			document.getElementById(subName).style.display='none';
		}
	}
	if((subID>=3 && subID<4) && (count>=18 && count<25))
	{
		var subName='subDiv['+subID+']';
		if(document.getElementById(subName).style.display=='none')
		{
			document.getElementById(subName).style.display='';
		}
		else
		{
			document.getElementById(subName).style.display='none';
		}
	}

}