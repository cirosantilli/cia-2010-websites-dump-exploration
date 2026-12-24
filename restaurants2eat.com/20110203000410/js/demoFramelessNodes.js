//
// Copyright (c) 2006 by Conor O'Mahony.
// For enquiries, please email GubuSoft@GubuSoft.com.
// Please keep all copyright notices below.
// Original author of TreeView script is Marcelino Martins.
//
// This document includes the TreeView script.
// The TreeView script can be found at http://www.TreeView.net.
// The script is Copyright (c) 2006 by Conor O'Mahony.
//
// You can find general instructions for this file at www.treeview.net.
//

USETEXTLINKS = 1
STARTALLOPEN = 0
USEFRAMES = 0
USEICONS = 0
WRAPTEXT = 1
PRESERVESTATE = 1

//
// The following code constructs the tree.  This code produces a tree that looks like:
// 
// Tree Options
//  - Expand for example with pics and flags
//    - United States
//      - Boston
//      - Tiny pic of New York City
//      - Washington
//    - Europe
//      - London
//      - Lisbon
//  - Types of node
//    - Expandable with link
//      - London
//    - Expandable without link
//      - NYC
//    - Opens in new window
//

foldersTree = gFld("<b>Restaurant Categories</b>", "demoFrameless.html")
  foldersTree.treeID = "Frameless"
  aux1 = insFld(foldersTree, gFld("American", "javascript:undefined"))
    aux2 = insFld(aux1, gFld("Chennai", "http://www.restaurants2eat.com/chennai/food-dining/restaurants/american/restaurants-catergories-in-chennai.php?location=Chennai&&category=American"))
      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
    aux2 = insFld(aux1, gFld("Mumbai", "http://www.restaurants2eat.com/mumbai/food-dining/restaurants/american/restaurants-catergories-in-mumbai.php?location=Mumbai&&category=American"))
      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
    aux2 = insFld(aux1, gFld("Ahmedabad", "restaurants-catergories-in-ahmedabad.php?location=Ahmedabad&&category=American"))  
    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
  aux1 = insFld(foldersTree, gFld("Andhra", "javascript:undefined"))
    aux2 = insFld(aux1, gFld("Chennai", "restaurants-catergories-in-chennai.php?location=Chennai&&category=Andhra"))
          //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
          //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
          //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
        aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
          //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
          //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
        aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
        aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
        aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
        aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
    
    
  aux1 = insFld(foldersTree, gFld("Asian", "javascript:undefined"))
    aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
          //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
          //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
          //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
        aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
          //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
          //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
        aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
        aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
        aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
        aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
    
    
    aux1 = insFld(foldersTree, gFld("Bengali", "javascript:undefined"))
      aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))    
        
    
     
        aux1 = insFld(foldersTree, gFld("Chaat", "javascript:undefined"))
            aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	          //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	          //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	          //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	        aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	          //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	          //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	        aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	        aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	        aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	        aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
  
        aux1 = insFld(foldersTree, gFld("Chettinad", "javascript:undefined"))
            aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	          //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	          //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	          //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	        aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	          //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	          //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	        aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	        aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	        aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	        aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
            

        aux1 = insFld(foldersTree, gFld("Chinese", "javascript:undefined"))
           aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	       aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	         //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	         //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	       aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
            
                    
    
  
        aux1 = insFld(foldersTree, gFld("Coffee Shops/Bars", "javascript:undefined"))
           aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	       aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	         //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	         //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	       aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
              
    
    aux1 = insFld(foldersTree, gFld("Continental", "javascript:undefined"))
               aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	             //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	             //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	             //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	           aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	             //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	             //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	           aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	           aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	           aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	           aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
    
      
        aux1 = insFld(foldersTree, gFld("Fast-food", "javascript:undefined"))
                   aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
		         //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
		         //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
		         //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
		       aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
		         //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
		         //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
		       aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
		       aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
		       aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
		       aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
  
        aux1 = insFld(foldersTree, gFld("Food Courts", "javascript:undefined"))
                 
                 aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
		       //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
		       //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
		       //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
		     aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
		       //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
		       //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
		     aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
		     aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
		     aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
		     aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
                 
    aux1 = insFld(foldersTree, gFld("Goan", "javascript:undefined"))
                     
            aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	          //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	          //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	          //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	        aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	          //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	          //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	        aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	        aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	        aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	        aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
                    
   aux1 = insFld(foldersTree, gFld("Gujarathi", "javascript:undefined"))
           
           aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	       aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	         //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	         //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	       aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
                  
                    
    aux1 = insFld(foldersTree, gFld("Hyderabadi", "javascript:undefined"))
                 
                 aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
		       //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
		       //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
		       //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
		     aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
		       //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
		       //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
		     aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
		     aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
		     aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
		     aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
    
    aux1 = insFld(foldersTree, gFld("Ice-creams", "javascript:undefined"))
                      
         aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	       //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	       //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	       //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	     aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	       //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	       //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	     aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	     aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	     aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	     aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
                        
    
    aux1 = insFld(foldersTree, gFld("Jain Food", "javascript:undefined"))
                               
           aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	         //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	       aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	         //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	         //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	       aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	       aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
                        
    aux1 = insFld(foldersTree, gFld("Juices", "javascript:undefined"))
	aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
	    aux2 = insFld(aux1, gFld("Pune", "menu.php"))                          
     
     aux1 = insFld(foldersTree, gFld("Karnataka", "javascript:undefined"))
         
         aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	       //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	       //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	       //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	     aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	       //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	       //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	     aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	     aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	     aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	     aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
                            
     
    aux1 = insFld(foldersTree, gFld("Kerala", "javascript:undefined"))
	aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
	      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
	      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
	      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
	    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
	      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
	      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
	    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
	    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
	    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
	    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
	    aux2 = insFld(aux1, gFld("Pune", "menu.php"))       
       
         aux1 = insFld(foldersTree, gFld("Mediterranean", "javascript:undefined"))


aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))      
    
             aux1 = insFld(foldersTree, gFld("Mughlai", "javascript:undefined"))


aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
        
     aux1 = insFld(foldersTree, gFld("Multi-cuisine", "javascript:undefined"))
aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))          	
       aux1 = insFld(foldersTree, gFld("North Indian", "javascript:undefined"))

aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))          		
    aux1 = insFld(foldersTree, gFld("North West Frontier", "javascript:undefined"))

aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))         
    aux1 = insFld(foldersTree, gFld("Pizza", "javascript:undefined"))
aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  

aux1 = insFld(foldersTree, gFld("Punjabi", "javascript:undefined"))

aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))          
  
  aux1 = insFld(foldersTree, gFld("Rajasthani", "javascript:undefined"))
    
    aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
          //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
          //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
          //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
        aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
          //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
          //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
        aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
        aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
        aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
        aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
                                                      
                        
                        
 aux1 = insFld(foldersTree, gFld("Rajasthani", "javascript:undefined"))
                                                         
      aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
            //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
            //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
            //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
          aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
            //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
            //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
          aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
          aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
          aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
          aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  
 
 aux1 = insFld(foldersTree, gFld("South Indian", "javascript:undefined"))

aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
      //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
      //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
      //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
    aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
      //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
      //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
    aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
    aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
    aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))                                                          
                                                        
                         
 aux1 = insFld(foldersTree, gFld("Thai", "javascript:undefined"))
                                                        
    aux2 = insFld(aux1, gFld("Chennai", "menu.php"))
          //insDoc(aux2, gLnk("S", "Boston", "menu.php"))
          //insDoc(aux2, gLnk("S", "Tiny pic of New York City", "menu.php"))
          //insDoc(aux2, gLnk("S", "Washington", "menu.php"))
        aux2 = insFld(aux1, gFld("Mumbai", "menu.php"))
          //insDoc(aux2, gLnk("S", "London", "demoFrameless.html?pic=%22beenthere_london%2Ejpg%22"))
          //insDoc(aux2, gLnk("S", "Lisbon", "demoFrameless.html?pic=%22beenthere_lisbon%2Ejpg%22"))
        aux2 = insFld(aux1, gFld("Bangalore", "menu.php"))  
        aux2 = insFld(aux1, gFld("Ahmedabad", "menu.php"))  
        aux2 = insFld(aux1, gFld("Hyderabad", "menu.php"))  
        aux2 = insFld(aux1, gFld("Kolkata", "menu.php"))  
    aux2 = insFld(aux1, gFld("Pune", "menu.php"))  