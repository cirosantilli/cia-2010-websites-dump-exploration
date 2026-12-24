// Simple banner rotator
// (c) spyka Web Group 2008
// version info: 1.1.2
// Download & support: http://www.spyka.net
// Forums: http://www.spyka.net/forums
// Please keep this notice in place

function banner(name, url, image, date)
{
	this.name	= name;
	this.url	= url;
	this.image	= image;
	this.date	= date;
}

var banners = new Array();
///////////////////////////////////////////////////////////////////////////////////
//
//         						START EDITS HERE
//
///////////////////////////////////////////////////////////////////////////////////

// Full documentation & support: http://www.spyka.net/forums 

// if 1, all images will be resized to img_width and img_height, else images will display their correct size
var force_size	= 0;
// desired height and width of images, only takes affect if above is = 1
var img_width	= 728;
var img_height	= 90;

// banner list syntax: banners[x] = new banner(website_name, website_url, website_image_url, show_until_date);  DATE FORMAT: dd/mm/yyyy
//banners[0] = new banner('AwesomeStyles', 'http://www.awesomestyles.com', 'http://www.awesomestyles.com/images/aimg/728x90-1.gif', '30/04/2009');
banners[0] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/June 28, 2009 241-475.jpg', '10/04/2909');
banners[1] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/Davis Boys Baseball 2009-475.jpg', '10/04/2909');
banners[2] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/April 14, 2009 100-475.jpg', '10/04/2909');
banners[3] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/Xmas 2008 363-475.jpg', '10/04/2909');
banners[4] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/IMG_2505-475.jpg', '10/04/2909');
banners[5] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/Davis Xmas 08-475.jpg', '10/04/2909');
banners[6] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/Alaska-Kubinski 037-475 .jpg', '10/04/2909');
banners[7] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/Alaska-Davis 311-475.jpg', '10/04/2909');
banners[8] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/Alaska-Davis450.jpg', '10/04/2909');
banners[9] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/davis3-450.jpg', '10/04/2909');
banners[10] = new banner('pictures', 'http://www.texasdavisfive.com', 'http://www.texasdavisfive.com/image/Alaska-Kubinski 037-451.jpg', '10/04/2909');
///////////////////////////////////////////////////////////////////////////////////
//
//         						END EDITS HERE
//
///////////////////////////////////////////////////////////////////////////////////

function show_banners()
{
	var am		= banners.length;
	var rand	= Math.floor(Math.random()*am);	
	var bn 		= banners[rand];
	
	var image_size 	= (force_size == 1) ? ' width="' + img_width + '" height="' + img_height + '"' : '';
	var html 		= '<a href="' + bn.url + '" title="' + bn.name + '" target="_blank"><img border="0" src="' + bn.image + '"' + image_size + ' alt="' + bn.name+ '" /></a>';
	
	// get current date string
	var now		= new Date(); 
	
	var input	= bn.date;
	input		= input.split('/', 3);
	var end_date	= new Date();
	end_date		= end_date.setFullYear(parseFloat(input[2]), parseFloat(input[1]), parseFloat(input[0]));
	
	(now < end_date) ? document.write(html) : show_banners();
}
