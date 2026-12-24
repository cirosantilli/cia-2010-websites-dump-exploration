<!--Begin



function arrangecars1()
{
	var o=0;
	var listing = '';
	if( numberocars>0)
	{
		listing = listing + '<table width=650 class=displayt>';
		listing = listing + '<tr><th onClick="flipit(\'order\')"><u>#</u></th><th align=left onClick="flipit(\'year\')"><u>year</u></th><th align=left onClick="flipit(\'make\')"><u>make</u></th><th align=left onClick="flipit(\'model\')"><u>model</u></th><th align=left onClick="flipit(\'price\')"><u>price</u></th><th align=left onClick="flipit(\'description\')"><u>description</u></th><th align=left colspan=2 width=140><u>pictures</u></th></tr>';

		for( o=0; o<numberocars; o++ )
		{
			listing = listing + '';
			listing = listing + display1( o );
			listing = listing + '';
		}
		listing = listing + '</table>';
	}
	else
	{
		listing = listing + '</br> NO CARS';
	}
	var xch = document.getElementById("showlistingofcars");
	xch.innerHTML = listing;
}




//  End-->