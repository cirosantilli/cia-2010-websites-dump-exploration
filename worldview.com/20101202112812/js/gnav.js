

function imgOn(imgName)
{if (document.images) {document[imgName].src=eval(imgName+"on.src");}}

function imgOff(imgName)
{if (document.images) {document[imgName].src=eval(imgName+"off.src");}}

if (document.images)
{
homeon=new Image(); homeon.src="../img/gnav_home_over.gif";
homeoff=new Image(); homeoff.src="../img/gnav_home_off.gif";

aboutuson=new Image(); aboutuson.src="../img/gnav_aboutus_over.gif";
aboutusoff=new Image(); aboutusoff.src="../img/gnav_aboutus_off.gif";

ouradvantageon=new Image(); ouradvantageon.src="../img/gnav_ouradvantage_over.gif";
ouradvantageoff=new Image(); ouradvantageoff.src="../img/gnav_ouradvantage_off.gif";

ourportfolioon=new Image(); ourportfolioon.src="../img/gnav_ourportfolio_over.gif";
ourportfoliooff=new Image(); ourportfoliooff.src="../img/gnav_ourportfolio_off.gif";

successon=new Image(); successon.src="../img/gnav_success_over.gif";
successoff=new Image(); successoff.src="../img/gnav_success_off.gif";

newson=new Image(); newson.src="../img/gnav_news_over.gif";
newsoff=new Image(); newsoff.src="../img/gnav_news_off.gif";

contactuson=new Image(); contactuson.src="../img/gnav_contactus_over.gif";
contactusoff=new Image(); contactusoff.src="../img/gnav_contactus_off.gif";

}

