function recip(){
var queryString = document.location.href.split("#");
var who = queryString[1];
// var ref = document.location.href;
// var long=ref.length;
// var ancor=ref.indexOf('#');
// var who = ref.substring(ancor+1,long);
document.write("<script language=\"Javascript\" src=\"/js/"+who+".js\"></script>");
}