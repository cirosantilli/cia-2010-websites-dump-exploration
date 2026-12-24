

function imgOn(imgName)
{if (document.images) {document[imgName].src=eval(imgName+"on.src");}}

function imgOff(imgName)
{if (document.images) {document[imgName].src=eval(imgName+"off.src");}}

if (document.images)
{
homeon=new Image(); homeon.src="img/hnav_home_over.gif";
homeoff=new Image(); homeoff.src="img/hnav_home_off.gif";

aboutuson=new Image(); aboutuson.src="img/hnav_aboutus_over.gif";
aboutusoff=new Image(); aboutusoff.src="img/hnav_aboutus_off.gif";

ouradvantageon=new Image(); ouradvantageon.src="img/hnav_ouradvantage_over.gif";
ouradvantageoff=new Image(); ouradvantageoff.src="img/hnav_ouradvantage_off.gif";

ourportfolioon=new Image(); ourportfolioon.src="img/hnav_ourportfolio_over.gif";
ourportfoliooff=new Image(); ourportfoliooff.src="img/hnav_ourportfolio_off.gif";

successon=new Image(); successon.src="img/hnav_success_over.gif";
successoff=new Image(); successoff.src="img/hnav_success_off.gif";

newson=new Image(); newson.src="img/hnav_news_over.gif";
newsoff=new Image(); newsoff.src="img/hnav_news_off.gif";

contactuson=new Image(); contactuson.src="img/hnav_contactus_over.gif";
contactusoff=new Image(); contactusoff.src="img/hnav_contactus_off.gif";

lploginon=new Image(); lploginon.src="img/hnav_lplogin_over.gif";
lploginoff=new Image(); lploginoff.src="img/hnav_lplogin_off.gif";

}

