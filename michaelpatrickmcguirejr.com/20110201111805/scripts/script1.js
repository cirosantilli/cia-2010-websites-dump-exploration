
function startup()
{
	
	var flash1 = new SWFObject("flash/laserlightnameslideshow.swf", "mymovie", "1350", "150", "6.0.65","#FFFFFF");
	var flash2 = new SWFObject("flash/button1.swf", "mymovie", "150", "48", "6.0.65","#FFFFFF");
	var flash3 = new SWFObject("flash/button2.swf", "mymovie", "150", "48", "6.0.65","#FFFFFF");
	
	r=0;
	
	flash1.write("flashcontent1");
	flash2.write("flashcontent2");
	flash3.write("flashcontent3");
}

window.onload=startup;