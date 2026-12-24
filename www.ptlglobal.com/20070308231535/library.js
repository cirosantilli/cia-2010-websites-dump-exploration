// JavaScript Document
// List of functions used in PTLGLOBAL.COM

//
// Open new browser window and load image
//
  function openWin(imgsrc) {
        leftPos = 0;
		topPos = 0;
		winSizex = 600;
		winSizey = 600;
		if (screen) {
			leftPos = screen.width-winSizex;
		}
		
//		newWindow = window.open('popWin.php?imgloc='+imgsrc, 'newWin', 'scrollbars=yes,left='+leftPos+'top='+topPos);
		newWindow = window.open('popWin.php?imgloc='+imgsrc, 'newWin', 'scrollbars=yes,width='+winSizex+',height='+winSizey+',left='+leftPos+'top='+topPos);
		
//    	newWindow.document.writeln("<html>");
//		newWindow.document.writeln("<head></head>");
//		newWindow.document.writeln("<body><center><p></p>");
//		newWindow.document.writeln("<h3><p><a href='' onClick='self.close()'>Close Window</a></p></h3>");
//		newWindow.document.writeln("<img src="+imgsrc+">");
//		newWindow.document.writeln("<h3><p><a href='' onClick='self.close()'>Close Window</a></p></h3>");
//      newWindow.document.writeln("</center></body></html>");
		
		newWindow.focus();		

   }

//
// For using with <form> then point to an URL once click it
//
   function gotoURL(urlLOC) {
   	 newLOC = urlLOC.options[urlLOC.selectedIndex].value
	 
	 if (newLOC != "") {
	    window.location.href = newLOC
	 }	 
   }

//
// Define Main Menu
//
   if (document.images) {

      var slashCount = 0
      var imageLoc = ""
      var locURL = location.pathname
      for (i=0; i<locURL.length; i++) {
          if (locURL.charAt(i)=="/") {
	        slashCount = slashCount+1
		    if (slashCount>1) {
		       imageLoc = "../"+imageLoc
		    }
	      }
      }

   	 overHome            = new Image(110,20)
     overProducts        = new Image(110,20)
     overPrelease        = new Image(110,20)
     overStorepolicy     = new Image(110,20)
     overContactus       = new Image(110,20)
	 overWebmaster	     = new Image(110,20)
	 overLinks           = new Image(110,20)
   	 outHome             = new Image(110,20)
     outProducts         = new Image(110,20)
     outPrelease         = new Image(110,20)
     outStorepolicy      = new Image(110,20)
     outContactus        = new Image(110,20)
	 outWebmaster	     = new Image(110,20)
	 outLinks            = new Image(110,20)
  
     overHome.src        = imageLoc+"images/Menu/menu_home_on.jpg"
     overProducts.src    = imageLoc+"images/Menu/menu_products_on.jpg"
     overPrelease.src    = imageLoc+"images/Menu/menu_prelease_on.jpg"
     overStorepolicy.src = imageLoc+"images/Menu/menu_storepolicy_on.jpg"
     overContactus.src   = imageLoc+"images/Menu/menu_contactus_on.jpg"
	 overWebmaster.src   = imageLoc+"images/Menu/menu_webmaster_on.jpg"
	 overLinks.src       = imageLoc+"images/Menu/menu_links_on.jpg"
     outHome.src         = imageLoc+"images/Menu/menu_home_off.jpg"
     outProducts.src     = imageLoc+"images/Menu/menu_products_off.jpg"
     outPrelease.src     = imageLoc+"images/Menu/menu_prelease_off.jpg"
     outStorepolicy.src  = imageLoc+"images/Menu/menu_storepolicy_off.jpg"
     outContactus.src    = imageLoc+"images/Menu/menu_contactus_off.jpg"
	 outWebmaster.src    = imageLoc+"images/Menu/menu_webmaster_off.jpg"
	 outLinks.src        = imageLoc+"images/Menu/menu_links_off.jpg"
   } else {
   	 overHome            = ""
     overProduct         = ""
     overPrelease        = ""
     overContactus       = ""
	 overWebmaster	     = ""
     overStorepolicy     = ""
	 overLinks           = ""
   	 outHome             = ""
     outProduct          = ""
     outPrelease         = ""
     outStorepolicy      = ""
     outContactus        = ""
	 outWebmaster	     = ""
	 outLinks            = ""
   }

//
// Firwork Drop Down Menu script
//
   function mmLoadMenus() {
    if (window.mm_menu_products) return;
    window.mm_menu_products = new Menu("root",180,20,"Verdana, Arial, Helvetica, sans-serif",12,"#000000","#999999","#FFFFCC","#FFFFCC","left","middle",3,0,1000,-5,7,true,true,true,0,true,true);
    mm_menu_products.addMenuItem("Breast Enhancer","location='../amazing_breast_enhancer.htm'");
    mm_menu_products.addMenuItem("Cosabella","location='../cosabella.html'");
    mm_menu_products.addMenuItem("Hollywood Fashion Tape","location='../hw_fashion_tape.html'");
    mm_menu_products.addMenuItem("Gal Pal","location='../galpal.html'");
    mm_menu_products.addMenuItem("Hanky Panky","location='../hankypanky.html'");
    mm_menu_products.addMenuItem("NuBra","location='../nubra.html'");
    mm_menu_products.addMenuItem("NuBra Aphrodite","location='../nubra_aphrodite.htm'");
    mm_menu_products.addMenuItem("NuBra Clio","location='../nubra_clio.htm'");
    mm_menu_products.addMenuItem("NuBra Feather-Lite","location='../nubra_featherlite.html'");
    mm_menu_products.addMenuItem("Push-Up Bra","location='../pushupbra.htm'");
    mm_menu_products.addMenuItem("Shaperwear","location='../shaperwear.html'");
    mm_menu_products.hideOnMouseOut=true;
    mm_menu_products.menuBorder=0;
    mm_menu_products.menuLiteBgColor='#ffffff';
    mm_menu_products.menuBorderBgColor='#555555';
    mm_menu_products.bgColor='#999999';

    mm_menu_products.writeMenus();
} // mmLoadMenus()
