
function Menu(index) {
	
	//var menu1 = MM_findObj("p1");
	var menu2 = document.getElementById("p2");
	var menu3 = document.getElementById("p3");
	var menu4 = document.getElementById("p4");
	//menu1.style.display = "none";
/*	menu2.style.display = "none";
	menu3.style.display = "none";
	menu4.style.display = "none";*/

	if(index == "1") {
	  menu2.style.display = "none";
	  menu3.style.display = "none";
	  menu4.style.display = "none";		
	  window.open("home.php", target="mainFrame");
	}
	if(index == "2") {
		if(menu2.style.display == "none"){
			menu2.style.display = "";
			menu3.style.display = "none";
			menu4.style.display = "none";
		}
		else
			menu2.style.display = "none";
	}
	if(index == "3") {
		if(menu3.style.display == "none"){
			menu3.style.display = "";
			menu2.style.display = "none";
			menu4.style.display = "none";
		}
		else
			menu3.style.display = "none";
	}
	if(index == "4") {
	    if(menu4.style.display == "none"){
			menu4.style.display = "";
			menu2.style.display = "none";
			menu3.style.display = "none";
		}
		else
			menu4.style.display = "none";
	}
	if(index == "5") {
		 menu2.style.display = "none";
	 	 menu3.style.display = "none";
	 	 menu4.style.display = "none";	
	  	 window.open("contact.php", target="mainFrame");
	}
}