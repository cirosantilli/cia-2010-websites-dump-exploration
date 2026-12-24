var baseURL = "/";

// do NOT change this literal when checking in code!!!!
var statsURL = "http://xml.co.varvee.com/"
var proxyURL = baseURL + "proxy/xml.php?url=" + statsURL; //this needs to be changed into a function. until it is so-implemented, this needs to stay in this file

// for soccer & volleyball
// do NOT ever change this literal!!!
var legacy_statsURL = "http://co.varvee.com/";

//source_url=" + document.location.href.replace("&","%2526") + "&
var validSports = Array(6,7,8,9,12,13,15,16,18,19,20,23,24,27,28,29,30,31,32,33,34);
var siteTitle = "Varvee Preps: "
var partnerID = 7;  //  Partner ID



// ads now served from server
// var pgName = getPageName();
// var psurl = adsURL + "?page=" + pgName + "&sid=" + thisSport + "&pid=" + partnerID;
// var ps = $.getScript(psurl); 
