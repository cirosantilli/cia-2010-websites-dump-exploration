<!--Begin



function carinfo()
{
	this.id='';
	this.priority='';
	this.year='';
	this.make='';
	this.model='';
	this.price='';
	this.description='';
	this.npics=1;
	this.mainpic='';
	this.currentlyviewing='';

	this.thepics=new Array(1);
	this.thepics[0] = new picinfo();
	this.thepics[0].carid=4;
	this.thepics[0].picid=4;
	this.thepics[0].number=4;

	this.getval = getvalue;
}


function picinfo()
{
	this.carid='';
	this.picid='';
	this.number='';
	this.width='';
	this.height='';
}

function getvalue( whichvalue )
{
	if(whichvalue=='year')
		return this.year;
	else if(whichvalue=='make')
		return this.make;
	else if(whichvalue=='model')
		return this.model;
	else if(whichvalue=='price')
		return this.price;
	else if(whichvalue=='description')
		return this.description;
	else
		return 'nothingfound';
}

//  End-->