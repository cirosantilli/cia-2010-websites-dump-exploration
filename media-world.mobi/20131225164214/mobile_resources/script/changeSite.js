var pagineAmmesse = new Array("StoreCatalogDisplay","CategoryDisplay","ProductDisplay","LoadCategory");
var pagineLibri = new Array("LibriSearch","LibriProductDisplay");

if(document.cookie!=null && document.cookie.indexOf('principalsite')>-1) document.cookie = "principalsite=" + "; expires=Thu, 01-Jan-70 00:00:01 GMT";

function goToSitoPrincipale() {
	var days = 1;
	var name = 'principalsite';
	var value = 'Y';
    var date = new Date();
    date.setTime(date.getTime() + (days*24*60*60*1000));
    var expires = ";expires=" + date.toGMTString();
    document.cookie = name + "=" + value + expires + ";path=/";
	if(!(isSitoLibriEnabled() || isSitoPrincipaleEnabled())) {   
		window.location.href = 'http://'+serverT+'/webapp/wcs/stores/servlet/StoreCatalogDisplay?storeId=20000&catalogId=20000&langId=-1&fullsite=yes';
	} else gup('siteId');
}

function gup( name ){
  name = name.replace(/[\[]/,"\\\[").replace(/[\]]/,"\\\]");
  var regexS = "[\\?&]"+name+"=([^&#]*)";
  var regex = new RegExp( regexS );
  var results = regex.exec( window.location.href );
  if( results == null )
    return "";
  else{
    var re = new RegExp(regexS);
    var subst = "";
    if(isSitoLibriEnabled()) subst = "&siteId=libri";
  	var temp = window.location.href.replace(re, subst);
  	temp = temp.substr(0,temp.indexOf('//')+2) + serverT + temp.substr(temp.indexOf('/web'));
  	window.location.href = temp + '&fullsite=yes';
    return re;
  }
}
function isSitoPrincipaleEnabled(){
var actual = window.document.location.toString();
var answer = false; 
for(var i=0; i < pagineAmmesse.length; i++)
if(actual.indexOf(pagineAmmesse[i])>-1){
answer = true;
break;
}
return answer;
}
function isSitoLibriEnabled(){
var actual = window.document.location.toString();
var answer = false; 
for(var i=0; i < pagineLibri.length; i++)
if(actual.indexOf(pagineLibri[i])>-1){
answer = true;
break;
}
return answer;
}