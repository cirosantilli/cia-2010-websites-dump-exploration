// JavaScript Document
//apu ajax

var xmlHttp;
	function load_div(div_id,page_name,image_id)
	{
	rt=document.getElementById(div_id).innerHTML;

	
	xmlHttp=GetXmlHttpObject();
	if (xmlHttp==null)
			{
		alert ("Browser does not support HTTP Request")
		return
			}
    var info = "&image_id="+image_id+"&rand="+Math.random();
	var url=page_name+info;
	

	xmlHttp.onreadystatechange=function stateChangedIland() 
			{ 
	if (xmlHttp.readyState==4 || xmlHttp.readyState=="complete")
			{ 
		document.getElementById(div_id).innerHTML=xmlHttp.responseText;
			
			}
    else if(xmlHttp.readyState == 1)
    		{
		//document.getElementById(div).innerHTML="<img src='load_two.gif' />"; 
    		} 
			}
    xmlHttp.open("GET",url,true)
	xmlHttp.send(null);

}

function GetXmlHttpObject()
{
    var xmlHttp=null;
    try
    {
        // Firefox, Opera 8.0+, Safari
        xmlHttp=new XMLHttpRequest();
    }
    catch (e)
    {
        // Internet Explorer
        try
        {
            xmlHttp=new ActiveXObject("Msxml2.XMLHTTP");
        }
        catch (e)
        {
            xmlHttp=new ActiveXObject("Microsoft.XMLHTTP");
        }
    }
    return xmlHttp;
}