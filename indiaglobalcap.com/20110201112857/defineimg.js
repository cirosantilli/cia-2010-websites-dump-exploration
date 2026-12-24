var currentURL=window.location.href;

fileName=currentURL.toLowerCase().split("//")[1].split("/");
currentFile=fileName[fileName.length-1].split(".")[0];

var urlToImg= new Array();
urlToImg["index"]="home";
urlToImg["about"]="about";
urlToImg["team"]="team";
urlToImg["pressrelease"]="inverstor";
urlToImg["contact"]="contact";
urlToImg["pressmaterials"]="pressmaterials";
//urlToImg[undefined]="inverstor";	//未知页都设置为inverstor

home_n= new Image();
home_n.src = "images/home_n.jpg";
home_o = new Image();
home_o.src = "images/home_o.jpg";

about_n= new Image();
about_n.src = "images/about_n.jpg";
about_o = new Image();
about_o.src = "images/about_o.jpg";

team_n= new Image();
team_n.src = "images/team_n.jpg";
team_o = new Image();
team_o.src = "images/team_o.jpg";

inverstor_n= new Image();
inverstor_n.src = "images/inverstor_n.jpg";
inverstor_o = new Image();
inverstor_o.src = "images/inverstor_o.jpg";

contact_n= new Image();
contact_n.src = "images/contact_n.jpg";
contact_o = new Image();
contact_o.src = "images/contact_o.jpg";

pressmaterials_n= new Image();
pressmaterials_n.src = "images/pressmaterials_n.jpg";
pressmaterials_o = new Image();
pressmaterials_o.src = "images/pressmaterials_o.jpg";


function menuObj(obj,name,act){
	

	if (name!=urlToImg[currentFile]){
		obj.src=eval(name+"_"+act+".src");

	}


}

if (currentFile=="") currentFile="index";
if (currentFile=="unsubscribe") currentFile="pressmaterials";

if (typeof(urlToImg[currentFile])=="undefined") currentFile="pressrelease";



eval("document."+urlToImg[currentFile]+"_img.src='images/"+urlToImg[currentFile]+"_d.jpg';");
