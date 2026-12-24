


	var basePath
	function setGlbBasePath(val)
	{
		basePath = val
	}
		
	function openBigPicture(pictureUrl)
	{
	    var newWin = window.open(basePath + '/showBigPicture.faces?dynUrl=' + pictureUrl,'mywindow', ',,toolbar=no,'+
		'location=no,directories=no,status=no,menubar=no,scrollbars=yes,copyhistory=no,'+
		'resizable=yes')
		newWin.focus()
	}
	
	