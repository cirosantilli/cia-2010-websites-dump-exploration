<!--Begin



var req1		

if (window.XMLHttpRequest)

{

	req1 = new XMLHttpRequest();

}

else if (window.ActiveXObject)

{

	req1 = new ActiveXObject("Microsoft.XMLHTTP");

}

function showlot()

{

	url1 = '/owner/showcase32?rand=' + Math.random();

	req1.open("GET", url1, true);

	req1.onreadystatechange = lotback;

	req1.send(null);

}

function lotback()

{

	if ( req1.readyState == 4)

	{

		if ( req1.status == 200)

		{	

			var message = req1.responseText;

			var carlottable = document.getElementById( 'carlot2' );

			if(message=='openpanel')

			{	

				dealersecurity();

			}

			else

			{

				carlottable.innerHTML = message;

				arrangecars1();

			}

		}

	}

	

}









//  End-->