function show_Left_VenderList(is_MoreVender, strTxt_On, strTxt_Off)
{
	for(var i=0; i<aryVenderNone.length; i++)
	{
		var objVenderID = document.getElementById(aryVenderNone[i])
		if(is_MoreVender == "N")
		{
			if (navigator.userAgent.toLowerCase().indexOf("netscape") == -1)
			{
				objVenderID.style.display = "none";
			}
			else
			{
				objVenderID.style.visibility = "hidden";
			}
		}
		else
		{
			if (navigator.userAgent.toLowerCase().indexOf("netscape") == -1)
			{
				objVenderID.style.display = "inline";
			}
			else
			{
				objVenderID.style.visibility = "visible";
			}

		}
	}
	if(is_MoreVender == "N")
	{
		document.getElementById("spn_MB_ProductList_More").innerHTML = "<a href='#' onclick='javascript:show_Left_VenderList(\"Y\", \"" + strTxt_On + "\", \"" + strTxt_Off + "\");return false;'>" + strTxt_On + "</a>";
	}
	else
	{
		document.getElementById("spn_MB_ProductList_More").innerHTML = "<a href='#' onclick='javascript:show_Left_VenderList(\"N\", \"" + strTxt_On + "\", \"" + strTxt_Off + "\");return false;'>" + strTxt_Off + "</a>";
	}
}