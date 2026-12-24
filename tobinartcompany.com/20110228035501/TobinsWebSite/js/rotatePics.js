   var currentElm = 0;   	
   	  
	function rotatePics()
	{
		var picArr = document.forms['_id0']['_id0:pipedPicList'].value.split("|")
		if(currentElm >= picArr.length)
			currentElm = 0;
		document.forms['_id0']['_id0:pic1'].src = picArr[currentElm]
		currentElm++
		setTimeout("rotatePics()",5000)
	}
	
	