function PageIconPosition(obj_VarName, IconType, ProductID)
{
	switch(IconType)
	{
		case "ModelName_Right":
			for(var i=0; i<obj_VarName.length; i++)
			{
				if(parseInt(obj_VarName[i].ProductID) == parseInt(ProductID) && obj_VarName[i].PageType == IconType)
				{
					if(obj_VarName[i].URL != "")
						document.write(" <a href='" + obj_VarName[i].URL + "' target='blank'><img src='/FileList/Image/" + obj_VarName[i].FileName + "' border='0' align='top'></a>");
					else
						document.write(" <img src='/FileList/Image/" + obj_VarName[i].FileName + "' border='0'>");
					break;
				}
			}
			break;
	}
}