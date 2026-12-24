<!--Begin







function flipup1( imageplace, o, place, maxw, maxh )

{

	var rt= o[place].thepics[ o[place].currentlyviewing ].number;

	rt=rt+1;	

	if(  rt >  o[place].npics )

	{

		rt=1;

	}

	var i=0;

	for( i=0;i<o[place].npics;i++ )

	{

		if( o[place].thepics[i].number == rt )

		{

			o[place].currentlyviewing=i;

			

			var w = o[place].thepics[i].width;

			var h = o[place].thepics[i].height;

			var showw = 100;

			var showh = 100;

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



			imageplace.height=showh;

			imageplace.width=showw;

			imageplace.src='/owner/pics/carlot/cars/'+o[place].thepics[i].picid;	

		}

	} 

}



function flipdown1( imageplace, o, place, maxw, maxh )

{

	var rt= o[place].thepics[ o[place].currentlyviewing ].number;

	rt=rt-1;		

	if(  rt<=0 )

	{

		rt=o[place].npics;

	}

	var i=0;

	for( i=0;i<o[place].npics;i++ )

	{

		if( o[place].thepics[i].number == rt )

		{

			o[place].currentlyviewing=i;



			var w = o[place].thepics[i].width;

			var h = o[place].thepics[i].height;

			var showw = 100;

			var showh = 100;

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



			imageplace.height=showh;

			imageplace.width=showw;

			imageplace.src='/owner/pics/carlot/cars/'+o[place].thepics[i].picid;	

		}

	} 

}





function sortup( sortby )

{



	var carsheap = new Array( numberocars );



	carsheap=cars;



	var i=0;

	var j =0;

	for (i=numberocars-1; i>=0;  i--) 

	{

		for (j=0; j<i; j++) 

		{

			var test1 = carsheap[j+1].getval(sortby);	

			var test2 = carsheap[j].getval(sortby);



			if(sortby=='price')

			{

				test1 = parseFloat(test1);				

				test2 = parseFloat(test2);

			}

			if ( test1 < test2 ) 

			{

				var tempValue = carsheap[j];

				carsheap[j] = carsheap[j+1];

				carsheap[j+1] = tempValue;

      		}

   		}

	}

	cars=carsheap;

      arrangecars1();

	sortedon = sortby;



}





var sortedon = '';

function flipit( sortby )

{

	if(sortedon==sortby)

	{

		cars=cars.reverse();

		arrangecars1();

		showsortaction( sortby )

	}

	else

	{

		sortup( sortby );

		showsortaction( sortby )

	}	

}



function showsortaction( sortby )

{

	var identity='';

      var o=0;

      for( o=0; o<numberocars; o++ )

      {

      	identity=document.getElementById('d1order'+o);

      	identity.setAttribute("className","display1");



      	identity=document.getElementById('d1year'+o);

      	identity.setAttribute("className","display1");



      	identity=document.getElementById('d1make'+o);

      	identity.setAttribute("className","display1");



      	identity=document.getElementById('d1model'+o);

      	identity.setAttribute("className","display1");



      	identity=document.getElementById('d1price'+o);

      	identity.setAttribute("className","display1");



      	identity=document.getElementById('d1description'+o);

      	identity.setAttribute("className","display1");



      	identity=document.getElementById('d1'+ sortby + o);

      	identity.setAttribute("className","display2");

      }

}





function back2original()

{

	cars = new Array( onumberocars );

	numberocars=onumberocars;

	var o=0;

	for( o=0; o<onumberocars; o++ )

      {

		cars[o]=ocars[o];

      }

	arrangecars1();

	showsortaction( 'order' );

	sortedon = 'order';

}





function keywords()

{

	var keyword = keywrds.value;

	var keepers = new Array(onumberocars);

	var size=0;

	var o=0;

	for( o=0; o<onumberocars; o++ )

      {

		var yrs = ocars[o].getval('year');

		var mks = ocars[o].getval('make');

		var mds = ocars[o].getval('model');

		var prc = ocars[o].getval('price');

		var des = ocars[o].getval('description');









		if( yrs.indexOf(keyword)>=0 || mks.indexOf(keyword)>=0 || mds.indexOf(keyword)>=0 || prc.indexOf(keyword)>=0 || des.indexOf(keyword)>=0   )

		{

			keepers[o]='yes';

			size=size+1;

		}

		else

		{

			keepers[o]='no';

		}

      }



	cars = new Array( size );

	numberocars=size;

	var place = 0;

	for( o=0; o<onumberocars; o++ )

      {



		if(keepers[o]=='yes')

		{

			cars[place]=ocars[o];

			place=place+1;

		}



      }





	arrangecars1();

	showsortaction( 'order' );

	sortedon = 'order';







}





//  End-->