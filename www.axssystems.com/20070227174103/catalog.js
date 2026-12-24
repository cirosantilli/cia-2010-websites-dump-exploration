
var products=new Array();
var p=0;
var qsParm = new Array();
var notWhitespace = /\S/;
var ready1=false;
var ready2=false;
var prodlbl='';

function init_xmly(prod){
prodlbl=prod;
importXML();
}


function product(prodid,prodname,proddesc,proddesc1,proddesc2,prodimages,prodcat,prodsubcat){

   this.id = prodid;
   this.name = prodname;
   this.desc = proddesc;
   this.desc1 = proddesc1;
   this.desc2 = proddesc2;
   this.images = prodimages;
   this.cat = prodcat;
   this.subcat = prodsubcat;
   
   this.displayproduct=displayproduct;
}



function displayproduct(){
var res='';

   res+="<table border=0 width='80%' cellspacing=2 cellpadding=2>";
   res+="<tr valign='top'><td align=center valign='top' width=200 height=200>";
   var imagestag="";
   var itmImage = new Image();
   itmImage.src = this.images;
  
   imagestag="<img src='"+this.images+"' width=190 height=190 border=1 >";
     res+='<a href="products.html?prodid='+products[i].id+'">';
   res+=imagestag;
   res+='</a>';
  res+="</td><td>&nbsp;</td><td align=center valign=top width=400 height=200>";
  
   res+="<table border=0 cellspacing=0 cellpadding=2>";
   res+="<tr><td colspan=2 align=left valign=middle><b>ID : "+this.id +"</b></td></tr>";
  res+="<tr><td colspan=2 align=left valign=middle><b>Name : "+this.name +"</b></td></tr>";
  res+="<tr><td colspan=2 align=left valign=middle><b>"+this.desc +"</b></td></tr>";
  res+="<tr><td colspan=2 align=left valign=middle><b>"+this.desc1 +"</b></td></tr>";
  res+="<tr><td colspan=2 align=left valign=middle><b>"+this.desc2 +"</b></td></tr>";

   res+="</table>";
     res+="</td></tr></table>";
	res+="<hr>";
   return res;

}



function importXML()
{

	if (document.implementation && document.implementation.createDocument)
	{
		xmlDoc = document.implementation.createDocument("", "", null);
		xmlDoc.onload = createTable;
	}
	else if (window.ActiveXObject)
	{
		xmlDoc = new ActiveXObject("Microsoft.XMLDOM");
		xmlDoc.onreadystatechange = function () {
			if (xmlDoc.readyState == 4) createTable()
		};
 	}
	else
	{
		alert('Your browser can\'t handle this script');
		return;
	}
	xmlDoc.load("products.xml");
	
	
	
}
var sURL = convertEscapes(window.location.pathname);

function createTable()
{
	var x = xmlDoc.getElementsByTagName('product');
	
	for (i=0;i<x.length;i++)
	{
		cleanWhitespace(x[i]) 
		products[p++]=new product(
		x[i].childNodes[0].firstChild.nodeValue,
		x[i].childNodes[1].firstChild.nodeValue,
		x[i].childNodes[2].firstChild.nodeValue,
		x[i].childNodes[3].firstChild.nodeValue,
		x[i].childNodes[4].firstChild.nodeValue,
		x[i].childNodes[5].firstChild.nodeValue,
		x[i].childNodes[6].firstChild.nodeValue,
		x[i].childNodes[7].firstChild.nodeValue);
	
		
	}

	if (prodlbl=='bla') ShowViaParameters();
	ready1=true;
}


function refreshTransform() {
  window.location.href=window.location.href;
}

function MakePage(pcat,psubcat,pnum)
{
var res='';
res+='<table>';
res+='<input type="image" src="images/f-back.gif" hspace="5" vspace="5" alt="back" onclick="history.back();"> ';
/*res+='<tr><td><strong align="center" ><font size="3"><a href="products.html?cat='+qsParm['cat']+'" target="_self">Back</a></font></strong></td></tr>';*/
for (i=0;i<p;i++){
if (products[i].cat==convertEscapes(pcat) && products[i].subcat==convertEscapes(psubcat))
res+=products[i].displayproduct(this.document);
}
res+='</table>';
return res;
}

function MakeProdPage(pid)
{
var res='';
res+='<table>';
//res+='<input type="image" src="images/f-back.gif" hspace="5" vspace="5" alt="back" onclick="history.back();"> ';
res+='<h1>Product Page</h1>';
for (i=0;i<p;i++){
if (products[i].id==convertEscapes(pid))
res+=products[i].displayproduct(this.document);
}
//res+='</td></tr>';
res+='</td>';
res+='<h1>Price Information</h1><p>';
res+='<br> Estimates are based on individual needs and job size.<br> In order to determine a more accurate estimate we have made ourselves available 24 hours a day,<br> 7 days a week.<br> The quickest way to contact us is over the telephone where you will receive an immediate response.</p>';
res+='<p>There are several ways of contacting us : <br><br><h3> By Phone :</h3><p>Customers in need of any EMERGENCY SERVICE,<br> for faster response, please call us and we will answer all you needs. <br>'
res+='</p><p>our emergencay line : (866) 606 8439<br> our office number : (718) 874 9653</p>';

res+='<h3>By submitting the <a href="contact.html">contact us</a> form.</h3>';
res+='<p>When filling the form, please fill out at least one contact way so our technicians will be able to get back to you.</p>'
res+='</p></table>';
return res;
}

function qs() {
var query = window.location.search.substring(1);
var parms = query.split('&');
for (var i=0; i<parms.length; i++) {
var pos = parms[i].indexOf('=');
if (pos > 0) {
var key = parms[i].substring(0,pos);
var val = parms[i].substring(pos+1);
qsParm[key] = val;
}
}
} 

function MakeCatPage()
{
var categ = new Array();
sz =0;
var stri='';
//stri="p = "+p+"<br>"+products.length+"<br>";
stri+='<h1>Products Catalogue:<h1>';
stri+='<p>Our products are high quality, which allows us to guarantee your satisfaction.<br>';
stri+='We install the products at your convenience, and make ourselves available to you after installation,';
stri+=' 24 hours a day.</p>';
stri+='<p>Click on the desired category below :</p>';

for (i=0;i<p;i++){
var flag=true;
stri+="<table border=0 width='50%' cellspacing=2 cellpadding=2>";
for (j=0;j<sz;j++){
if (categ[j]==products[i].cat) flag=false;
}
if (flag) {
stri+='<tr><td><strong><font size="3"><a href="products.html?cat='+products[i].cat+'" target="_self">'+products[i].cat+'</a></font></strong><br></td></tr>';
categ[sz++]=products[i].cat;
}

}
stri+='</table>';
return stri;
}

function MakeSubCatPage(pcat)
{
var stri='';
//stri+=pcat+"<br>"+" p = "+p+" <br>";
var categ = new Array();
sz =0;

stri+='<h1>Products Catalogue:<h1>';
stri+='<h1>'+convertEscapes(pcat)+'</h1>';
stri+='<p>Our products are high quality, which allows us to guarantee your satisfaction.<br>';
stri+='We install the products at your convenience, and make ourselves available to you after installation,';
stri+=' 24 hours a day.</p>';
stri+='<p>Click on the desired product subcategory below :</p>';
stri+='<table>';

stri+="<table border=0 width='50%' cellspacing=2 cellpadding=2>";
for (i=0;i<p;i++){
var flag=true;
for (j=0;j<sz;j++){
if (categ[j]==products[i].subcat) flag=false;
}
if (flag && convertEscapes(pcat)==products[i].cat) {
stri+='<tr ><td><strong><font size="3"><a href="products.html?cat='+products[i].cat+'&subcat='+products[i].subcat+'" target="_self">'+products[i].subcat+'</a></strong></font></td></tr>';
categ[sz++]=products[i].subcat;
}
}
stri+='</table></tr>';
stri+='<tr><td><strong >';
stri+='<input type="image" src="images/f-back.gif" hspace="5" vspace="5" alt="back" onclick="history.back();"> '
//stri+='<font size="3"><a href="products.html" target="_self"> Back </a></font></strong></td></tr>';
stri+='<tr>';
stri+='</table>';
return stri;
}

function ShowViaParameters()
{
var el='bla';
var res='';
qsParm['cat'] = null;
qsParm['subcat'] = null;
qsParm['prodid'] = null;
qs();

if (qsParm['prodid']!=null) {
res+=MakeProdPage(qsParm['prodid']);
}
else
if (qsParm['cat']== null ) {

res+=MakeCatPage();

}
else
if (qsParm['subcat']==null) {
//document.write("show started 4<br>");
res=MakeSubCatPage(qsParm['cat']);
//document.write("show started 5<br>");
}
else {
//document.write("show started 6<br>");
res=MakePage(qsParm['cat'],qsParm['subcat'],0);
//document.write("show started 7<br>");
}
var x;
var id='bla';
if (document.getElementById)
	{
		x = document.getElementById(id);
		x.innerHTML = '';
		x.innerHTML = res;
	}
	else if (document.all)
	{
		x = document.all[id];
		x.innerHTML = res;
	}
	else if (document.layers)
	{
		x = document.layers[id];
		text2 = '<P CLASS="testclass">' + res + '</P>';
		x.document.open();
		x.document.write(text2);
		x.document.close();
	}
}


function cleanWhitespace(node) {
  for (var x = 0; x < node.childNodes.length; x++) {
    var childNode = node.childNodes[x]
    if ((childNode.nodeType == 3)&&(!notWhitespace.test(childNode.nodeValue))) {
// that is, if it's a whitespace text node
      node.removeChild(node.childNodes[x])
      x--
    }
    if (childNode.nodeType == 1) {
// elements can have text child nodes of their own
      cleanWhitespace(childNode)
    }
  }
}

var whitespace = "\n\r\t ";
 var quotes = "\"'";
function convertEscapes(str) 
{ var gt;
 gt = -1;
 while (str.indexOf("&lt;", gt + 1) > -1) 
	{ var gt = str.indexOf("&lt;", gt + 1);
      var newStr = str.substr(0, gt);
	  newStr += "<"; newStr = newStr + str.substr(gt + 4, str.length); str = newStr;
	}
gt = -1;
 while (str.indexOf("&gt;", gt + 1) > -1)
 { var gt = str.indexOf("&gt;", gt + 1);
   var newStr = str.substr(0, gt); 
   newStr += ">"; newStr = newStr + str.substr(gt + 4, str.length); str = newStr;
   }
gt = -1;
while (str.indexOf("&amp;", gt + 1) > -1)
 { var gt = str.indexOf("&amp;", gt + 1);
   var newStr = str.substr(0, gt); 
   newStr += "&"; newStr = newStr + str.substr(gt + 5, str.length); str = newStr;
   }
   while (str.indexOf("%20", gt + 1) > -1)
 { var gt = str.indexOf("%20", gt + 1);
   var newStr = str.substr(0, gt); 
   newStr += " "; newStr = newStr + str.substr(gt + 3, str.length); str = newStr;
   }
return str;
}



var slideimages=new Array()
var slidelinks=new Array()

function slideshowimages(){
for (i=0;i<p;i++){
slideimages[i]=new Image()
slideimages[i].src=products[i].images
}
}

function slideshowlinks(){
for (i=0;i<p;i++)
slidelinks[i]='products.html?prodid='+products[i].id;
}

function gotoshow(){
if (!window.winslide||winslide.closed)
winslide=window.open(slidelinks[whichlink])
else
winslide.location=slidelinks[whichlink]
winslide.focus()
}

//configure the paths of the images, plus corresponding target linkspicarr
function runslider(){

slideshowimages();
//initslideshowimages();
slideshowlinks();
//configure the speed of the slideshow, in miliseconds
ready2=true;
ready1=true;
}


