var xmlHttp
//var url="http://server/dietician/index.php/";
var url="http://www.dietarysolutions.net/application/index.php/";

function GetXmlHttpObject()
{ 
	var objXMLHttp=null
	if (window.XMLHttpRequest)
	{
		objXMLHttp=new XMLHttpRequest()
	}
	else if (window.ActiveXObject)
	{
		objXMLHttp=new ActiveXObject("Microsoft.XMLHTTP")
	}
	return objXMLHttp
}

/*function getFacilities(val)
{
	xmlHttp=GetXmlHttpObject()
	if (xmlHttp==null)
	{
		alert ("Browser does not support HTTP Request")
		return
	} 
	var file_url=url+'calender/display_cal'
	var parameters="year="+year+"&monthNo="+monthNo
  
	xmlHttp.onreadystatechange=Get_Calender_Change
	xmlHttp.open("POST",file_url,true)
	xmlHttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
	xmlHttp.setRequestHeader("Content-length", parameters.length);
	xmlHttp.setRequestHeader("Connection", "close");
	xmlHttp.send(parameters);		
}*/

function Get_Calender(year,monthNo)
{
 
  
  xmlHttp=GetXmlHttpObject()
	if (xmlHttp==null)
	{
		alert ("Browser does not support HTTP Request")
		return
	} 
	
	
	
		var file_url=url+'calender/display_cal'
		//alert(file_url);
		
		var parameters="year="+year+"&monthNo="+monthNo
		//alert(parameters);
	    //alert(parameters);
		
	
		xmlHttp.onreadystatechange=Get_Calender_Change
		xmlHttp.open("POST",file_url,true)
    	xmlHttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
	   xmlHttp.setRequestHeader("Content-length", parameters.length);
    	xmlHttp.setRequestHeader("Connection", "close");
	   xmlHttp.send(parameters);	


}

function Get_Calender_Change() 
{ 
	if (xmlHttp.readyState==4 || xmlHttp.readyState=="complete")
	{ 
		document.getElementById("caldiv").innerHTML=xmlHttp.responseText 
	} 
}

function fetch_users(facility_id)
{
	
	xmlHttp=GetXmlHttpObject()
	if (xmlHttp==null)
	{
		alert ("Browser does not support HTTP Request")
		return
	} 
	var file_url=url+'calender/assigned_users'
	//alert('ssss')
	var parameters="facility_id="+facility_id;
	
	xmlHttp.onreadystatechange=Get_assign_users
	xmlHttp.open("POST",file_url,true)
	xmlHttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
	xmlHttp.setRequestHeader("Content-length", parameters.length);
	xmlHttp.setRequestHeader("Connection", "close");
	xmlHttp.send(parameters);	
}

function Get_assign_users() 
{ 
	if (xmlHttp.readyState==4 || xmlHttp.readyState=="complete")
	{ 
		//alert(xmlHttp.responseText)
		document.getElementById("assign_userid").innerHTML=xmlHttp.responseText ;
	} 
}
