<!--Begin





function display1( o )

{

	var maxw = 100;

	var maxh = 100;

	var tabledisplay = '';

     	tabledisplay = tabledisplay + '<tr height=100>';

	tabledisplay = tabledisplay + '<td id=d1order'+ o +' class=display2 align=left>' + cars[o].priority;

      //tabledisplay = tabledisplay + '<td id=d1order'+ o +' class=display2>' + (o+1);

      tabledisplay = tabledisplay + '</td><td id=d1year'+ o +' class=display1 align=left>' + cars[o].year;

      tabledisplay = tabledisplay + '</td><td id=d1make'+ o +' class=display1 align=left>' + cars[o].make;

	tabledisplay = tabledisplay + '</td><td id=d1model'+ o +' class=display1 align=left>' + cars[o].model;

	tabledisplay = tabledisplay + '</td><td id=d1price'+ o +' class=display1 align=left>' + cars[o].price;

	tabledisplay = tabledisplay + '</td><td id=d1description'+ o +' class=display1 align=left>' + cars[o].description;

	



	if(cars[o].npics=='0')

	{

		tabledisplay = tabledisplay + '</td><td class=display1picturecontrols align=left height=100>';

		tabledisplay = tabledisplay + '<table>';

		tabledisplay = tabledisplay + '<tr><td width=22></td></tr>';

		tabledisplay = tabledisplay + '<tr><td width=25><center>'+cars[o].npics+'</center></td></tr>';

		tabledisplay = tabledisplay + '<tr><td></td></tr>';

		tabledisplay = tabledisplay + '</table>';

		tabledisplay = tabledisplay + '</td><td class=display1picture width=120><img src=/owner/pics/browsererror.gif width=100 height=100>';

	}

	else if(cars[o].npics=='1')

	{	

		tabledisplay = tabledisplay + '</td><td class=display1picturecontrols align=left height=100>';

		tabledisplay = tabledisplay + '<table>';

		tabledisplay = tabledisplay + '<tr><td width=22></td></tr>';

		tabledisplay = tabledisplay + '<tr><td width=25><center>'+cars[o].npics+'</center></td></tr>';

		tabledisplay = tabledisplay + '<tr><td></td></tr>';

		tabledisplay = tabledisplay + '</table>';



		var w = cars[o].thepics[0].width;

		var h = cars[o].thepics[0].height;

		var showp = cars[o].thepics[0].picid;

		var showw = 0;

		var showh = 0;

		if( (w/h) > (maxw/maxh) )

		{

			showw = maxw;

			showh = maxh/(w/h);

		}

		else

		{

			showw = maxw/(h/w);

			showh = maxh;

		}



		tabledisplay = tabledisplay + '</td><td class=display1picture width=120><img src=/owner/pics/carlot/cars/'+ showp +' width='+ showw +' height='+ showh +'>';

	}

	else

	{

		tabledisplay = tabledisplay + '</td><td class=display1picturecontrols align=left width=25 height=100>';

		tabledisplay = tabledisplay + '<table>';

		tabledisplay = tabledisplay + '<tr><td><center><img src=/owner/pics/carlot/uparrow.gif onMouseOver="this.src=\'/owner/pics/carlot/uparrowo.gif\';document.body.style.cursor=\'hand\';" onMouseOut="this.src=\'/owner/pics/carlot/uparrow.gif\';document.body.style.cursor=\'arrow\';" onClick="flipup1( disp'+o+', cars, '+o+', '+maxw+', '+maxh+' );"></center></td></tr>';

		tabledisplay = tabledisplay + '<tr><td width=25><center>'+cars[o].npics+'</center></td></tr>';

		tabledisplay = tabledisplay + '<tr><td><center><img src=/owner/pics/carlot/downarrow.gif onMouseOver="this.src=\'/owner/pics/carlot/downarrowo.gif\';document.body.style.cursor=\'hand\';" onMouseOut="this.src=\'/owner/pics/carlot/downarrow.gif\';document.body.style.cursor=\'arrow\';" onClick="flipdown1( disp'+o+', cars, '+o+', '+maxw+', '+maxh+' );"></center></td></tr>';

		tabledisplay = tabledisplay + '</table>';

		

		var w = cars[o].thepics[0].width;

		var h = cars[o].thepics[0].height;

		var showp = cars[o].thepics[0].picid;

		//var showp = cars[o].mainpic;

		var showw = 0;

		var showh = 0;

		if( (w/h) > (maxw/maxh) )

		{

			showw = maxw;

			showh = maxh/(w/h);

		}

		else

		{

			showw = maxw/(h/w);

			showh = maxh;

		}



		tabledisplay = tabledisplay + '</td><td class=display1picture width=120><img name=disp'+o+' src=/owner/pics/carlot/cars/'+ showp +' width='+ showw +' height='+ showh +'>';

	}

	tabledisplay = tabledisplay + '</td>';

	tabledisplay = tabledisplay + '</tr>';

	

	return tabledisplay;



}







//  End-->