
								
<!-- #4 Get Certified; posted per John 07/21/2011 -->								

banner1 = new Image();
banner1.src = "http://www.worldatwork.org/bannerads/Cert_button_CareerCenter.gif";

<!-- #2 is the WAW onsite banner  -->
banner2 = new Image();
banner2.src = "http://www.worldatwork.org/bannerads/Cert_button_CareerCenter.gif";

<!-- #3 Sales Compensation; posted 05/14/08 -->
banner3 = new Image();
banner3.src = "http://www.worldatwork.org/bannerads/Cert_button_CareerCenter.gif";







var links = new Array;
var redirectApp="http://www.worldatwork.org/waw/RedirectAdBannerServlet?dest=";
/* 
Put your link between the quotation marks " and " if they are outside of the domain make 
sure that you indicate that with something like: http://www.mydomain.com/thislink.html 
*/

links[1] = redirectApp+"http://www.worldatwork.org/waw/home/html/society_home.html"
links[2] = redirectApp+"http://www.worldatwork.org/waw/home/html/society_home.html"
links[3] = redirectApp+"http://www.worldatwork.org/waw/home/html/society_home.html"



function loadBanner(){
   var time= new Date();
   hours= time.getHours();
   mins= time.getMinutes();
   secs= time.getSeconds();
   closeTime=hours*3600+mins*60+secs;
   closeTime+=30; /* Change this number to increase decrease the rotation speed */
   Timer();
}
function Timer(){
   var time= new Date();
   hours= time.getHours();
   mins= time.getMinutes();
   secs= time.getSeconds();
   curTime=hours*3600+mins*60+secs
   if (curTime>=closeTime){
      if (j < 3){
         j++;
         document.banner.src = eval("banner" + j + ".src");
      }else{
        j = 1;
        document.banner.src = eval("banner" + j + ".src");
      }
      loadBanner();
   }else{
      window.setTimeout("Timer()",1000)}
}

//function clickLink(){
//  if (j==4)
//    parent.location = "http://www.worldatwork.org/jobcenter";
//  else
//   newWindow=window.open(links[j])
//}

function clickLink(){
newWindow=window.open(links[j])

}

function descript(){
window.status = ""
}
function nothing() {
window.status=""
}
//-->