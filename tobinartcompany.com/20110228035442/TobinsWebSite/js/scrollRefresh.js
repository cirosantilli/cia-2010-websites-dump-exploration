	function saveScroll() 
   	{
		try
   		{
			var scrOfX = 0, scrOfY = 0;
			if( typeof( window.pageYOffset ) == 'number' )
			{
  				//Netscape compliant
  				scrOfY = window.pageYOffset;
   				scrOfX = window.pageXOffset;
			} 
			else if( document.body && ( document.body.scrollLeft || document.body.scrollTop ) ) 
			{
  				//DOM compliant
  				scrOfY = document.body.scrollTop;
   				scrOfX = document.body.scrollLeft;
			} 
			else if( document.documentElement && ( document.documentElement.scrollLeft || document.documentElement.scrollTop ) ) 
			{
  				//IE6 standards compliant mode
  				scrOfY = document.documentElement.scrollTop;
   				scrOfX = document.documentElement.scrollLeft;
			}
			document.forms['_id0']['_id0:ScrollX'].value = scrOfX
			document.forms['_id0']['_id0:ScrollY'].value = scrOfY
		}
    	catch(e)
    	{
    		//does not reset scroll in browser do not care
    	}
	}
	
	
	function maySetScroll()
    {
    	try
    	{
    		var x = document.forms['_id0']['_id0:ScrollX'].value
    		var y = document.forms['_id0']['_id0:ScrollY'].value
    		window.scrollTo(x,y);
    	}
    	catch(e)
    	{
    		//does not reset scroll in browser do not care
    	}
    }