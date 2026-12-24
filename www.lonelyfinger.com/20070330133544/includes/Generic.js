<!--
function openThanks(){thewindow = window.open('pop/thanksVote.asp', 'Hunters', config='height=175,width=310,toolbar=no,menubar=no,scrollbars=no,resizable=no,location=no,directories=no,status=no,screeny=100,screenx=100,left=200,top=200');
document.location.href='filmsList.asp'
 }
function openThanksMusic(){thewindow = window.open('pop/thanksVote.asp', 'Hunters', config='height=175,width=310,toolbar=no,menubar=no,scrollbars=no,resizable=no,location=no,directories=no,status=no,screeny=100,screenx=100,left=200,top=200');
document.location.href='musicList.asp'
 }
function openTrailer(filmID){thewindow = window.open('viewTrailer.asp?filmID='+filmID+'', 'Hunters', config='height=286,width=320,toolbar=no,menubar=no,scrollbars=no,resizable=no,location=no,directories=no,status=no,screeny=100,screenx=100,left=200,top=200');
 }
//function downloadFile(fileName){thewindow = window.open('download.asp?x_file='+fileName+'');
// }
function downloadFile(fileName){thewindow = window.open('download.asp?x_file='+fileName+' ', 'Hunters', config='height=10,width=10,toolbar=no,menubar=no,scrollbars=no,resizable=yes,location=no,directories=no,status=no,screeny=100,screenx=100,left=200,top=200');
 }
 
 function containsChars(xvar)
	{
		for (k=0;k<xvar.length;k++)
			{
				if(isNaN(xvar.charAt(k))) return true;
			}
		return false;			
	}
	
	function isWhitespace (s)
		{   
			var i;
			// whitespace characters
			var whitespace = " \t\n\r";

		    // Is s empty?
		    if (isEmpty(s)) return true;

		    // Search through string's characters one by one
			// until we find a non-whitespace character.
		    // When we do, return false; if we don't, return true.

		    for (i = 0; i < s.length; i++)
			    {   
			        // Check that current character isn't whitespace.
			        var c = s.charAt(i);

			        if (whitespace.indexOf(c) == -1) return false;
			    }

		    // All characters are whitespace.
		    return true;
		}		
		
	function isEmpty(s)
		{   
			return ((s == null) || (s.length == 0));
		}		
	
								
function valEmail(el) {
	var invalidChars = " /:,;";
 	if (el.value == "") {
   		alert("Please enter your email address.");
		el.focus();
		return (true);
	}
	for (i=0; i<invalidChars.length; i++) {
		badChar = invalidChars.charAt(i);
    	if (el.value.indexOf(badChar,0) != -1) {
		   	alert("Your email address contains an invalid character, please correct it.");
			el.focus();
			return (true);
	    }
	}
	atPos = el.value.indexOf("@",1);
	if (atPos == -1) {
	   	alert("Your email address must contain an @ character.");
		el.focus();
		return (true);
	}
	if (el.value.indexOf("@",atPos+1) != -1) {
	   	alert("Your email address must have letters before the @ character.");
		el.focus();
		return (true);
	}
	periodPos = el.value.indexOf(".",atPos);
	if (periodPos == -1) {
	   	alert("Your email address must contain a . character.");
		el.focus();
		return (true);
	}
	if (periodPos+3 > el.value.length) {
	   	alert("Your email address must have letters after the . character.");
		el.focus();
		return (true);
	}
	return (false);
}
	function checkCellPostFix(el)
		{
			if(el.value.length != 10) return false;
			for(k=0;k<el.value.length;k++)
				{
					if(isNaN(el.value.charAt(k))) return false;
				}
			return true;
		}		


 
//-->