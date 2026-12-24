
function mmLoadMenus() {
  if (window.mm_menu_111_0) return;
  window.mm_menu_111_0 = new Menu("root",150,25,"Verdana, Arial, Helvetica, sans-serif",11,"#ffffff","#ffffff","#376787","#595959","left","middle",3,0,1000,-5,7,true,true,true,0,true,true);

  mm_menu_111_0.addMenuItem("Browse By Make","location='browse_rv_make.php'");
  mm_menu_111_0.addMenuItem("Browse By Category","location='browse_rv_category.php'");
 
   mm_menu_111_0.fontWeight="bold";
   mm_menu_111_0.hideOnMouseOut=true;
   mm_menu_111_0.bgColor='#ffffff';
   mm_menu_111_0.menuBorder=1;
   mm_menu_111_0.menuLiteBgColor='#FFFFFF';
   mm_menu_111_0.menuBorderBgColor='#003366';
   
  mm_menu_111_0.writeMenus();
}

 