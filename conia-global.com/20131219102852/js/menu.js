function out(id){
	if( id != RootID ){
		document.getElementById(id).className = "";
		document.getElementById(id).childNodes[0].style.color = "#fff";
	}
}
function over(id){
	if(id == "menu-01-div"){
		document.getElementById(id).className = "indexmenu";
	}else{
		document.getElementById(id).className = "overmenu";
	}
	document.getElementById(id).childNodes[0].style.color = "#55a922";
	document.getElementById(id).childNodes[0].style.cursor = "hand";
}

function showSubMenu(id){
	document.getElementById(id).style.display = "";
}
function hideSubMenu(id){
	document.getElementById(id).style.display = "none";
}
function setmenu(i){
   var ulid= "dropdown"+i;
   var id = "submunu"+i;
   var elemul = document.getElementById(ulid);
   var elem = document.getElementById(id);
   if( elem.style.display == "none" ){
      elem.style.display = "block";
      elemul.style.backgroundImage = "url(/images/kny/DropdownMenu02.jpg)";
	}
   else{
      elemul.style.backgroundImage = "url(/images/kny/DropdownMenu01.jpg)";
      elem.style.display = "none";
	}
}