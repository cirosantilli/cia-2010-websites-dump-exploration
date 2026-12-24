 <!--
       browserName = navigator.appName;
       browserVer = parseInt(navigator.appVersion);
       if ((browserName == "Netscape" && browserVer >= 3) || (browserName == "Microsoft Internet Explorer" && browserVer >=4)) {
           browserOK = "yes";
           }
       else {
           browserOK = "no";
           }

       if (browserOK == "yes")
{
           buttonOn = new Image;
           buttonOn.src = "../gif/button1.gif";
           buttonOff = new Image;
           buttonOff.src = "../gif/button.gif";
           }
		   {
           templeOn = new Image;
           templeOn.src = "../gif/temple1.gif";
           templeOff = new Image;
           templeOff.src = "../gif/templea.gif";
           }
		   {
           asiaOn = new Image;
           asiaOn.src = "../gif/asia1.gif";
           asiaOff = new Image;
           asiaOff.src = "../gif/asia.gif";
           }

{

           specOn = new Image;
           specOn.src = "../gif/spec1.gif";
           specOff = new Image;
           specOff.src = "../gif/spec.gif";
           }
		   {
           cruisesOn = new Image;
           cruisesOn.src = "../gif/cruises1.gif";
           cruisesOff = new Image;
           cruisesOff.src = "../gif/cruises.gif";
           }
		   {
           ecoamericaOn = new Image;
           ecoamericaOn.src = "../gif/ecoamerica1.gif";
           ecoamericaOff = new Image;
           ecoamericaOff.src = "../gif/ecoamerica.gif";
           }
		   {
           northwestOn = new Image;
           northwestOn.src = "../gif/northwest1.gif";
           northwestOff = new Image;
           northwestOff.src = "../gif/northwest.gif";
           }
{
           honeymoonsOn = new Image;
           honeymoonsOn.src = "../gif/honeymoons1.gif";
           honeymoonsOff = new Image;
           honeymoonsOff.src = "../gif/honeymoons.gif";
           }
		   {
           hawaiiOn = new Image;
           hawaiiOn.src = "../gif/hawaii1.gif";
           hawaiiOff = new Image;
           hawaiiOff.src = "../gif/hawaii.gif";
           }
		   {
           southpacificOn = new Image;
           southpacificOn.src = "../gif/southpacific1.gif";
           southpacificOff = new Image;
           southpacificOff.src = "../gif/southpacific.gif";
           }
		   {
           nascarOn = new Image;
           nascarOn.src = "../gif/nascar1.gif";
           nascarOff = new Image;
           nascarOff.src = "../gif/nascar.gif";
           }
		   {

           aboutOn = new Image;
           aboutOn.src = "../gif/about1.gif";
           aboutOff = new Image;
           aboutOff.src = "../gif/about.gif";
           }

{
           prodOn = new Image;
           prodOn.src = "../gif/prod1.gif";
           prodOff = new Image;
           prodOff.src = "../gif/prod.gif";
           }

{
           groupOn = new Image;
           groupOn.src = "../gif/group1.gif";
           groupOff = new Image;
           groupOff.src = "../gif/group.gif";
           }

{
           staffOn = new Image;
           staffOn.src = "../gif/staff1.gif";
           staffOff = new Image;
           staffOff.src = "../gif/staff.gif";
           }

{
           affilOn = new Image;
           affilOn.src = "../gif/affil1.gif";
           affilOff = new Image;
           affilOff.src = "../gif/affil.gif";
           }
{
           locOn = new Image;
           locOn.src = "../gif/loc1.gif";
           locOff = new Image;
           locOff.src = "../gif/loc.gif";
           }
{
           linksOn = new Image;
           linksOn.src = "../gif/links1.gif";
           linksOff = new Image;
           linksOff.src = "../gif/links.gif";
           }
{
           newsOn = new Image;
           newsOn.src = "../gif/news1.gif";
           newsOff = new Image;
           newsOff.src = "../gif/news.gif";
           }
{
           staffaOn = new Image;
           staffaOn.src = "../gif/staffa1.gif";
           staffaOff = new Image;
           staffaOff.src = "../gif/staffa.gif";
           }
{
           emailOn = new Image;
           emailOn.src = "../gif/email1.gif";
           emailOff = new Image;
           emailOff.src = "../gif/email.gif";
           }
{
           termsOn = new Image;
           termsOn.src = "../gif/terms1.gif";
           termsOff = new Image;
           termsOff.src = "../gif/terms.gif";
           }	   
{
           insOn = new Image;
           insOn.src = "../gif/ins1.gif";
           insOff = new Image;
           insOff.src = "../gif/ins.gif";
           }		   
{
           homeOn = new Image;
           homeOn.src = "../gif/home1.gif";
           homeOff = new Image;
           homeOff.src = "../gif/home.gif";

           }
       function imageOn(imgName) {
           if (browserOK == "yes") {
               imgOn = eval(imgName + "On.src");
               document.images[imgName].src = imgOn;
           }

       }
       function imageOff(imgName) {
           if (browserOK == "yes") {
               imgOff = eval(imgName + "Off.src");
               document.images[imgName].src = imgOff;
           }
       }
   //-->
